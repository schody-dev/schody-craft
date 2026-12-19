import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
import { RESERVATION_PHOTO } from "@/lib/photos";
import { VENUE } from "@/lib/venue";
import SceneFX from "@/components/SceneFX";
export const metadata: Metadata = { title: "Rezerwacja" };
export default function Page() {
  return (
    <section className="scene wrap">
      <SceneFX word="STOLIK" tone="blue" />
      <div className="letterbox" aria-hidden />
      <div className="split">
        <div>
          <h1 className="scene-title">Księga <em>rezerwacji</em></h1>
          <p className="lead">Najpierw termin i strefa, potem kontakt. Bez przedpłaty,
            potwierdzamy telefonicznie. Większa ekipa? Zadzwoń:{" "}
            <a href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>.</p>
          <div className="frame frame--walnut reveal" style={{ padding: "34px 26px", marginTop: 28 }}>
            <ReservationForm />
          </div>
        </div>
        <div className="frame frame--photo photo-tall parallax reveal reveal--clip depth-3" data-depth="3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={RESERVATION_PHOTO} alt="Półki z whisky w barze Schodów" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
