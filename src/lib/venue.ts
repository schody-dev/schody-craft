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
