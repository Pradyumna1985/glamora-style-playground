import type { Outfit } from "./types";

export const outfits: Outfit[] = [
  { id: "soft-sunday", title: "Soft Sunday", vibeId: "clean-girl", imageAlt: "Soft neutral everyday outfit with gold details", note: "Coffee run, campus, or a date with your own bed.", items: [
    { category: "Top", name: "Ribbed white tank", searchQuery: "ribbed white tank top women" },
    { category: "Bottom", name: "Straight-leg blue jeans", searchQuery: "women straight leg blue jeans" },
    { category: "Jewellery", name: "Tiny gold hoops", searchQuery: "tiny gold hoop earrings" },
    { category: "Bag", name: "Cream shoulder bag", searchQuery: "cream mini shoulder bag" },
    { category: "Footwear", name: "White sneakers", searchQuery: "white sneakers women" },
  ] },
  { id: "city-pop", title: "City Pop", vibeId: "y2k", imageAlt: "Y2K-inspired outfit with playful accessories", note: "For plans that start at lunch and end who-knows-when.", items: [
    { category: "Top", name: "Graphic baby tee", searchQuery: "graphic baby tee women" },
    { category: "Bottom", name: "Low-rise cargo pants", searchQuery: "low rise cargo pants women" },
    { category: "Jewellery", name: "Chunky hoops", searchQuery: "chunky silver hoop earrings" },
    { category: "Bag", name: "Mini shoulder bag", searchQuery: "Y2K mini shoulder bag" },
    { category: "Footwear", name: "Platform sneakers", searchQuery: "platform sneakers women" },
  ] },
  { id: "golden-hour", title: "Golden Hour Guest", vibeId: "wedding-guest", imageAlt: "Colourful wedding guest look with delicate jewellery", note: "Dressed for the photos and the dance floor.", items: [
    { category: "Top", name: "Embroidered festive top", searchQuery: "embroidered festive top women" },
    { category: "Bottom", name: "Flowy sharara pants", searchQuery: "flowy sharara pants women" },
    { category: "Jewellery", name: "Kundan drop earrings", searchQuery: "kundan drop earrings" },
    { category: "Bag", name: "Beaded potli bag", searchQuery: "beaded potli bag" },
    { category: "Footwear", name: "Embellished juttis", searchQuery: "embellished juttis women" },
  ] },
];

/** Stable daily selection; the same outfit is shown throughout the user's local day. */
export function getDailyOutfit(date = new Date()): Outfit {
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return outfits[((dayNumber % outfits.length) + outfits.length) % outfits.length];
}
