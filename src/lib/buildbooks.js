import { ICONS } from "@/lib/icons";

// The four build books shown on the builds page.
export const BUILD_BOOKS = [
  {
    key: "modern",
    label: "Modern",
    code: "BB_01",
    icon: ICONS.building.src,
    blurb: "Glass, steel and clean sightlines from empty lot to final lighting pass.",
  },
  {
    key: "cyberpunk",
    label: "Cyberpunk",
    code: "BB_02",
    icon: ICONS.alien.src,
    blurb: "Neon signage, rain-slick streets and rooftop density.",
  },
  {
    key: "coastal",
    label: "Coastal",
    code: "BB_03",
    icon: ICONS.cat.src,
    blurb: "Sun-bleached decks, open water views and salt-air patios.",
  },
  {
    key: "cozy",
    label: "Cozy",
    code: "BB_04",
    icon: ICONS.panda.src,
    blurb: "Warm lamps, deep sofas and lived-in corners.",
  },
];

export function buildBookLabel(value) {
  const found = BUILD_BOOKS.find((book) => book.key === value);
  return found ? found.label : value;
}