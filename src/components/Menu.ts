import {
  CATEGORIES,
  MINI_GROUPS,
  pick,
  type MenuCategory,
  type MiniGroup,
} from "../data/menu";
import { getLocale, onLocaleChange, t, type Locale } from "../lib/i18n";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";

function renderCategory(cat: MenuCategory, locale: Locale): string {
  const items = cat.items
    .map(
      (it) => /*html*/ `
      <article class="menu-item">
        <div class="menu-item__head">
          <h4 class="menu-item__name">${it.name}${
        it.note ? `<span class="menu-item__weight">${pick(it.note, locale)}</span>` : ""
      }</h4>
          <span class="menu-item__dots" aria-hidden="true"></span>
          <span class="menu-item__price">${it.price}<span class="menu-item__cur"> €</span></span>
        </div>
        ${it.badge ? `<span class="menu-item__badge">${pick(it.badge, locale)}</span>` : ""}
        ${it.desc ? `<p class="menu-item__desc">${pick(it.desc, locale)}</p>` : ""}
      </article>`
    )
    .join("");

  return /*html*/ `
    <div class="menu-cat" data-accent="${cat.accent}">
      <h3 class="menu-cat__label"><span>${pick(cat.label, locale)}</span></h3>
      <div class="menu-cat__items">${items}</div>
    </div>`;
}

function renderMini(group: MiniGroup, locale: Locale): string {
  const rows = group.items
    .map(
      (it) => /*html*/ `
      <li class="mini__row">
        <span class="mini__name">${pick(it.name, locale)}</span>
        <span class="mini__dots" aria-hidden="true"></span>
        <span class="mini__price">${it.price} €</span>
      </li>`
    )
    .join("");
  return /*html*/ `
    <div class="mini" data-accent="${group.accent}">
      <h3 class="mini__label">${pick(group.label, locale)}</h3>
      <ul class="mini__list" role="list">${rows}</ul>
    </div>`;
}

function renderInner(locale: Locale): string {
  // Lijeva kolona: burgeri (najduža). Desna: wraps, cheesesteaci, salate.
  const [burgeri, ...rest] = CATEGORIES;
  const left = renderCategory(burgeri, locale);
  const right = rest.map((c) => renderCategory(c, locale)).join("");
  const minis = MINI_GROUPS.map((g) => renderMini(g, locale)).join("");
  return /*html*/ `
    <div class="menu__cats">
      <div class="menu__col menu__col--left">${left}</div>
      <div class="menu__col menu__col--right">${right}</div>
    </div>
    <div class="menu__minis">${minis}</div>
    <p class="menu__note">${t("menu.note")}</p>`;
}

export function Menu(): string {
  const locale = getLocale();
  return /*html*/ `
  <section class="section menu" id="cjenik" data-menu aria-labelledby="menu-title">
    <div class="u-container">
      <header class="section__head">
        <p class="section__kicker" data-i18n="menu.kicker"></p>
        <h2 class="section__title" id="menu-title" data-i18n="menu.title"></h2>
      </header>
      <div class="menu__body" data-menu-body>${renderInner(locale)}</div>
    </div>
  </section>`;
}

export function initMenu(): void {
  const section = document.querySelector<HTMLElement>("[data-menu]");
  const body = document.querySelector<HTMLElement>("[data-menu-body]");
  if (!section || !body) return;

  // Ponovno iscrtaj cjenik na promjenu jezika (opisi su dvojezični).
  // Re-render zamjenjuje samo unutrašnjost — animirani blokovi ostaju u
  // prirodnom (vidljivom) stanju, pa promjena jezika ništa ne skriva.
  onLocaleChange((locale) => {
    body.innerHTML = renderInner(locale);
  });

  if (prefersReducedMotion) return;

  // Reveal cijele sekcije: blokovi (naslov, dvije kolone, mini, napomena)
  // klize/fadeaju se odjednom pri ulasku u viewport. `once: true` znači da
  // preskočeni triggeri ostaju u završnom (vidljivom) stanju — artikli ne nestaju.
  const blocks = section.querySelectorAll<HTMLElement>(
    ".section__head, .menu__col, .menu__minis, .menu__note"
  );
  gsap.from(blocks, {
    y: 42,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.12,
    scrollTrigger: { trigger: section, start: "top 78%", once: true },
  });

  ScrollTrigger.refresh();
}
