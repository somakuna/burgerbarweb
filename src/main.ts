import "./styles/main.css";
import { Header, initHeader } from "./components/Header";
import { Hero, initHero } from "./components/Hero";
import { Menu, initMenu } from "./components/Menu";
import { Gallery, initGallery } from "./components/Gallery";
import { About, initAbout } from "./components/About";
import { Locations, initLocations } from "./components/Locations";
import { Footer, initFooter } from "./components/Footer";
import { applyTranslations, getLocale, onLocaleChange, t } from "./lib/i18n";
import { ScrollTrigger } from "./lib/motion";

function mount(): void {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `${Header()}<main id="glavni-sadrzaj">${Hero()}${Menu()}${Gallery()}${About()}${Locations()}</main>${Footer()}`;

  // Jezik + prijevodi
  document.documentElement.lang = getLocale();
  applyTranslations();
  syncMeta();

  // Interaktivnost
  initHeader();
  initHero();
  initMenu();
  initGallery();
  initAbout();
  initLocations();
  initFooter();

  // Osvježi ScrollTrigger pozicije nakon što se fontovi učitaju (layout shift)
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/** Ažuriraj <title> i meta description prema aktivnom jeziku. */
function syncMeta(): void {
  document.title = t("meta.title");
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", t("meta.description"));
}

// Re-sync meta kad se promijeni jezik
onLocaleChange(syncMeta);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount);
} else {
  mount();
}
