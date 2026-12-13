import { ArrowUpRight, Instagram, Mail, Pin, Sparkles } from "lucide-react";
import { brand } from "@/config/brand";
import { contactUrl, socialUrl } from "@/config/links";

const exploreLinks = [{ label: "Pick your vibe", href: "#vibes" }, { label: "Style quiz", href: "#style-quiz" }, { label: "Outfit of the day", href: "#outfit-of-the-day" }, { label: "Gift finder", href: "#gift-finder" }];
const shoppingLinks = [{ label: "Find it everywhere", href: "#find-it" }, { label: "Trending this week", href: "#trends" }, { label: "Store directory", href: "#stores" }, { label: "Sale Radar", href: "#sale-radar" }];

function SocialLinks() {
  return <div className="footer-socials"><a href={socialUrl("instagram")} target="_blank" rel="noopener noreferrer sponsored" aria-label={`${brand.name} on Instagram`}><Instagram /></a><a href={socialUrl("pinterest")} target="_blank" rel="noopener noreferrer sponsored" aria-label={`${brand.name} on Pinterest`}><Pin /></a><a href={contactUrl()} aria-label={`Email ${brand.name}`}><Mail /></a></div>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-block"><a className="wordmark" href="#home">{brand.name}<span className="wordmark-dot">.</span></a><p>Find your vibe. Shop the look.<br />A little outfit joy, on repeat.</p><SocialLinks /></div>
          <nav className="footer-desktop-column" aria-label="Explore"><h3>Explore</h3>{exploreLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
          <nav className="footer-desktop-column" aria-label="Shopping shortcuts"><h3>Shopping shortcuts</h3>{shoppingLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
          <div className="footer-desktop-column footer-contact"><h3>Say hello</h3><a href={contactUrl()}>{brand.contactEmail}<ArrowUpRight size={13} /></a><p>Got a cute find we should know about? Drop us a note.</p></div>
        </div>
        <div className="footer-mobile-accordion">
          <details><summary>Explore <span>＋</span></summary><div>{exploreLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div></details>
          <details><summary>Shopping shortcuts <span>＋</span></summary><div>{shoppingLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div></details>
          <details><summary>The small print <span>＋</span></summary><div><p>Some links may earn us a small commission 💌</p><p>{brand.name} is an independent discovery hub and is not affiliated with or endorsed by the stores listed here.</p><a href={contactUrl()}>{brand.contactEmail}</a></div></details>
        </div>
        <div className="footer-disclosure"><div><p>Some links may earn us a small commission 💌</p><p>{brand.name} is an independent discovery hub and is not affiliated with or endorsed by the stores listed here.</p></div><span><Sparkles size={14} aria-hidden="true" /> Made for the outfit-save-folder life.</span></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {brand.name}. All the style, none of the checkout.</span><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
