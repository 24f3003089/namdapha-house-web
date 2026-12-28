import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#180f0d",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | IIT Madras BS Degree`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Namdapha House",
    "Namdapha Kutumba",
    "IIT Madras BS",
    "IITM BS Degree",
    "Student House",
    "Student Community",
    "House Council",
  ],
  authors: [{ name: "Namdapha WebOps Team" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | IIT Madras BS Degree`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/namdapha-forest.webp",
        width: 1600,
        height: 1200,
        alt: "Namdapha forest canopy and mountain ridges in Arunachal Pradesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | IIT Madras BS Degree`,
    description: SITE_DESCRIPTION,
    images: ["/images/namdapha-forest.webp"],
  },
  // Kept noindex while placeholder/sample data is displayed.
  // Switch to `{ index: true, follow: true }` once live verified data is published.
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-charcoal font-sans text-ivory antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AuthProvider>
          <ToastProvider>
            <div className="flex min-h-screen flex-col">
              <header className="sticky top-0 z-50">
                <SiteNav />
              </header>
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <SiteFooter />
            </div>
          </ToastProvider>
        </AuthProvider>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
