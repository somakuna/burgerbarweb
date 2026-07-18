import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/**
 * Podijeli tekst elementa na riječi/znakove omotane u <span> za reveal
 * animacije — lagana zamjena za GSAP SplitText (bez plugina).
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  const spans: HTMLElement[] = [];
  text.split(/(\s+)/).forEach((chunk) => {
    if (chunk.trim() === "") {
      el.appendChild(document.createTextNode(chunk));
      return;
    }
    const outer = document.createElement("span");
    outer.className = "word";
    outer.style.display = "inline-block";
    outer.style.overflow = "hidden";
    outer.style.verticalAlign = "top";
    const inner = document.createElement("span");
    inner.className = "word__inner";
    inner.style.display = "inline-block";
    inner.style.willChange = "transform";
    inner.textContent = chunk;
    outer.appendChild(inner);
    el.appendChild(outer);
    spans.push(inner);
  });
  return spans;
}

export { gsap, ScrollTrigger };
