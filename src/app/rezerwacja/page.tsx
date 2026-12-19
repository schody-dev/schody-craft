import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
import { RESERVATION_PHOTO } from "@/lib/photos";
import { VENUE } from "@/lib/venue";
export const metadata: Metadata = { title: "Rezerwacja" };
export default function Page() {
  return (
    <section className="scene wrap">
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
        <div className="frame frame--photo photo-tall parallax reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={RESERVATION_PHOTO} alt="Bar z neonem w Schodach" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
