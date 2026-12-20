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

/** Happy Hours: piątek i sobota 18:00–21:00 (Europe/Warsaw). */
export function happyHoursState(now = new Date()): "off" | "today" | "live" {
  if (isClosedDate(warsawToday(now))) return "off";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  if (!["Fri", "Sat"].includes(get("weekday"))) return "off";
  const mins = Number(get("hour")) * 60 + Number(get("minute"));
  return mins >= 18 * 60 && mins < 21 * 60 ? "live" : "today";
}
