import type { Metadata } from "next";
import { LegalDoc, LegalSection } from "@/components/legal-doc";
import { org } from "@/config/site";

export const metadata: Metadata = {
  title: `Terms of Use | ${org.name}`,
  description: "The XEH product license: personal use is free, public showcase requires credit, commercial use requires a paid license.",
  applicationName: org.name,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms of Use | ${org.name}`,
    description: "The XEH product license: personal use is free, public showcase requires credit, commercial use requires a paid license.",
    type: "website",
    url: "/terms",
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
    title: `Terms of Use | ${org.name}`,
    description: "The XEH product license: personal use is free, public showcase requires credit, commercial use requires a paid license.",
    images: ["/og-image.png"],
  },
};

export default function TermsOfUse() {
  return (
    <>
      <head>
        <meta name="google-site-verification" content="wG_m5x6xaFstlqTXGcsjTUHPq54QQ4YWgvYpSyhzq0E" />
      </head>
      <LegalDoc
        eyebrow="XEH Product License · Terms of Use"
        title="Terms of Use"
        updated="2026-11-15"
      >
        <LegalSection title="1. Acceptance">
          <p>
            These Terms of Use govern your access to and use of the XEH website
            (the "Site") and any related products, services, or content offered by
            XEH. By accessing the Site, you accept these Terms. If you do not
            accept them, please discontinue use immediately.
          </p>
        </LegalSection>

        <LegalSection title="2. Personal Use">
          <p>
            You may use any XEH product for personal, non-commercial purposes at
            no cost, including changed versions, as long as you do not showcase
            them publicly. Public showcase includes, but is not limited to,
            publishing screenshots or recordings, live demos, presenting the
            product, and distributing it under your own name.
          </p>
        </LegalSection>

        <LegalSection title="3. Public Showcase Credit">
          <p>
            If you showcase a XEH product publicly (modified or unmodified), you
            must give credit to the XEH organization. The credit must name XEH and
            link to the organization site ({org.siteUrl}).
          </p>
        </LegalSection>

        <LegalSection title="4. Commercial Use">
          <p>
            Commercial use of any XEH product requires a paid license from XEH.
            The license is available as a one-time purchase or a periodic fee, as
            offered by XEH at the time of purchase. Without a paid commercial
            license, commercial use is not permitted.
          </p>
        </LegalSection>

        <LegalSection title="5. Restrictions">
          <ul>
            <li>
              Remove or alter this license, copyright notices, or attribution
              requirements from the product or its source.
            </li>
            <li>
              Present a XEH product as your own work or imply that XEH endorses
              you or your product.
            </li>
            <li>
              Redistribute the product under terms that conflict with this
              license.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="6. Contact">
          <p>
            Licensing questions and commercial license purchases:
            {org.partnershipEmail || org.contactEmail || org.siteUrl}.
          </p>
        </LegalSection>
      </LegalDoc>
    </>
  );
}