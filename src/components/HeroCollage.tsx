import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Heart, Sparkles } from "lucide-react";

const photos = [
  { id: "1529139574466-a303027c1d8b", alt: "Woman in a bright, confident street-style look", className: "collage-card collage-card--main", badge: "YOUR NEXT FIT" },
  { id: "1483985988355-763728e1935b", alt: "Friends browsing fashion together", className: "collage-card collage-card--side", badge: "BESTIE APPROVED" },
  { id: "1515886657613-9f3515b0c78f", alt: "Woman posing in a colorful outfit outdoors", className: "collage-card collage-card--small", badge: "MOOD: YES" },
];

function photoUrl(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=82`;
}

export function HeroCollage() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="hero-visual" aria-label="A collage of fashion inspiration">
      <motion.div className="collage-orbit" aria-hidden="true" animate={reduceMotion ? undefined : { rotate: [0, 4, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      {photos.map((photo, index) => (
        <motion.figure
          className={photo.className}
          key={photo.id}
          initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.15 + index * 0.14, duration: 0.65, ease: "easeOut" }}
        >
          <img
            src={photoUrl(photo.id, 720)}
            srcSet={`${photoUrl(photo.id, 360)} 360w, ${photoUrl(photo.id, 720)} 720w, ${photoUrl(photo.id, 1100)} 1100w`}
            sizes="(max-width: 767px) 45vw, (max-width: 1023px) 32vw, 27vw"
            alt={photo.alt}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
          <figcaption><span>{photo.badge}</span><Heart size={15} fill="currentColor" aria-hidden="true" /></figcaption>
        </motion.figure>
      ))}
      <div className="floating-sticker floating-sticker--sparkle"><Sparkles size={17} /> fit check!</div>
      <div className="floating-sticker floating-sticker--note"><span>✨</span> main character energy</div>
      <div className="hero-orbit-label"><span>✷</span> outfit inspo, but make it fun</div>
    </div>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const scrollToStories = () => document.getElementById("stories")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  return (
    <section id="home" className="hero-section">
      <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className="hero-kicker"><span className="live-dot" /> YOUR STYLE PLAYGROUND</div>
        <h1>Find your vibe.<br /><em>Shop the look.</em> <span className="hero-nail" role="img" aria-label="nail polish">💅</span></h1>
        <p className="hero-description">Outfit inspo, little treasures, and the pieces you’ll send straight to the group chat.</p>
        <div className="hero-buttons">
          <button className="button-primary" type="button" onClick={scrollToStories}>Start exploring <ArrowDown size={17} aria-hidden="true" /></button>
          <a className="button-quiet" href="#vibes">Take the vibe tour <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-social-proof"><div className="tiny-avatars" aria-hidden="true"><span>🧚</span><span>💖</span><span>✨</span></div><span>For the “where did you get that?” moments.</span></div>
      </motion.div>
      <HeroCollage />
    </section>
  );
}
