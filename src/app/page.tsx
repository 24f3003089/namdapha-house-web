import type { Metadata } from "next";
import { CinematicPortal } from "@/components/intro/CinematicPortal";
import { HomeHero } from "@/components/home/HomeHero";
import { CommunityPulse } from "@/components/home/CommunityPulse";
import { StudentEssentials } from "@/components/home/StudentEssentials";
import { HouseStory } from "@/components/home/HouseStory";
import { AllCommunitiesStrip } from "@/components/home/AllCommunitiesStrip";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} | IIT Madras BS Degree`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} | IIT Madras BS Degree`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/images/namdapha-forest.webp", alt: "Namdapha National Park forest" }],
  },
  robots: { index: false, follow: false },
};

export default function Home() {
  return (
    <>
      <CinematicPortal />
      <HomeHero />
      <CommunityPulse />
      <StudentEssentials />
      <HouseStory />
      <AllCommunitiesStrip />
    </>
  );
}
