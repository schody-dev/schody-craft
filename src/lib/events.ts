export type VenueEvent = {
  id: string; dayLabel: string; weekdays: number[]; // 1=pn .. 7=nd (ISO)
  title: string; detail: string; mood: string; zone: string; tone: "velvet" | "bordeaux" | "walnut";
};
export const EVENTS: VenueEvent[] = [
  { id: "impro", dayLabel: "poniedziałek", weekdays: [1], title: "Improwizacja", detail: "Scena otwarta dla komedii improwizowanej. Przyjdź wcześniej po stolik przy antresoli.", mood: "kultura", zone: "antresola_schody", tone: "velvet" },
  { id: "quiz", dayLabel: "wtorek", weekdays: [2], title: "Pub quiz", detail: "Drużyny, pytania i deska przekąsek do dzielenia. Zapisy przy barze.", mood: "quiz", zone: "sala_glowna", tone: "walnut" },
  { id: "live", dayLabel: "wg kalendarza", weekdays: [3, 4], title: "Muzyka na żywo", detail: "Koncerty i jam session w środku tygodnia. Daty ogłaszamy na bieżąco.", mood: "kultura", zone: "loza_sofy", tone: "velvet" },
  { id: "house", dayLabel: "piątek – sobota", weekdays: [5, 6], title: "House do rana", detail: "DJ-e, parkiet i kula dyskotekowa. Gramy do 04:00.", mood: "weekend", zone: "parkiet_house", tone: "bordeaux" },
];
export function warsawWeekday(now = new Date()): number {
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Warsaw", weekday: "short" }).format(now);
  return { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[wd] ?? 1;
}
export function nextEvent(now = new Date()): { event: VenueEvent; inDays: number; dateISO: string } {
  const today = warsawWeekday(now);
  let best: { event: VenueEvent; inDays: number } | null = null;
  for (const event of EVENTS) for (const wd of event.weekdays) {
    const inDays = (wd - today + 7) % 7;
    if (!best || inDays < best.inDays) best = { event, inDays };
  }
  const d = new Date(now.getTime() + (best?.inDays ?? 0) * 86400000);
  const dateISO = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw" }).format(d);
  return { event: best!.event, inDays: best!.inDays, dateISO };
}
