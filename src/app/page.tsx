import Link from "next/link";
import EventPosters from "@/components/EventPosters";
import MenuBoard from "@/components/MenuBoard";
import DiscoLights from "@/components/DiscoLights";
import { readMenu } from "@/lib/store";
import { CONTACT_PHOTO, HERO_PHOTO, MENU_PHOTO } from "@/lib/photos";
import { VENUE } from "@/lib/venue";

export const dynamic = "force-dynamic";
export default async function Home() {
  const menu = await readMenu();
  return (
    <>
      <section className="hero">
        <div className="hero-bars hero-bars--top" aria-hidden />
        <div className="hero-photo parallax">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HERO_PHOTO} alt="Wnętrze klubokawiarni Schody po remoncie" fetchPriority="high" />
        </div>
        <div className="hero-shade" aria-hidden />
        <DiscoLights />
        <div className="hero-inner">
          <p className="hero-kicker">Klubokawiarnia · Plac Solny 13</p>
          <h1>SCHODY<em>.</em></h1>
          <p className="hero-sub">Kawa w dzień, kultura wieczorem, house do rana.</p>
          <div className="hero-cta">
            <Link className="btn btn--brass" href="/rezerwacja">Zarezerwuj stolik</Link>
            <Link className="btn btn--ghost" href="/wydarzenia">Rytm tygodnia</Link>
          </div>
          <div className="hero-meta">
            <span>pt–sob do 04:00</span><span>{VENUE.address}</span>
            <a href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>
          </div>
        </div>
        <div className="hero-bars hero-bars--bottom" aria-hidden />
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>Kawa w dzień&ensp;·&ensp;Kultura wieczorem&ensp;·&ensp;House do 04:00&ensp;·&ensp;Plac Solny 13&ensp;·&ensp;</span>
          ))}
        </div>
      </div>
      <section className="scene wrap">
        <div className="letterbox" aria-hidden />
        <h2 className="scene-title">Najbliższa <em>scena</em></h2>
        <p className="lead">Tydzień w Schodach ma swój scenariusz: improwizacja, quiz,
          muzyka na żywo i weekendowy parkiet. Oto to, co gra najbliżej.</p>
        <div style={{ marginTop: 30, maxWidth: 520 }}><EventPosters compact /></div>
        <p style={{ marginTop: 26 }}><Link className="btn btn--ghost" href="/wydarzenia">Wszystkie wydarzenia</Link></p>
      </section>

      <section className="scene wrap">
        <div className="split">
          <div className="frame frame--photo photo-tall parallax reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MENU_PHOTO} alt="Espresso podawane w Schodach" loading="lazy" />
          </div>
          <div>
            <h2 className="scene-title">Z karty <em>lokalu</em></h2>
            <p className="lead">Wybrane pozycje z naszej karty. Pełne menu czeka na podstronie
              i przy barze.</p>
            <div style={{ marginTop: 24 }}><MenuBoard initial={menu} preview /></div>
            <p style={{ marginTop: 24 }}><Link className="btn" href="/menu">Zobacz menu</Link></p>
          </div>
        </div>
      </section>

      <section className="scene wrap">
        <div className="split split--flip">
          <div className="frame frame--photo photo-wide parallax reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CONTACT_PHOTO} alt="Wejście do Schodów przy Placu Solnym 13" loading="lazy" />
          </div>
          <div>
            <h2 className="scene-title">Wejdź po <em>schodach</em></h2>
            <p className="lead">{VENUE.address}. W dzień kawa i praca, po zmroku
              lustra, kula dyskotekowa i bar, który nie śpi w weekend.</p>
            <div className="hero-cta" style={{ marginTop: 24 }}>
              <Link className="btn btn--brass" href="/rezerwacja">Zarezerwuj stolik</Link>
              <Link className="btn btn--ghost" href="/kontakt">Kontakt i godziny</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
