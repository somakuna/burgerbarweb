import { gsap, ScrollTrigger, splitWords, prefersReducedMotion } from "../lib/motion";

const WOLT_URL =
  "https://wolt.com/hr/hrv/zagreb/restaurant/burger-bar-novi-zagreb";

/** Floating mozaik SVG elementi — pozicije u % viewporta i parallax dubina. */
const FLOATERS = [
  { icon: "icon-1.svg", x: 8, y: 22, size: 6, depth: 0.5, rot: -12 },
  { icon: "icon-4.svg", x: 84, y: 16, size: 7, depth: 0.9, rot: 14 },
  { icon: "icon-7.svg", x: 16, y: 74, size: 5, depth: 0.7, rot: 8 },
  { icon: "icon-9.svg", x: 90, y: 66, size: 5.5, depth: 0.4, rot: -18 },
  { icon: "icon-3.svg", x: 72, y: 82, size: 6.5, depth: 1.1, rot: 20 },
  { icon: "icon-11.svg", x: 46, y: 12, size: 4.5, depth: 0.6, rot: -6 },
];

export function Hero(): string {
  const floaters = FLOATERS.map(
    (f) => /*html*/ `
      <img class="hero__floater" src="/icons/${f.icon}" alt="" aria-hidden="true"
        data-depth="${f.depth}"
        style="left:${f.x}%;top:${f.y}%;width:clamp(2.5rem, ${f.size}vw, 7rem);--rot:${f.rot}deg" />`
  ).join("");

  return /*html*/ `
  <section class="hero" id="hero" data-hero>
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__blob hero__blob--green" data-depth="0.3"></div>
      <div class="hero__blob hero__blob--orange" data-depth="0.6"></div>
      ${floaters}
    </div>

    <div class="hero__inner u-container">
      <p class="hero__kicker" data-i18n="hero.kicker" data-hero-kicker></p>

      <h1 class="hero__title" data-hero-title>Now that&rsquo;s a burger!</h1>

      <div class="hero__aside">
        <p class="hero__lead" data-i18n="hero.lead" data-hero-lead></p>
        <div class="hero__cta" data-hero-cta>
          <a class="btn btn--solid" href="#cjenik" data-i18n="hero.ctaMenu"></a>
          <a class="btn btn--ghost" href="${WOLT_URL}" target="_blank" rel="noopener" data-i18n="hero.ctaOrder"></a>
        </div>
      </div>

      <figure class="hero__photo" data-hero-photo>
        <img class="hero__photo-man" src="/icons/burger_man.svg" alt="" aria-hidden="true" />
      </figure>
    </div>

    <a class="hero__scroll" href="#o-nama" data-i18n="hero.scroll" aria-label="Scrollaj na sljedeću sekciju"></a>
  </section>`;
}

export function initHero(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  const titleEl = hero.querySelector<HTMLElement>("[data-hero-title]");
  const floaters = Array.from(
    hero.querySelectorAll<HTMLElement>(".hero__floater")
  );
  // Scroll parallax cilja samo blobove — floateri imaju vlastitu (yoyo) y animaciju
  const depthEls = Array.from(hero.querySelectorAll<HTMLElement>(".hero__blob[data-depth]"));

  if (prefersReducedMotion) {
    gsap.set(
      "[data-hero-kicker], [data-hero-lead], [data-hero-cta], [data-hero-photo], .hero__scroll",
      { opacity: 1, y: 0 }
    );
    return;
  }

  // Entrance timeline
  const words = titleEl ? splitWords(titleEl) : [];
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.from("[data-hero-kicker]", { yPercent: 100, opacity: 0, duration: 0.7 })
    .from(words, { yPercent: 115, duration: 1, stagger: 0.08 }, "-=0.35")
    .from(
      "[data-hero-lead]",
      { y: 24, opacity: 0, duration: 0.8 },
      "-=0.55"
    )
    .from(
      "[data-hero-cta] .btn",
      { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
      "-=0.5"
    )
    .from(
      "[data-hero-photo]",
      { clipPath: "inset(100% 0 0 0)", scale: 1.08, duration: 1.1, ease: "expo.out" },
      "-=0.9"
    )
    .from(
      ".hero__floater",
      { scale: 0, opacity: 0, rotate: -30, duration: 0.8, stagger: 0.07, ease: "back.out(1.7)" },
      "-=0.9"
    )
    .from(".hero__scroll", { opacity: 0, y: -10, duration: 0.6 }, "-=0.3");

  // Lagano lebdenje floating elemenata
  floaters.forEach((el, i) => {
    gsap.to(el, {
      y: "+=18",
      rotate: `+=${i % 2 ? 8 : -8}`,
      duration: 3 + (i % 3),
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: i * 0.2,
    });
  });

  // Burger man raste i rotira se dok scrollaš prema dolje
  const man = hero.querySelector<HTMLElement>(".hero__photo-man");
  if (man) {
    gsap.to(man, {
      scale: 2.1,
      rotate: 14,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "center top", // završi na pola hero-scrolla → brže povećanje
        scrub: true,
      },
    });
  }

  // Scroll parallax (background dubina)
  gsap.to(depthEls, {
    y: (_i, el) => -160 * Number((el as HTMLElement).dataset.depth ?? 0.5),
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Mouse parallax (desktop)
  if (window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("mousemove", (e) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 2;
      floaters.forEach((el) => {
        const depth = Number(el.dataset.depth ?? 0.5);
        gsap.to(el, {
          x: rx * depth * 26,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    });
  }

  ScrollTrigger.refresh();
}
