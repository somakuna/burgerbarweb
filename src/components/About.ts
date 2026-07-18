import { getLocale } from "../lib/i18n";
import { gsap, prefersReducedMotion } from "../lib/motion";

interface Stat {
  value: number;
  suffix: string;
  labelKey: string;
}

const STATS: Stat[] = [
  { value: 10, suffix: "+", labelKey: "about.stat1" },
  { value: 2, suffix: "", labelKey: "about.stat2" },
  { value: 2, suffix: "×", labelKey: "about.stat3" },
];

export function About(): string {
  const stats = STATS.map(
    (s) => /*html*/ `
      <div class="about__stat" data-reveal>
        <span class="about__stat-num" data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span>
        <span class="about__stat-label" data-i18n="${s.labelKey}"></span>
      </div>`
  ).join("");

  return /*html*/ `
  <section class="section about" id="o-nama" aria-labelledby="about-title">
    <div class="about__deco" aria-hidden="true">
      <img class="about__badge about__badge--green" src="/icons/circle_logo_green.svg" alt="" data-depth="0.5" />
      <img class="about__badge about__badge--red" src="/icons/circle_logo_red.svg" alt="" data-depth="0.9" />
    </div>

    <div class="u-container about__inner">
      <header class="section__head about__head">
        <p class="section__kicker" data-i18n="about.kicker"></p>
        <h2 class="section__title about__title" id="about-title" data-i18n="about.title" data-reveal></h2>
      </header>

      <div class="about__grid">
        <p class="about__lead" data-i18n="about.lead" data-reveal></p>
        <div class="about__stats">${stats}</div>
      </div>
    </div>
  </section>`;
}

export function initAbout(): void {
  const section = document.querySelector<HTMLElement>("#o-nama");
  if (!section) return;

  if (prefersReducedMotion) {
    section.querySelectorAll<HTMLElement>(".about__stat-num").forEach((el) => {
      el.textContent = `${el.dataset.count}${el.dataset.suffix ?? ""}`;
    });
    return;
  }

  // Reveal
  section.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // Count-up statistika
  section.querySelectorAll<HTMLElement>(".about__stat-num").forEach((el) => {
    const target = Number(el.dataset.count ?? 0);
    const suffix = el.dataset.suffix ?? "";
    const counter = { v: 0 };
    gsap.to(counter, {
      v: target,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(counter.v)}${suffix}`;
      },
    });
  });

  // Rotirajući brand badgevi + scroll parallax
  section.querySelectorAll<HTMLElement>(".about__badge").forEach((el, i) => {
    gsap.to(el, {
      rotate: i % 2 ? -360 : 360,
      duration: 40 + i * 10,
      ease: "none",
      repeat: -1,
    });
    gsap.to(el, {
      yPercent: -30 * Number(el.dataset.depth ?? 0.5),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  void getLocale();
}
