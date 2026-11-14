import type { Metadata } from "next";
import { Inter, Xanh_Mono } from "next/font/google";
import { org } from "@/config/site";
import "./globals.css";

/**
 * Xanh Mono is the primary typeface. It ships weight 400 only, so the site
 * never requests a heavier weight for it; emphasis comes from color, size,
 * and letter spacing instead of faux bold.
 */
const xanhMono = Xanh_Mono({
  weight: "400",
  subsets: ["latin", "vietnamese"],
  variable: "--font-xanh-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: org.siteUrl ? new URL(org.siteUrl) : undefined,
  title: `${org.name} | Engineering beyond the ordinary`,
  description: org.description,
  openGraph: {
    title: org.name,
    description: org.description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: org.name,
    description: org.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${xanhMono.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
