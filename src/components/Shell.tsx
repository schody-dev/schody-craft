"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { VENUE, nyeVisible } from "@/lib/venue";

const LINKS = [
  { href: "/", label: "Start" }, { href: "/wydarzenia", label: "Wydarzenia" },
  { href: "/menu", label: "Menu" }, { href: "/rezerwacja", label: "Rezerwacja" },
  { href: "/kontakt", label: "Kontakt" },
];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <>
      <a className="skip" href="#tresc">Przejdź do treści</a>
      {nyeVisible() && (
        <div className="nye">{VENUE.nye.label}. {VENUE.nye.detail}{" "}
          <a href={VENUE.phoneHref}>Rezerwacje: {VENUE.phoneDisplay}</a></div>
      )}
      <header className="site">
        <nav className="nav" aria-label="Główna">
          <Link className="logo" href="/">SCHODY<em>.</em></Link>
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
