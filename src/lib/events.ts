import { VENUE, isClosedDate } from "@/lib/venue";

export type VenueEvent = {
  id: string;
  title: string;
  detail: string;
  /** Godzina rozpoczęcia "HH:MM" albo "" gdy nieustalona. */
  time: string;
  /** Data jednorazowego wydarzenia "YYYY-MM-DD"; "" = wydarzenie tygodniowe. */
  date: string;
  /** Dni tygodnia 1=pn .. 7=nd (ISO) dla wydarzeń tygodniowych. */
  weekdays: number[];
  mood: string;
  zone: string;
  /** false = wydarzenie widoczne na plakatach, ale poza widżetem kalendarza. */
  showInCalendar: boolean;
  tone: "velvet" | "bordeaux" | "walnut";
};

export const WEEKDAY_LABELS = [
  "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela",
] as const;
export const WEEKDAY_SHORT = ["pn", "wt", "śr", "czw", "pt", "sob", "nd"] as const;
/** Dni rytmu lokalu wyróżniane w kalendarzu: wt, czw, pt, sob. */
export const BOLD_WEEKDAYS = [2, 4, 5, 6] as const;

export const EVENT_ZONES = [
  { id: "parrot", label: "Parrot" },
  { id: "przy_parkiecie", label: "Przy parkiecie" },
  { id: "przy_barze", label: "Przy barze" },
  { id: "kanapy", label: "Kanapy" },
] as const;
/** Stare identyfikatory stref (sprzed korekty właściciela) → obecne miejsca. */
export const LEGACY_ZONES: Record<string, string> = {
  sala_glowna: "kanapy", antresola_schody: "kanapy",
  loza_sofy: "kanapy", parkiet_house: "przy_parkiecie",
};
export const EVENT_MOODS = [
  { id: "kultura", label: "Kultura" },
  { id: "quiz", label: "Quiz" },
  { id: "weekend", label: "Weekend / house" },
  { id: "kawa", label: "Kawa w dzień" },
] as const;

/** Wersja seeda wydarzeń: starszy zapis w Blob ustępuje aktualnemu rytmowi tygodnia. */
export const EVENTS_SEED_VERSION = 2;
export const SEED_EVENTS: VenueEvent[] = [
  { id: "impro", title: "Improwizacja", detail: "Komedia improwizowana w sali Parrot. Przyjdź wcześniej po dobre miejsce.", time: "", date: "", weekdays: [1], mood: "kultura", zone: "parrot", tone: "velvet", showInCalendar: true },
  { id: "quiz", title: "Pub quiz", detail: "Pub quiz w sali Parrot: drużyny, pytania i deska przekąsek do dzielenia. Zapisy przy barze.", time: "", date: "", weekdays: [2, 4], mood: "quiz", zone: "parrot", tone: "walnut", showInCalendar: true },
  { id: "live", title: "Muzyka na żywo", detail: "Koncerty i jam session w środku tygodnia. Daty ogłaszamy na bieżąco.", time: "", date: "", weekdays: [3, 4], mood: "kultura", zone: "kanapy", tone: "velvet", showInCalendar: false },
  { id: "house", title: "House do rana", detail: "DJ-e, parkiet i kula dyskotekowa. Gramy do 04:00.", time: "", date: "", weekdays: [5, 6], mood: "weekend", zone: "przy_parkiecie", tone: "bordeaux", showInCalendar: true },
];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidDateISO(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const d = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

export function validateEvents(items: unknown): VenueEvent[] | null {
  if (!Array.isArray(items) || items.length > 200) return null;
  const zones = new Set<string>(EVENT_ZONES.map((z) => z.id));
  const tones = new Set(["velvet", "bordeaux", "walnut"]);
  const seen = new Set<string>();
  const out: VenueEvent[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== "object") return null;
    const r = raw as Record<string, unknown>;
    const title = String(r.title ?? "").trim().slice(0, 120);
    const detail = String(r.detail ?? "").trim().slice(0, 500);
    const date = String(r.date ?? "").trim();
    const time = String(r.time ?? "").trim();
    const weekdays = Array.isArray(r.weekdays)
      ? [...new Set(r.weekdays.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 7))].sort()
      : [];
    if (!title) return null;
    if (date && !isValidDateISO(date)) return null;
    if (!date && weekdays.length === 0) return null;
    if (time && !TIME_RE.test(time)) return null;
    let id = String(r.id ?? "").trim().slice(0, 80) || crypto.randomUUID();
    if (seen.has(id)) id = crypto.randomUUID();
    seen.add(id);
    out.push({
      id, title, detail, time, date,
      weekdays: date ? [] : weekdays,
      mood: String(r.mood ?? "kultura").trim().slice(0, 60) || "kultura",
      zone: zones.has(String(r.zone)) ? String(r.zone) : (LEGACY_ZONES[String(r.zone)] ?? "kanapy"),
      tone: tones.has(String(r.tone)) ? (r.tone as VenueEvent["tone"]) : "velvet",
      // Starsze zapisy bez flagi: domyślnie w kalendarzu, poza seedem „live"
      // (muzyka na żywo jest rzadka) — jawny zapis z panelu zawsze wygrywa.
      showInCalendar: typeof r.showInCalendar === "boolean" ? r.showInCalendar : id !== "live",
    });
  }
  return out;
}

export function warsawWeekday(now = new Date()): number {
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Warsaw", weekday: "short" }).format(now);
  return { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[wd] ?? 1;
}
export function warsawTodayISO(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw" }).format(now);
}
/** Dzień tygodnia ISO dla daty YYYY-MM-DD (południe UTC, bez przesunięć strefy). */
export function weekdayOfISO(dateISO: string): number {
  const js = new Date(`${dateISO}T12:00:00Z`).getUTCDay(); // 0=nd
  return js === 0 ? 7 : js;
}
export function addDaysISO(dateISO: string, days: number): string {
  const d = new Date(`${dateISO}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function eventOnDate(event: VenueEvent, dateISO: string): boolean {
  return event.date ? event.date === dateISO : event.weekdays.includes(weekdayOfISO(dateISO));
}
export function eventsOnDate(events: VenueEvent[], dateISO: string): VenueEvent[] {
  // Święta (zamknięte) i Sylwester (impreza biletowana) kasują zwykły rytm tygodnia:
  // żaden quiz ani house nie gra 24–25.12 ani 31.12.
  if (isClosedDate(dateISO) || dateISO === VENUE.nye.date) return [];
  return events.filter((e) => eventOnDate(e, dateISO))
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99") || a.title.localeCompare(b.title, "pl"));
}
export function dayLabel(event: VenueEvent): string {
  if (event.date) {
    const label = new Intl.DateTimeFormat("pl-PL", {
      weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
    }).format(new Date(`${event.date}T12:00:00Z`));
    return event.time ? `${label} · ${event.time}` : label;
  }
  const days = event.weekdays.map((d) => WEEKDAY_LABELS[d - 1]);
  const joined = days.length === 2 && event.weekdays[1] === event.weekdays[0] + 1
    ? `${days[0]} – ${days[1]}` : days.join(", ");
  return event.time ? `${joined} · ${event.time}` : joined;
}

export function nextEvent(
  events: VenueEvent[] = SEED_EVENTS,
  now = new Date(),
): { event: VenueEvent; inDays: number; dateISO: string } | null {
  const todayISO = warsawTodayISO(now);
  // Dzień po dniu przez eventsOnDate, żeby zamknięte święta i Sylwester
  // nie zapowiadały quizu ani house'u, których wtedy nie ma.
  for (let inDays = 0; inDays <= 370; inDays++) {
    const dateISO = addDaysISO(todayISO, inDays);
    const [event] = eventsOnDate(events, dateISO);
    if (event) return { event, inDays, dateISO };
  }
  return null;
}
