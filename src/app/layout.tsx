import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { DemoBanner } from "@/components/common/DemoBanner";
import { LocalBusinessJsonLd } from "@/components/sections/LocalBusinessJsonLd";
import { businessConfig } from "@/config/business";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${businessConfig.name} | Lawn Care, Landscaping & Tree Removal Shelby Twp, MI`,
  description: `Serving Shelby Township and Macomb County since 2003. High-risk tree removal by Unique Tree Experts, custom landscaping, and snow management. Call or text ${businessConfig.contact.phone}.`,
  robots: {
    index: false, // Strict preview mode protection
    follow: false,
  },
  openGraph: {
    title: `${businessConfig.name} & Unique Tree Experts`,
    description: `Tree removal, landscaping, and snow management in Shelby Township, MI since 2003.`,
    siteName: businessConfig.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <head>
        <LocalBusinessJsonLd />
      </head>
      <body className="min-h-screen flex flex-col font-body bg-white text-neutral-900 antialiased selection:bg-primary-light selection:text-primary-dark">
        <DemoBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
