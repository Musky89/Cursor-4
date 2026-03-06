import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { fragrances } from "@/lib/fragrances";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Oud Atlas",
  description:
    "A premium editorial atlas of fine fragrance compositions, collector notes, and house stories.",
  metadataBase: new URL("https://oud-atlas.example"),
  openGraph: {
    title: "Oud Atlas",
    description:
      "A collector's private catalog of fine fragrance composition, dry-down, and trail.",
    images: [
      {
        url: fragrances[0]?.imageUrl ?? "",
        width: 375,
        height: 500,
        alt: fragrances[0]?.name ?? "Featured fragrance bottle",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="ambient-shell">
          <div className="ambient-shell__veil" />
          <div className="ambient-shell__vignette" />
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
