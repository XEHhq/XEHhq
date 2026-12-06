import type { Metadata, Viewport } from "next";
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

const themeScript = `(function(){try{var t=localStorage.getItem("xeh-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: org.siteUrl ? new URL(org.siteUrl) : undefined,
  title: `${org.name} | Engineering beyond the ordinary`,
  description: org.description,
  applicationName: org.name,
  alternates: {
    canonical: org.siteUrl || "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-icon.png",
    other: [
      { rel: "icon", url: "/favicon.ico", sizes: "any" },
      { rel: "manifest", url: "/manifest.json" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: `${org.name} | Engineering beyond the ordinary`,
    description: org.description,
    type: "website",
    url: "/",
    siteName: org.name,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The XEH symbol in white on a near-black background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${org.name} | Engineering beyond the ordinary`,
    description: org.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${xanhMono.variable} ${inter.variable}`}>
      <head>
        <meta name="google-site-verification" content="wG_m5x6xaFstlqTXGcsjTUHPq54QQ4YWgvYpSyhzq0E" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
