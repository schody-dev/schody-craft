export const MENU_SEED_VERSION = 2;
export type MenuCategory = "autorskie" | "klasyki" | "klasyki_0" | "mocktaile" | "zestawy" | "wino" | "piwo" | "shoty_likiery" | "softy" | "ciasta" | "na_wynos";
export type MenuItem = {
  id: string; category: MenuCategory; name: string; description: string;
  price: string; is_available: boolean; sort_order: number;
};
export const CATEGORIES: { id: MenuCategory; label: string }[] = [{"id": "autorskie", "label": "Autorskie"}, {"id": "klasyki", "label": "Klasyki"}, {"id": "klasyki_0", "label": "Klasyki 0%"}, {"id": "mocktaile", "label": "Mocktaile autorskie"}, {"id": "zestawy", "label": "Zestawy"}, {"id": "wino", "label": "Wino"}, {"id": "piwo", "label": "Piwo"}, {"id": "shoty_likiery", "label": "Shoty i likiery"}, {"id": "softy", "label": "Softy"}, {"id": "ciasta", "label": "Ciasta"}, {"id": "na_wynos", "label": "Na wynos"}];
export const SEED_MENU: MenuItem[] = [
 {
  "id": "golden-sour",
  "category": "autorskie",
  "name": "Golden Sour",
  "description": "rum, miód, białko, rokitnik, tymianek",
  "price": "30",
  "is_available": true,
  "sort_order": 1
 },
 {
  "id": "imbirowy-spritz",
  "category": "autorskie",
  "name": "Imbirowy Spritz",
  "description": "aperitiv, bitters, domowy syrop imbirowy, prosecco",
  "price": "30",
  "is_available": true,
  "sort_order": 2
 },
 {
  "id": "after-eight",
  "category": "autorskie",
  "name": "After Eight",
  "description": "espresso, Bottega Gianduia, wódka, mięta",
  "price": "30",
  "is_available": true,
  "sort_order": 3
 },
 {
  "id": "cinnamon-roll-na-ciepo",
  "category": "autorskie",
  "name": "Cinnamon Roll na ciepło",
  "description": "Fireball, sok jabłkowy, cytryna, triple sec, cynamon",
  "price": "30",
  "is_available": true,
  "sort_order": 4
 },
 {
  "id": "cherry-bambi-na-ciepo",
  "category": "autorskie",
  "name": "Cherry Bambi na ciepło",
  "description": "wiśnia, Jägermeister, domowy syrop malinowy",
  "price": "30",
  "is_available": true,
  "sort_order": 5
 },
 {
  "id": "pear-spice-na-ciepo-0",
  "category": "autorskie",
  "name": "Pear & Spice na ciepło 0%",
  "description": "sok gruszkowy, rozmaryn, cytryna, goździk, cynamon",
  "price": "30",
  "is_available": true,
  "sort_order": 6
 },
 {
  "id": "old-cuban",
  "category": "klasyki",
  "name": "Old Cuban",
  "description": "rum, prosecco, mięta, limonka, bitters",
  "price": "33",
  "is_available": true,
  "sort_order": 7
 },
 {
  "id": "old-fashioned",
  "category": "klasyki",
  "name": "Old Fashioned",
  "description": "bourbon, bitters, syrop cukrowy",
  "price": "33",
  "is_available": true,
  "sort_order": 8
 },
 {
  "id": "negroni",
  "category": "klasyki",
  "name": "Negroni",
  "description": "gin, bitters, vermouth",
  "price": "33",
  "is_available": true,
  "sort_order": 9
 },
 {
  "id": "clover-club",
  "category": "klasyki",
  "name": "Clover Club",
  "description": "gin, vermouth, malina, białko, cytryna",
  "price": "33",
  "is_available": true,
  "sort_order": 10
 },
 {
  "id": "pornstar-martini",
  "category": "klasyki",
  "name": "Pornstar Martini",
  "description": "wódka, marakuja, prosecco, bitters wanilia",
  "price": "32",
  "is_available": true,
  "sort_order": 11
 },
 {
  "id": "moscow-mule",
  "category": "klasyki",
  "name": "Moscow Mule",
  "description": "rum, piwo imbirowe, limonka",
  "price": "30",
  "is_available": true,
  "sort_order": 12
 },
 {
  "id": "aperol-spritz",
  "category": "klasyki",
  "name": "Aperol Spritz",
  "description": "aperol, prosecco, soda, pomarańcza",
  "price": "30",
  "is_available": true,
  "sort_order": 13
 },
 {
  "id": "gold-margarita",
  "category": "klasyki",
  "name": "Gold Margarita",
  "description": "tequila złota, miód, cytryna, triple sec",
  "price": "30",
  "is_available": true,
  "sort_order": 14
 },
 {
  "id": "manhattan",
  "category": "klasyki",
  "name": "Manhattan",
  "description": "bourbon, vermouth, bitters",
  "price": "35",
  "is_available": true,
  "sort_order": 15
 },
 {
  "id": "paper-plane",
  "category": "klasyki",
  "name": "Paper Plane",
  "description": "bourbon, amaro, aperitiv, cytryna",
  "price": "33",
  "is_available": true,
  "sort_order": 16
 },
 {
  "id": "french-martini",
  "category": "klasyki",
  "name": "French Martini",
  "description": "Bacardi Razz, vermouth, ananas, malina",
  "price": "30",
  "is_available": true,
  "sort_order": 17
 },
 {
  "id": "penicillin",
  "category": "klasyki",
  "name": "Penicillin",
  "description": "Famous Grouse Smoky Black, Ardbeg 10, imbir, miód",
  "price": "33",
  "is_available": true,
  "sort_order": 18
 },
 {
  "id": "darker-n-stormy",
  "category": "klasyki_0",
  "name": "Darker'n'Stormy",
  "description": "rum 0%, limonka, ginger beer",
  "price": "26",
  "is_available": true,
  "sort_order": 19
 },
 {
  "id": "martini-vibrante-floreale-tonic",
  "category": "klasyki_0",
  "name": "Martini Vibrante / Floreale & Tonic",
  "description": "",
  "price": "25",
  "is_available": true,
  "sort_order": 20
 },
 {
  "id": "hugo-virgin",
  "category": "klasyki_0",
  "name": "Hugo Virgin",
  "description": "czarny bez, limonka, prosecco 0%, soda",
  "price": "25",
  "is_available": true,
  "sort_order": 21
 },
 {
  "id": "cuba-libre-virgin",
  "category": "klasyki_0",
  "name": "Cuba Libre Virgin",
  "description": "rum 0%, limonka, Pepsi",
  "price": "25",
  "is_available": true,
  "sort_order": 22
 },
 {
  "id": "gruszka-i-pietruszka",
  "category": "mocktaile",
  "name": "Gruszka i Pietruszka",
  "description": "gruszka, limonka, czarny bez, prosecco 0%",
  "price": "26",
  "is_available": true,
  "sort_order": 23
 },
 {
  "id": "virgin-golden-sour",
  "category": "mocktaile",
  "name": "Virgin Golden Sour",
  "description": "rum 0%, miód, białko, rokitnik, tymianek",
  "price": "26",
  "is_available": true,
  "sort_order": 24
 },
 {
  "id": "lavender",
  "category": "mocktaile",
  "name": "Lavender",
  "description": "napar lawendowy, domowy syrop truskawkowy, cytryna, tonic",
  "price": "20",
  "is_available": true,
  "sort_order": 25
 },
 {
  "id": "rose-marry",
  "category": "mocktaile",
  "name": "Rose-Marry",
  "description": "gin 0%, limonka, woda różana, rozmaryn",
  "price": "23",
  "is_available": true,
  "sort_order": 26
 },
 {
  "id": "blue-haze",
  "category": "mocktaile",
  "name": "Blue Haze",
  "description": "napar konopny, gin 0%, gruszka, limonka, klitoria ternateńska",
  "price": "24",
  "is_available": true,
  "sort_order": 27
 },
 {
  "id": "sakura-punch",
  "category": "mocktaile",
  "name": "Sakura Punch",
  "description": "espresso, cherry blossom tonic, róża",
  "price": "22",
  "is_available": true,
  "sort_order": 28
 },
 {
  "id": "wodka-nemiroff-delicate",
  "category": "zestawy",
  "name": "Wódka Nemiroff Delicate",
  "description": "0,5/0,7 + dzbanek soft",
  "price": "120/180",
  "is_available": true,
  "sort_order": 29
 },
 {
  "id": "rum-bacardi",
  "category": "zestawy",
  "name": "Rum Bacardi",
  "description": "Carta Blanca / Carta Oro / Negra + dzbanek soft",
  "price": "160",
  "is_available": true,
  "sort_order": 30
 },
 {
  "id": "whiskey-bushmills-black-bush",
  "category": "zestawy",
  "name": "Whiskey Bushmills Black Bush",
  "description": "0,7 + dzbanek soft",
  "price": "180",
  "is_available": true,
  "sort_order": 31
 },
 {
  "id": "prosecco",
  "category": "wino",
  "name": "Prosecco",
  "description": "kieliszek / butelka",
  "price": "20/80",
  "is_available": true,
  "sort_order": 32
 },
 {
  "id": "porto-cruz-tawny",
  "category": "wino",
  "name": "Porto Cruz Tawny",
  "description": "kieliszek / butelka",
  "price": "24/140",
  "is_available": true,
  "sort_order": 33
 },
 {
  "id": "lindeman-s-cabernet-sauvignon-shiraz",
  "category": "wino",
  "name": "Lindeman's Cabernet Sauvignon/Shiraz",
  "description": "kieliszek / butelka",
  "price": "18/80",
  "is_available": true,
  "sort_order": 34
 },
 {
  "id": "lindeman-s-chardonnay",
  "category": "wino",
  "name": "Lindeman's Chardonnay",
  "description": "kieliszek / butelka",
  "price": "18/80",
  "is_available": true,
  "sort_order": 35
 },
 {
  "id": "kozel-lezak-4-6",
  "category": "piwo",
  "name": "Kozel Ležák 4,6%",
  "description": "beczkowe 0,3/0,5",
  "price": "14/16",
  "is_available": true,
  "sort_order": 36
 },
 {
  "id": "ksiazece-zote-pszeniczne-4-9",
  "category": "piwo",
  "name": "Książęce Złote Pszeniczne 4,9%",
  "description": "beczkowe 0,3/0,5",
  "price": "15/17",
  "is_available": true,
  "sort_order": 37
 },
 {
  "id": "ksiazece-ipa-5-4",
  "category": "piwo",
  "name": "Książęce IPA 5,4%",
  "description": "beczkowe 0,3/0,5",
  "price": "15/17",
  "is_available": true,
  "sort_order": 38
 },
 {
  "id": "piwo-butelkowe",
  "category": "piwo",
  "name": "Piwo butelkowe",
  "description": "Książęce miodowy lager / cherry ale / wiedeński lager / ciemne łagodne",
  "price": "17",
  "is_available": true,
  "sort_order": 39
 },
 {
  "id": "piwo-smakowe",
  "category": "piwo",
  "name": "Piwo smakowe",
  "description": "Lech Lime Mint / Lech Elderflower Lemon / Lech Cherry Plum",
  "price": "17",
  "is_available": true,
  "sort_order": 40
 },
 {
  "id": "piwo-bezalkoholowe",
  "category": "piwo",
  "name": "Piwo bezalkoholowe",
  "description": "Lech Free Lager / Lech Lime Mint / Lech Elderflower Lemon, Książęce Złote Pszeniczne 0,0% / Książęce IPA 0,0%, Kozel 0,0%",
  "price": "17",
  "is_available": true,
  "sort_order": 41
 },
 {
  "id": "piwo-rzemieslnicze",
  "category": "piwo",
  "name": "Piwo rzemieślnicze",
  "description": "zapytaj obsługę o wybór",
  "price": "22",
  "is_available": true,
  "sort_order": 42
 },
 {
  "id": "promo-shot",
  "category": "shoty_likiery",
  "name": "Promo Shot",
  "description": "czarny bez / szarlotka / przepalanka / wiśnia",
  "price": "10",
  "is_available": true,
  "sort_order": 43
 },
 {
  "id": "giona-citroneta",
  "category": "shoty_likiery",
  "name": "Giona Citroneta",
  "description": "regionalny likier premium",
  "price": "16",
  "is_available": true,
  "sort_order": 44
 },
 {
  "id": "giona-cherrino",
  "category": "shoty_likiery",
  "name": "Giona Cherrino",
  "description": "regionalny likier premium",
  "price": "16",
  "is_available": true,
  "sort_order": 45
 },
 {
  "id": "giona-licelli",
  "category": "shoty_likiery",
  "name": "Giona Licelli",
  "description": "regionalny likier premium",
  "price": "16",
  "is_available": true,
  "sort_order": 46
 },
 {
  "id": "woda-gaz-niegaz",
  "category": "softy",
  "name": "Woda gaz/niegaz",
  "description": "",
  "price": "10",
  "is_available": true,
  "sort_order": 47
 },
 {
  "id": "pepsi-pepsi-max-7-up-mirinda-tonic-thomas-henry",
  "category": "softy",
  "name": "Pepsi / Pepsi Max / 7 Up / Mirinda / Tonic Thomas Henry",
  "description": "",
  "price": "10",
  "is_available": true,
  "sort_order": 48
 },
 {
  "id": "sok-owocowy",
  "category": "softy",
  "name": "Sok owocowy",
  "description": "",
  "price": "9",
  "is_available": true,
  "sort_order": 49
 },
 {
  "id": "kombucha-soda",
  "category": "softy",
  "name": "Kombucha / Soda",
  "description": "",
  "price": "15/10",
  "is_available": true,
  "sort_order": 50
 },
 {
  "id": "dzbanek-wody",
  "category": "softy",
  "name": "Dzbanek wody",
  "description": "",
  "price": "20",
  "is_available": true,
  "sort_order": 51
 },
 {
  "id": "dzbanek-soku-napojow-gaz",
  "category": "softy",
  "name": "Dzbanek soku / napojów gaz",
  "description": "",
  "price": "35",
  "is_available": true,
  "sort_order": 52
 },
 {
  "id": "sernik-baskijski",
  "category": "ciasta",
  "name": "Sernik Baskijski",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 53
 },
 {
  "id": "sernik-z-musem-pierniczkowym",
  "category": "ciasta",
  "name": "Sernik z musem pierniczkowym",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 54
 },
 {
  "id": "brownie-z-solonym-karmelem-i-kremem-mascarpone",
  "category": "ciasta",
  "name": "Brownie z solonym karmelem i kremem mascarpone",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 55
 },
 {
  "id": "brownie-z-kremem-mascarpone-i-malinami",
  "category": "ciasta",
  "name": "Brownie z kremem mascarpone i malinami",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 56
 },
 {
  "id": "tarta-cytrynowa-z-beza-woska",
  "category": "ciasta",
  "name": "Tarta cytrynowa z bezą włoską",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 57
 },
 {
  "id": "sernik-smietankowy-z-owocami",
  "category": "ciasta",
  "name": "Sernik śmietankowy z owocami",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 58
 },
 {
  "id": "piernik",
  "category": "ciasta",
  "name": "Piernik",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 59
 },
 {
  "id": "snickers",
  "category": "ciasta",
  "name": "Snickers",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 60
 },
 {
  "id": "tort-marchewkowy",
  "category": "ciasta",
  "name": "Tort marchewkowy",
  "description": "porcja z witryny",
  "price": "20",
  "is_available": true,
  "sort_order": 61
 },
 {
  "id": "kawa-ziarnista-maa-czarna-brazylia-patrocinio",
  "category": "na_wynos",
  "name": "Kawa ziarnista Mała Czarna — Brazylia Patrocinio",
  "description": "100% arabica 83 SCA, orzech laskowy, syrop klonowy, migdały; mała/duża paczka",
  "price": "55/170",
  "is_available": true,
  "sort_order": 62
 },
 {
  "id": "kawa-ziarnista-runty-roaster-honduras-la-valentina",
  "category": "na_wynos",
  "name": "Kawa ziarnista Runty Roaster — Honduras La Valentina",
  "description": "",
  "price": "65",
  "is_available": true,
  "sort_order": 63
 },
 {
  "id": "kawa-ziarnista-runty-roaster-runty-elf",
  "category": "na_wynos",
  "name": "Kawa ziarnista Runty Roaster — Runty Elf",
  "description": "edycja świąteczna",
  "price": "65",
  "is_available": true,
  "sort_order": 64
 },
 {
  "id": "herbata-moomin-teministeriet-mama-quince",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Mama Quince",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 65
 },
 {
  "id": "herbata-moomin-teministeriet-papa-grey",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Papa Grey",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 66
 },
 {
  "id": "herbata-moomin-teministeriet-rooibos-red-berries",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Rooibos Red Berries",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 67
 },
 {
  "id": "herbata-moomin-teministeriet-green-tea-raspberry",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Green Tea Raspberry",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 68
 },
 {
  "id": "herbata-moomin-teministeriet-rooibos-cranberry",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Rooibos Cranberry",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 69
 },
 {
  "id": "herbata-moomin-teministeriet-green-tea-chokeberry",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Green Tea Chokeberry",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 70
 },
 {
  "id": "herbata-moomin-teministeriet-little-my-lemon",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Little My Lemon",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 71
 },
 {
  "id": "herbata-moomin-teministeriet-green-tea-bilberry",
  "category": "na_wynos",
  "name": "Herbata Moomin Teministeriet — Green Tea Bilberry",
  "description": "puszka",
  "price": "80",
  "is_available": true,
  "sort_order": 72
 },
 {
  "id": "kombucha-majestea",
  "category": "na_wynos",
  "name": "Kombucha Majestea",
  "description": "butelka 250 ml, zapytaj o smaki",
  "price": "15",
  "is_available": true,
  "sort_order": 73
 },
 {
  "id": "cydr-bevvy-podlaski-klasyczny",
  "category": "na_wynos",
  "name": "Cydr Bevvy Podlaski Klasyczny",
  "description": "zapytaj obsługę o cenę",
  "price": "",
  "is_available": true,
  "sort_order": 74
 },
 {
  "id": "cydr-bevvy-podlaski-miodowy",
  "category": "na_wynos",
  "name": "Cydr Bevvy Podlaski Miodowy",
  "description": "półsłodki, zapytaj obsługę o cenę",
  "price": "",
  "is_available": true,
  "sort_order": 75
 },
 {
  "id": "cider-zero-bevvy-podlaski-wisniowy",
  "category": "na_wynos",
  "name": "Cider Zero Bevvy Podlaski Wiśniowy",
  "description": "330 ml, zapytaj obsługę o cenę",
  "price": "",
  "is_available": true,
  "sort_order": 76
 },
 {
  "id": "cider-zero-bevvy-podlaski-klasyczny",
  "category": "na_wynos",
  "name": "Cider Zero Bevvy Podlaski Klasyczny",
  "description": "330 ml, zapytaj obsługę o cenę",
  "price": "",
  "is_available": true,
  "sort_order": 77
 }
];
export function validateMenu(items: unknown): MenuItem[] | null {
  if (!Array.isArray(items) || items.length > 300) return null;
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const out: MenuItem[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== "object") return null;
    const r = raw as Record<string, unknown>;
    const name = String(r.name ?? "").trim().slice(0, 140);
    const description = String(r.description ?? "").trim().slice(0, 500);
    const price = String(r.price ?? r.price_pln ?? "").trim().slice(0, 40);
    if (!name || !cats.has(r.category as MenuCategory)) return null;
    out.push({
      id: String(r.id ?? crypto.randomUUID()).slice(0, 80),
      category: r.category as MenuCategory, name, description, price,
      is_available: r.is_available !== false,
      sort_order: Number(r.sort_order) || out.length + 1,
    });
  }
  return out.sort((a, b) => a.sort_order - b.sort_order);
}
