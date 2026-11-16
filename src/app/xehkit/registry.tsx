import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { marked } from "marked";
import { Navbar } from "@xehkit/components/navbar/Navbar";
import { MegaNav } from "@xehkit/components/mega-nav/MegaNav";
import { Hero } from "@xehkit/components/hero/Hero";
import { PeopleCard } from "@xehkit/components/people-card/PeopleCard";
import { VideoContainer } from "@xehkit/components/video-container/VideoContainer";
import { WhatWeBuild } from "@xehkit/components/what-we-build/WhatWeBuild";
import { Footer } from "@xehkit/components/footer/Footer";
import { nav, org, showreel, team, whatIs } from "@/config/site";
import { CornerArrow } from "@/components/xehkit/corner-arrow";
import { PreviewThemeToggle } from "@/components/xehkit/preview-theme-toggle";

export { CornerArrow };

export const XEHKIT_REPO = "https://gitlab.com/xehhq/XEHkit";
export const XEHKIT_PIN = "v0.4.2";

const VENDOR_ROOT = join(process.cwd(), ".vendor", "xehkit");

/** Demo mega menu content for the MegaNav preview. Our org, our links. */
const megaMenus = [
  {
    label: "Products",
    featured: { label: "Discover DEVdots", href: "/#devdots" },
    columns: [
      {
        heading: "Build",
        links: [
          { label: "DEVdots", href: "/#devdots" },
          { label: "The XEH website", href: "/" },
        ],
      },
      {
        heading: "Kit",
        links: [
          { label: "XEHkit library", href: "/xehkit" },
          { label: "XEHkit source", href: "https://gitlab.com/xehhq/XEHkit" },
          { label: "Releases", href: "https://gitlab.com/xehhq/XEHkit/-/tags" },
        ],
      },
      {
        heading: "Track",
        links: [
          {
            label: "Issue tracker",
            href: "https://gitlab.com/xehhq/XEHkit/-/issues",
          },
          { label: "DEVdots repo", href: "https://gitlab.com/xehhq/DEVdots" },
        ],
      },
    ],
  },
  {
    label: "Company",
    featured: { label: "About XEH", href: "/#about" },
    columns: [
      {
        heading: "The group",
        links: [
          { label: "About", href: "/#about" },
          { label: "Philosophy", href: "/#philosophy" },
          { label: "Focus", href: "/#focus" },
        ],
      },
      {
        heading: "Open source",
        links: [
          { label: "Open source work", href: "/#open-source" },
          {
            label: "XEH Product License",
            href: "https://gitlab.com/xehhq/XEHkit/-/blob/dev/LICENSE",
          },
        ],
      },
      {
        heading: "Reach us",
        links: [
          { label: "contact.xeh@gmail.com", href: "mailto:contact.xeh@gmail.com" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    featured: { label: "Browse the kit", href: "/xehkit" },
    columns: [
      {
        heading: "Library",
        links: [
          { label: "Component index", href: "/xehkit" },
          {
            label: "Changelog",
            href: "https://gitlab.com/xehhq/XEHkit/-/blob/dev/CHANGELOG.md",
          },
        ],
      },
      {
        heading: "Legal",
        links: [
          { label: "Terms of Use", href: "/terms" },
          { label: "Privacy", href: "/privacy" },
          { label: "Security", href: "/security" },
        ],
      },
    ],
  },
];

/** Product-flavored mock shown in the Hero preview. Our own content. */
function HeroVisual() {
  return (
    <div className="w-80 rounded-3xl border border-white/40 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:w-[26rem]">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-2 font-primary text-xs text-white/70">
          xehhq / xehkit
        </span>
      </div>
      <p className="mt-8 font-body text-7xl leading-none tracking-tight text-white">
        v0.4.2
      </p>
      <p className="mt-3 text-sm leading-6 text-white/80">
        Tagged, pushed, and copied straight into your project.
      </p>
      <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
        {[
          ["7", "components"],
          ["1", "license"],
          ["0", "dependencies"],
        ].map(([value, label]) => (
          <div key={label}>
            <dd className="font-body text-2xl text-white">{value}</dd>
            <dt className="mt-1 text-[11px] uppercase tracking-[0.15em] text-white/60">
              {label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Same copy the site footer uses for its focus column. */
const focusLinks = [
  "Linux systems",
  "Developer tools",
  "UI systems",
  "Automation and AI",
  "Desktop applications",
];

/** Same body copy the site team rectangle shows under every member. */
const teamBody =
  "Interview-free working, but here is what matters. Swipe the portrait or use the side handles to rotate the team.";

export type XehkitPrompt = { label: string; text: string };

export type XehkitComponent = {
  slug: string;
  name: string;
  blurb: string;
  tags: string[];
  directory: string;
  sourceFile: string;
  docsHtml: string;
  preview: ReactNode;
  previewNote: string;
  prompts: XehkitPrompt[];
  span: string;
};

function readVendor(...parts: string[]): string {
  return readFileSync(join(VENDOR_ROOT, ...parts), "utf8");
}

/**
 * Two prompt flavors for the copy button. The inline flavor carries the
 * full component source so an agent with no network access can still do
 * the job. The repo flavor stays small and points at the pinned tag.
 */
function buildPrompts(input: {
  name: string;
  blurb: string;
  docs: string;
  source: string;
}): XehkitPrompt[] {
  const setup = [
    "Setup",
    "1. Copy the component file into your project.",
    `2. Import the design tokens once: ${XEHKIT_REPO}/-/blob/${XEHKIT_PIN}/xehkit.css`,
    "3. Use the component as shown in the usage example above.",
  ].join("\n");
  const rules = [
    "Rules",
    "- Keep the component standalone. No site-specific imports, no config imports.",
    "- Keep props, accessibility labels, and reduced-motion behavior exactly as written.",
    "- Do not redesign. Match the source verbatim.",
  ].join("\n");
  const intro = `Implement the XEHkit ${input.name} component in my Next.js project.

What it is
${input.blurb}

Documentation
${input.docs}`;
  return [
    {
      label: "With inline source",
      text: `${intro}

Component source, verbatim from ${XEHKIT_REPO} at tag ${XEHKIT_PIN}

${input.source}

${setup}

${rules}`,
    },
    {
      label: "With repo reference",
      text: `${intro}

Read the source and the description.md next to it from ${XEHKIT_REPO} at tag ${XEHKIT_PIN} before implementing.

${setup}

${rules}`,
    },
  ];
}

const definitions = [
  {
    slug: "navbar",
    name: "Navbar",
    blurb: "Floating pill navbar with separated islands.",
    tags: ["layout", "navigation", "responsive"],
    directory: "navbar",
    sourceFile: "components/navbar/Navbar.tsx",
    span: "md:col-span-2 xl:col-span-3",
    previewNote:
      "Live preview. Open this page under 1024px wide to see the mobile sheet.",
    preview: (
      // Transformed container so the fixed-position navbar stays inside the preview.
      <div
        className="r-frame relative h-[110px] overflow-hidden border border-line bg-page"
        style={{ transform: "translateZ(0)" }}
      >
        <Navbar
          brand={org.name}
          brandTag={org.tag}
          logo="/xeh-symbol-with-bg.svg"
          items={nav}
          tools={<PreviewThemeToggle />}
          lockScroll={false}
          gitlabUrl={org.gitlabUrl}
        />
      </div>
    ),
  },
  {
    slug: "mega-nav",
    name: "MegaNav",
    blurb:
      "Marketing nav with hover and focus mega menus and grouped columns.",
    tags: ["layout", "navigation", "interactive"],
    directory: "mega-nav",
    sourceFile: "components/mega-nav/MegaNav.tsx",
    span: "md:col-span-2 xl:col-span-3",
    previewNote:
      "Live preview. Hover or tab to the top items; Escape closes the panel.",
    preview: (
      // Sky artwork underneath so the blurred panel has something to show through.
      <div
        className="r-frame overflow-hidden border border-line"
        style={{
          background:
            "radial-gradient(120% 90% at 85% -10%, #8fd0ff 0%, rgba(143,208,255,0) 55%), linear-gradient(180deg, #1f6fb8 0%, #2f8fd4 55%, #57a9e0 100%)",
        }}
      >
        <MegaNav
          brand={org.name}
          logo="/xeh-symbol-with-bg.svg"
          menus={megaMenus}
          loginHref="/#open-source"
          signupLabel="Get the kit"
          signupHref="/xehkit"
          lockScroll={false}
        />
        <div className="px-10 pb-12 pt-14">
          <p className="font-body max-w-2xl text-5xl leading-[1.05] tracking-tight text-white">
            Design systems, in the open.
          </p>
          <p className="mt-4 max-w-sm text-base leading-6 text-white/85">
            One bar, three menus, everything one click away.
          </p>
        </div>
      </div>
    ),
  },
  {
    slug: "hero",
    name: "Hero",
    blurb:
      "Full-height hero with display headline, pill CTAs, and a visual slot.",
    tags: ["layout", "content"],
    directory: "hero",
    sourceFile: "components/hero/Hero.tsx",
    span: "md:col-span-2 xl:col-span-2",
    previewNote: "Live preview. Server component, no client JavaScript.",
    preview: (
      <div className="r-frame overflow-hidden border border-line">
        <Hero
          headline="Small tools, shipped in the open."
          subheadline="XEHkit is the kit behind every site we publish. Copy a component, drop it in, keep building."
          primaryCta={{ label: "Get the kit", href: "/xehkit" }}
          secondaryCta={{
            label: "Read the source",
            href: "https://gitlab.com/xehhq/XEHkit",
          }}
          visual={<HeroVisual />}
        />
      </div>
    ),
  },
  {
    slug: "people-card",
    name: "PeopleCard",
    blurb:
      "Auto-advancing portraits with swipe, scroll handle, and keyboard control.",
    tags: ["cards", "media", "interactive"],
    directory: "people-card",
    sourceFile: "components/people-card/PeopleCard.tsx",
    span: "",
    previewNote: "Live preview. Swipe the portrait or use the arrow keys.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <PeopleCard
          heading="The people behind the work."
          members={team.map((member) => ({ ...member, body: teamBody }))}
        />
      </div>
    ),
  },
  {
    slug: "video-container",
    name: "VideoContainer",
    blurb: "Video frame with scroll reveal and a zoom toggle.",
    tags: ["media", "interactive", "scroll"],
    directory: "video-container",
    sourceFile: "components/video-container/VideoContainer.tsx",
    span: "md:col-span-1 xl:col-span-2",
    previewNote:
      "Live preview. Scroll to see the reveal, or press the corner button to zoom.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <VideoContainer
          eyebrow="Showreel"
          heading={showreel.heading}
          body={showreel.body}
          src="/dots/devdots.mp4"
          poster="/dots/devdots-poster.jpg"
        />
      </div>
    ),
  },
  {
    slug: "what-we-build",
    name: "WhatWeBuild",
    blurb: "Lead paragraph plus a grid of numbered cards.",
    tags: ["content", "cards"],
    directory: "what-we-build",
    sourceFile: "components/what-we-build/WhatWeBuild.tsx",
    span: "md:col-span-2 xl:col-span-2",
    previewNote: "Live preview. Server component, no client JavaScript.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <WhatWeBuild
          heading="What we build."
          lead={whatIs.lead}
          items={whatIs.examples}
        />
      </div>
    ),
  },
  {
    slug: "footer",
    name: "Footer",
    blurb: "Brand block, link columns, tagline, giant wordmark, legal row.",
    tags: ["layout", "navigation", "brand"],
    directory: "footer",
    sourceFile: "components/footer/Footer.tsx",
    span: "md:col-span-2 xl:col-span-1",
    previewNote: "Live preview. Server component, year rendered at build time.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <Footer
          brand={org.name}
          logo="/xeh-symbol-with-bg.svg"
          description={org.description}
          columns={[
            { title: "Site", links: nav },
            {
              title: "Focus",
              links: focusLinks.map((label) => ({
                label,
                href: "/#focus",
              })),
            },
          ]}
          legalLinks={[
            { label: "Terms of Use", href: "/terms" },
            { label: "Privacy", href: "/privacy" },
            { label: "Security", href: "/security" },
          ]}
          gitlabUrl={org.gitlabUrl}
          tagline="Built with purpose. Engineered with precision. Open to possibility."
        />
      </div>
    ),
  },
];

export const XEHKIT_SLUGS = definitions.map((definition) => definition.slug);

/** Read the vendor clone once per build and render the docs to HTML. */
export function getComponents(): XehkitComponent[] {
  return definitions.map((definition) => {
    const docs = readVendor("components", definition.directory, "description.md");
    const source = readVendor(definition.sourceFile);
    return {
      ...definition,
      docsHtml: marked.parse(docs, { async: false }) as string,
      prompts: buildPrompts({
        name: definition.name,
        blurb: definition.blurb,
        docs,
        source,
      }),
    };
  });
}

export function findComponent(slug: string): XehkitComponent | undefined {
  return getComponents().find((component) => component.slug === slug);
}

export function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="r-pill inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs text-soft transition-colors hover:text-ink"
    >
      <span className="font-primary">{label}</span>
      <CornerArrow />
    </a>
  );
}
