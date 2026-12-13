import type { StoreId } from "@/config/links";

export type SaleWatch = {
  id: string;
  name: string;
  note: string;
  startsAt: string;
  emoji: string;
  storeId: StoreId;
  searchQuery: string;
};

/** Approximate seasonal watch dates; exact sale days are set by retailers. */
export const saleWatches: SaleWatch[] = [
  { id: "end-season", name: "End-of-season edit", note: "Fresh-closet prices, hopefully.", startsAt: "2027-01-05T00:00:00+05:30", emoji: "🧥", storeId: "myntra", searchQuery: "women end of season sale" },
  { id: "spring-refresh", name: "Spring refresh", note: "Light layers and new-colour energy.", startsAt: "2027-03-15T00:00:00+05:30", emoji: "🌷", storeId: "ajio", searchQuery: "women spring collection sale" },
  { id: "festive-watch", name: "Festive season watch", note: "The sparkle starts early.", startsAt: "2027-09-10T00:00:00+05:30", emoji: "🪔", storeId: "nykaaFashion", searchQuery: "women festive fashion sale" },
  { id: "wedding-watch", name: "Wedding guest edit", note: "Dance-floor fits, on your radar.", startsAt: "2027-11-01T00:00:00+05:30", emoji: "💐", storeId: "amazon", searchQuery: "wedding guest outfit women India" },
];
