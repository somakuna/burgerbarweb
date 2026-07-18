import hr from "../locales/hr.json";
import en from "../locales/en.json";

export type Locale = "hr" | "en";

const dictionaries = { hr, en } as const;
type Dict = typeof hr;

const STORAGE_KEY = "bbz-locale";
let current: Locale = detectInitial();

function detectInitial(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
  if (saved === "hr" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("en") ? "en" : "hr";
}

/** Dohvati prijevod po točkastom ključu, npr. t("hero.title"). */
export function t(key: string, locale: Locale = current): string {
  const dict = dictionaries[locale] as unknown as Record<string, unknown>;
  const value = key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);
  return typeof value === "string" ? value : key;
}

export function getLocale(): Locale {
  return current;
}

const listeners = new Set<(locale: Locale) => void>();

export function onLocaleChange(cb: (locale: Locale) => void): void {
  listeners.add(cb);
}

/** Postavi jezik bez reloada — sve pretplaćene komponente se ponovo iscrtavaju. */
export function setLocale(locale: Locale): void {
  if (locale === current) return;
  current = locale;
  localStorage.setItem(STORAGE_KEY, locale);
  document.documentElement.lang = locale;
  applyTranslations();
  listeners.forEach((cb) => cb(locale));
}

/** Iscrtaj sve elemente s [data-i18n] i [data-i18n-attr]. */
export function applyTranslations(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  root.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
    // format: "attr:key.path;attr2:key.path"
    el.dataset.i18nAttr?.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
}

export type { Dict };
