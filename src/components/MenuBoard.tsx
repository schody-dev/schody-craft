"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { CATEGORIES, type MenuCategory, type MenuItem } from "@/lib/menu";

export default function MenuBoard({ initial, preview = false }: { initial: MenuItem[]; preview?: boolean }) {
  const [items, setItems] = useState(initial);
  const [cat, setCat] = useState<MenuCategory>("autorskie");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("menu");
    if (q && CATEGORIES.some((c) => c.id === q)) setCat(q as MenuCategory);
    fetch("/api/menu").then((r) => r.json()).then((d) => { if (d.items?.length) setItems(d.items); }).catch(() => {});
  }, []);
  const needle = query.trim().toLowerCase();
  const shown = preview
    ? items.filter((i) => i.is_available).slice(0, 3)
    : items.filter((i) => needle
        ? `${i.name} ${i.description}`.toLowerCase().includes(needle)
        : i.category === cat);
  const catLabel = (id: MenuCategory) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
  return (
    <div>
      {!preview && (
        <>
          <div className="field menu-search">
            <label htmlFor="menu-search">Szukaj w karcie</label>
            <input id="menu-search" type="search" value={query} placeholder="np. negroni, kombucha, sernik…"
              onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="tabs" role="group" aria-label="Kategorie menu">
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" className={!needle && cat === c.id ? "btn btn--brass" : "btn btn--ghost"}
                aria-pressed={!needle && cat === c.id}
                onClick={() => { setCat(c.id); setQuery(""); const u = new URL(window.location.href); u.searchParams.set("menu", c.id); history.replaceState(null, "", u); }}>
                {c.label}</button>
            ))}
          </div>
        </>
      )}
      <div className="frame frame--paper menu-card reveal depth-3" data-depth="3">
        {shown.length === 0 && <p>{needle ? "Nic nie pasuje do wyszukiwania — spróbuj innej nazwy." : "Karta jest chwilowo pusta — zapytaj przy barze."}</p>}
        {shown.map((i, idx) => (
          <div key={i.id} className={`menu-item reveal-item ${i.is_available ? "" : "unavailable"}`} style={{ "--i": idx } as CSSProperties}>
            <div><h3>{i.name}</h3>{i.description && <p>{i.description}</p>}
              {needle && <p><em>{catLabel(i.category)}</em></p>}
              {!i.is_available && <p><strong>Chwilowo niedostępne</strong></p>}</div>
            {i.price && <span className="price">{i.price} zł</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
