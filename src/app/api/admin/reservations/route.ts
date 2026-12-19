import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listReservations } from "@/lib/store";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Brak sesji admina." }, { status: 401 });
  return NextResponse.json({ reservations: await listReservations() });
}
