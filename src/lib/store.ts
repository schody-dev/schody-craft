import { get, list, put } from "@vercel/blob";
import { MENU_SEED_VERSION, SEED_MENU, validateMenu, type MenuItem } from "./menu";
import { EVENTS_SEED_VERSION, SEED_EVENTS, validateEvents, type VenueEvent } from "./events";

export type Reservation = {
  id: string; created_at: string; name: string; phone: string; email: string;
  date: string; time: string; guests: number; zone: string; mood: string; note: string;
};
const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

async function readJson<T>(pathname: string): Promise<T | null> {
  if (!hasBlob()) return null;
  try {
    const result = await get(pathname, { access: "private" });
    if (!result || result.statusCode !== 200) return null;
    return JSON.parse(await new Response(result.stream).text()) as T;
  } catch { return null; }
}
export async function readMenu(): Promise<MenuItem[]> {
  const stored = await readJson<{ version?: number; items?: unknown } | unknown[]>("menu/menu.json");
  // Starszy zapis (tablica bez wersji / niższa wersja seeda) ustępuje nowej karcie z kodu.
  if (stored && !Array.isArray(stored) && Number(stored.version) >= MENU_SEED_VERSION) {
    return validateMenu(stored.items) ?? SEED_MENU;
  }
  return SEED_MENU;
}
export async function writeMenu(items: MenuItem[]): Promise<boolean> {
  if (!hasBlob()) return false;
  await put("menu/menu.json", JSON.stringify({ version: MENU_SEED_VERSION, items }), {
    access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json",
  });
  return true;
}
export async function readEvents(): Promise<VenueEvent[]> {
  const stored = await readJson<{ version?: number; items?: unknown } | unknown[]>("events/events.json");
  if (stored && !Array.isArray(stored) && Number(stored.version) >= EVENTS_SEED_VERSION) {
    return validateEvents(stored.items) ?? SEED_EVENTS;
  }
  return SEED_EVENTS;
}
export async function writeEvents(items: VenueEvent[]): Promise<boolean> {
  if (!hasBlob()) return false;
  await put("events/events.json", JSON.stringify({ version: EVENTS_SEED_VERSION, items }), {
    access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json",
  });
  return true;
}
export async function saveReservation(r: Reservation): Promise<boolean> {
  if (!hasBlob()) return false;
  await put(`reservations/${r.created_at}-${r.id}.json`, JSON.stringify(r), {
    access: "private", addRandomSuffix: false, contentType: "application/json",
  });
  return true;
}
export async function listReservations(): Promise<Reservation[]> {
  if (!hasBlob()) return [];
  const { blobs } = await list({ prefix: "reservations/", limit: 100 });
  const items = await Promise.all(blobs.slice(-50).map((b) => readJson<Reservation>(b.pathname)));
  return items.filter((x): x is Reservation => Boolean(x))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}
export const storageReady = hasBlob;
