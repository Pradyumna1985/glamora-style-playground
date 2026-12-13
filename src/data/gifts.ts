import type { StoreId } from "@/config/links";

export type GiftOccasion = "Birthday" | "Best friend" | "Raksha Bandhan" | "Anniversary";
export type GiftIdea = {
  id: string;
  occasion: GiftOccasion;
  name: string;
  note: string;
  emoji: string;
  maxBudget: number;
  searchQuery: string;
  storeId: StoreId;
};

export const giftOccasions: GiftOccasion[] = ["Birthday", "Best friend", "Raksha Bandhan", "Anniversary"];

export const giftIdeas: GiftIdea[] = [
  { id: "birthday-charms", occasion: "Birthday", name: "A tiny charm bracelet", note: "Little keepsake, big bestie energy.", emoji: "✨", maxBudget: 499, searchQuery: "charm bracelet gift women", storeId: "amazon" },
  { id: "birthday-scrunchies", occasion: "Birthday", name: "The satin scrunchie set", note: "Cute hair days, incoming.", emoji: "🎀", maxBudget: 499, searchQuery: "satin scrunchie gift set", storeId: "myntra" },
  { id: "birthday-hoops", occasion: "Birthday", name: "Everyday gold hoops", note: "The pair she’ll wear on repeat.", emoji: "💫", maxBudget: 999, searchQuery: "gold hoop earrings gift women", storeId: "giva" },
  { id: "birthday-perfume", occasion: "Birthday", name: "A mini fragrance wardrobe", note: "One for every plot twist.", emoji: "🧴", maxBudget: 1999, searchQuery: "mini perfume gift set women", storeId: "nykaa" },
  { id: "birthday-silver", occasion: "Birthday", name: "A silver stacking set", note: "A keepsake with everyday energy.", emoji: "🌙", maxBudget: 4999, searchQuery: "silver jewellery gift set women", storeId: "caratLane" },
  { id: "bestie-necklaces", occasion: "Best friend", name: "Matching initial necklaces", note: "Subtle? Never heard of her.", emoji: "💌", maxBudget: 999, searchQuery: "initial necklace friendship gift", storeId: "nykaaFashion" },
  { id: "bestie-photo", occasion: "Best friend", name: "A cute photo-frame moment", note: "For the camera roll greatest hits.", emoji: "📸", maxBudget: 499, searchQuery: "cute photo frame best friend gift", storeId: "amazon" },
  { id: "bestie-bag", occasion: "Best friend", name: "A mini shoulder bag", note: "For her plus-one: every plan.", emoji: "👜", maxBudget: 1999, searchQuery: "mini shoulder bag women gift", storeId: "myntra" },
  { id: "bestie-beauty", occasion: "Best friend", name: "A feel-good beauty box", note: "A little self-care, wrapped up.", emoji: "🫧", maxBudget: 1999, searchQuery: "beauty gift set women", storeId: "nykaa" },
  { id: "bestie-fine-jewellery", occasion: "Best friend", name: "A forever friendship bracelet", note: "For the bestie who has receipts from 2018.", emoji: "💖", maxBudget: 4999, searchQuery: "gold friendship bracelet women", storeId: "tanishq" },
  { id: "rakhi-bracelet", occasion: "Raksha Bandhan", name: "A silver everyday bracelet", note: "A keepsake that goes with everything.", emoji: "🪷", maxBudget: 999, searchQuery: "silver bracelet gift sister", storeId: "giva" },
  { id: "rakhi-jhumkas", occasion: "Raksha Bandhan", name: "Oxidised jhumkas", note: "A festive little main-character moment.", emoji: "💎", maxBudget: 499, searchQuery: "oxidised jhumka earrings gift", storeId: "amazon" },
  { id: "rakhi-potli", occasion: "Raksha Bandhan", name: "An embroidered potli", note: "Tiny bag, heirloom-level charm.", emoji: "👛", maxBudget: 1999, searchQuery: "embroidered potli bag gift", storeId: "ajio" },
  { id: "rakhi-jewellery", occasion: "Raksha Bandhan", name: "A delicate silver pendant", note: "Something she can keep close.", emoji: "🌙", maxBudget: 4999, searchQuery: "silver pendant necklace gift sister", storeId: "caratLane" },
  { id: "anniversary-candle", occasion: "Anniversary", name: "A pretty little keepsake", note: "Mark the date with a thoughtful detail.", emoji: "🕯️", maxBudget: 499, searchQuery: "anniversary keepsake gift women", storeId: "amazon" },
  { id: "anniversary-pendant", occasion: "Anniversary", name: "A forever-ish pendant", note: "A little shine, a lot of meaning.", emoji: "💖", maxBudget: 4999, searchQuery: "gold pendant necklace anniversary gift", storeId: "tanishq" },
  { id: "anniversary-scarf", occasion: "Anniversary", name: "A silk-touch scarf", note: "The finishing touch to her favorite fits.", emoji: "🌷", maxBudget: 1999, searchQuery: "silk scarf women gift", storeId: "ajio" },
  { id: "anniversary-watch", occasion: "Anniversary", name: "A slim everyday watch", note: "Timeless, with a wink.", emoji: "⌚", maxBudget: 4999, searchQuery: "women slim gold watch gift", storeId: "tatacliq" },
];
