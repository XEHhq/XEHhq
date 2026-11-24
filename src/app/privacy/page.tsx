import type { Metadata } from "next";
import { LegalDoc, LegalSection } from "@/components/legal-doc";
import { org } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy | ${org.name}`,
  description: "What the XEH website stores on your device and what it does not collect.",
  applicationName: org.name,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy | ${org.name}`,
    description: "What the XEH website stores on your device and what it does not collect.",
    type: "website",
    url: "/privacy",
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
    title: `Privacy | ${org.name}`,
    description: "What the XEH website stores on your device and what it does not collect.",
    images: ["/og-image.png"],
  },
};
export default function Privacy() {
  return (
    <>
      <head>
        <meta name="google-site-verification" content="wG_m5x6xaFstlqTXGcsjTUHPq54QQ4YWgvYpSyhzq0E" />
      </head>
      <LegalDoc
        eyebrow="XEH Product License · Privacy"
        title="Privacy"
        updated="2026-11-15"
      >
        <LegalSection title="1. Information We Collect">
          <p>
            XEH does not collect personal data from visitors to the website. The
            site is fully static and does not use analytics, cookies that track
            across sessions, or any third-party data collection services.
          </p>
        </LegalSection>

        <LegalSection title="2. Local Storage">
          <p>
            The only state stored locally is the user's theme preference
            ("light" or "dark"), persisted in the browser's localStorage under
            the key "xeh-theme". This choice is used to render the appropriate
            color tokens across the site. No other data is stored.
          </p>
        </LegalSection>

        <LegalSection title="3. Third-Party Services">
          <p>
            The site does not embed third-party trackers, advertising networks,
            or analytics services. All assets (fonts, images, scripts) are hosted
            on the organization's own infrastructure.
          </p>
        </LegalSection>

        <LegalSection title="4. Data Subject Rights">
          <p>
            Because no personal data is collected, there are no access, deletion,
            or portability rights to exercise. If you believe your data is being
            mishandled, contact the organization via the GitLab page.
          </p>
        </LegalSection>

        <LegalSection title="5. Contact">
          <p>
            Privacy questions: {org.contactEmail || org.siteUrl}.
          </p>
        </LegalSection>
      </LegalDoc>
    </>
  );
}