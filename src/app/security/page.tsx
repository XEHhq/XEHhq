import type { Metadata } from "next";
import { LegalDoc, LegalSection } from "@/components/legal-doc";
import { org } from "@/config/site";

export const metadata: Metadata = {
  title: `Security | ${org.name}`,
  description: "XEH website security practices, vulnerability reporting, and contact information.",
  applicationName: org.name,
  alternates: { canonical: "/security" },
  openGraph: {
    title: `Security | ${org.name}`,
    description: "XEH website security practices, vulnerability reporting, and contact information.",
    type: "website",
    url: "/security",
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
    title: `Security | ${org.name}`,
    description: "XEH website security practices, vulnerability reporting, and contact information.",
    images: ["/og-image.png"],
  },
};

export default function Security() {
  return (
    <>
      <head>
        <meta name="google-site-verification" content="wG_m5x6xaFstlqTXGcsjTUHPq54QQ4YWgvYpSyhzq0E" />
      </head>
      <LegalDoc
        eyebrow="XEH Product License · Security"
        title="Security"
        updated="2026-11-15"
      >
        <LegalSection title="1. Supported Versions">
          <p>
            The XEH website is served from the production branch of the
            organization's repository. All deployed builds receive security
            patches in a timely manner. For details on currently supported
            versions, consult the CHANGELOG and deployment tags.
          </p>
        </LegalSection>

        <LegalSection title="2. Reporting a Vulnerability">
          <p>
            If you believe you have discovered a security vulnerability in any
            XEH product, please report it promptly. Reports should be sent to
            {org.bugEmail || org.contactEmail || "the XEH GitLab organization"} with a
            description of the issue, the affected product version, and steps to
            reproduce.
          </p>
          <p>
            XEH will acknowledge receipt within 5 business days and will
            evaluate all reports. Responding to reports depends on severity and
            may include a fix, a workaround, or a determination that the
            reported issue does not constitute a security vulnerability.
          </p>
        </LegalSection>

        <LegalSection title="3. Security Practices">
          <ul>
            <li>
              The site uses HTTPS everywhere, served from Vercel with valid
              certificates.
            </li>
            <li>
              All third-party dependencies are kept up to date via the project's
              lockfile and CI/CD workflow.
            </li>
            <li>
              No credentials, API keys, or tokens are stored in the repository
              or exposed in build outputs.
            </li>
            <li>
              Content Security Policy headers are set to restrict inline scripts
              and unsafe evaluations.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="4. Contact">
          <p>
            Security reports: {org.bugEmail || org.contactEmail || "the XEH GitLab organization"}.
          </p>
        </LegalSection>
      </LegalDoc>
    </>
  );
}