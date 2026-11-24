import { Metadata } from "next";
import { org } from "@/config/site";
import { Layout } from "@/app/layout";

export const metadata: Metadata = {
  title: `${org.name} | Engineering beyond the ordinary`,
  description: org.description,
  applicationName: org.name,
  alternates: {
    canonical: org.siteUrl || "/",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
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
  // Organization structured data for knowledge panel eligibility
  organization: {
    "@type": "Organization",
    "name": org.name,
    "url": org.siteUrl,
    "logo": "https://xehhq.vercel.app/xeh-symbol-with-bg.svg",
    "sameAs": [
      "https://gitlab.com/xehhq",
      "https://github.com/xehhq/xehhq",
    ],
  },
};

export default Layout;