export type InspoIdea = {
  id: string;
  title: string;
  alt: string;
  hashtag: string;
  imageId: string;
  height: "short" | "medium" | "tall";
};

export const inspoIdeas: InspoIdea[] = [
  { id: "soft-neutrals", title: "Soft neutral layers", alt: "Neutral-toned outfit inspiration", hashtag: "neutraloutfitideas", imageId: "1539109136881-3be0616acf4b", height: "tall" },
  { id: "city-colors", title: "A little city colour", alt: "Colorful everyday street style inspiration", hashtag: "streetstylewomen", imageId: "1515886657613-9f3515b0c78f", height: "medium" },
  { id: "closet-refresh", title: "Closet refresh mood", alt: "Friends enjoying a fashion shopping day", hashtag: "closetrefresh", imageId: "1483985988355-763728e1935b", height: "short" },
  { id: "boho-weekend", title: "Boho weekend plans", alt: "Relaxed boho-inspired outfit", hashtag: "bohostyle", imageId: "1515372039744-b8f02a3ae446", height: "tall" },
  { id: "party-shine", title: "A little after-dark shine", alt: "Party-ready fashion outfit inspiration", hashtag: "partywearwomen", imageId: "1529139574466-a303027c1d8b", height: "medium" },
  { id: "capsule-closet", title: "Capsule closet energy", alt: "Polished capsule wardrobe inspiration", hashtag: "capsulewardrobe", imageId: "1525507119028-ed4c629a60a3", height: "short" },
  { id: "bestie-fits", title: "Fits for the group chat", alt: "Fashion friends sharing outfit inspiration", hashtag: "bestiefits", imageId: "1483985988355-763728e1935b", height: "medium" },
  { id: "festive-details", title: "Festive details, saved", alt: "Colorful festive outfit inspiration", hashtag: "festivewearindia", imageId: "1515886657613-9f3515b0c78f", height: "tall" },
];
