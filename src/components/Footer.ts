import { getLocale, onLocaleChange, t } from "../lib/i18n";
import { pick } from "../data/menu";
import { LOCATIONS } from "./Locations";

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/burgerbarzagreb/" },
  { label: "Facebook", href: "https://www.facebook.com/bbzagreb" },
  { label: "Wolt", href: "https://wolt.com/hr/hrv/zagreb/restaurant/burger-bar-novi-zagreb" },
];

const LEGAL = [
  "Burger bar d.o.o. · OIB 79043821968",
  "Burgerhaus d.o.o. · OIB 07849011628",
];

function locationsBlock(): string {
  const locale = getLocale();
  return LOCATIONS.map(
    (l) => /*html*/ `
      <div class="footer__loc">
        <p class="footer__loc-name">${l.name} <span>· ${pick(l.area, locale)}</span></p>
        <p>${l.address}</p>
        <p>${pick(l.hours, locale)}</p>
        <a href="${l.phoneHref}">${l.phone}</a>
      </div>`
  ).join("");
}

export function Footer(): string {
  const year = new Date().getFullYear();
  const social = SOCIAL.map(
    (s) =>
      `<li><a class="footer__social-link" href="${s.href}" target="_blank" rel="noopener">${s.label}<span aria-hidden="true">↗</span></a></li>`
  ).join("");
  const legal = LEGAL.map((l) => `<span>${l}</span>`).join("");

  return /*html*/ `
  <footer class="footer" id="kontakt">
    <div class="u-container">
      <div class="footer__top">
        <div class="footer__brand">
          <span class="footer__logo" role="img" aria-label="Burger Bar Zagreb"></span>
          <p class="footer__slogan">Now that&rsquo;s a burger!</p>
          <a class="footer__email" href="mailto:info@burgerbar.hr">info@burgerbar.hr</a>
        </div>

        <div class="footer__col footer__col--loc">
          <h2 class="footer__heading" data-i18n="footer.visit"></h2>
          <div class="footer__locs" data-footer-locs>${locationsBlock()}</div>
        </div>

        <div class="footer__col">
          <h2 class="footer__heading" data-i18n="footer.follow"></h2>
          <ul class="footer__social" role="list">${social}</ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__legal">${legal}</p>
        <p class="footer__copy">
          © ${year} Burger Bar Zagreb ·
          <a href="https://burgerbar.hr">burgerbar.hr</a>
        </p>
      </div>
    </div>
  </footer>`;
}

export function initFooter(): void {
  const locs = document.querySelector<HTMLElement>("[data-footer-locs]");
  onLocaleChange(() => {
    if (locs) locs.innerHTML = locationsBlock();
    document.querySelectorAll<HTMLElement>(".footer [data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });
  });
}
