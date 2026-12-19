import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_PHOTO } from "@/lib/photos";
import { VENUE, christmasVisible } from "@/lib/venue";
import SceneFX from "@/components/SceneFX";
export const metadata: Metadata = { title: "Kontakt" };
export default function Page() {
  return (
    <section className="scene wrap">
      <SceneFX word="SOLNY" tone="coral" />
      <div className="letterbox" aria-hidden />
      <h1 className="scene-title">Plac Solny <em>13</em></h1>
      <div className="split" style={{ marginTop: 30 }}>
        <div>
          <div className="frame frame--photo photo-wide parallax reveal reveal--clip depth-3" data-depth="3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CONTACT_PHOTO} alt="Wejście do Schodów przy Placu Solnym 13" loading="lazy" />
          </div>
          <p className="lead" style={{ marginTop: 22 }}>{VENUE.address}</p>
          <div className="hero-cta" style={{ marginTop: 18 }}>
            <a className="btn btn--brass" href={VENUE.phoneHref}>Zadzwoń: {VENUE.phoneDisplay}</a>
            <Link className="btn btn--ghost" href="/rezerwacja">Rezerwacja online</Link>
          </div>
        </div>
        <div className="frame frame--velvet reveal" style={{ padding: "36px 28px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: 16 }}>Godziny otwarcia</h2>
          <ul className="hours">
            {VENUE.hours.map((h) => <li key={h.days}><span>{h.days}</span><strong>{h.time}</strong></li>)}
          </ul>
          {christmasVisible() && <p style={{ marginTop: 16 }}><strong>{VENUE.christmas.label}.</strong> {VENUE.christmas.detail}</p>}
        </div>
      </div>
      <div className="frame map-frame reveal" style={{ marginTop: 34 }}>
        <iframe title="Mapa: Klubokawiarnia Schody, Plac Solny 13, Wrocław" loading="lazy"
          src="https://www.google.com/maps?q=Klubokawiarnia+Schody+Plac+Solny+13+Wroc%C5%82aw&output=embed" />
      </div>
    </section>
  );
}
