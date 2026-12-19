import type { Metadata } from "next";
import EventPosters from "@/components/EventPosters";
import { EVENTS_PHOTO } from "@/lib/photos";
export const metadata: Metadata = { title: "Wydarzenia" };
export default function Page() {
  return (
    <section className="scene wrap">
      <div className="letterbox" aria-hidden />
      <h1 className="scene-title">Rytm <em>tygodnia</em></h1>
      <p className="lead">Każdy dzień gra inaczej. Wybierz plakat, a formularz rezerwacji
        ustawi datę, klimat i strefę za Ciebie.</p>
      <div className="frame frame--photo photo-wide parallax reveal" style={{ margin: "34px 0" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EVENTS_PHOTO} alt="Parkiet w Schodach podczas wieczoru" loading="lazy" />
      </div>
      <EventPosters />
    </section>
  );
}
