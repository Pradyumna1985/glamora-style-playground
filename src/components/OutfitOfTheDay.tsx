import { useEffect, useState } from "react";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { storeSearchUrl } from "@/config/links";
import { getDailyOutfit } from "@/data/outfits";
import { vibeDiscoveryMeta, vibes } from "@/data/vibes";
import { hasSavedItem, recordRecentStore, savedChangeEvent, toggleSavedItem } from "@/lib/saved";
import { useToast } from "./ToastProvider";

const itemEmoji: Record<string, string> = { Top: "👚", Bottom: "👖", Jewellery: "💎", Bag: "👜", Footwear: "👟" };

function photoUrl(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=84`;
}

export function OutfitOfTheDay() {
  const outfit = getDailyOutfit();
  const vibe = vibes.find((item) => item.id === outfit.vibeId) ?? vibes[0];
  const cover = vibeDiscoveryMeta[outfit.vibeId].moodboard[0];
  const [saved, setSaved] = useState(() => hasSavedItem("outfit", outfit.id));
  const { notify } = useToast();
  const today = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric" }).format(new Date());

  useEffect(() => {
    const syncSaved = () => setSaved(hasSavedItem("outfit", outfit.id));
    window.addEventListener(savedChangeEvent, syncSaved);
    window.addEventListener("storage", syncSaved);
    return () => { window.removeEventListener(savedChangeEvent, syncSaved); window.removeEventListener("storage", syncSaved); };
  }, [outfit.id]);

  const toggleSave = () => {
    const next = toggleSavedItem("outfit", outfit.id);
    setSaved(next);
    notify(next ? "Today’s fit saved to your collection 💖" : "Today’s fit removed from Saved");
  };

  return (
    <section className="ootd-section section-block" id="outfit-of-the-day" aria-labelledby="ootd-title">
      <div className="section-heading ootd-section-heading">
        <div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> THE DAILY FIT CHECK</p><h2 id="ootd-title">Outfit of the <em>day.</em></h2></div>
        <span className="ootd-date">{today}</span>
      </div>
      <article className="ootd-card">
        <div className="ootd-visual">
          <img src={photoUrl(cover, 960)} srcSet={`${photoUrl(cover, 480)} 480w, ${photoUrl(cover, 760)} 760w, ${photoUrl(cover, 1100)} 1100w`} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 42vw, 520px" alt={outfit.imageAlt} loading="lazy" />
          <span className="ootd-image-wash" />
          <span className="ootd-sticker"><Sparkles size={14} /> TODAY’S MOOD</span>
          <button className={`ootd-save ${saved ? "is-saved" : ""}`} type="button" onClick={toggleSave} aria-label={`${saved ? "Remove" : "Save"} ${outfit.title}`} aria-pressed={saved}><Heart size={19} fill={saved ? "currentColor" : "none"} /></button>
          <div className="ootd-look-title"><span>{vibe.name.toUpperCase()} ENERGY</span><h3>{outfit.title}</h3><p>{outfit.note}</p></div>
        </div>
        <div className="ootd-items-panel">
          <div className="ootd-items-heading"><div><span>THE LINEUP</span><h3>Five pieces. Whole look.</h3></div><span className="ootd-item-count">05</span></div>
          <div className="ootd-item-list">{outfit.items.map((item) => {
            const url = storeSearchUrl("myntra", item.searchQuery);
            return <div className="ootd-item" key={item.category}>
              <span className="ootd-item-emoji" aria-hidden="true">{itemEmoji[item.category]}</span>
              <div className="ootd-item-copy"><span>{item.category}</span><strong>{item.name}</strong></div>
              <a href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore("myntra"); notify("Opening Myntra in a new tab 🛍️"); }} aria-label={`Find ${item.name} on Myntra`}>Find it <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>;
          })}</div>
          <p className="ootd-footnote">Ideas only. Pick your favorite shop and make it yours ✨</p>
        </div>
      </article>
    </section>
  );
}
