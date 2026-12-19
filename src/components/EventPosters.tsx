"use client";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { dayLabel, nextEvent, SEED_EVENTS, type VenueEvent } from "@/lib/events";

export default function EventPosters({
  compact = false,
  initial = SEED_EVENTS,
}: {
  compact?: boolean;
  initial?: VenueEvent[];
}) {
  const [next, setNext] = useState<ReturnType<typeof nextEvent>>(null);
  useEffect(() => { setNext(nextEvent(initial)); }, [initial]);
  const events = compact ? (next ? [next.event] : initial.slice(0, 1)) : initial;
  if (events.length === 0) {
    return <p className="lead">Wydarzenia ogłaszamy na bieżąco — zajrzyj do kalendarza na stronie głównej.</p>;
  }
  return (
    <div className={compact ? "" : "grid grid--4"}>
      {events.map((e, i) => {
        const isNext = next?.event.id === e.id;
        const date = e.date || (isNext ? next.dateISO : "");
        const href = `/rezerwacja?${new URLSearchParams({ ...(date ? { data: date } : {}), klimat: e.mood, strefa: e.zone })}`;
        return (
          <article key={e.id} className={`frame frame--${e.tone} poster reveal depth-3 ${isNext ? "poster--today" : ""}`} data-depth="3"
            style={{ "--i": i, transform: compact ? undefined : `translateY(${i % 2 ? 18 : 0}px)` } as CSSProperties}>
            {isNext && <span className="today-badge">{next.inDays === 0 ? "Dziś" : next.inDays === 1 ? "Jutro" : `Za ${next.inDays} dni`}</span>}
            <p className="day">{dayLabel(e)}</p>
            <h3>{e.title}</h3>
            <p>{e.detail}</p>
            <Link className="btn btn--small" href={href}>Zarezerwuj na to wydarzenie</Link>
          </article>
        );
      })}
    </div>
  );
}
