import { useMemo } from "react";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { budgetSearchUrl, searchAllStores } from "@/config/links";
import { stores } from "@/data/stores";
import type { BudgetTier } from "@/data/types";
import { recordRecentStore } from "@/lib/saved";
import { SearchField } from "./SearchField";
import { useToast } from "./ToastProvider";

const budgetOptions: Array<{ id: BudgetTier; label: string; line: string }> = [
  { id: "under499", label: "Under ₹499", line: "Little treats, lovely prices" },
  { id: "under999", label: "Under ₹999", line: "A cute find, no overthinking" },
  { id: "under1999", label: "Under ₹1,999", line: "Main-character budget" },
  { id: "splurge", label: "Splurge", line: "Worth the wishlist" },
];

const quickSearches = ["gold hoop earrings", "linen co-ord set", "claw clips"];

export function FindItEverywhere({ query, onQueryChange }: { query: string; onQueryChange: (value: string) => void }) {
  const { notify } = useToast();
  const results = useMemo(() => query.trim() ? searchAllStores(query.trim()) : [], [query]);

  return (
    <>
      <section className="find-section section-block" id="find-it" aria-labelledby="find-title">
        <div className="section-heading find-heading">
          <div><p className="eyebrow-label"><Search size={14} aria-hidden="true" /> THE GOOD-FIND SHORTCUT</p><h2 id="find-title">Find it <em>everywhere.</em></h2></div>
          <p>One search. Your favorite rabbit holes.</p>
        </div>
        <div className="find-search-panel">
          <span className="find-search-sparkle" aria-hidden="true">✦</span>
          <SearchField className="find-search-field" value={query} onChange={onQueryChange} onSubmit={() => document.getElementById("find-results")?.scrollIntoView({ block: "center" })} />
          <div className="quick-searches"><span>TRY</span>{quickSearches.map((term) => <button type="button" key={term} onClick={() => onQueryChange(term)}>{term}</button>)}</div>
        </div>
        <div className="find-results" id="find-results" aria-live="polite">
          {results.length ? <><div className="find-results-heading"><span>Search “{query.trim()}” on</span><span>{results.length} spots</span></div><div className="search-destinations">
            {results.map(({ storeId, url }) => {
              const store = stores.find((candidate) => candidate.id === storeId);
              if (!store) return null;
              return <a key={storeId} href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore(storeId); notify(`Opening ${store.name} in a new tab 🛍️`); }}><span className="destination-mark">{store.mark}</span><span>{store.name}</span><ArrowUpRight size={15} aria-hidden="true" /></a>;
            })}
          </div></> : <p className="search-hint">Type an item and we’ll line up seven places to look ✨</p>}
        </div>
      </section>

      <section className="budget-section section-block" id="budgets" aria-labelledby="budget-title">
        <div className="section-heading budget-heading">
          <div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> SHOP BY BUDGET</p><h2 id="budget-title">Cute finds, <em>your price.</em></h2></div>
          <p>Opens a price-filtered Amazon India search.</p>
        </div>
        <div className="budget-chips">{budgetOptions.map((option, index) => <a key={option.id} className={`budget-card budget-card--${index + 1}`} href={budgetSearchUrl(option.id, "women fashion accessories")} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore("amazon"); notify(`Opening Amazon India ${option.label} finds in a new tab 🛍️`); }}><span className="budget-card-emoji" aria-hidden="true">{["🪙", "🛍️", "💅", "✨"][index]}</span><span className="budget-card-copy"><strong>{option.label}</strong><span>{option.line}</span></span><ArrowUpRight size={16} aria-hidden="true" /></a>)}</div>
      </section>
    </>
  );
}
