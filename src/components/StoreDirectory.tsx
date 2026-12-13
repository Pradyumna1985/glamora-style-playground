import { useEffect, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, ChevronDown, Heart, MapPin, SlidersHorizontal, X } from "lucide-react";
import { storeHomeUrl, type StoreId } from "@/config/links";
import { stores } from "@/data/stores";
import type { BudgetTier, Market, Store, StoreCategory } from "@/data/types";
import { readRecentStores, readSavedItems, recentStoresChangeEvent, recordRecentStore, savedChangeEvent, toggleSavedItem } from "@/lib/saved";
import { useToast } from "./ToastProvider";

type CategoryFilter = StoreCategory | "All";
type MarketFilter = Market | "All";
type BudgetFilter = BudgetTier | "All";
const categories: CategoryFilter[] = ["All", "Fashion", "Jewellery", "Beauty", "Accessories", "Inspiration"];

type FilterProps = {
  category: CategoryFilter;
  setCategory: (value: CategoryFilter) => void;
  market: MarketFilter;
  setMarket: (value: MarketFilter) => void;
  budget: BudgetFilter;
  setBudget: (value: BudgetFilter) => void;
  clear: () => void;
};

function FilterFields({ category, setCategory, market, setMarket, budget, setBudget, clear }: FilterProps) {
  return <>
    <fieldset className="filter-group"><legend>Category</legend><div className="filter-chips">{categories.map((item) => <button className={`filter-chip ${category === item ? "is-active" : ""}`} type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div></fieldset>
    <label className="filter-select"><span>Market</span><span className="filter-select-control"><select value={market} onChange={(event) => setMarket(event.currentTarget.value as MarketFilter)}><option value="All">India + Global</option><option value="India">India</option><option value="Global">Global</option></select><ChevronDown size={15} aria-hidden="true" /></span></label>
    <label className="filter-select"><span>Budget</span><span className="filter-select-control"><select value={budget} onChange={(event) => setBudget(event.currentTarget.value as BudgetFilter)}><option value="All">Any budget</option><option value="under499">Under ₹499</option><option value="under999">Under ₹999</option><option value="under1999">Under ₹1,999</option><option value="splurge">Splurge</option></select><ChevronDown size={15} aria-hidden="true" /></span></label>
    <button className="filter-reset" type="button" onClick={clear}>Reset filters</button>
  </>;
}

export function StoreDirectory() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [market, setMarket] = useState<MarketFilter>("All");
  const [budget, setBudget] = useState<BudgetFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [recentIds, setRecentIds] = useState<StoreId[]>(() => readRecentStores());
  const [savedIds, setSavedIds] = useState(() => new Set(readSavedItems().filter((item) => item.kind === "store").map((item) => item.id)));
  const { notify } = useToast();

  useEffect(() => {
    const syncRecentStores = () => setRecentIds(readRecentStores());
    const syncSavedStores = () => setSavedIds(new Set(readSavedItems().filter((item) => item.kind === "store").map((item) => item.id)));
    window.addEventListener(recentStoresChangeEvent, syncRecentStores);
    window.addEventListener(savedChangeEvent, syncSavedStores);
    window.addEventListener("storage", syncRecentStores);
    window.addEventListener("storage", syncSavedStores);
    return () => { window.removeEventListener(recentStoresChangeEvent, syncRecentStores); window.removeEventListener(savedChangeEvent, syncSavedStores); window.removeEventListener("storage", syncRecentStores); window.removeEventListener("storage", syncSavedStores); };
  }, []);

  const filteredStores = useMemo(() => stores.filter((store) =>
    (category === "All" || store.categories.includes(category)) &&
    (market === "All" || store.audience === market) &&
    (budget === "All" || store.budget.includes(budget)),
  ), [category, market, budget]);
  const activeFilters = [category !== "All", market !== "All", budget !== "All"].filter(Boolean).length;
  const clear = () => { setCategory("All"); setMarket("All"); setBudget("All"); };
  const fields = { category, setCategory, market, setMarket, budget, setBudget, clear };

  const openStore = (store: Store) => {
    const next = recordRecentStore(store.id);
    setRecentIds(next);
    notify(`Opening ${store.name} in a new tab 🛍️`);
  };
  const toggleStoreSave = (store: Store) => {
    const saved = toggleSavedItem("store", store.id);
    setSavedIds((current) => {
      const next = new Set(current);
      if (saved) next.add(store.id);
      else next.delete(store.id);
      return next;
    });
    notify(saved ? `${store.name} saved to your collection 💖` : `${store.name} removed from Saved`);
  };
  const recentStores = recentIds.map((id) => stores.find((store) => store.id === id)).filter((store): store is Store => !!store);

  return (
    <section className="store-section section-block" id="stores" aria-labelledby="stores-title">
      <div className="section-heading store-section-heading"><div><p className="eyebrow-label"><MapPin size={14} aria-hidden="true" /> YOUR SHOPPING SHORTLIST</p><h2 id="stores-title">All the good <em>shops.</em></h2></div><p>Find your favorites. We’ll send you straight there.</p></div>
      {recentStores.length > 0 && <div className="recent-stores"><div className="recent-stores-heading"><span>RECENTLY VISITED</span><span>Back for another look?</span></div><div className="recent-store-list">{recentStores.map((store) => <a key={store.id} href={storeHomeUrl(store.id)} target="_blank" rel="noopener noreferrer sponsored" onClick={() => openStore(store)}><span>{store.mark}</span>{store.name}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</div></div>}

      <div className="store-mobile-filter md:hidden">
        <Dialog.Root open={filterOpen} onOpenChange={setFilterOpen}>
          <Dialog.Trigger asChild><button className="filter-open-button" type="button"><SlidersHorizontal size={16} /> Filters{activeFilters > 0 && <span>{activeFilters}</span>}</button></Dialog.Trigger>
          <Dialog.Portal><Dialog.Overlay className="filter-sheet-overlay" /><Dialog.Content className="filter-sheet-content store-filter-sheet" aria-describedby="store-filter-description"><div className="filter-sheet-grabber" aria-hidden="true" /><div className="filter-sheet-head"><div><Dialog.Title>Pick your shopping lane</Dialog.Title><Dialog.Description id="store-filter-description">India or global? Budget or splurge?</Dialog.Description></div><Dialog.Close asChild><button className="dialog-close" type="button" aria-label="Close store filters"><X /></button></Dialog.Close></div><FilterFields {...fields} /><Dialog.Close asChild><button className="button-primary filter-apply" type="button">Show {filteredStores.length} shops <Check size={16} /></button></Dialog.Close></Dialog.Content></Dialog.Portal>
        </Dialog.Root>
        <span>{filteredStores.length} shops, one little directory</span>
      </div>

      <div className="store-tablet-filters hidden md:flex lg:hidden">
        <label>Category <select value={category} onChange={(event) => setCategory(event.currentTarget.value as CategoryFilter)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Market <select value={market} onChange={(event) => setMarket(event.currentTarget.value as MarketFilter)}><option value="All">India + Global</option><option value="India">India</option><option value="Global">Global</option></select></label>
        <label>Budget <select value={budget} onChange={(event) => setBudget(event.currentTarget.value as BudgetFilter)}><option value="All">Any</option><option value="under499">Under ₹499</option><option value="under999">Under ₹999</option><option value="under1999">Under ₹1,999</option><option value="splurge">Splurge</option></select></label>
        <button type="button" onClick={clear}>Reset</button>
      </div>

      <div className="store-layout">
        <aside className="store-sidebar hidden lg:block" aria-label="Filter shopping stores"><div className="sidebar-title"><SlidersHorizontal size={17} /><h3>Shop your way</h3></div><p>We’ve got options.</p><FilterFields {...fields} /></aside>
        <div className="store-results"><div className="store-results-heading"><span>{filteredStores.length} destinations to browse</span>{activeFilters > 0 && <button type="button" onClick={clear}>Clear filters</button>}</div>
          <div className="store-grid">{filteredStores.map((store) => <article className="store-card" key={store.id}>
            <div className="store-card-top"><span className={`store-logo store-logo--${store.id}`}>{store.mark}</span><span className={`store-market ${store.audience.toLowerCase()}`}>{store.audience}</span><button className={`store-save ${savedIds.has(store.id) ? "is-saved" : ""}`} type="button" onClick={() => toggleStoreSave(store)} aria-label={`${savedIds.has(store.id) ? "Remove" : "Save"} ${store.name}`} aria-pressed={savedIds.has(store.id)}><Heart size={17} fill={savedIds.has(store.id) ? "currentColor" : "none"} /></button></div>
            <h3>{store.name}</h3><p>{store.tagline}</p><div className="store-card-categories">{store.categories.slice(0, 2).map((item) => <span key={item}>{item}</span>)}</div>
            <a className="store-shop-button" href={storeHomeUrl(store.id)} target="_blank" rel="noopener noreferrer sponsored" onClick={() => openStore(store)}>Shop now <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>)}</div>
          {filteredStores.length === 0 && <div className="vibe-empty"><span>🛍️</span><h3>No shops fit those filters.</h3><p>Try a new category or budget.</p><button type="button" onClick={clear}>Reset filters</button></div>}
        </div>
      </div>
    </section>
  );
}
