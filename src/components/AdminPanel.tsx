"use client";
import { useCallback, useEffect, useState } from "react";
import { CATEGORIES, type MenuItem } from "@/lib/menu";
import type { Reservation } from "@/lib/store";

export default function AdminPanel() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [items, setItems] = useState<MenuItem[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const [m, r] = await Promise.all([fetch("/api/menu"), fetch("/api/admin/reservations")]);
    if (r.status === 401) { setAuthed(false); return; }
    setAuthed(true);
    setItems((await m.json()).items || []);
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
  const patch = (id: string, p: Partial<MenuItem>) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, ...p } : x));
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
          setItems((xs) => [...xs, { id: crypto.randomUUID(), category: "kawa_ciasta", name: "Nowa pozycja", description: "", price_pln: 0, is_available: true, sort_order: xs.length + 1 }])}>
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
            <div className="field"><label htmlFor={`p-${i.id}`}>Cena (zł)</label>
              <input id={`p-${i.id}`} type="number" inputMode="decimal" min={0} step="0.5" value={i.price_pln}
                onChange={(e) => patch(i.id, { price_pln: Number(e.target.value) })} /></div>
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
