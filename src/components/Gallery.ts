import { GALLERY } from "../data/gallery";
import { getLocale, onLocaleChange, type Locale } from "../lib/i18n";
import { pick } from "../data/menu";
import { gsap, prefersReducedMotion } from "../lib/motion";

/** Dekorativni floating mozaik SVG (kao na herou) — popunjava rubni prostor. */
const FLOATERS = [
  { icon: "icon-2.svg", x: 3, y: 26, size: 5, rot: -10 },
  { icon: "icon-6.svg", x: 93, y: 18, size: 5.5, rot: 12 },
  { icon: "icon-8.svg", x: 90, y: 74, size: 4.5, rot: -14 },
  { icon: "icon-10.svg", x: 4, y: 80, size: 5, rot: 16 },
];

function floatersMarkup(): string {
  return FLOATERS.map(
    (f) => /*html*/ `
      <img class="gallery__floater" src="/icons/${f.icon}" alt="" aria-hidden="true"
        style="left:${f.x}%;top:${f.y}%;width:clamp(2.25rem, ${f.size}vw, 5.5rem);--rot:${f.rot}deg" />`
  ).join("");
}

function tiles(locale: Locale): string {
  return GALLERY.map((img, i) => {
    const alt = pick(img.alt, locale);
    return /*html*/ `
      <figure class="gallery__item" data-reveal data-index="${i}">
        <button type="button" class="gallery__btn" data-lightbox="${i}" aria-label="${alt} — otvori">
          <img class="gallery__img" src="${img.src}" alt="${alt}" loading="lazy" decoding="async" />
          <span class="gallery__ph" aria-hidden="true">burger foto</span>
          <span class="gallery__zoom" aria-hidden="true">+</span>
        </button>
      </figure>`;
  }).join("");
}

export function Gallery(): string {
  const locale = getLocale();
  return /*html*/ `
  <section class="section gallery" id="galerija" aria-labelledby="gallery-title">
    <div class="gallery__floaters" aria-hidden="true">${floatersMarkup()}</div>
    <div class="u-container">
      <header class="section__head">
        <p class="section__kicker" data-i18n="gallery.kicker"></p>
        <h2 class="section__title" id="gallery-title" data-i18n="gallery.title"></h2>
      </header>
      <div class="gallery__grid" data-gallery-grid>${tiles(locale)}</div>
    </div>

    <div class="lightbox" data-lightbox-modal aria-hidden="true" role="dialog" aria-modal="true" aria-label="Galerija">
      <button type="button" class="lightbox__close" data-lb-close aria-label="Zatvori">&times;</button>
      <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Prethodna">&#8249;</button>
      <img class="lightbox__img" data-lb-img src="" alt="" />
      <button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Sljedeća">&#8250;</button>
    </div>
  </section>`;
}

/** Ako se slika ne učita (nema još datoteke), prikaži brendirani placeholder. */
function markMissing(grid: HTMLElement): void {
  grid.querySelectorAll<HTMLImageElement>(".gallery__img").forEach((img) => {
    const flag = () => img.closest(".gallery__item")?.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) flag();
    img.addEventListener("error", flag);
  });
}

export function initGallery(): void {
  const grid = document.querySelector<HTMLElement>("[data-gallery-grid]");
  const modal = document.querySelector<HTMLElement>("[data-lightbox-modal]");
  if (!grid || !modal) return;

  const lbImg = modal.querySelector<HTMLImageElement>("[data-lb-img]")!;
  let current = 0;

  markMissing(grid);

  if (!prefersReducedMotion) {
    // Lagano lebdenje dekorativnih SVG ikona (isti osjećaj kao hero)
    document
      .querySelectorAll<HTMLElement>(".gallery__floater")
      .forEach((el, i) => {
        gsap.to(el, {
          y: "+=16",
          rotate: `+=${i % 2 ? 6 : -6}`,
          duration: 3.5 + (i % 3),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.3,
        });
      });

    // Clip-path wipe reveal po pločici (once — preskočene ostaju vidljive)
    grid.querySelectorAll<HTMLElement>(".gallery__item").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, yPercent: 8, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1,
          yPercent: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }
      );
    });
  }

  const show = (i: number) => {
    current = (i + GALLERY.length) % GALLERY.length;
    const img = GALLERY[current];
    lbImg.src = img.src;
    lbImg.alt = pick(img.alt, getLocale());
    modal.classList.toggle("is-broken", false);
  };

  const open = (i: number) => {
    show(i);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  grid.querySelectorAll<HTMLButtonElement>("[data-lightbox]").forEach((btn) =>
    btn.addEventListener("click", () => open(Number(btn.dataset.lightbox)))
  );
  modal.querySelector("[data-lb-close]")?.addEventListener("click", close);
  modal.querySelector("[data-lb-prev]")?.addEventListener("click", () => show(current - 1));
  modal.querySelector("[data-lb-next]")?.addEventListener("click", () => show(current + 1));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Osvježi alt tekstove na promjenu jezika
  onLocaleChange((locale) => {
    grid.querySelectorAll<HTMLImageElement>(".gallery__img").forEach((img, i) => {
      img.alt = pick(GALLERY[i].alt, locale);
    });
  });
}
