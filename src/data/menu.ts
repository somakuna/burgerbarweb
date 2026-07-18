import type { Locale } from "../lib/i18n";

export type Accent = "red" | "green" | "orange";

export interface Bi {
  hr: string;
  en: string;
}

export interface MenuItem {
  name: string;
  price: string;
  badge?: Bi;
  desc?: Bi;
  note?: Bi;
}

export interface MenuCategory {
  id: string;
  label: Bi;
  accent: Accent;
  items: MenuItem[];
}

/** Kratki popis (extras / umaci) — ime + cijena, bez opisa. */
export interface MiniItem {
  name: Bi;
  price: string;
}

export interface MiniGroup {
  id: string;
  label: Bi;
  accent: Accent;
  items: MiniItem[];
}

export const pick = (bi: Bi, locale: Locale): string => bi[locale];

/* ---------- Glavne kategorije (opisane stavke) ---------- */

export const CATEGORIES: MenuCategory[] = [
  {
    id: "burgeri",
    label: { hr: "Burgeri", en: "Burgers" },
    accent: "red",
    items: [
      {
        name: "BBQ Special",
        price: "11,20",
        badge: { hr: "Hot & Spicy · Burger Fest 2018", en: "Hot & Spicy · Burger Fest 2018" },
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, dupla pržena slanina, dupli cheddar, prženi luk, radič, domaći BBQ umak.",
          en: "Light brioche bun toasted in butter, 180g beef patty, double fried bacon, double cheddar, fried onion, radicchio, homemade BBQ sauce.",
        },
      },
      {
        name: "Signature",
        price: "11,20",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, pržena slanina, cheddar, prženi luk, signature umak (baza plavog sira), rikola.",
          en: "Light brioche bun toasted in butter, 180g beef patty, fried bacon, cheddar, fried onion, signature sauce (blue-cheese base), arugula.",
        },
      },
      {
        name: "New Jersey Classic",
        price: "13,50",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 2×180g juneći odrezak, dupli cheddar, prženi i karamelizirani luk, kiseli krastavci, Heinz original ketchup.",
          en: "Light brioche bun toasted in butter, 2×180g beef patty, double cheddar, fried & caramelized onion, pickles, Heinz original ketchup.",
        },
      },
      {
        name: "Burger",
        price: "9,10",
        note: { hr: "200 g", en: "200 g" },
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, classic house umak, rajčica, iceberg salata, kiseli krastavci, ljubičasti luk.",
          en: "Light brioche bun toasted in butter, 180g beef patty, classic house sauce, tomato, iceberg lettuce, pickles, red onion.",
        },
      },
      {
        name: "Cheeseburger",
        price: "9,85",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, gouda, classic house umak, rajčica, iceberg salata, kiseli krastavci, luk.",
          en: "Light brioche bun toasted in butter, 180g beef patty, gouda, classic house sauce, tomato, iceberg lettuce, pickles, onion.",
        },
      },
      {
        name: "Bacon Deluxe",
        price: "10,35",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, pržena slanina, gouda, classic house umak, rajčica, iceberg salata, kiseli krastavci, luk.",
          en: "Light brioche bun toasted in butter, 180g beef patty, fried bacon, gouda, classic house sauce, tomato, iceberg lettuce, pickles, onion.",
        },
      },
      {
        name: "Prime",
        price: "12,50",
        badge: { hr: "Burger Fest 2019", en: "Burger Fest 2019" },
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, 180g juneći odrezak, dupla pržena slanina, dupli cheddar, burnt butter mayo umak.",
          en: "Light brioche bun toasted in butter, 180g beef patty, double fried bacon, double cheddar, burnt butter mayo sauce.",
        },
      },
    ],
  },
  {
    id: "wrap",
    label: { hr: "Wrap", en: "Wraps" },
    accent: "green",
    items: [
      {
        name: "Beef Wrap",
        price: "10,50",
        desc: {
          hr: "Tortilla, ribeye odrezak, gouda, iceberg, rajčica, kiseli krastavci, classic umak.",
          en: "Tortilla, ribeye steak, gouda, iceberg, tomato, pickles, classic sauce.",
        },
      },
      {
        name: "Chicken Wrap",
        price: "9,50",
        desc: {
          hr: "Tortilla, pileći file, gouda, iceberg, rajčica, kiseli krastavci, classic umak.",
          en: "Tortilla, chicken breast, gouda, iceberg, tomato, pickles, classic sauce.",
        },
      },
    ],
  },
  {
    id: "chicken-cheesesteak",
    label: { hr: "Chicken Cheesesteak", en: "Chicken Cheesesteak" },
    accent: "orange",
    items: [
      {
        name: "Original",
        price: "10,00",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, pileći file, gouda, karamelizirani luk, iceberg, rajčica, kiseli krastavci, classic umak.",
          en: "Light brioche bun toasted in butter, chicken breast, gouda, caramelized onion, iceberg, tomato, pickles, classic sauce.",
        },
      },
      {
        name: "Philly",
        price: "11,00",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, pileći file, gouda, karamelizirani luk, zelena paprika, portobello gljive, signature umak (baza plavog sira).",
          en: "Light brioche bun toasted in butter, chicken breast, gouda, caramelized onion, green pepper, portobello mushrooms, signature sauce (blue-cheese base).",
        },
      },
    ],
  },
  {
    id: "ribeye-cheesesteak",
    label: { hr: "Rib-eye Cheesesteak", en: "Rib-eye Cheesesteak" },
    accent: "red",
    items: [
      {
        name: "Original",
        price: "11,00",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, ribeye odrezak, gouda, karamelizirani luk, iceberg, rajčica, kiseli krastavci, classic umak.",
          en: "Light brioche bun toasted in butter, ribeye steak, gouda, caramelized onion, iceberg, tomato, pickles, classic sauce.",
        },
      },
      {
        name: "Philly",
        price: "12,00",
        desc: {
          hr: "Light brioche pecivo tostirano s maslacem, ribeye odrezak, gouda, karamelizirani luk, zelena paprika, portobello gljive, signature umak (baza plavog sira).",
          en: "Light brioche bun toasted in butter, ribeye steak, gouda, caramelized onion, green pepper, portobello mushrooms, signature sauce (blue-cheese base).",
        },
      },
    ],
  },
  {
    id: "salate",
    label: { hr: "Salate", en: "Salads" },
    accent: "green",
    items: [
      {
        name: "Caesar Salad",
        price: "10,00",
        desc: {
          hr: "Pečeni pileći file, mix salata, cherry rajčice, kruton, tvrdi sir, dressing.",
          en: "Grilled chicken breast, mixed greens, cherry tomatoes, croutons, hard cheese, dressing.",
        },
      },
    ],
  },
];

/* ---------- Mini grupe (extras / umaci / pića) ---------- */

export const MINI_GROUPS: MiniGroup[] = [
  {
    id: "extras",
    label: { hr: "Extras", en: "Extras" },
    accent: "orange",
    items: [
      { name: { hr: "Pommes frites", en: "Fries" }, price: "3,50" },
      { name: { hr: "Batat pomfrit", en: "Sweet potato fries" }, price: "4,30" },
      { name: { hr: "Extra juneći odrezak", en: "Extra beef patty" }, price: "4,00" },
      { name: { hr: "Extra pileći file", en: "Extra chicken breast" }, price: "3,00" },
      { name: { hr: "Extra ribeye odrezak", en: "Extra ribeye steak" }, price: "4,50" },
      { name: { hr: "Slanina", en: "Bacon" }, price: "1,70" },
      { name: { hr: "Cheddar sir", en: "Cheddar" }, price: "1,70" },
      { name: { hr: "Gouda sir", en: "Gouda" }, price: "1,70" },
    ],
  },
  {
    id: "umaci",
    label: { hr: "Umaci", en: "Sauces" },
    accent: "red",
    items: [
      { name: { hr: "Mayo / Ketchup", en: "Mayo / Ketchup" }, price: "1,60" },
      { name: { hr: "Classic", en: "Classic" }, price: "1,80" },
      { name: { hr: "BBQ", en: "BBQ" }, price: "2,00" },
      { name: { hr: "Signature", en: "Signature" }, price: "2,00" },
    ],
  },
  {
    id: "pica",
    label: { hr: "Pića", en: "Drinks" },
    accent: "green",
    items: [
      { name: { hr: "Mineralna / prirodna voda 0,33 l", en: "Mineral / still water 0.33 l" }, price: "3,00" },
      { name: { hr: "Ledeni čaj 0,25 l", en: "Ice tea 0.25 l" }, price: "3,15" },
      { name: { hr: "Coca-Cola / Fanta / Sprite 0,25 l", en: "Coca-Cola / Fanta / Sprite 0.25 l" }, price: "3,40" },
      { name: { hr: "Prirodni sok 0,20 l", en: "Fresh juice 0.20 l" }, price: "3,60" },
      { name: { hr: "Točeno pivo 0,50 l", en: "Draft beer 0.50 l" }, price: "5,10" },
      { name: { hr: "Flaširano pivo 0,33 l", en: "Bottled beer 0.33 l" }, price: "3,60" },
    ],
  },
];
