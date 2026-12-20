import { NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import { saveReservation } from "@/lib/store";
import { VENUE, isClosedDate, warsawToday } from "@/lib/venue";

export const dynamic = "force-dynamic";
const ZONES = new Set(["sala_glowna", "antresola_schody", "loza_sofy", "parkiet_house", "parrot"]);
export async function POST(req: Request) {
  if (rateLimited(`res:${clientIp(req)}`, 10, 3600_000)) {
    return NextResponse.json({ error: "Za dużo prób. Zadzwoń: 512 599 169." }, { status: 429 });
  }
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name ?? "").trim().slice(0, 120);
  const phone = String(b.phone ?? "").trim().slice(0, 30);
  const email = String(b.email ?? "").trim().slice(0, 160);
  const date = String(b.date ?? ""); const time = String(b.time ?? "");
  const guests = Number(b.guests); const zone = String(b.zone ?? "");
  const mood = String(b.mood ?? "").trim().slice(0, 60);
  const note = String(b.note ?? "").trim().slice(0, 500);
  if (isClosedDate(date)) {
    return NextResponse.json({ error: "24–25.12 lokal jest zamknięty na święta. Zapraszamy od 26.12 — zadzwoń: 512 599 169." }, { status: 400 });
  }
  if (date === VENUE.nye.date) {
    return NextResponse.json({ error: "31.12 to biletowany wieczór sylwestrowy z Odra Vice. Zwykłe rezerwacje nie obowiązują — zadzwoń: 512 599 169." }, { status: 400 });
  }
  if (!name || phone.replace(/\D/g, "").length < 9) return NextResponse.json({ error: "Podaj imię i poprawny numer telefonu." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Adres e-mail wygląda na nieprawidłowy." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < warsawToday()) return NextResponse.json({ error: "Wybierz datę od dziś wzwyż." }, { status: 400 });
  if (!/^\d{2}:\d{2}$/.test(time)) return NextResponse.json({ error: "Wybierz godzinę." }, { status: 400 });
  if (date === warsawToday()) {
    const nowTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    if (time <= nowTime) return NextResponse.json({ error: "Ta godzina już dziś minęła. Wybierz późniejszą." }, { status: 400 });
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 50) return NextResponse.json({ error: "Liczba gości: od 1 do 50." }, { status: 400 });
  if (!ZONES.has(zone)) return NextResponse.json({ error: "Wybierz strefę." }, { status: 400 });
  const saved = await saveReservation({
    id: crypto.randomUUID().slice(0, 8), created_at: new Date().toISOString(),
    name, phone, email, date, time, guests, zone, mood, note,
  });
  if (!saved) return NextResponse.json({ error: "Zapis online chwilowo niedostępny.", fallback: true }, { status: 503 });
  return NextResponse.json({ ok: true });
}
