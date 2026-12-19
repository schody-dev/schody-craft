import type { Metadata } from "next";
import Link from "next/link";
import MenuBoard from "@/components/MenuBoard";
import { readMenu } from "@/lib/store";
import { MENU_PHOTO } from "@/lib/photos";
export const metadata: Metadata = { title: "Menu" };
export const dynamic = "force-dynamic";
export default async function Page() {
  const menu = await readMenu();
  return (
    <section className="scene wrap">
      <div className="letterbox" aria-hidden />
      <div className="split">
        <div>
          <h1 className="scene-title">Karta <em>lokalu</em></h1>
          <p className="lead">Wybrane pozycje z karty. Pełna oferta, w tym mocktaile 0%
            i autorskie koktajle, czeka przy barze.</p>
          <MenuBoard initial={menu} />
          <p style={{ marginTop: 26 }}><Link className="btn btn--brass" href="/rezerwacja">Zarezerwuj stolik i spróbuj na miejscu</Link></p>
        </div>
        <div className="frame frame--photo photo-tall parallax reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MENU_PHOTO} alt="Espresso podawane w Schodach" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
