export const VENUE = {
  name: "Schody",
  fullName: "Klubokawiarnia Schody",
  address: "Plac Solny 13, 50-061 Wrocław",
  phoneDisplay: "512 599 169",
  phoneHref: "tel:+48512599169",
  smsHref: "sms:+48512599169",
  hours: [
    { days: "poniedziałek", time: "10:00–23:00" },
    { days: "wtorek – środa", time: "10:00–00:00" },
    { days: "czwartek", time: "10:00–01:00" },
    { days: "piątek – sobota", time: "10:00–04:00" },
    { days: "niedziela", time: "10:00–22:00" },
  ],
  christmas: {
    closed: ["2026-12-24", "2026-12-25"],
    label: "Święta: 24–25.12 zamknięte",
    detail: "Wracamy 26.12. Wesołych Świąt!",
  },
  nye: {
    date: "2026-12-31",
    label: "Sylwester w Schodach — czw. 31.12, 20:00",
    detail: "Odra Vice: disco, funk i house z winyli. Bilety od 60 zł, w cenie toast o północy.",
  },
} as const;

export function warsawToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw" }).format(now);
}
export function nyeVisible(now = new Date()): boolean {
  return warsawToday(now) <= VENUE.nye.date;
}
export function christmasVisible(now = new Date()): boolean {
  return warsawToday(now) <= VENUE.christmas.closed[VENUE.christmas.closed.length - 1];
}
export function isClosedDate(date: string): boolean {
  return (VENUE.christmas.closed as readonly string[]).includes(date);
}

/**
 * Jeden komunikat czasowy naraz (PFD R0): święta do 25.12, potem Sylwester.
 * Zwraca null, gdy żaden pasek sezonowy nie ma się pokazać.
 */
export function seasonalBanner(now = new Date()): "christmas" | "nye" | null {
  if (christmasVisible(now)) return "christmas";
  if (nyeVisible(now)) return "nye";
  return null;
}

/** Zamknięcie w minutach od północy dnia otwarcia; >1440 = po północy. */
const CLOSE_MINUTES: Record<string, number> = {
  Mon: 23 * 60, Tue: 24 * 60, Wed: 24 * 60, Thu: 25 * 60,
  Fri: 28 * 60, Sat: 28 * 60, Sun: 22 * 60,
};
const PREV_DAY: Record<string, string> = {
  Mon: "Sun", Tue: "Mon", Wed: "Tue", Thu: "Wed", Fri: "Thu", Sat: "Fri", Sun: "Sat",
};
function closeLabel(closeMins: number): string {
  if (closeMins === 24 * 60) return "północy";
  const m = closeMins % (24 * 60);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
function shiftDate(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Odpowiedź wprost na „czy dziś otwarte i do której” (PFD R3), Europe/Warsaw.
 * Uwzględnia nocne zamknięcia po północy oraz wyjątki świąteczne i Sylwestra.
 */
export function todayStatusLabel(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekday = get("weekday");
  const mins = Number(get("hour")) * 60 + Number(get("minute"));
  const today = warsawToday(now);

  // Wczesny ranek po nocnym zamknięciu poprzedniego dnia (np. sob. 02:00 po piątku).
  const prevClose = CLOSE_MINUTES[PREV_DAY[weekday]];
  if (!isClosedDate(shiftDate(today, -1)) && prevClose > 24 * 60 && mins < prevClose - 24 * 60) {
    return `Otwarte teraz · do ${closeLabel(prevClose)}`;
  }
  if (isClosedDate(today)) {
    return `Dziś zamknięte · ${VENUE.christmas.detail.replace("Wesołych Świąt!", "").trim()}`;
  }
  if (today === VENUE.nye.date) {
    return mins >= 20 * 60 ? "Sylwester trwa · Odra Vice" : "Dziś Sylwester · start 20:00";
  }
  const close = CLOSE_MINUTES[weekday];
  if (mins < 10 * 60) return `Dziś otwieramy o 10:00 · czynne do ${closeLabel(close)}`;
  if (mins < close) return `Otwarte dziś do ${closeLabel(close)}`;
  const tomorrow = shiftDate(today, 1);
  if (isClosedDate(tomorrow)) return "Dziś już zamknięte · jutro święta, zamknięte";
  if (tomorrow === VENUE.nye.date) return "Dziś już zamknięte · jutro Sylwester od 20:00";
  return "Dziś już zamknięte · jutro od 10:00";
}

/** Happy Hours: piątek i sobota 18:00–21:00 (Europe/Warsaw). */
export function happyHoursState(now = new Date()): "off" | "today" | "live" {
  if (isClosedDate(warsawToday(now))) return "off";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  if (!["Fri", "Sat"].includes(get("weekday"))) return "off";
  const mins = Number(get("hour")) * 60 + Number(get("minute"));
  if (mins >= 18 * 60 && mins < 21 * 60) return "live";
  // Zapowiedź tylko w dzień, przed startem: po 21:00 i w nocy z poprzedniego
  // wieczoru pasek „dziś 18:00–21:00” byłby już nieaktualny albo szumem.
  return mins >= 10 * 60 && mins < 18 * 60 ? "today" : "off";
}
