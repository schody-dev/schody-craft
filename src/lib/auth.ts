import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "schody_admin";
function secret(): string { return process.env.MENU_SESSION_SECRET || process.env.MENU_ADMIN_PIN || ""; }
export function pinConfigured(): boolean { return Boolean(process.env.MENU_ADMIN_PIN && secret()); }
export function checkPin(candidate: string): boolean {
  const pin = process.env.MENU_ADMIN_PIN || "";
  if (!pin || !candidate) return false;
  const a = Buffer.from(candidate); const b = Buffer.from(pin);
  return a.length === b.length && timingSafeEqual(a, b);
}
function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}
export async function startSession(): Promise<void> {
  const exp = Date.now() + 8 * 3600 * 1000;
  const payload = `admin.${exp}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: 8 * 3600,
  });
}
export async function endSession(): Promise<void> { (await cookies()).delete(COOKIE); }
export async function isAdmin(): Promise<boolean> {
  if (!pinConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value || "";
  const [role, exp, sig] = value.split(".");
  if (role !== "admin" || !exp || !sig || Number(exp) < Date.now()) return false;
  const expected = sign(`admin.${exp}`);
  const a = Buffer.from(sig); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
