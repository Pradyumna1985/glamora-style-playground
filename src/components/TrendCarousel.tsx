import { useRef, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { storeSearchUrl } from "@/config/links";
import { trends } from "@/data/trends";
import { vibes } from "@/data/vibes";
import { recordRecentStore } from "@/lib/saved";
import { useToast } from "./ToastProvider";
import { useReducedMotion } from "framer-motion";

const trendColor = ["rose", "lavender", "butter", "mint", "peach", "rose", "lavender"];

export function TrendCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { notify } = useToast();
  const move = (direction: -1 | 1) => scroller.current?.scrollBy({ left: direction * Math.max(260, scroller.current.clientWidth * .72), behavior: reduceMotion ? "auto" : "smooth" });
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <section className="trends-section section-block" id="trends" aria-labelledby="trends-title">
      <div className="section-heading trends-section-heading"><div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> TRENDING THIS WEEK</p><h2 id="trends-title">The scroll-stopping <em>stuff.</em></h2></div><div className="trend-arrows"><button type="button" onClick={() => move(-1)} aria-label="Previous trends"><ArrowLeft /></button><button type="button" onClick={() => move(1)} aria-label="More trends"><ArrowRight /></button></div></div>
      <div className="trend-rail" ref={scroller} role="region" aria-roledescription="carousel" aria-label="Trending fashion ideas" tabIndex={0} onKeyDown={onKeyDown}>
        {trends.map((trend, index) => {
          const vibeNames = trend.vibeIds.slice(0, 2).map((id) => vibes.find((vibe) => vibe.id === id)?.name).filter((name): name is string => !!name);
          const url = storeSearchUrl("myntra", trend.searchQuery);
          return <article className={`trend-card trend-card--${trendColor[index % trendColor.length]}`} key={trend.id}>
            <div className="trend-card-art"><span className="trend-emoji" aria-hidden="true">{trend.emoji}</span><span className="trend-orbit" aria-hidden="true">✦</span><span className="trend-index">0{index + 1}</span></div>
            <div className="trend-card-copy"><span className="trend-tag">ON THE MOOD BOARD</span><h3>{trend.name}</h3><p>{trend.note}</p><div className="trend-vibes">{vibeNames.map((name) => <span key={name}>{name}</span>)}</div><a href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore("myntra"); notify(`Opening ${trend.name} finds in a new tab 🛍️`); }}>Find the trend <ArrowUpRight size={14} aria-hidden="true" /></a></div>
          </article>;
        })}
      </div>
      <p className="carousel-hint">Swipe to scroll, or focus the rail and use your ← → keys.</p>
    </section>
  );
}
