import type { Metadata } from "next";
import { ResourcesWorkspace } from "@/components/resources/ResourcesWorkspace";

export const metadata: Metadata = {
  title: "Student Resources",
  description:
    "Namdapha House academic library: searchable PYQs, senior lecture notes, documents & forms, important contacts, WhatsApp groups, CGPA calculator, and grade predictor.",
};

export default function ResourcesPage() {
  return <ResourcesWorkspace />;
}
