import { getLocale, setLocale, type Locale } from "../lib/i18n";
import { gsap } from "../lib/motion";

const NAV_LINKS: { key: string; href: string }[] = [
  { key: "nav.menu", href: "#cjenik" },
  { key: "nav.gallery", href: "#galerija" },
  { key: "nav.about", href: "#o-nama" },
  { key: "nav.contact", href: "#kontakt" },
];

export function Header(): string {
  const links = NAV_LINKS.map(
    (l) =>
      `<li><a class="site-nav__link" href="${l.href}" data-i18n="${l.key}"></a></li>`
  ).join("");

  return /*html*/ `
  <header class="site-header" data-header>
    <div class="site-header__inner u-container">
      <a class="site-header__logo" href="#hero" aria-label="Burger Bar Zagreb — početna">
        <img src="/icons/logo_green.svg" alt="Burger Bar Zagreb" width="150" height="45" />
      </a>

      <nav class="site-nav" aria-label="Glavna navigacija">
        <ul class="site-nav__list" role="list">${links}</ul>
      </nav>

      <div class="site-header__actions">
        <div class="lang-switch" role="group" aria-label="Odabir jezika">
          <button type="button" class="lang-switch__btn" data-lang="hr">HR</button>
          <span aria-hidden="true" class="lang-switch__sep">/</span>
          <button type="button" class="lang-switch__btn" data-lang="en">EN</button>
        </div>
        <button type="button" class="burger" data-burger aria-label="Otvori izbornik" aria-expanded="false" aria-controls="mobile-nav">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <div class="mobile-nav" id="mobile-nav" data-mobile-nav aria-hidden="true">
      <nav aria-label="Mobilna navigacija">
        <ul class="mobile-nav__list" role="list">
          ${NAV_LINKS.map(
            (l) =>
              `<li><a class="mobile-nav__link" href="${l.href}" data-i18n="${l.key}"></a></li>`
          ).join("")}
        </ul>
      </nav>
    </div>
  </header>`;
}

export function initHeader(): void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
  const mobileNav = document.querySelector<HTMLElement>("[data-mobile-nav]");
  if (!header || !burger || !mobileNav) return;

  // Transparent -> solid na scroll
  const onScroll = () => {
    header.classList.toggle("is-solid", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobilni fullscreen menu
  let open = false;
  const setMenu = (state: boolean) => {
    open = state;
    burger.classList.toggle("is-active", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Zatvori izbornik" : "Otvori izbornik");
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      gsap.fromTo(
        ".mobile-nav__link",
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: "power3.out", delay: 0.1 }
      );
    }
  };
  burger.addEventListener("click", () => setMenu(!open));
  mobileNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open) setMenu(false);
  });

  // Jezik switch
  const syncLang = (locale: Locale) => {
    document.querySelectorAll<HTMLButtonElement>(".lang-switch__btn").forEach((b) => {
      const active = b.dataset.lang === locale;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  };
  document.querySelectorAll<HTMLButtonElement>(".lang-switch__btn").forEach((b) =>
    b.addEventListener("click", () => {
      const locale = b.dataset.lang as Locale;
      setLocale(locale);
      syncLang(locale);
    })
  );
  syncLang(getLocale());
}
