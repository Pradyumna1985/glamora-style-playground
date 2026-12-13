import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, Heart, Trash2 } from "lucide-react";
import { storeHomeUrl } from "@/config/links";
import { outfits } from "@/data/outfits";
import { stores } from "@/data/stores";
import { vibes } from "@/data/vibes";
import type { SavedItem, SavedKind } from "@/lib/saved";
import { readSavedItems, recordRecentStore, savedChangeEvent, toggleSavedItem } from "@/lib/saved";
import { useToast } from "./ToastProvider";

type SavedFilter = SavedKind | "all";
const filters: Array<{ id: SavedFilter; label: string }> = [{ id: "all", label: "Everything" }, { id: "vibe", label: "Vibes" }, { id: "outfit", label: "Outfits" }, { id: "store", label: "Shops" }];

export function SavedPage() {
  const [items, setItems] = useState<SavedItem[]>(() => readSavedItems());
  const [filter, setFilter] = useState<SavedFilter>("all");
  const { notify } = useToast();
  useEffect(() => {
    const sync = () => setItems(readSavedItems());
    window.addEventListener(savedChangeEvent, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(savedChangeEvent, sync); window.removeEventListener("storage", sync); };
  }, []);

  const visibleItems = useMemo(() => items.filter((item) => filter === "all" || item.kind === filter).slice().reverse(), [items, filter]);
  const remove = (item: SavedItem) => {
    toggleSavedItem(item.kind, item.id);
    setItems(readSavedItems());
    notify("Removed from your saved collection");
  };

  return (
    <section className="saved-section section-block" id="saved" aria-labelledby="saved-title">
      <div className="section-heading saved-section-heading"><div><p className="eyebrow-label"><Bookmark size={14} aria-hidden="true" /> YOUR LITTLE COLLECTION</p><h2 id="saved-title">Saved for <em>later.</em></h2></div><span className="saved-count">{items.length} {items.length === 1 ? "save" : "saves"}</span></div>
      <div className="saved-toolbar"><div className="saved-filters" role="group" aria-label="Filter saved items">{filters.map((item) => <button key={item.id} type="button" className={filter === item.id ? "is-active" : ""} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>{item.label}</button>)}</div><span>All the things you don’t want to lose.</span></div>
      {visibleItems.length ? <div className="saved-grid">{visibleItems.map((item) => {
        if (item.kind === "vibe") {
          const vibe = vibes.find((entry) => entry.id === item.id);
          if (!vibe) return null;
          return <article className="saved-card saved-card--vibe" key={`${item.kind}-${item.id}`}><div className="saved-card-icon">{vibe.emoji}</div><span className="saved-kind-label">VIBE</span><h3>{vibe.name}</h3><p>{vibe.shortDescription}</p><div className="saved-card-actions"><a href="#vibes" onClick={() => notify("Your vibe mood boards are up above ✨")}>Explore vibes <ArrowUpRight size={14} /></a><button type="button" onClick={() => remove(item)} aria-label={`Remove ${vibe.name} from saved`}><Trash2 size={15} /></button></div></article>;
        }
        if (item.kind === "outfit") {
          const outfit = outfits.find((entry) => entry.id === item.id);
          if (!outfit) return null;
          return <article className="saved-card saved-card--outfit" key={`${item.kind}-${item.id}`}><div className="saved-card-icon">👗</div><span className="saved-kind-label">OUTFIT</span><h3>{outfit.title}</h3><p>{outfit.note}</p><div className="saved-card-actions"><a href="#outfit-of-the-day">See the daily edit <ArrowUpRight size={14} /></a><button type="button" onClick={() => remove(item)} aria-label={`Remove ${outfit.title} from saved`}><Trash2 size={15} /></button></div></article>;
        }
        const store = stores.find((entry) => entry.id === item.id);
        if (!store) return null;
        return <article className="saved-card saved-card--store" key={`${item.kind}-${item.id}`}><div className="saved-store-mark">{store.mark}</div><span className="saved-kind-label">SHOP</span><h3>{store.name}</h3><p>{store.tagline}</p><div className="saved-card-actions"><a href={storeHomeUrl(store.id)} target="_blank" rel="noopener noreferrer sponsored" onClick={() => recordRecentStore(store.id)}>Shop now <ArrowUpRight size={14} /></a><button type="button" onClick={() => remove(item)} aria-label={`Remove ${store.name} from saved`}><Trash2 size={15} /></button></div></article>;
      })}</div> : <div className="saved-empty"><span>💌</span><h3>{filter === "all" ? "Your collection is ready for a crush." : `No ${filter}s saved yet.`}</h3><p>Tap the little heart on a vibe, outfit, or shop to keep it close.</p><a href="#vibes">Find something to save <Heart size={15} /></a></div>}
    </section>
  );
}
