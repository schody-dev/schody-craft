"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EVENTS, nextEvent } from "@/lib/events";

export default function EventPosters({ compact = false }: { compact?: boolean }) {
  const [next, setNext] = useState<ReturnType<typeof nextEvent> | null>(null);
  useEffect(() => { setNext(nextEvent()); }, []);
  const events = compact && next ? [next.event] : EVENTS;
  return (
    <div className={compact ? "" : "grid grid--4"}>
      {events.map((e, i) => {
        const isNext = next?.event.id === e.id;
        const date = isNext ? next.dateISO : "";
        const href = `/rezerwacja?${new URLSearchParams({ ...(date ? { data: date } : {}), klimat: e.mood, strefa: e.zone })}`;
        return (
          <article key={e.id} className={`frame frame--${e.tone} poster reveal ${isNext ? "poster--today" : ""}`}
            style={{ transform: compact ? undefined : `translateY(${i % 2 ? 18 : 0}px)` }}>
            {isNext && <span className="today-badge">{next.inDays === 0 ? "Dziś" : next.inDays === 1 ? "Jutro" : `Za ${next.inDays} dni`}</span>}
            <p className="day">{e.dayLabel}</p>
            <h3>{e.title}</h3>
            <p>{e.detail}</p>
            <Link className="btn btn--small" href={href}>Zarezerwuj na to wydarzenie</Link>
          </article>
        );
      })}
    </div>
  );
}
