"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { VENUE, happyHoursState, seasonalBanner } from "@/lib/venue";
import SchodyLogo from "@/components/SchodyLogo";

const LINKS = [
  { href: "/", label: "Start" }, { href: "/wydarzenia", label: "Wydarzenia" },
  { href: "/menu", label: "Menu" }, { href: "/rezerwacja", label: "Rezerwacja" },
  { href: "/kontakt", label: "Kontakt" },
];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [happy, setHappy] = useState<"off" | "today" | "live">("off");
  useEffect(() => {
    const tick = () => setHappy(happyHoursState());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const seasonal = seasonalBanner();
  if (path === "/parrot") {
    return (<><a className="skip" href="#tresc">Przejdź do treści</a><main id="tresc">{children}</main></>);
  }
  return (
    <>
      <a className="skip" href="#tresc">Przejdź do treści</a>
      {/* Jeden komunikat czasowy naraz (PFD R0): święta > Happy Hours live > Sylwester > Happy Hours dziś. */}
      {seasonal === "christmas" ? (
        <div className="nye">{VENUE.christmas.label}. {VENUE.christmas.detail}</div>
      ) : happy === "live" ? null : seasonal === "nye" ? (
        <div className="nye">{VENUE.nye.label}. {VENUE.nye.detail}{" "}
          <a href={VENUE.phoneHref}>Rezerwacje: {VENUE.phoneDisplay}</a></div>
      ) : null}
      {happy !== "off" && (seasonal === null || happy === "live") && seasonal !== "christmas" && (
        <div className={`happy-bar${happy === "live" ? " happy-bar--live" : ""}`} role="status">
          {happy === "live"
            ? <><strong>Happy Hours −50% trwa teraz</strong> · dziś do 21:00 · <Link href="/menu">zobacz kartę</Link></>
            : <><strong>Happy Hours −50%</strong> · dziś 18:00–21:00 · <Link href="/menu">zobacz kartę</Link></>}
        </div>
      )}
      <header className="site">
        <nav className="nav" aria-label="Główna">
          <Link className="logo" href="/" aria-label="Schody — strona główna"><SchodyLogo /></Link>
          <div className="nav-links">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
            ))}
          </div>
          <a className="btn btn--brass btn--small" href={VENUE.phoneHref}>
            <Phone size={18} aria-hidden /> {VENUE.phoneDisplay}</a>
        </nav>
      </header>
      <main id="tresc">{children}</main>
      <footer className="site">
        <div className="foot">
          <div><h2>Schody</h2><p>{VENUE.address}</p>
            <p><a href={VENUE.phoneHref}>{VENUE.phoneDisplay}</a></p></div>
          <div><h2>Godziny</h2>{VENUE.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}</div>
          <div><h2>Sceny</h2>{LINKS.slice(1).map((l) => <p key={l.href}><Link href={l.href}>{l.label}</Link></p>)}
            <p><Link href="/admin">Panel obsługi</Link></p></div>
        </div>
      </footer>
    </>
  );
}
