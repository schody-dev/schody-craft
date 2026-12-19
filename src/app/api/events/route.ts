import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { validateEvents } from "@/lib/events";
import { readEvents, writeEvents } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json({ items: await readEvents() });
}
export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Brak sesji admina." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const items = validateEvents(body?.items);
  if (!items) {
    return NextResponse.json(
      { error: "Nieprawidłowe dane wydarzeń. Sprawdź tytuł, datę lub dni tygodnia i godzinę." },
      { status: 400 },
    );
  }
  if (!(await writeEvents(items))) {
    return NextResponse.json({ error: "Magazyn wydarzeń (Vercel Blob) nie jest podłączony." }, { status: 503 });
  }
  return NextResponse.json({ ok: true, items });
}
