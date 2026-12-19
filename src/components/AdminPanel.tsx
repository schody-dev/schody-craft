"use client";
import { useCallback, useEffect, useState } from "react";
import { CATEGORIES, type MenuItem } from "@/lib/menu";
import {
  EVENT_MOODS, EVENT_ZONES, WEEKDAY_LABELS, warsawTodayISO, type VenueEvent,
} from "@/lib/events";
import type { Reservation } from "@/lib/store";

export default function AdminPanel() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [items, setItems] = useState<MenuItem[]>([]);
  const [events, setEvents] = useState<VenueEvent[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const [m, ev, r] = await Promise.all([
      fetch("/api/menu"), fetch("/api/events"), fetch("/api/admin/reservations"),
    ]);
    if (r.status === 401) { setAuthed(false); return; }
    setAuthed(true);
    setItems((await m.json()).items || []);
    setEvents((await ev.json()).items || []);
    setReservations((await r.json()).reservations || []);
  }, []);
  useEffect(() => { load(); }, [load]);
  async function login(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pin }) });
    if (r.ok) { setPin(""); load(); } else setMsg((await r.json().catch(() => ({}))).error || "Błąd logowania.");
  }
  async function save() {
    setMsg("Zapisywanie…");
    const r = await fetch("/api/menu", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
    setMsg(r.ok ? "Menu zapisane. Goście widzą nową kartę od razu." : (await r.json().catch(() => ({}))).error || "Błąd zapisu.");
  }
  async function saveEvents() {
    setMsg("Zapisywanie wydarzeń…");
    const r = await fetch("/api/events", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: events }) });
    if (r.ok) {
      setEvents((await r.json()).items || events);
      setMsg("Wydarzenia zapisane. Kalendarz i plakaty pokazują je od razu.");
    } else {
      setMsg((await r.json().catch(() => ({}))).error || "Błąd zapisu wydarzeń.");
    }
  }
  const patch = (id: string, p: Partial<MenuItem>) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, ...p } : x));
  const patchEvent = (id: string, p: Partial<VenueEvent>) =>
    setEvents((xs) => xs.map((x) => x.id === id ? { ...x, ...p } : x));
  if (authed === null) return <p>Ładowanie panelu…</p>;
  if (!authed) return (
    <form onSubmit={login} className="frame frame--walnut" style={{ padding: "36px 26px", maxWidth: 520 }}>
      <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>Panel obsługi</h2>
      <div className="field"><label htmlFor="pin">Hasło admina</label>
        <input id="pin" type="password" autoComplete="current-password" value={pin}
          onChange={(e) => setPin(e.target.value)} required /></div>
      {msg && <p role="alert">{msg}</p>}
      <button className="btn btn--brass" type="submit" style={{ width: "100%" }}>Zaloguj</button>
    </form>
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 26 }}>
        <button className="btn btn--brass" type="button" onClick={save}>Zapisz menu</button>
        <button className="btn btn--ghost" type="button" onClick={() =>
          setItems((xs) => [...xs, { id: crypto.randomUUID(), category: "autorskie", name: "Nowa pozycja", description: "", price: "", is_available: true, sort_order: xs.length + 1 }])}>
          Dodaj pozycję</button>
        <button className="btn btn--ghost" type="button" onClick={async () => {
          await fetch("/api/admin/logout", { method: "POST" }); setAuthed(false);
        }}>Wyloguj</button>
      </div>
      {msg && <p role="status" className="frame alert alert--ok">{msg}</p>}
      <h2 className="scene-title" style={{ fontSize: "2.4rem" }}>Menu</h2>
      {items.map((i) => (
        <div key={i.id} className="admin-item">
          <div className="row">
            <div className="field"><label htmlFor={`n-${i.id}`}>Nazwa</label>
              <input id={`n-${i.id}`} value={i.name} onChange={(e) => patch(i.id, { name: e.target.value })} /></div>
            <div className="field"><label htmlFor={`p-${i.id}`}>Cena (np. 30 albo 20/80)</label>
              <input id={`p-${i.id}`} value={i.price} placeholder="np. 30 albo 20/80"
                onChange={(e) => patch(i.id, { price: e.target.value })} /></div>
            <div className="field"><label htmlFor={`c-${i.id}`}>Kategoria</label>
              <select id={`c-${i.id}`} value={i.category} onChange={(e) => patch(i.id, { category: e.target.value as MenuItem["category"] })}>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select></div>
          </div>
          <div className="field"><label htmlFor={`d-${i.id}`}>Opis</label>
            <input id={`d-${i.id}`} value={i.description} onChange={(e) => patch(i.id, { description: e.target.value })} /></div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <label className="check"><input type="checkbox" checked={i.is_available}
              onChange={(e) => patch(i.id, { is_available: e.target.checked })} /> Dostępna</label>
            <button className="btn btn--ghost btn--small" type="button"
              onClick={() => setItems((xs) => xs.filter((x) => x.id !== i.id))}>Usuń pozycję</button>
          </div>
        </div>
      ))}
      <h2 className="scene-title" style={{ fontSize: "2.4rem", marginTop: 44 }}>Wydarzenia</h2>
      <p className="lead" style={{ marginBottom: 20 }}>
        Wydarzenia tygodniowe powtarzają się co tydzień, jednorazowe mają konkretną datę.
        Po zapisie pojawiają się na plakatach, a te z zaznaczoną opcją także w kalendarzu na stronie głównej.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
        <button className="btn btn--brass" type="button" onClick={saveEvents}>Zapisz wydarzenia</button>
        <button className="btn btn--ghost" type="button" onClick={() =>
          setEvents((xs) => [...xs, {
            id: crypto.randomUUID(), title: "Nowe wydarzenie", detail: "", time: "20:00",
            date: warsawTodayISO(), weekdays: [], mood: "kultura", zone: "sala_glowna", tone: "velvet", showInCalendar: true,
          }])}>
          Dodaj wydarzenie</button>
      </div>
      {events.length === 0 && <p>Brak wydarzeń. Dodaj pierwsze przyciskiem powyżej.</p>}
      {events.map((e) => (
        <div key={e.id} className="admin-item">
          <div className="row">
            <div className="field"><label htmlFor={`et-${e.id}`}>Tytuł</label>
              <input id={`et-${e.id}`} value={e.title}
                onChange={(ev) => patchEvent(e.id, { title: ev.target.value })} /></div>
            <div className="field"><label htmlFor={`ek-${e.id}`}>Rodzaj</label>
              <select id={`ek-${e.id}`} value={e.date ? "dated" : "weekly"}
                onChange={(ev) => patchEvent(e.id, ev.target.value === "dated"
                  ? { date: warsawTodayISO(), weekdays: [] }
                  : { date: "", weekdays: e.weekdays.length ? e.weekdays : [5] })}>
                <option value="weekly">Tygodniowe</option>
                <option value="dated">Jednorazowe (data)</option>
              </select></div>
            <div className="field"><label htmlFor={`eh-${e.id}`}>Godzina</label>
              <input id={`eh-${e.id}`} type="time" value={e.time}
                onChange={(ev) => patchEvent(e.id, { time: ev.target.value })} /></div>
          </div>
          {e.date ? (
            <div className="field"><label htmlFor={`ed-${e.id}`}>Data wydarzenia</label>
              <input id={`ed-${e.id}`} type="date" value={e.date}
                onChange={(ev) => patchEvent(e.id, { date: ev.target.value })} /></div>
          ) : (
            <fieldset className="admin-weekdays">
              <legend>Dni tygodnia</legend>
              {WEEKDAY_LABELS.map((label, i) => (
                <label key={label} className="check">
                  <input type="checkbox" checked={e.weekdays.includes(i + 1)}
                    onChange={(ev) => patchEvent(e.id, {
                      weekdays: ev.target.checked
                        ? [...e.weekdays, i + 1].sort()
                        : e.weekdays.filter((d) => d !== i + 1),
                    })} />
                  {label}
                </label>
              ))}
            </fieldset>
          )}
          <div className="field"><label htmlFor={`eo-${e.id}`}>Opis</label>
            <textarea id={`eo-${e.id}`} value={e.detail}
              onChange={(ev) => patchEvent(e.id, { detail: ev.target.value })} /></div>
          <div className="row">
            <div className="field"><label htmlFor={`em-${e.id}`}>Klimat (rezerwacja)</label>
              <select id={`em-${e.id}`} value={e.mood}
                onChange={(ev) => patchEvent(e.id, { mood: ev.target.value })}>
                {EVENT_MOODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
                {!EVENT_MOODS.some((m) => m.id === e.mood) && <option value={e.mood}>{e.mood}</option>}
              </select></div>
            <div className="field"><label htmlFor={`ez-${e.id}`}>Strefa (rezerwacja)</label>
              <select id={`ez-${e.id}`} value={e.zone}
                onChange={(ev) => patchEvent(e.id, { zone: ev.target.value })}>
                {EVENT_ZONES.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
              </select></div>
            <div className="field"><label htmlFor={`ec-${e.id}`}>Kolor plakatu</label>
              <select id={`ec-${e.id}`} value={e.tone}
                onChange={(ev) => patchEvent(e.id, { tone: ev.target.value as VenueEvent["tone"] })}>
                <option value="velvet">Błękitny</option>
                <option value="bordeaux">Koralowy</option>
                <option value="walnut">Ciemny</option>
              </select></div>
          </div>
          <label className="check">
            <input type="checkbox" checked={e.showInCalendar !== false}
              onChange={(ev) => patchEvent(e.id, { showInCalendar: ev.target.checked })} />
            Pokazuj w kalendarzu na stronie głównej
          </label>
          <button className="btn btn--ghost btn--small" type="button"
            onClick={() => setEvents((xs) => xs.filter((x) => x.id !== e.id))}>Usuń wydarzenie</button>
        </div>
      ))}
      <h2 className="scene-title" style={{ fontSize: "2.4rem", marginTop: 44 }}>Rezerwacje</h2>
      {reservations.length === 0 && <p>Brak rezerwacji z formularza.</p>}
      {reservations.map((r) => (
        <div key={r.id} className="admin-item">
          <strong>{r.date} {r.time}</strong> — {r.name}, gości: {r.guests}, strefa: {r.zone}
          <br /><a href={`tel:${r.phone.replace(/\s/g, "")}`}>{r.phone}</a>
          {r.email && <> · {r.email}</>}{r.note && <><br />{r.note}</>}
        </div>
      ))}
    </div>
  );
}
