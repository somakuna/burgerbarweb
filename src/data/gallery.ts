import type { Bi } from "./menu";

export interface GalleryImage {
  src: string;
  alt: Bi;
}

/**
 * Stvarne fotografije jela. Datoteke su u public/images/
 * (NE u dist/ — to je build output koji se briše pri buildu).
 */
export const GALLERY: GalleryImage[] = [
  { src: "/images/cheeseburger.jpg", alt: { hr: "Cheeseburger", en: "Cheeseburger" } },
  { src: "/images/bacon_deluxe.jpg", alt: { hr: "Bacon Deluxe burger", en: "Bacon Deluxe burger" } },
  { src: "/images/new_jersey_classic.jpg", alt: { hr: "New Jersey Classic burger", en: "New Jersey Classic burger" } },
  { src: "/images/bbq_special.jpg", alt: { hr: "BBQ Special burger", en: "BBQ Special burger" } },
  { src: "/images/philly_cheesesteak.jpg", alt: { hr: "Philly Cheesesteak", en: "Philly cheesesteak" } },
  { src: "/images/wrap.jpg", alt: { hr: "Wrap", en: "Wrap" } },
];
