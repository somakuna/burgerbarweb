import { getLocale, t, onLocaleChange, type Locale } from "../lib/i18n";
import { pick, type Bi } from "../data/menu";
import { gsap, prefersReducedMotion } from "../lib/motion";

export interface Location {
  id: string;
  name: string;
  area: Bi;
  address: string;
  hours: Bi;
  phone: string;
  phoneHref: string;
  maps: string;
  wolt: string;
}

const mapsDir = (q: string): string =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export const LOCATIONS: Location[] = [
  {
    id: "novi-zagreb",
    name: "Novi Zagreb",
    area: { hr: "Velesajam", en: "Velesajam" },
    address: "Avenija Dubrovnik 15, 10000 Zagreb",
    hours: { hr: "Pon–Ned · 10:30–00:00", en: "Mon–Sun · 10:30–00:00" },
    phone: "091 119 4455",
    phoneHref: "tel:+385911194455",
    maps: mapsDir("Burger Bar, Avenija Dubrovnik 15, Zagreb"),
    wolt: "https://wolt.com/hr/hrv/zagreb/restaurant/burger-bar-novi-zagreb",
  },
  {
    id: "zavrtnica",
    name: "Zavrtnica",
    area: { hr: "Zagreb", en: "Zagreb" },
    address: "Zavrtnica 17, 10000 Zagreb",
    hours: { hr: "Pon–Ned · 10:00–23:00", en: "Mon–Sun · 10:00–23:00" },
    phone: "01 6272 200",
    phoneHref: "tel:+38516272200",
    maps: mapsDir("Burger Bar, Zavrtnica 17, Zagreb"),
    wolt: "https://wolt.com/hr/hrv/zagreb/restaurant/burger-bar-zavrtnica",
  },
];

function card(loc: Location, locale: Locale): string {
  return /*html*/ `
    <article class="loc-card" data-reveal>
      <div class="loc-card__top">
        <span class="loc-card__area">${pick(loc.area, locale)}</span>
        <h3 class="loc-card__name">${loc.name}</h3>
      </div>
      <dl class="loc-card__meta">
        <div>
          <dt data-i18n="loc.address"></dt>
          <dd>${loc.address}</dd>
        </div>
        <div>
          <dt data-i18n="loc.hours"></dt>
          <dd>${pick(loc.hours, locale)}</dd>
        </div>
        <div>
          <dt data-i18n="loc.phone"></dt>
          <dd><a class="loc-card__phone" href="${loc.phoneHref}">${loc.phone}</a></dd>
        </div>
      </dl>
      <div class="loc-card__actions">
        <a class="btn btn--solid loc-card__btn" href="${loc.maps}" target="_blank" rel="noopener">
          <span data-i18n="loc.navigate"></span>
          <span aria-hidden="true">→</span>
        </a>
        <a class="btn btn--ghost loc-card__btn" href="${loc.wolt}" target="_blank" rel="noopener" data-i18n="hero.ctaOrder"></a>
      </div>
    </article>`;
}

export function Locations(): string {
  const locale = getLocale();
  const cards = LOCATIONS.map((l) => card(l, locale)).join("");
  return /*html*/ `
  <section class="section locations" id="lokacije" aria-labelledby="loc-title">
    <div class="u-container">
      <header class="section__head">
        <p class="section__kicker" data-i18n="loc.kicker"></p>
        <h2 class="section__title" id="loc-title" data-i18n="loc.title"></h2>
      </header>
      <div class="locations__grid" data-loc-grid>${cards}</div>
    </div>
  </section>`;
}

function reveal(scope: ParentNode): void {
  if (prefersReducedMotion) return;
  scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });
}

export function initLocations(): void {
  const grid = document.querySelector<HTMLElement>("[data-loc-grid]");
  if (!grid) return;
  reveal(grid);

  onLocaleChange((locale) => {
    grid.innerHTML = LOCATIONS.map((l) => card(l, locale)).join("");
    grid.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });
    reveal(grid);
  });
}
