import type { CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import { storyCategories, type StoryCategory } from "@/data/stories";

type StoryCirclesProps = {
  selected: StoryCategory | null;
  onSelect: (story: StoryCategory | null) => void;
};

export function StoryCircles({ selected, onSelect }: StoryCirclesProps) {
  return (
    <section className="stories-section section-block" id="stories" aria-labelledby="stories-title">
      <div className="section-heading stories-heading">
        <div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> LITTLE STYLE SHORTCUTS</p><h2 id="stories-title">Tap into your <em>thing.</em></h2></div>
        <button className={`all-stories ${selected === null ? "is-active" : ""}`} type="button" onClick={() => onSelect(null)} aria-pressed={selected === null}>All the good stuff <span>↗</span></button>
      </div>
      <div className="stories-rail" role="group" aria-label="Filter by style category">
        {storyCategories.map((story) => (
          <button key={story.id} className={`story-button ${selected?.id === story.id ? "is-selected" : ""}`} type="button" onClick={() => onSelect(story)} aria-pressed={selected?.id === story.id}>
            <span className="story-ring"><span className="story-face" style={{ "--story-color": story.color } as CSSProperties}><span role="img" aria-label="">{story.emoji}</span></span></span>
            <span className="story-label">{story.label}</span>
          </button>
        ))}
      </div>
      <div className="story-selection" aria-live="polite">
        <span className="story-selection-emoji" aria-hidden="true">{selected?.emoji ?? "💌"}</span>
        <div><strong>{selected ? `${selected.label}, coming right up.` : "A little inspo for every version of you."}</strong><span>{selected?.hint ?? "Save the good ones. Send the great ones to your bestie."}</span></div>
        <span className="story-selection-sparkle" aria-hidden="true">✦</span>
      </div>
      <div className="quick-picks" aria-live="polite" aria-label="Ideas in the selected category">
        <span className="quick-picks-label">{selected ? `${selected.label.toUpperCase()} EDIT` : "A LITTLE OF EVERYTHING"}</span>
        <div className="quick-pick-list">{(selected?.picks ?? ["Soft layers", "Gold hoops", "Mini bags"]).map((pick) => <span key={pick}>{pick}</span>)}</div>
      </div>
    </section>
  );
}
