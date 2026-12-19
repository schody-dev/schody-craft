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
  title: "Parrot — sala spotkań i imprez okolicznościowych",
  description:
    "Parrot, dawna pijalnia rumu w Schodach przy Placu Solnym 13 we Wrocławiu. Kameralna sala na spotkania, urodziny i imprezy okolicznościowe.",
  openGraph: {
    title: "Parrot — sala spotkań w Schodach",
    description: "Dawna pijalnia rumu, dziś kameralna sala na spotkania i imprezy okolicznościowe. Plac Solny 13, Wrocław.",
    type: "website",
    locale: "pl_PL",
  },
};

const OKAZJE = [
  {
    title: "Urodziny i jubileusze",
    text: "Własny kąt z dala od parkietu, bar pod ręką i czas tylko dla Waszych gości. Tort, toasty i rozmowy, które nie muszą przekrzykiwać muzyki.",
  },
  {
    title: "Spotkania firmowe",
    text: "Integracja, podsumowanie roku albo kameralna kolacja zespołu — w miejscu z charakterem, w samym sercu miasta, przy Placu Solnym.",
  },
  {
    title: "Wieczory w małym gronie",
    text: "Spotkanie po latach, wieczór panieński lub kawalerski, rodzinna uroczystość. Parrot lubi towarzystwo, które przychodzi porozmawiać.",
  },
];

export default function ParrotPage() {
  return (
    <div className={`parrot ${fraunces.variable}`}>
      <header className="parrot-top">
        <span className="parrot-mark">Schody · Plac Solny 13</span>
        <Link className="parrot-back" href="/">← wróć na schody</Link>
      </header>

      <section className="parrot-hero">
        <div className="parrot-hero-text">
          <p className="parrot-kicker">druga sala · dawna pijalnia rumu</p>
          <h1>Parrot</h1>
          <p className="parrot-lead">
            Za schodami, z dala od parkietu, jest sala, na którą do dziś mówi się
            po prostu Parrot. Kiedyś pijalnia rumu, dziś miejsce spotkań —
            ciepłe, kameralne i stworzone do długich wieczorów w dobrym towarzystwie.
          </p>
          <div className="parrot-cta">
            <a className="parrot-btn" href={VENUE.phoneHref}>Zadzwoń: {VENUE.phoneDisplay}</a>
            <Link className="parrot-btn parrot-btn--ghost" href="/rezerwacja">Formularz rezerwacji</Link>
          </div>
        </div>
        <div className="parrot-hero-bird" aria-hidden>
          <ParrotBird />
        </div>
      </section>

      <section className="parrot-section parrot-story">
        <h2>Skąd ta papuga?</h2>
        <div className="parrot-columns">
          <p>
            Nazwa została po czasach, gdy w tej sali królował rum — trunek
            karaibskich portów, marynarzy i papug siadających na ramieniu.
            Bar się zmienił, lokal przeszedł remont, a Parrot został:
            w nazwie, w pamięci stałych gości i w charakterze tego miejsca.
          </p>
          <p>
            Dziś to spokojniejsza strona Schodów. Zamiast klubowego zgiełku —
            stoły, przy których dobrze się siedzi, światło, przy którym dobrze
            się rozmawia, i bar, który zna się na koktajlach. Jeśli główna sala
            gra do rana, Parrot opowiada historie.
          </p>
        </div>
      </section>


      <section className="parrot-rum">
        <div className="parrot-rum-inner">
          <h2>Gablota rumów</h2>
          <p className="parrot-rum-lead">
            Po pijalni rumu została nie tylko nazwa. W Parrocie stoi gablota
            z kolekcją butelek z Karaibów i Ameryki Łacińskiej: Zacapa i Botran
            z Gwatemali, Diplomatico z Wenezueli, Dictador z Kolumbii,
            Havana Club i Matusalem z Kuby, Flor de Caña z Nikaragui,
            Saint James z Martyniki czy Barbancourt z Haiti. Przyjdźcie
            obejrzeć ją z bliska, najlepiej z kieliszkiem w ręku.
          </p>
          <div className="parrot-gallery">
            <figure><img src={RUM_1_PHOTO} alt="Półka gabloty rumów w Parrocie, m.in. Botran i Malteco" loading="lazy" /></figure>
            <figure><img src={RUM_2_PHOTO} alt="Diplomatico Ambassador w drewnianej skrzynce i kolejne rumy w gablocie Parrota" loading="lazy" /></figure>
            <figure><img src={RUM_3_PHOTO} alt="Rumy Relicario, Presidente i Puntacana w ciemnej gablocie Parrota" loading="lazy" /></figure>
            <figure><img src={RUM_4_PHOTO} alt="Półka z rumami Borgoe, Cruzan i Compagnie des Indes w Parrocie" loading="lazy" /></figure>
          </div>
        </div>
      </section>

      <section className="parrot-section">
        <h2>Na jakie okazje?</h2>
        <div className="parrot-cards">
          {OKAZJE.map((o) => (
            <article key={o.title} className="parrot-card">
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="parrot-section parrot-offer">
        <h2>Co znajdziecie w Parrocie</h2>
        <ul className="parrot-list">
          <li><strong>Osobna sala</strong> — własna przestrzeń dla Waszej grupy, z dala od głównego parkietu.</li>
          <li><strong>Bar Schodów</strong> — koktajle autorskie i klasyki, wino, piwo i karta bezalkoholowa; rum oczywiście też się znajdzie.</li>
          <li><strong>Kawa i ciasta</strong> — w dzień Parrot działa w rytmie klubokawiarni, więc spotkanie może zacząć się od kawy i sernika.</li>
          <li><strong>Centrum miasta</strong> — Plac Solny 13, kilka kroków od wrocławskiego Rynku; goście trafią bez mapy.</li>
        </ul>
        <p className="parrot-note">
          Termin, układ sali i szczegóły wieczoru ustalamy indywidualnie —
          zadzwoń, a dopasujemy Parrota do Waszej okazji.
        </p>
      </section>

      <section className="parrot-final">
        <ParrotBird className="parrot-final-bird" />
        <h2>Zarezerwuj Parrota</h2>
        <p>Opowiedz nam o swoim spotkaniu — oddzwonimy z propozycją terminu i szczegółów.</p>
        <div className="parrot-cta">
          <a className="parrot-btn" href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a>
          <Link className="parrot-btn parrot-btn--ghost" href="/rezerwacja">Rezerwacja online</Link>
        </div>
        <p className="parrot-address">{VENUE.address} · <Link href="/">klubokawiarnia Schody</Link></p>
      </section>
    </div>
  );
}
