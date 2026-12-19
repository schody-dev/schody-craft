/* eslint-disable @next/next/no-img-element -- zdjęcia data URI właściciela */
import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces } from "next/font/google";
import ParrotBird from "@/components/ParrotBird";
import { VENUE } from "@/lib/venue";
import { RUM_1_PHOTO, RUM_2_PHOTO, RUM_3_PHOTO, RUM_4_PHOTO } from "@/lib/parrot-photos";
import "./parrot.css";

const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--font-parrot", display: "swap" });

export const metadata: Metadata = {
  title: "Parrot — kameralna sala, bar w piątki i soboty",
  description:
    "Parrot, dawna pijalnia rumu w Schodach przy Placu Solnym 13. Improwizacja w poniedziałki, pub quizy we wtorki i czwartki, bar otwarty w piątki i soboty, weekendowe rezerwacje nawet na 40–50 osób.",
  openGraph: {
    title: "Parrot — druga sala Schodów",
    description: "Kameralnie, ale z pulsem imprezy za ścianą. Bar w piątki i soboty, rezerwacje na 40–50 osób. Plac Solny 13, Wrocław.",
    type: "website",
    locale: "pl_PL",
  },
};

const TYDZIEN = [
  { dzien: "poniedziałek", co: "Improwizacja teatralna", opis: "Sala zamienia się w małą scenę. Komedia improwizowana z bliska, bez czwartej ściany i bez dystansu.", tag: "scena" },
  { dzien: "wtorek", co: "Pub quiz", opis: "Drużyny przy stołach, pytania z każdej dziedziny i rywalizacja, która potrafi rozgrzać bardziej niż parkiet.", tag: "quiz" },
  { dzien: "czwartek", co: "Pub quiz", opis: "Druga odsłona tygodnia — ten sam rytuał, nowe pytania. Dobry wstęp do weekendu.", tag: "quiz" },
  { dzien: "piątek – sobota", co: "Bar Parrota otwarty", opis: "W tygodniu bar śpi, w weekend budzi się razem z salą. Tu odbywają się największe rezerwacje Schodów.", tag: "bar" },
];

const OKAZJE = [
  { title: "Urodziny i jubileusze", text: "Własny kąt, bar pod ręką i goście, którzy nie muszą przekrzykiwać muzyki — choć jej puls czuć tuż za ścianą." },
  { title: "Spotkania firmowe", text: "Integracja albo podsumowanie roku w miejscu z charakterem, kilka kroków od wrocławskiego Rynku." },
  { title: "Wieczory w małym gronie", text: "Spotkanie po latach, wieczór panieński lub kawalerski, rodzinna uroczystość. Parrot lubi towarzystwo, które przychodzi porozmawiać." },
];

export default function ParrotPage() {
  return (
    <div className={`parrot ${fraunces.variable}`}>
      <header className="parrot-top">
        <span className="parrot-mark">Schody · Plac Solny 13</span>
        <Link className="parrot-back" href="/">← wróć na schody</Link>
      </header>

      <section className="parrot-hero">
        <div className="parrot-hero-photo" data-depth="0" aria-hidden>
          <img src={RUM_2_PHOTO} alt="" />
        </div>
        <div className="parrot-hero-shade" data-depth="1" aria-hidden />
        <p className="parrot-ghost" data-depth="2" aria-hidden>PARROT</p>
        <div className="parrot-hero-inner" data-depth="4">
          <p className="parrot-eyebrow">druga sala · dawna pijalnia rumu</p>
          <h1>Parrot</h1>
          <p className="parrot-lead">
            Kameralna sala za schodami — nie odizolowana od imprezy,
            tylko o jeden oddech od niej. W tygodniu scena i quizy,
            w weekend własny bar i największe rezerwacje Schodów.
          </p>
          <ul className="parrot-facts">
            <li><strong>pt – sob</strong> bar otwarty</li>
            <li><strong>40–50</strong> osób na rezerwacji</li>
            <li><strong>pn · wt · czw</strong> impro i quizy</li>
          </ul>
          <div className="parrot-cta">
            <a className="parrot-btn" href={VENUE.phoneHref}>Zadzwoń: {VENUE.phoneDisplay}</a>
            <Link className="parrot-btn parrot-btn--ghost" href="/rezerwacja?strefa=parrot">Zarezerwuj salę</Link>
          </div>
        </div>
        <div className="parrot-hero-bird" data-depth="5" aria-hidden>
          <ParrotBird />
        </div>
        <div className="parrot-pulse" aria-hidden><span /></div>
      </section>

      <section className="parrot-week">
        <div className="parrot-wrap">
          <h2>Tydzień w Parrocie</h2>
          <p className="parrot-week-lead">
            Bar Parrota w tygodniu jest zamknięty — sala żyje wtedy wydarzeniami.
            Otwiera się w piątki i soboty, gdy Parrot przejmuje weekend.
          </p>
          <ol className="parrot-ledger">
            {TYDZIEN.map((d) => (
              <li key={d.dzien} className={`parrot-row parrot-row--${d.tag}`}>
                <span className="parrot-day">{d.dzien}</span>
                <span className="parrot-what">{d.co}</span>
                <span className="parrot-desc">{d.opis}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="parrot-weekend">
        <p className="parrot-ghost parrot-ghost--weekend" aria-hidden>40–50</p>
        <div className="parrot-wrap parrot-weekend-grid">
          <div>
            <h2>Weekend należy do Parrota</h2>
            <p>
              To tutaj w piątki i soboty siadają największe grupy Schodów —
              rezerwacje nawet na <strong>40–50 osób</strong>. Klimat jest bardziej
              kameralny niż na parkiecie, ale nie odcięty od imprezy:
              muzykę i energię głównej sali czuć tuż obok, a własny bar
              sprawia, że nie trzeba po nic wychodzić.
            </p>
            <p>
              Urodziny, firmowa integracja, wieczór w dużym gronie —
              Parrot daje grupie własną przestrzeń i zostawia drzwi
              uchylone na resztę nocy.
            </p>
            <div className="parrot-cta">
              <Link className="parrot-btn" href="/rezerwacja?strefa=parrot">Rezerwacja na weekend</Link>
              <a className="parrot-btn parrot-btn--ghost" href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>
            </div>
          </div>
          <figure className="parrot-weekend-photo">
            <img src={RUM_1_PHOTO} alt="Gablota rumów w sali Parrot, m.in. Botran i Malteco" loading="lazy" />
            <figcaption>Gablota rumów — pamiątka po dawnej pijalni.</figcaption>
          </figure>
        </div>
      </section>

      <section className="parrot-story">
        <div className="parrot-wrap">
          <h2>Skąd ta papuga?</h2>
          <div className="parrot-columns">
            <p>
              Nazwa została po czasach, gdy w tej sali królował rum — trunek
              karaibskich portów, marynarzy i papug siadających na ramieniu.
              Bar się zmienił, lokal przeszedł remont, a Parrot został:
              w nazwie, w pamięci stałych gości i w charakterze tego miejsca.
            </p>
            <p>
              Dziś to spokojniejsza strona Schodów, ale nie cicha.
              W poniedziałki gra tu improwizacja, we wtorki i czwartki
              drużyny walczą w pub quizach, a w weekend sala wypełnia się
              największymi rezerwacjami lokalu. Jeśli główna sala gra do rana,
              Parrot opowiada historie — przy własnym barze.
            </p>
          </div>
        </div>
      </section>

      <section className="parrot-rum">
        <div className="parrot-wrap">
          <h2>Gablota rumów</h2>
          <p className="parrot-rum-lead">
            Po pijalni rumu została nie tylko nazwa. W Parrocie stoi gablota
            z kolekcją butelek z Karaibów i Ameryki Łacińskiej: Zacapa i Botran
            z Gwatemali, Diplomatico z Wenezueli, Dictador z Kolumbii,
            Havana Club i Matusalem z Kuby, Flor de Caña z Nikaragui,
            Saint James z Martyniki czy Barbancourt z Haiti.
          </p>
          <div className="parrot-gallery">
            <figure className="parrot-gallery-main">
              <img src={RUM_3_PHOTO} alt="Rumy Relicario, Presidente i Puntacana w ciemnej gablocie Parrota" loading="lazy" />
            </figure>
            <figure>
              <img src={RUM_4_PHOTO} alt="Półka z rumami Borgoe, Cruzan i Compagnie des Indes w Parrocie" loading="lazy" />
            </figure>
            <figure>
              <img src={RUM_2_PHOTO} alt="Diplomatico Ambassador w drewnianej skrzynce i kolejne rumy w gablocie Parrota" loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      <section className="parrot-occasions">
        <div className="parrot-wrap">
          <h2>Na jakie okazje?</h2>
          <div className="parrot-occasion-list">
            {OKAZJE.map((o, i) => (
              <article key={o.title} className={i === 1 ? "parrot-occasion parrot-occasion--offset" : "parrot-occasion"}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
          <ul className="parrot-list">
            <li><strong>Bar pt–sob</strong> — w weekend Parrot ma własny, otwarty bar; w tygodniu sala działa w rytmie wydarzeń.</li>
            <li><strong>Do 40–50 osób</strong> — weekendowe rezerwacje grupowe to specjalność tej sali.</li>
            <li><strong>Kameralnie, nie w izolacji</strong> — własna przestrzeń, a puls imprezy głównej sali tuż za ścianą.</li>
            <li><strong>Centrum miasta</strong> — Plac Solny 13, kilka kroków od wrocławskiego Rynku.</li>
          </ul>
          <p className="parrot-note">
            Termin, układ sali i szczegóły wieczoru ustalamy indywidualnie —
            zadzwoń, a dopasujemy Parrota do Waszej okazji.
          </p>
        </div>
      </section>

      <section className="parrot-final">
        <ParrotBird className="parrot-final-bird" />
        <h2>Zarezerwuj Parrota</h2>
        <p>Opowiedz nam o swoim spotkaniu — oddzwonimy z propozycją terminu i szczegółów.</p>
        <div className="parrot-cta">
          <a className="parrot-btn" href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>
          <Link className="parrot-btn parrot-btn--ghost" href="/rezerwacja?strefa=parrot">Rezerwacja online</Link>
        </div>
        <p className="parrot-address">{VENUE.address} · <Link href="/">klubokawiarnia Schody</Link></p>
      </section>
    </div>
  );
}
