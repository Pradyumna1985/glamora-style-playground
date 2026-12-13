import { useMemo, useState } from "react";
import { ArrowUpRight, Gift, Sparkles } from "lucide-react";
import { storeSearchUrl } from "@/config/links";
import { giftIdeas, giftOccasions, type GiftOccasion } from "@/data/gifts";
import type { BudgetTier } from "@/data/types";
import { stores } from "@/data/stores";
import { recordRecentStore } from "@/lib/saved";
import { useToast } from "./ToastProvider";

const giftBudgets: Array<{ id: BudgetTier; label: string }> = [
  { id: "under499", label: "Under ₹499" }, { id: "under999", label: "Under ₹999" }, { id: "under1999", label: "Under ₹1,999" }, { id: "splurge", label: "Splurge" },
];
const budgetCap: Partial<Record<BudgetTier, number>> = { under499: 499, under999: 999, under1999: 1999 };

function priceHint(max: number) {
  if (max <= 499) return "IDEA: UNDER ₹499";
  if (max <= 999) return "IDEA: UNDER ₹999";
  if (max <= 1999) return "IDEA: UNDER ₹1,999";
  return "A LITTLE SPLURGE";
}

export function GiftFinder() {
  const [occasion, setOccasion] = useState<GiftOccasion>("Birthday");
  const [budget, setBudget] = useState<BudgetTier>("under999");
  const { notify } = useToast();
  const ideas = useMemo(() => giftIdeas.filter((idea) => {
    if (idea.occasion !== occasion) return false;
    const cap = budgetCap[budget];
    return cap ? idea.maxBudget <= cap : idea.maxBudget >= 2000;
  }), [occasion, budget]);

  return (
    <section className="gift-section section-block" id="gift-finder" aria-labelledby="gift-title">
      <div className="section-heading gift-section-heading"><div><p className="eyebrow-label"><Gift size={14} aria-hidden="true" /> THE GIFT FINDER</p><h2 id="gift-title">Good gift. <em>Great friend.</em></h2></div><p>Thoughtful ideas, minus the 27 open tabs.</p></div>
      <div className="gift-controls">
        <div className="gift-control-group"><span>THE OCCASION</span><div className="occasion-options" role="group" aria-label="Choose gift occasion">{giftOccasions.map((item) => <button key={item} className={occasion === item ? "is-active" : ""} type="button" onClick={() => setOccasion(item)} aria-pressed={occasion === item}>{item}</button>)}</div></div>
        <div className="gift-control-group gift-budget-group"><span>THE BUDGET</span><div className="gift-budget-options" role="group" aria-label="Choose gift budget">{giftBudgets.map((item) => <button key={item.id} className={budget === item.id ? "is-active" : ""} type="button" onClick={() => setBudget(item.id)} aria-pressed={budget === item.id}>{item.label}</button>)}</div></div>
      </div>
      <div className="gift-results-heading"><span>{ideas.length ? `${ideas.length} ideas for ${occasion.toLowerCase()}` : "A little more room in the budget?"}</span><span><Sparkles size={13} aria-hidden="true" /> Curated for the moment</span></div>
      {ideas.length ? <div className="gift-grid">{ideas.map((idea, index) => {
        const store = stores.find((item) => item.id === idea.storeId);
        if (!store) return null;
        const url = storeSearchUrl(idea.storeId, idea.searchQuery);
        return <article className={`gift-card gift-card--${index % 4}`} key={idea.id}><div className="gift-card-top"><span className="gift-emoji" aria-hidden="true">{idea.emoji}</span><span className="gift-budget-label">{priceHint(idea.maxBudget)}</span></div><h3>{idea.name}</h3><p>{idea.note}</p><a href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore(idea.storeId); notify(`Opening ${store.name} gift ideas in a new tab 🛍️`); }}>Find the idea on {store.name}<ArrowUpRight size={14} aria-hidden="true" /></a></article>;
      })}</div> : <div className="gift-empty"><span>🎁</span><p>We’re short on ideas at this price. Bump the budget one notch for a few more cute picks.</p></div>}
      <p className="gift-price-note">Budget labels are idea ranges, not live product prices. Check the shop for current prices.</p>
    </section>
  );
}
