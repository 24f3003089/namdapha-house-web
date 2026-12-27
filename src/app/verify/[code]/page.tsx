import type { Metadata } from "next";
import { CertificateView } from "@/components/hub/CertificateView";

// The certificate code only exists at request time, so this route blocks
// rather than prerendering a shell that cannot know the code.
export const instant = false;

type PageProps = {
  params: Promise<{ code: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const code = (await params).code.toUpperCase();
  return {
    title: `Certificate ${code}`,
    description: `Verify Namdapha House certificate ${code} against the council register.`,
    robots: { index: false, follow: true },
  };
}

export default async function VerifyCertificatePage({ params }: PageProps) {
  const code = (await params).code.toUpperCase();
  return <CertificateView code={code} />;
}
