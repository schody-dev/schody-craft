export type MenuCategory = "kawa_ciasta" | "koktajle_bar" | "przekaski";
export type MenuItem = {
  id: string; category: MenuCategory; name: string; description: string;
  price_pln: number; is_available: boolean; sort_order: number;
};
export const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "kawa_ciasta", label: "Kawa i ciasta" },
  { id: "koktajle_bar", label: "Koktajle i bar" },
  { id: "przekaski", label: "Przekąski" },
];
export const SEED_MENU: MenuItem[] = [
  { id: "espresso", category: "kawa_ciasta", name: "Espresso / Double", description: "Intensywne ziarna speciality, podawane ze szklanką wody.", price_pln: 11, is_available: true, sort_order: 1 },
  { id: "flat-white", category: "kawa_ciasta", name: "Flat White / Cappuccino", description: "Aksamitna mleczna pianka na podwójnym espresso.", price_pln: 16, is_available: true, sort_order: 2 },
  { id: "ciasto", category: "kawa_ciasta", name: "Ciepłe Ciasto Czekoladowe", description: "Wilgotne ciasto czekoladowe z chrupiącą skórką — idealne przy stoliku.", price_pln: 22, is_available: true, sort_order: 3 },
  { id: "spritz", category: "koktajle_bar", name: "Schody Spritz / Negroni", description: "Klasyki i autorskie drinki podawane przy pustakowym barze.", price_pln: 29, is_available: true, sort_order: 4 },
  { id: "house-tonic", category: "koktajle_bar", name: "Weekend House Tonic", description: "Orzeźwiający drink na piątkowe i sobotnie sety DJ-skie.", price_pln: 31, is_available: true, sort_order: 5 },
  { id: "deska", category: "przekaski", name: "Deska do Quizu / Ekipy", description: "Chrupiące przekąski do dzielenia podczas pub quizu lub impro.", price_pln: 38, is_available: true, sort_order: 6 },
];
export function validateMenu(items: unknown): MenuItem[] | null {
  if (!Array.isArray(items) || items.length > 200) return null;
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const out: MenuItem[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== "object") return null;
    const r = raw as Record<string, unknown>;
    const name = String(r.name ?? "").trim().slice(0, 120);
    const description = String(r.description ?? "").trim().slice(0, 500);
    const price = Number(r.price_pln);
    if (!name || !cats.has(r.category as MenuCategory) || !Number.isFinite(price) || price < 0 || price > 10000) return null;
    out.push({
      id: String(r.id ?? crypto.randomUUID()).slice(0, 80),
      category: r.category as MenuCategory, name, description,
      price_pln: Math.round(price * 100) / 100,
      is_available: r.is_available !== false,
      sort_order: Number(r.sort_order) || out.length + 1,
    });
  }
  return out.sort((a, b) => a.sort_order - b.sort_order);
}
