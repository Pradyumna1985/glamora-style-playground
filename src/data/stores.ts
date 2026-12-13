import type { Store } from "./types";

export const stores: Store[] = [
  { id: "myntra", name: "Myntra", tagline: "A little bit of everything", categories: ["Fashion", "Accessories", "Beauty"], audience: "India", mark: "M", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "ajio", name: "AJIO", tagline: "Unexpected finds, always", categories: ["Fashion", "Accessories"], audience: "India", mark: "A", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "amazon", name: "Amazon", tagline: "The endless scroll", categories: ["Fashion", "Jewellery", "Beauty", "Accessories"], audience: "India", mark: "a", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "flipkart", name: "Flipkart", tagline: "Cute finds, delivered", categories: ["Fashion", "Jewellery", "Accessories"], audience: "India", mark: "F", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "meesho", name: "Meesho", tagline: "Main-character deals", categories: ["Fashion", "Jewellery", "Accessories"], audience: "India", mark: "m", budget: ["under499", "under999"] },
  { id: "tatacliq", name: "Tata CLiQ", tagline: "Brands worth bookmarking", categories: ["Fashion", "Beauty", "Accessories"], audience: "India", mark: "T", budget: ["under999", "under1999", "splurge"] },
  { id: "nykaa", name: "Nykaa", tagline: "Beauty shelf, sorted", categories: ["Beauty"], audience: "India", mark: "N", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "nykaaFashion", name: "Nykaa Fashion", tagline: "Fashion with a little extra", categories: ["Fashion", "Accessories"], audience: "India", mark: "N·F", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "purplle", name: "Purplle", tagline: "Beauty on your terms", categories: ["Beauty"], audience: "India", mark: "P", budget: ["under499", "under999", "under1999"] },
  { id: "sephora", name: "Sephora", tagline: "Your beauty wishlist, IRL", categories: ["Beauty"], audience: "Global", mark: "S", budget: ["under999", "under1999", "splurge"] },
  { id: "hm", name: "H&M", tagline: "Fresh closet energy", categories: ["Fashion", "Accessories"], audience: "Global", mark: "H&M", budget: ["under499", "under999", "under1999"] },
  { id: "zara", name: "Zara", tagline: "The trend edit", categories: ["Fashion", "Accessories"], audience: "Global", mark: "Z", budget: ["under999", "under1999", "splurge"] },
  { id: "asos", name: "ASOS", tagline: "For every version of you", categories: ["Fashion", "Accessories"], audience: "Global", mark: "ASOS", budget: ["under999", "under1999", "splurge"] },
  { id: "tanishq", name: "Tanishq", tagline: "A little forever piece", categories: ["Jewellery"], audience: "India", mark: "T", budget: ["splurge"] },
  { id: "caratLane", name: "CaratLane", tagline: "Everyday sparkle, sorted", categories: ["Jewellery"], audience: "India", mark: "C", budget: ["under1999", "splurge"] },
  { id: "giva", name: "GIVA", tagline: "Silver looks good on you", categories: ["Jewellery"], audience: "India", mark: "G", budget: ["under499", "under999", "under1999", "splurge"] },
  { id: "pinterest", name: "Pinterest", tagline: "Go on, make a mood board", categories: ["Inspiration"], audience: "Global", mark: "P", budget: ["under499", "under999", "under1999", "splurge"] },
];
