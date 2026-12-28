import type { Metadata } from "next";
import { ResourcesWorkspace } from "@/components/resources/ResourcesWorkspace";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student Resources",
  description:
    "Searchable PYQs, lecture notes, documents, contacts, WhatsApp groups, CGPA calculator, and grade predictor for Namdapha House students.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Student Resources | Namdapha House",
    description:
      "Academic library, contacts, official portals, CGPA calculator, and grade predictor.",
    url: `${SITE_URL}/resources`,
    images: [{ url: "/images/resources-journal-banner.jpg", alt: "Namdapha field journal" }],
  },
  robots: { index: false, follow: false },
};

export default function ResourcesPage() {
  return <ResourcesWorkspace />;
}
