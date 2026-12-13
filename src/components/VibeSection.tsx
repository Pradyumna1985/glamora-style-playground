import { useEffect, useMemo, useState, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Heart, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { storeSearchUrl, type StoreId } from "@/config/links";
import { stores } from "@/data/stores";
import { vibeDiscoveryMeta, vibes } from "@/data/vibes";
import type { Audience, BudgetTier, StoreCategory, Vibe } from "@/data/types";
import type { StoryCategory } from "@/data/stories";
import { readSavedItems, recordRecentStore, savedChangeEvent, toggleSavedItem } from "@/lib/saved";
import { useToast } from "./ToastProvider";

type CategoryFilter = StoreCategory | "All";
type AudienceFilter = Audience | "All";
type BudgetFilter = BudgetTier | "All";

const categories: CategoryFilter[] = ["All", "Fashion", "Jewellery", "Accessories", "Beauty"];
const shopDestinations: StoreId[] = ["myntra", "ajio", "amazon", "flipkart", "meesho", "nykaaFashion", "pinterest"];
const storyToCategory: Record<string, CategoryFilter> = { clothing: "Fashion", jewellery: "Jewellery", bags: "Accessories", footwear: "Accessories", accessories: "Accessories", beauty: "Beauty", festive: "Fashion" };

function photoUrl(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=82`;
}

type FilterValues = {
  category: CategoryFilter;
  setCategory: (value: CategoryFilter) => void;
  audience: AudienceFilter;
  setAudience: (value: AudienceFilter) => void;
  budget: BudgetFilter;
  setBudget: (value: BudgetFilter) => void;
  onClear: () => void;
};

function FilterFields({ category, setCategory, audience, setAudience, budget, setBudget, onClear }: FilterValues) {
  return (
    <>
      <fieldset className="filter-group">
        <legend>Style category</legend>
        <div className="filter-chips">
          {categories.map((value) => <button className={`filter-chip ${category === value ? "is-active" : ""}`} key={value} type="button" onClick={() => setCategory(value)} aria-pressed={category === value}>{value}</button>)}
        </div>
      </fieldset>
      <label className="filter-select"><span>Shop in</span><span className="filter-select-control"><select value={audience} onChange={(event) => setAudience(event.target.value as AudienceFilter)}><option value="All">India + global</option><option value="India">India</option><option value="Global">Global</option></select><ChevronDown size={15} aria-hidden="true" /></span></label>
      <label className="filter-select"><span>Budget mood</span><span className="filter-select-control"><select value={budget} onChange={(event) => setBudget(event.target.value as BudgetFilter)}><option value="All">Any budget</option><option value="under499">Under ₹499</option><option value="under999">Under ₹999</option><option value="under1999">Under ₹1,999</option><option value="splurge">Splurge</option></select><ChevronDown size={15} aria-hidden="true" /></span></label>
      <button type="button" className="filter-reset" onClick={onClear}>Reset filters</button>
    </>
  );
}

function VibeCard({ vibe, index, onOpen, onToggleSave, saved }: { vibe: Vibe; index: number; onOpen: () => void; onToggleSave: () => void; saved: boolean }) {
  const reduceMotion = useReducedMotion();
  const meta = vibeDiscoveryMeta[vibe.id];
  const photoId = meta.moodboard[0];
  return (
    <motion.article className="vibe-card" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .35, delay: (index % 3) * .045 }}>
      <Dialog.Trigger asChild><button className="vibe-card-image" type="button" onClick={onOpen} aria-label={`Open the ${vibe.name} mood board`} style={{ "--vibe-accent": vibe.accent } as CSSProperties}>
        <img src={photoUrl(photoId, 520)} srcSet={`${photoUrl(photoId, 360)} 360w, ${photoUrl(photoId, 720)} 720w`} sizes="(max-width: 767px) 46vw, (max-width: 1023px) 44vw, 26vw" alt={`${vibe.name} style inspiration`} loading="lazy" />
        <span className="vibe-card-wash" />
        <span className="vibe-card-emoji" aria-hidden="true">{vibe.emoji}</span>
        <span className="vibe-market-tag">{meta.audience === "Both" ? "INDIA + GLOBAL" : meta.audience.toUpperCase()}</span>
        <span className="vibe-card-open">Mood board <ArrowUpRight size={14} aria-hidden="true" /></span>
      </button></Dialog.Trigger>
      <div className="vibe-card-copy">
        <div className="vibe-card-title-row"><h3>{vibe.name}</h3><button className={`save-vibe-button ${saved ? "is-saved" : ""}`} type="button" aria-label={`${saved ? "Remove" : "Save"} ${vibe.name}`} aria-pressed={saved} onClick={onToggleSave}><Heart size={17} fill={saved ? "currentColor" : "none"} /></button></div>
        <p>{vibe.shortDescription}</p>
        <div className="vibe-card-tags">{vibe.categories.slice(0, 2).map((category) => <span key={category}>{category}</span>)}<span>{meta.budgets.includes("splurge") ? "Splurge-ready" : "Budget-friendly"}</span></div>
      </div>
      <Dialog.Trigger asChild><button className="vibe-card-mobile-open" type="button" onClick={onOpen}>Explore the vibe <ArrowUpRight size={15} aria-hidden="true" /></button></Dialog.Trigger>
    </motion.article>
  );
}

function VibeDetail({ vibe, saved, onSave, onToast }: { vibe: Vibe; saved: boolean; onSave: () => void; onToast: (message: string) => void }) {
  const meta = vibeDiscoveryMeta[vibe.id];
  return (
    <>
      <div className="vibe-detail-header">
        <div className="vibe-detail-heading"><span className="vibe-detail-emoji" aria-hidden="true">{vibe.emoji}</span><div><p className="eyebrow-label">YOUR MOOD BOARD</p><Dialog.Title className="vibe-detail-title">{vibe.name}</Dialog.Title><Dialog.Description id={`vibe-dialog-description-${vibe.id}`} className="vibe-detail-description">{vibe.description}</Dialog.Description></div></div>
        <button type="button" className={`vibe-save-detail ${saved ? "is-saved" : ""}`} onClick={onSave} aria-pressed={saved}><Heart size={17} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save this vibe"}</button>
      </div>
      <div className="vibe-detail-body">
        <div className="vibe-moodboard" aria-label={`${vibe.name} mood board images`}>
          {meta.moodboard.map((photo, index) => <div className={`moodboard-photo moodboard-photo--${index + 1}`} key={`${photo}-${index}`}><img src={photoUrl(photo, index === 0 ? 900 : 620)} srcSet={`${photoUrl(photo, 360)} 360w, ${photoUrl(photo, 720)} 720w, ${photoUrl(photo, 1000)} 1000w`} sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 520px" alt={`${vibe.name} look ${index + 1}`} loading="lazy" /></div>)}
          <span className="moodboard-note">SAVE THIS ENERGY ✨</span>
        </div>
        <div className="vibe-detail-info">
          <div className="vibe-detail-block"><h3>Start with these</h3><div className="vibe-detail-pills">{vibe.keyItems.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="vibe-detail-block"><h3>Jewellery mood</h3><div className="vibe-detail-pills">{vibe.jewelleryIdeas.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="vibe-detail-block"><h3>Little extras</h3><div className="vibe-detail-pills">{vibe.accessoryIdeas.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="vibe-shop-links"><h3>Shop this vibe</h3><p>Pick your favorite rabbit hole. New tab, happy scrolling.</p><div className="vibe-shop-grid">
            {shopDestinations.map((storeId) => {
              const store = stores.find((candidate) => candidate.id === storeId);
              if (!store) return null;
              const url = storeSearchUrl(storeId, vibe.searchTerms[0]);
              return <a key={storeId} href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore(storeId); onToast(`Opening ${store.name} in a new tab 🛍️`); }}><span>{store.mark}</span>{store.name}<ArrowUpRight size={13} aria-hidden="true" /></a>;
            })}
          </div></div>
        </div>
      </div>
    </>
  );
}

export function VibeSection({ selectedStory, onClearStory }: { selectedStory: StoryCategory | null; onClearStory: () => void }) {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [audience, setAudience] = useState<AudienceFilter>("All");
  const [budget, setBudget] = useState<BudgetFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selected, setSelected] = useState<Vibe | null>(null);
  const [savedVibes, setSavedVibes] = useState(() => new Set(readSavedItems().filter((item) => item.kind === "vibe").map((item) => item.id)));
  const savedVibe = selected ? savedVibes.has(selected.id) : false;
  const { notify } = useToast();

  useEffect(() => {
    setCategory(selectedStory ? storyToCategory[selectedStory.id] ?? "All" : "All");
  }, [selectedStory]);
  useEffect(() => {
    const syncSavedVibes = () => setSavedVibes(new Set(readSavedItems().filter((item) => item.kind === "vibe").map((item) => item.id)));
    window.addEventListener(savedChangeEvent, syncSavedVibes);
    window.addEventListener("storage", syncSavedVibes);
    return () => { window.removeEventListener(savedChangeEvent, syncSavedVibes); window.removeEventListener("storage", syncSavedVibes); };
  }, []);

  const filteredVibes = useMemo(() => vibes.filter((vibe) => {
    const meta = vibeDiscoveryMeta[vibe.id];
    const matchesCategory = category === "All" || vibe.categories.includes(category);
    const matchesAudience = audience === "All" || meta.audience === "Both" || meta.audience === audience;
    const matchesBudget = budget === "All" || meta.budgets.includes(budget);
    return matchesCategory && matchesAudience && matchesBudget;
  }), [category, audience, budget]);

  const updateCategory = (value: CategoryFilter) => {
    setCategory(value);
    if (selectedStory && value !== storyToCategory[selectedStory.id]) onClearStory();
  };
  const clearFilters = () => { setCategory("All"); setAudience("All"); setBudget("All"); onClearStory(); };
  const updateSavedVibes = (vibeId: string, saved: boolean) => setSavedVibes((current) => {
    const next = new Set(current);
    if (saved) next.add(vibeId);
    else next.delete(vibeId);
    return next;
  });
  const openVibe = (vibe: Vibe) => setSelected(vibe);
  const toggleSelectedSave = () => {
    if (!selected) return;
    const saved = toggleSavedItem("vibe", selected.id);
    updateSavedVibes(selected.id, saved);
    notify(saved ? `${selected.name} saved to your collection 💖` : `${selected.name} removed from Saved`);
  };
  const saveCardVibe = (vibe: Vibe) => {
    const saved = toggleSavedItem("vibe", vibe.id);
    updateSavedVibes(vibe.id, saved);
    notify(saved ? `${vibe.name} saved to your collection 💖` : `${vibe.name} removed from Saved`);
  };

  const fields = { category, setCategory: updateCategory, audience, setAudience, budget, setBudget, onClear: clearFilters };
  const activeFilterCount = [category !== "All", audience !== "All", budget !== "All"].filter(Boolean).length;

  return (
    <Dialog.Root open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
      <section className="vibe-section section-block" id="vibes" aria-labelledby="vibes-title">
        <div className="section-heading vibe-section-heading">
          <div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> PICK YOUR VIBE</p><h2 id="vibes-title">A whole mood, <em>actually.</em></h2></div>
          <p className="vibe-heading-note">Find the aesthetic that feels like you.</p>
        </div>

        <div className="vibe-mobile-filter md:hidden">
          <Dialog.Root open={filterOpen} onOpenChange={setFilterOpen}>
            <Dialog.Trigger asChild><button className="filter-open-button" type="button"><SlidersHorizontal size={16} /> Filters{activeFilterCount > 0 && <span>{activeFilterCount}</span>}</button></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="filter-sheet-overlay" />
              <Dialog.Content className="filter-sheet-content" aria-describedby="filter-sheet-description">
                <div className="filter-sheet-grabber" aria-hidden="true" />
                <div className="filter-sheet-head"><div><Dialog.Title>Find your kind of vibe</Dialog.Title><Dialog.Description id="filter-sheet-description">Mix the filters. Follow the feeling.</Dialog.Description></div><Dialog.Close asChild><button className="dialog-close" type="button" aria-label="Close filters"><X /></button></Dialog.Close></div>
                <FilterFields {...fields} />
                <Dialog.Close asChild><button type="button" className="button-primary filter-apply">Show {filteredVibes.length} {filteredVibes.length === 1 ? "vibe" : "vibes"}<Check size={16} /></button></Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <span>{filteredVibes.length} vibes to fall for</span>
        </div>

        <div className="vibe-tablet-filters hidden md:flex lg:hidden">
          <label>Category <select value={category} onChange={(event) => updateCategory(event.target.value as CategoryFilter)}>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Shop in <select value={audience} onChange={(event) => setAudience(event.target.value as AudienceFilter)}><option value="All">India + Global</option><option value="India">India</option><option value="Global">Global</option></select></label>
          <label>Budget <select value={budget} onChange={(event) => setBudget(event.target.value as BudgetFilter)}><option value="All">Any budget</option><option value="under499">Under ₹499</option><option value="under999">Under ₹999</option><option value="under1999">Under ₹1,999</option><option value="splurge">Splurge</option></select></label>
          <button type="button" onClick={clearFilters}>Reset</button>
        </div>

        <div className="vibe-layout">
          <aside className="vibe-sidebar hidden lg:block" aria-label="Filter vibes">
            <div className="sidebar-title"><SlidersHorizontal size={17} /><h3>Make it yours</h3></div>
            <p>Pick a lane. Or don’t.</p>
            <FilterFields {...fields} />
          </aside>
          <div className="vibe-results">
            <div className="vibe-results-head"><span>{filteredVibes.length} moods, zero wrong answers</span>{activeFilterCount > 0 && <button type="button" onClick={clearFilters}>Clear all</button>}</div>
            <AnimatePresence mode="popLayout">
              {filteredVibes.length > 0 ? <div className="vibe-grid" key={`${category}-${audience}-${budget}`}>{filteredVibes.map((vibe, index) => <VibeCard key={vibe.id} vibe={vibe} index={index} onOpen={() => openVibe(vibe)} saved={savedVibes.has(vibe.id)} onToggleSave={() => saveCardVibe(vibe)} />)}</div> : <div className="vibe-empty"><span>🫠</span><h3>No vibes match those filters.</h3><p>Try a different combo. Your people are in here.</p><button type="button" onClick={clearFilters}>Clear filters</button></div>}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Dialog.Portal>
        <Dialog.Overlay className="vibe-dialog-overlay" />
        <Dialog.Content className="vibe-dialog-content" aria-describedby={selected ? `vibe-dialog-description-${selected.id}` : undefined}>
          {selected && <>
            <Dialog.Close asChild><button className="dialog-close vibe-dialog-close" type="button" aria-label="Close vibe mood board"><X /></button></Dialog.Close>
            <div className="vibe-dialog-scroll"><VibeDetail vibe={selected} saved={savedVibe} onSave={toggleSelectedSave} onToast={notify} /></div>
          </>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
