import { CinematicPortal } from "@/components/intro/CinematicPortal";
import { HomeHero } from "@/components/home/HomeHero";
import { CommunityPulse } from "@/components/home/CommunityPulse";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { HighlightsSection } from "@/components/home/HighlightsSection";
import { CommunitiesBento } from "@/components/home/CommunitiesBento";
import { ChroniclesFilmstrip } from "@/components/home/ChroniclesFilmstrip";

export default function Home() {
  return (
    <>
      <CinematicPortal />
      <HomeHero />
      <CommunityPulse />
      <EcosystemSection />
      <HighlightsSection />
      <CommunitiesBento />
      <ChroniclesFilmstrip />
    </>
  );
}
