import type { StoreId } from "@/config/links";

export type Market = "India" | "Global";
export type Audience = Market | "Both";
export type StoreCategory = "Fashion" | "Jewellery" | "Beauty" | "Accessories" | "Inspiration";
export type BudgetTier = "under499" | "under999" | "under1999" | "splurge";

export type Store = {
  id: StoreId;
  name: string;
  tagline: string;
  categories: StoreCategory[];
  audience: Market;
  /** Emoji placeholder that can be replaced with a locally hosted logo later. */
  mark: string;
  budget: BudgetTier[];
};

export type VibeId = "clean-girl" | "y2k" | "old-money" | "korean-chic" | "boho" | "ethnic-fusion" | "party-glam" | "office-chic" | "festive" | "wedding-guest";

export type Vibe = {
  id: VibeId;
  name: string;
  shortDescription: string;
  description: string;
  emoji: string;
  accent: string;
  keyItems: string[];
  jewelleryIdeas: string[];
  accessoryIdeas: string[];
  searchTerms: string[];
  categories: StoreCategory[];
};

export type VibeDiscoveryMeta = {
  audience: Audience;
  budgets: BudgetTier[];
  moodboard: string[];
};

export type Trend = {
  id: string;
  name: string;
  note: string;
  emoji: string;
  searchQuery: string;
  vibeIds: VibeId[];
};

export type OutfitItem = {
  category: "Top" | "Bottom" | "Jewellery" | "Bag" | "Footwear";
  name: string;
  searchQuery: string;
};

export type Outfit = {
  id: string;
  title: string;
  vibeId: VibeId;
  imageAlt: string;
  items: OutfitItem[];
  note: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  dimension: "occasion" | "color" | "budget" | "mood" | "detail";
  answers: Array<{ label: string; emoji: string; vibeId: VibeId }>;
};
