import type { Metadata } from "next";
import { Manrope, Merriweather } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { SiteHeader } from "@/components/organisms/SiteHeader";

const headingFont = Merriweather({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700", "900"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hiddensouls.org"),
  title: {
    default: "Hidden Souls Organization | Elderly Care In Rwanda",
    template: "%s | Hidden Souls",
  },
  description:
    "Hidden Souls is a Rwanda-based NGO supporting vulnerable elders through healthcare access, nutrition, psychosocial care, and advocacy.",
  applicationName: "Hidden Souls",
  keywords: [
    "Hidden Souls",
    "Rwanda NGO",
    "elderly support",
    "Mutuelle de Sante",
    "social protection",
  ],
  openGraph: {
    title: "Hidden Souls Organization",
    description:
      "Supporting vulnerable older persons in Rwanda with dignity, health access, nutrition, and community care.",
    url: "https://www.hiddensouls.org",
    siteName: "Hidden Souls",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hidden Souls Organization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hidden Souls Organization",
    description:
      "A Rwanda-based organization serving vulnerable elders through data-driven and community-led care.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <div className="min-h-screen bg-white text-slate-900">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
