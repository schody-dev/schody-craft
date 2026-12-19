import { NextResponse } from "next/server";
import { checkPin, pinConfigured, startSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/rate-limit";
export async function POST(req: Request) {
  if (!pinConfigured()) return NextResponse.json({ error: "Panel nie jest skonfigurowany (MENU_ADMIN_PIN)." }, { status: 503 });
  if (rateLimited(`login:${clientIp(req)}`, 5, 15 * 60_000)) {
    return NextResponse.json({ error: "Za dużo prób. Odczekaj 15 minut." }, { status: 429 });
  }
  const b = await req.json().catch(() => null);
  if (!checkPin(String(b?.pin ?? ""))) return NextResponse.json({ error: "Błędne hasło." }, { status: 401 });
  await startSession();
  return NextResponse.json({ ok: true });
}
