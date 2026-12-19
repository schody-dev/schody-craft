import type { Metadata } from "next";
import Link from "next/link";
import MenuBoard from "@/components/MenuBoard";
import { readMenu } from "@/lib/store";
import { SHELF_PHOTO } from "@/lib/photos";
import SceneFX from "@/components/SceneFX";
export const metadata: Metadata = { title: "Menu" };
export const dynamic = "force-dynamic";
export default async function Page() {
  const menu = await readMenu();
  return (
    <section className="scene wrap">
      <SceneFX word="KARTA" tone="coral" />
      <div className="letterbox" aria-hidden />
      <div className="split">
        <div>
          <h1 className="scene-title">Karta <em>lokalu</em></h1>
          <p className="lead">Pełna karta lokalu — autorskie koktajle, klasyki i wersje 0%,
            mocktaile, piwo, wino, ciasta z witryny i rzeczy na wynos. Ceny w złotych.</p>
          <MenuBoard initial={menu} />
          <p style={{ marginTop: 26 }}><Link className="btn btn--brass" href="/rezerwacja">Zarezerwuj stolik i spróbuj na miejscu</Link></p>
        </div>
        <div className="frame frame--photo photo-tall parallax reveal reveal--clip depth-3" data-depth="3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SHELF_PHOTO} alt="Półka barowa Schodów z piwami rzemieślniczymi i cydrem" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
