export type StoryCategory = {
  id: string;
  label: string;
  emoji: string;
  hint: string;
  color: string;
  picks: string[];
};

export const storyCategories: StoryCategory[] = [
  { id: "clothing", label: "Clothing", emoji: "👗", hint: "Your closet, with plot twists.", color: "#f7cce0", picks: ["Soft layers", "Easy co-ords", "Weekend fits"] },
  { id: "jewellery", label: "Jewellery", emoji: "💎", hint: "A little sparkle goes a long way.", color: "#e1d9ff", picks: ["Gold hoops", "Oxidised silver", "Everyday chains"] },
  { id: "bags", label: "Bags", emoji: "👜", hint: "Tiny bag, big personality.", color: "#ffe2b8", picks: ["Mini shoulder bags", "Roomy totes", "Party clutches"] },
  { id: "footwear", label: "Footwear", emoji: "👡", hint: "The finishing touch has arrived.", color: "#d4e8dc", picks: ["Comfy sneakers", "Dress-up heels", "Everyday flats"] },
  { id: "accessories", label: "Accessories", emoji: "🕶️", hint: "Details make the whole look.", color: "#f8d7d2", picks: ["Claw clips", "Sunnies", "Little extras"] },
  { id: "beauty", label: "Beauty", emoji: "🧴", hint: "Your five-minute glow-up edit.", color: "#f4d7f0", picks: ["Glowy skin", "Soft glam", "Beauty bag heroes"] },
  { id: "festive", label: "Festive", emoji: "🪔", hint: "For plans with extra sparkle.", color: "#f8e5ac", picks: ["Jhumka moments", "Embroidered fits", "Dance-floor shoes"] },
];
