import { useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { HeroSection } from "@/components/HeroCollage";
import { SiteHeader } from "@/components/SiteHeader";
import { FindItEverywhere } from "@/components/FindItEverywhere";
import { GiftFinder } from "@/components/GiftFinder";
import { InspoWall } from "@/components/InspoWall";
import { MobileNav } from "@/components/MobileNav";
import { OutfitOfTheDay } from "@/components/OutfitOfTheDay";
import { SaleRadar } from "@/components/SaleRadar";
import { SavedPage } from "@/components/SavedPage";
import { SiteFooter } from "@/components/SiteFooter";
import { StyleQuiz } from "@/components/StyleQuiz";
import { StoreDirectory } from "@/components/StoreDirectory";
import { StoryCircles } from "@/components/StoryCircles";
import { ToastProvider } from "@/components/ToastProvider";
import { TrendCarousel } from "@/components/TrendCarousel";
import { useTheme } from "@/hooks/useTheme";
import type { StoryCategory } from "@/data/stories";
import { VibeSection } from "@/components/VibeSection";

export default function App() {
  return <ToastProvider><AppContent /></ToastProvider>;
}

function AppContent() {
  const [selectedStory, setSelectedStory] = useState<StoryCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.title = `${brand.name} — ${brand.tagline}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", brand.description);
  }, []);

  const submitSearch = () => document.getElementById("find-it")?.scrollIntoView({ block: "start" });

  return (
    <div className="app-shell">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} searchValue={searchQuery} onSearchChange={setSearchQuery} onSearchSubmit={submitSearch} />
      <main>
        <div className="page-container">
          <HeroSection />
          <StoryCircles selected={selectedStory} onSelect={setSelectedStory} />
          <VibeSection selectedStory={selectedStory} onClearStory={() => setSelectedStory(null)} />
          <StyleQuiz />
          <OutfitOfTheDay />
          <FindItEverywhere query={searchQuery} onQueryChange={setSearchQuery} />
          <TrendCarousel />
          <GiftFinder />
          <StoreDirectory />
          <SaleRadar />
          <InspoWall />
          <SavedPage />
        </div>
      </main>
      <SiteFooter />
      <MobileNav />
    </div>
  );
}
