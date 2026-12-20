"use client";
import { useEffect, useRef, useState } from "react";
import { VENUE, isClosedDate } from "@/lib/venue";

const ZONES = [
  { id: "sala_glowna", label: "Sala główna" }, { id: "antresola_schody", label: "Antresola / schody" },
  { id: "loza_sofy", label: "Loża / sofy" }, { id: "parkiet_house", label: "Parkiet house" },
  { id: "parrot", label: "Sala Parrot" },
];
export default function ReservationForm() {
  const [form, setForm] = useState({ date: "", time: "19:00", guests: 2, zone: "sala_glowna", mood: "", name: "", phone: "", email: "", note: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "fallback">("idle");
  const [message, setMessage] = useState("");
  const alertRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setForm((f) => ({
      ...f,
      date: /^\d{4}-\d{2}-\d{2}$/.test(q.get("data") || "") ? q.get("data")! : f.date,
      zone: ZONES.some((z) => z.id === q.get("strefa")) ? q.get("strefa")! : f.zone,
      mood: (q.get("klimat") || "").slice(0, 60),
    }));
  }, []);
  const set = (k: string, v: string | number) => setForm((f) => ({ ...f, [k]: v }));
  const isNye = form.date === VENUE.nye.date;
  const isClosed = isClosedDate(form.date);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (isNye || isClosed) return;
    setState("sending"); setMessage("");
    try {
      const r = await fetch("/api/reservations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) { setState("ok"); setMessage(`Rezerwacja przyjęta na ${form.date}, ${form.time}. Oddzwonimy z potwierdzeniem — jeśli rezerwacja jest na dziś albo sprawa jest pilna, zadzwoń: ${VENUE.phoneDisplay}.`); }
      else if (d.fallback) { setState("fallback"); setMessage("Zapis online jest chwilowo niedostępny. Wyślij gotową wiadomość SMS albo zadzwoń."); }
      else { setState("error"); setMessage(d.error || "Coś poszło nie tak. Zadzwoń: 512 599 169."); }
    } catch { setState("fallback"); setMessage("Brak połączenia. Wyślij gotową wiadomość SMS albo zadzwoń."); }
    requestAnimationFrame(() => alertRef.current?.focus());
  }
  const smsBody = encodeURIComponent(`Rezerwacja Schody: ${form.name}, ${form.date} ${form.time}, gości: ${form.guests}, strefa: ${ZONES.find((z) => z.id === form.zone)?.label}. Tel: ${form.phone}`);
  return (
    <form onSubmit={submit} noValidate>
      <div className="field"><label htmlFor="r-date">Data</label>
        <input id="r-date" type="date" required value={form.date} onChange={(e) => set("date", e.target.value)} /></div>
      {isClosed && <div className="frame frame--bordeaux alert" role="alert">
        24–25.12 lokal jest zamknięty na święta. Zapraszamy od 26.12 — <a href={VENUE.phoneHref}>zadzwoń: {VENUE.phoneDisplay}</a>.</div>}
      {isNye && <div className="frame frame--bordeaux alert" role="alert">
        31.12 to biletowany wieczór sylwestrowy z Odra Vice (bilety od 60 zł, toast o północy).
        Zwykłe rezerwacje nie obowiązują — <a href={VENUE.phoneHref}>zadzwoń: {VENUE.phoneDisplay}</a>.</div>}
      <div className="field"><label htmlFor="r-time">Godzina</label>
        <input id="r-time" type="time" required value={form.time} onChange={(e) => set("time", e.target.value)} /></div>
      <div className="field"><span id="zone-label" style={{ fontWeight: 700, display: "block", marginBottom: 8 }}>Strefa</span>
        <div className="zone-grid" role="group" aria-labelledby="zone-label">
          {ZONES.map((z) => (
            <button key={z.id} type="button" className="zone-btn" aria-pressed={form.zone === z.id}
              onClick={() => set("zone", z.id)}>{z.label}</button>
          ))}
        </div></div>
      <div className="field"><label htmlFor="r-guests">Liczba gości</label>
        <input id="r-guests" type="number" inputMode="numeric" min={1} max={50} required
          value={form.guests} onChange={(e) => set("guests", Number(e.target.value))} /></div>
      <h2 style={{ fontSize: "1.8rem", margin: "30px 0 16px" }}>Dane kontaktowe</h2>
      <div className="field"><label htmlFor="r-name">Imię</label>
        <input id="r-name" autoComplete="name" required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="np. Anna" /></div>
      <div className="field"><label htmlFor="r-phone">Telefon</label>
        <input id="r-phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone}
          onChange={(e) => set("phone", e.target.value)} placeholder="512 599 169" /></div>
      <div className="field"><label htmlFor="r-email">E-mail (opcjonalnie)</label>
        <input id="r-email" type="email" autoComplete="email" spellCheck={false} value={form.email}
          onChange={(e) => set("email", e.target.value)} placeholder="anna@przyklad.pl" /></div>
      <div className="field"><label htmlFor="r-note">Uwagi (opcjonalnie)</label>
        <textarea id="r-note" value={form.note} onChange={(e) => set("note", e.target.value)}
          placeholder="np. stolik przy oknie, urodziny…" /></div>
      <div className="honeypot" aria-hidden="true"><label>Strona<input tabIndex={-1} autoComplete="off"
        value={form.website} onChange={(e) => set("website", e.target.value)} /></label></div>
      {message && <div ref={alertRef} tabIndex={-1} role={state === "ok" ? "status" : "alert"}
        className={`frame alert ${state === "ok" ? "alert--ok" : "alert--error"}`}>{message}
        {state === "fallback" && <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn btn--brass" href={`${VENUE.smsHref}?&body=${smsBody}`}>Wyślij SMS</a>
          <a className="btn btn--ghost" href={VENUE.phoneHref}>Zadzwoń</a></p>}
      </div>}
      <button className="btn btn--brass" type="submit" disabled={state === "sending" || isNye || isClosed} style={{ width: "100%" }}>
        {state === "sending" ? "Wysyłanie…" : "Potwierdź rezerwację"}</button>
      <p style={{ color: "var(--cream-dim)" }}>Bez przedpłaty. Potwierdzamy telefonicznie; przy większej ekipie zadzwoń: {VENUE.phoneDisplay}.</p>
    </form>
  );
}
