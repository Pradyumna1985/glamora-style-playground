import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarClock, Sparkles } from "lucide-react";
import { storeSearchUrl } from "@/config/links";
import { stores } from "@/data/stores";
import { saleWatches } from "@/data/sales";
import { recordRecentStore } from "@/lib/saved";
import { useToast } from "./ToastProvider";

const dayMs = 86_400_000;

function nextOccurrence(startsAt: string, now: number) {
  const date = new Date(startsAt);
  const current = new Date(now);
  const target = new Date(current.getFullYear(), date.getMonth(), date.getDate(), 12);
  if (target.getTime() <= now) target.setFullYear(target.getFullYear() + 1);
  return target;
}

function countdown(target: Date, now: number) {
  const delta = target.getTime() - now;
  if (delta <= 0) return "Season is on the radar";
  const days = Math.ceil(delta / dayMs);
  if (days === 1) return "About a day away";
  if (days < 30) return `About ${days} days away`;
  const months = Math.floor(days / 30);
  const remainingDays = days % 30;
  return remainingDays > 0 ? `About ${months} mo ${remainingDays} days away` : `About ${months} months away`;
}

export function SaleRadar() {
  const [now, setNow] = useState(() => Date.now());
  const { notify } = useToast();
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="sale-section section-block" id="sale-radar" aria-labelledby="sale-title">
      <div className="section-heading sale-section-heading"><div><p className="eyebrow-label"><CalendarClock size={14} aria-hidden="true" /> SALE RADAR</p><h2 id="sale-title">Keep that <em>wishlist ready.</em></h2></div><p>Seasonal watch dates are estimates; shops announce exact days.</p></div>
      <div className="sale-grid">{saleWatches.map((sale, index) => {
        const store = stores.find((item) => item.id === sale.storeId);
        if (!store) return null;
        const url = storeSearchUrl(sale.storeId, sale.searchQuery);
        const target = nextOccurrence(sale.startsAt, now);
        const dateLabel = new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric" }).format(target);
        return <article className={`sale-card sale-card--${index % 4}`} key={sale.id}><div className="sale-card-top"><span className="sale-emoji" aria-hidden="true">{sale.emoji}</span><span className="sale-date">~ {dateLabel}</span></div><span className="sale-countdown">{countdown(target, now)}</span><h3>{sale.name}</h3><p>{sale.note}</p><a href={url} target="_blank" rel="noopener noreferrer sponsored" onClick={() => { recordRecentStore(sale.storeId); notify(`Opening ${store.name} sale search in a new tab 🛍️`); }}>Peek at the edit <ArrowUpRight size={14} aria-hidden="true" /></a><span className="sale-sparkle" aria-hidden="true"><Sparkles size={22} /></span></article>;
      })}</div>
    </section>
  );
}
