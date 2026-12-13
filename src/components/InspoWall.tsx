import { ArrowUpRight, Instagram, Pin } from "lucide-react";
import { inspirationUrl } from "@/config/links";
import { inspoIdeas } from "@/data/inspo";
import { recordRecentStore } from "@/lib/saved";

function photoUrl(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=82`;
}

export function InspoWall() {
  return (
    <section className="inspo-section section-block" id="inspo-wall" aria-labelledby="inspo-title">
      <div className="section-heading inspo-section-heading"><div><p className="eyebrow-label"><span aria-hidden="true">✦</span> SAVE IT FOR LATER</p><h2 id="inspo-title">The <em>inspo wall.</em></h2></div><p>A tiny scroll for your next big mood board.</p></div>
      <div className="inspo-masonry">{inspoIdeas.map((idea) => <article className={`inspo-card inspo-card--${idea.height}`} key={idea.id}>
        <img src={photoUrl(idea.imageId, 680)} srcSet={`${photoUrl(idea.imageId, 360)} 360w, ${photoUrl(idea.imageId, 680)} 680w, ${photoUrl(idea.imageId, 1000)} 1000w`} sizes="(max-width: 767px) 47vw, (max-width: 1023px) 30vw, 23vw" alt={idea.alt} loading="lazy" />
        <div className="inspo-card-wash" />
        <span className="inspo-caption">{idea.title}</span>
        <div className="inspo-share-links"><a href={inspirationUrl("pinterest", idea.hashtag)} target="_blank" rel="noopener noreferrer sponsored" aria-label={`Find ${idea.title} ideas on Pinterest`} onClick={() => recordRecentStore("pinterest")}><Pin size={15} /> Pinterest <ArrowUpRight size={12} /></a><a href={inspirationUrl("instagram", idea.hashtag)} target="_blank" rel="noopener noreferrer sponsored" aria-label={`Browse #${idea.hashtag} on Instagram`}><Instagram size={15} /></a></div>
      </article>)}</div>
    </section>
  );
}
