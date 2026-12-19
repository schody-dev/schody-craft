"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { CATEGORIES, type MenuCategory, type MenuItem } from "@/lib/menu";

const fmt = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 });
export default function MenuBoard({ initial, preview = false }: { initial: MenuItem[]; preview?: boolean }) {
  const [items, setItems] = useState(initial);
  const [cat, setCat] = useState<MenuCategory>("kawa_ciasta");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("menu");
    if (q && CATEGORIES.some((c) => c.id === q)) setCat(q as MenuCategory);
    fetch("/api/menu").then((r) => r.json()).then((d) => { if (d.items?.length) setItems(d.items); }).catch(() => {});
  }, []);
  const shown = (preview ? items.filter((i) => i.is_available).slice(0, 3)
    : items.filter((i) => i.category === cat));
  return (
    <div>
      {!preview && (
        <div className="tabs" role="group" aria-label="Kategorie menu">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className={cat === c.id ? "btn btn--brass" : "btn btn--ghost"}
              aria-pressed={cat === c.id}
              onClick={() => { setCat(c.id); const u = new URL(window.location.href); u.searchParams.set("menu", c.id); history.replaceState(null, "", u); }}>
              {c.label}</button>
          ))}
        </div>
      )}
      <div className="frame frame--paper menu-card reveal depth-3" data-depth="3">
        {shown.length === 0 && <p>Karta jest chwilowo pusta — zapytaj przy barze.</p>}
        {shown.map((i, idx) => (
          <div key={i.id} className={`menu-item reveal-item ${i.is_available ? "" : "unavailable"}`} style={{ "--i": idx } as CSSProperties}>
            <div><h3>{i.name}</h3>{i.description && <p>{i.description}</p>}
              {!i.is_available && <p><strong>Chwilowo niedostępne</strong></p>}</div>
            <span className="price">{fmt.format(i.price_pln)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
