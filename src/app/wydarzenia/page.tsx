import type { Metadata } from "next";
import EventPosters from "@/components/EventPosters";
import { EVENTS_PHOTO } from "@/lib/photos";
import { readEvents } from "@/lib/store";
import SceneFX from "@/components/SceneFX";
export const metadata: Metadata = { title: "Wydarzenia" };
export const dynamic = "force-dynamic";
export default async function Page() {
  const events = await readEvents();
  return (
    <section className="scene wrap">
      <SceneFX word="RYTM" tone="blue" />
      <div className="letterbox" aria-hidden />
      <h1 className="scene-title">Rytm <em>tygodnia</em></h1>
      <p className="lead">Każdy dzień gra inaczej. Wybierz plakat, a formularz rezerwacji
        ustawi datę, klimat i strefę za Ciebie.</p>
      <div className="frame frame--photo photo-wide parallax reveal reveal--clip depth-3" data-depth="3" style={{ margin: "34px 0" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EVENTS_PHOTO} alt="Parkiet w Schodach podczas wieczoru" loading="lazy" />
      </div>
      <EventPosters initial={events} />
    </section>
  );
}
