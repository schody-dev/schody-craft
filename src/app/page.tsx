import Link from "next/link";
import EventPosters from "@/components/EventPosters";
import MenuBoard from "@/components/MenuBoard";
import DiscoLights from "@/components/DiscoLights";
import SceneFX from "@/components/SceneFX";
import CalendarWidget from "@/components/CalendarWidget";
import ParrotBird from "@/components/ParrotBird";
import SchodyLogo from "@/components/SchodyLogo";
import { readEvents, readMenu } from "@/lib/store";
import { CONTACT_PHOTO, HERO_PHOTO, SHELF_LOW_PHOTO } from "@/lib/photos";
import { VENUE, todayStatusLabel } from "@/lib/venue";

export const dynamic = "force-dynamic";
export default async function Home() {
  const [menu, events] = await Promise.all([readMenu(), readEvents()]);
  return (
    <>
      <section className="hero">
        <div className="hero-bars hero-bars--top depth-5" data-depth="5" aria-hidden />
        <div className="hero-photo parallax depth-0" data-depth="0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HERO_PHOTO} alt="Podświetlany backbar Schodów z krzywym lustrem w złotej ramie" fetchPriority="high" />
        </div>
        <div className="hero-shade depth-1" data-depth="1" aria-hidden />
        <div className="fx-glow fx-glow--hero" data-depth="1" aria-hidden />
        <div className="fx-stairs" data-depth="2" aria-hidden><span /><span /><span /><span /><span /></div>
        <div className="hero-logo" aria-hidden><SchodyLogo /></div>
        <DiscoLights />
        <div className="hero-inner depth-4" data-depth="4">
          <p className="hero-kicker">Klubokawiarnia · Plac Solny 13</p>
          <div className="hero-title-wrap">
            <h1>SCHODY<em>.</em></h1>
            <Link className="hero-parrot" href="/parrot" aria-label="Papuga siedząca na napisie Schody — przejdź do sali Parrot" title="Parrot">
              <ParrotBird />
            </Link>
          </div>
          <p className="hero-sub"><span className="w w--day">Kawa</span> w dzień, <span className="w w--eve">kultura</span> wieczorem, <span className="w w--night">house</span> do rana.</p>
          <div className="hero-cta">
            <Link className="btn btn--brass" href="/rezerwacja">Zarezerwuj stolik</Link>
            <Link className="btn btn--ghost" href="/wydarzenia">Rytm tygodnia</Link>
          </div>
          <div className="hero-meta">
            <span>{todayStatusLabel()}</span><span>{VENUE.address}</span>
            <a href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>
          </div>
        </div>
        <div className="hero-bars hero-bars--bottom depth-5" data-depth="5" aria-hidden />
      </section>

      <div className="ticker depth-5" data-depth="5" aria-hidden>
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>Kawa w dzień&ensp;·&ensp;Kultura wieczorem&ensp;·&ensp;House do 04:00&ensp;·&ensp;Plac Solny 13&ensp;·&ensp;</span>
          ))}
        </div>
      </div>
      <section className="scene wrap">
        <SceneFX word="SCENA" />
        <div className="letterbox" aria-hidden />
        <h2 className="scene-title">Najbliższa <em>scena</em></h2>
        <p className="lead">Tydzień w Schodach ma swój scenariusz: improwizacja, quiz,
          muzyka na żywo i weekendowy parkiet. Oto to, co gra najbliżej.</p>
        <div style={{ marginTop: 30, maxWidth: 520 }}><EventPosters compact initial={events} /></div>
        <p style={{ marginTop: 26 }}><Link className="btn btn--ghost" href="/wydarzenia">Wszystkie wydarzenia</Link></p>
      </section>

      <section className="scene wrap">
        <SceneFX word="DATA" tone="coral" />
        <div className="letterbox" aria-hidden />
        <div className="split split--calendar">
          <div>
            <h2 className="scene-title">Kalendarz <em>wieczorów</em></h2>
            <p className="lead">Wtorki, czwartki, piątki i soboty grają najmocniej —
              dlatego są pogrubione. Dni z kropką mają wydarzenie: dotknij dnia,
              a zobaczysz, co gra, i zarezerwujesz stolik na tę datę.</p>
            <p style={{ marginTop: 26 }}><Link className="btn btn--ghost" href="/wydarzenia">Plakaty wydarzeń</Link></p>
          </div>
          <CalendarWidget events={events.filter((e) => e.showInCalendar !== false)} />
        </div>
      </section>

      <section className="scene wrap">
        <SceneFX word="KAWA" tone="coral" />
        <div className="split">
          <div className="frame frame--photo photo-tall parallax reveal reveal--clip depth-3" data-depth="3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SHELF_LOW_PHOTO} alt="Półka z tiki kubkami i butelkami koktajlowymi w barze Schodów" loading="lazy" />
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
        <SceneFX word="04:00" />
        <div className="split split--flip">
          <div className="frame frame--photo photo-wide parallax reveal reveal--clip depth-3" data-depth="3">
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
