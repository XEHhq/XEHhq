import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { org } from "@/config/site";
import "./globals.css";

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
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
