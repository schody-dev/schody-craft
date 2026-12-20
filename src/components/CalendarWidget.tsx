"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BOLD_WEEKDAYS, WEEKDAY_LABELS, WEEKDAY_SHORT, eventsOnDate,
  warsawTodayISO, weekdayOfISO, type VenueEvent,
} from "@/lib/events";
import { VENUE, isClosedDate } from "@/lib/venue";

const MONTHS = [
  "styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec",
  "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień",
];

function iso(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export default function CalendarWidget({ events }: { events: VenueEvent[] }) {
  const todayISO = warsawTodayISO();
  const [cursor, setCursor] = useState(() => {
    const [y, m] = todayISO.split("-").map(Number);
    return { y, m: m - 1 };
  });
  const [selected, setSelected] = useState(todayISO);

  const cells = useMemo(() => {
    const first = iso(cursor.y, cursor.m, 1);
    const lead = weekdayOfISO(first) - 1; // poniedziałek = pierwsza kolumna
    const days = new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate();
    const out: (string | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= days; d++) out.push(iso(cursor.y, cursor.m, d));
    return out;
  }, [cursor]);

  const move = (delta: number) => setCursor(({ y, m }) => {
    const next = new Date(Date.UTC(y, m + delta, 1));
    return { y: next.getUTCFullYear(), m: next.getUTCMonth() };
  });

  const calendarEvents = useMemo(
    () => events.filter((e) => e.showInCalendar !== false), [events]);
  const selectedEvents = eventsOnDate(calendarEvents, selected);
  const selectedLabel = new Intl.DateTimeFormat("pl-PL", {
    weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
  }).format(new Date(`${selected}T12:00:00Z`));

  return (
    <div className="calendar frame frame--walnut depth-3" data-depth="3">
      <div className="calendar-head">
        <button type="button" className="calendar-nav" onClick={() => move(-1)}
          aria-label="Poprzedni miesiąc">‹</button>
        <h3 className="calendar-month" aria-live="polite">
          {MONTHS[cursor.m]} <em>{cursor.y}</em>
        </h3>
        <button type="button" className="calendar-nav" onClick={() => move(1)}
          aria-label="Następny miesiąc">›</button>
      </div>
      <div className="calendar-grid" role="group" aria-label={`Kalendarz: ${MONTHS[cursor.m]} ${cursor.y}`}>
        {WEEKDAY_SHORT.map((label, i) => (
          <span key={label} aria-hidden
            className={`calendar-dow${(BOLD_WEEKDAYS as readonly number[]).includes(i + 1) ? " is-bold" : ""}`}>
            {label}
          </span>
        ))}
        {cells.map((dateISO, i) => {
          if (!dateISO) return <span key={`blank-${i}`} aria-hidden />;
          const wd = weekdayOfISO(dateISO);
          const dayEvents = eventsOnDate(calendarEvents, dateISO);
          const closed = isClosedDate(dateISO);
          const nye = dateISO === VENUE.nye.date;
          const bold = !closed && (BOLD_WEEKDAYS as readonly number[]).includes(wd);
          const dayNum = Number(dateISO.slice(8));
          const names = closed ? "zamknięte na święta"
            : nye ? "Sylwester" : dayEvents.map((e) => e.title).join(", ");
          return (
            <button key={dateISO} type="button"
              className={[
                "calendar-day",
                bold ? "is-bold" : "",
                closed ? "is-closed" : "",
                dayEvents.length || nye ? "has-events" : "",
                dateISO === todayISO ? "is-today" : "",
                dateISO === selected ? "is-selected" : "",
              ].join(" ").trim()}
              aria-pressed={dateISO === selected}
              aria-label={`${dayNum} ${MONTHS[cursor.m]}, ${WEEKDAY_LABELS[wd - 1]}${names ? `: ${names}` : ""}`}
              title={names || undefined}
              onClick={() => setSelected(dateISO)}>
              <span>{dayNum}</span>
              {(dayEvents.length > 0 || nye) && (
                <span className="calendar-dots" aria-hidden>
                  {nye ? <i /> : dayEvents.slice(0, 3).map((e) => <i key={e.id} />)}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="calendar-legend">
        <strong>Pogrubione</strong> wtorki, czwartki, piątki i soboty to rytm lokalu.
        Kropka oznacza wydarzenie.
      </p>
      <div className="calendar-detail" aria-live="polite">
        <h4>{selectedLabel}{selected === todayISO ? " — dziś" : ""}</h4>
        {isClosedDate(selected) ? (
          <p><strong>{VENUE.christmas.label}.</strong> {VENUE.christmas.detail}</p>
        ) : selected === VENUE.nye.date ? (
          <>
            <p><strong>Sylwester w Schodach · 20:00.</strong> {VENUE.nye.detail}</p>
            <p style={{ marginTop: 12 }}>
              <a className="btn btn--small" href={VENUE.phoneHref}>Bilety: {VENUE.phoneDisplay}</a>
            </p>
          </>
        ) : selectedEvents.length === 0 ? (
          <p>Kawa, praca i spokój przy barze. Wybierz dzień z kropką, żeby zobaczyć wydarzenie.</p>
        ) : (
          <ul>
            {selectedEvents.map((e) => (
              <li key={e.id}>
                <div>
                  <strong>{e.title}</strong>
                  {e.time && <span className="calendar-time"> · {e.time}</span>}
                  {e.detail && <p>{e.detail}</p>}
                </div>
                <Link className="btn btn--small"
                  href={`/rezerwacja?${new URLSearchParams({ data: selected, klimat: e.mood, strefa: e.zone })}`}>
                  Zarezerwuj
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
