import type { QuizQuestion } from "./types";

export const quizQuestions: QuizQuestion[] = [
  { id: "occasion", prompt: "What are we getting dressed for?", dimension: "occasion", answers: [
    { label: "Everyday plans", emoji: "☕", vibeId: "clean-girl" }, { label: "Big night out", emoji: "🪩", vibeId: "party-glam" }, { label: "A celebration", emoji: "🪷", vibeId: "festive" }, { label: "The work thing", emoji: "💼", vibeId: "office-chic" },
  ] },
  { id: "color", prompt: "Pick your colour mood.", dimension: "color", answers: [
    { label: "Creamy neutrals", emoji: "🤍", vibeId: "old-money" }, { label: "Pink + pastels", emoji: "🎀", vibeId: "korean-chic" }, { label: "Bold + bright", emoji: "🌈", vibeId: "y2k" }, { label: "Earthy tones", emoji: "🌾", vibeId: "boho" },
  ] },
  { id: "budget", prompt: "Your shopping mood today?", dimension: "budget", answers: [
    { label: "Cute on a budget", emoji: "🪙", vibeId: "y2k" }, { label: "A few good pieces", emoji: "🧺", vibeId: "clean-girl" }, { label: "Worth the splurge", emoji: "✨", vibeId: "old-money" }, { label: "Mix it up", emoji: "💅", vibeId: "ethnic-fusion" },
  ] },
  { id: "mood", prompt: "How do you want the fit to feel?", dimension: "mood", answers: [
    { label: "Effortlessly cool", emoji: "😎", vibeId: "clean-girl" }, { label: "Romantic + soft", emoji: "🌸", vibeId: "korean-chic" }, { label: "Main character", emoji: "💃", vibeId: "party-glam" }, { label: "Free-spirited", emoji: "🌼", vibeId: "boho" },
  ] },
  { id: "detail", prompt: "Choose your finishing touch.", dimension: "detail", answers: [
    { label: "A little gold", emoji: "✨", vibeId: "old-money" }, { label: "Big earrings", emoji: "💫", vibeId: "festive" }, { label: "Cute bag moment", emoji: "👜", vibeId: "y2k" }, { label: "Something handmade", emoji: "🧶", vibeId: "boho" },
  ] },
];
