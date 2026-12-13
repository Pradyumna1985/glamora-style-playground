import { Bookmark } from "lucide-react";
import { brand } from "@/config/brand";
import { shareWithBestieUrl } from "@/config/links";
import { ThemeToggle } from "./ThemeToggle";
import { SearchField } from "./SearchField";

type SiteHeaderProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
};

const navItems = [
  { label: "Vibes", href: "#vibes" },
  { label: "Quiz", href: "#style-quiz" },
  { label: "Stores", href: "#stores" },
  { label: "Trends", href: "#trends" },
  { label: "Sale Radar", href: "#sale-radar" },
];

function Wordmark() {
  return <a className="wordmark" href="#home" aria-label={`${brand.name} home`}><span className="wordmark-sparkle">✦</span>{brand.name}<span className="wordmark-dot">.</span></a>;
}

function ShareLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`share-link ${compact ? "share-link--compact" : ""}`}
      href={shareWithBestieUrl("I found a cute fashion discovery hub for us ✨")}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={`Share ${brand.name} with a bestie on WhatsApp`}
    >
      <span aria-hidden="true">💌</span><span className="share-link-label">Share with a bestie</span>
    </a>
  );
}

export function SiteHeader({ theme, onToggleTheme, searchValue, onSearchChange, onSearchSubmit }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="desktop-header hidden lg:grid">
        <Wordmark />
        <SearchField value={searchValue} onChange={onSearchChange} onSubmit={onSearchSubmit} />
        <nav className="header-links" aria-label="Main navigation">
          {navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="icon-button" href="#saved" aria-label="Saved finds" title="Saved finds"><Bookmark /></a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <ShareLink />
      </div>

      <div className="tablet-header hidden md:flex lg:hidden">
        <Wordmark />
        <nav className="header-links" aria-label="Main navigation">
          {navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <ShareLink compact />
          <a className="icon-button" href="#saved" aria-label="Saved finds"><Bookmark /></a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>

      <div className="mobile-header flex md:hidden">
        <Wordmark />
        <div className="header-actions">
          <ShareLink compact />
          <a className="icon-button" href="#saved" aria-label="Saved finds"><Bookmark /></a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>
      <div className="mobile-search flex md:hidden"><SearchField value={searchValue} onChange={onSearchChange} onSubmit={onSearchSubmit} /></div>
    </header>
  );
}
