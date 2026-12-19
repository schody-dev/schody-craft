import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { validateMenu } from "@/lib/menu";
import { readMenu, writeMenu } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json({ items: await readMenu() });
}
export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Brak sesji admina." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const items = validateMenu(body?.items);
  if (!items) return NextResponse.json({ error: "Nieprawidłowe dane menu." }, { status: 400 });
  if (!(await writeMenu(items))) {
    return NextResponse.json({ error: "Magazyn menu (Vercel Blob) nie jest podłączony." }, { status: 503 });
  }
  return NextResponse.json({ ok: true, items });
}
