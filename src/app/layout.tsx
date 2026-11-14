import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import { org } from "@/config/site";
import "./globals.css";

const scp = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-scp",
  display: "swap",
  weight: ["400", "500", "600", "700"],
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
    <html lang="en" className={`${scp.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
