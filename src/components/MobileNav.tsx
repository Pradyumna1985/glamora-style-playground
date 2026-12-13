import { useState } from "react";
import { Bookmark, Compass, House, Search } from "lucide-react";

const items = [
  { label: "Home", href: "#home", icon: House },
  { label: "Vibes", href: "#vibes", icon: Compass },
  { label: "Search", href: "#find-it", icon: Search },
];

export function MobileNav() {
  const [active, setActive] = useState("Home");
  return (
    <nav className="mobile-bottom-nav flex md:hidden" aria-label="Bottom navigation">
      {items.map(({ label, href, icon: Icon }) => (
        <a key={label} className={active === label ? "is-active" : ""} href={href} onClick={() => setActive(label)} aria-current={active === label ? "page" : undefined}>
          <Icon size={20} aria-hidden="true" /><span>{label}</span>
        </a>
      ))}
      <a className={active === "Saved" ? "is-active" : ""} href="#saved" onClick={() => setActive("Saved")} aria-current={active === "Saved" ? "page" : undefined}>
        <Bookmark size={20} aria-hidden="true" /><span>Saved</span>
      </a>
    </nav>
  );
}
