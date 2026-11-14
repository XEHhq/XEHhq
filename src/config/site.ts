/**
 * Single source of truth for organization identity.
 * Change the values here and the whole site follows:
 * nav wordmark, hero overlay, metadata, footer, and copy.
 */
export const org = {
  /**
   * The organization name. This is the variable to change.
   * It currently holds a working placeholder: rename it before launch.
   */
  name: "DEVdots",
  tagline: "Engineering beyond the ordinary.",
  description:
    "An independent open-source engineering organization building Linux tools, developer utilities, frontend systems, and practical software.",
  /**
   * Public links. Leave a value as an empty string to hide the link.
   */
  githubUrl: "",
  contactEmail: "",
  /**
   * Production base URL, without a trailing slash. Used for the sitemap and
   * social metadata. Set it after the first deploy, e.g. https://example.org
   */
  siteUrl: "",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#devdots" },
  { label: "Focus", href: "/#focus" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Open Source", href: "/#open-source" },
];

/**
 * DEVdots, the Linux UI currently under development.
 * Upload the demo video to the Vercel CDN after the first deploy,
 * then paste its URL here. An empty string shows the placeholder frame.
 */
export const devdots = {
  name: "DEVdots",
  status: "Under development",
  description:
    "DEVdots is a Linux UI in early development. It grows out of our dotfiles and desktop configuration work, and it shares the same approach as our web components: small composable parts, tuned defaults, and a desktop that stays out of the way.",
  videoUrl: "",
};

export const hero = {
  eyebrow: "Independent open-source engineering organization",
  headline: [
    "Engineering tools",
    "for a better",
    "computing experience.",
  ],
  sub: "We build Linux utilities, developer tools, frontend systems, automation, and thoughtfully engineered applications.",
  primaryCta: { label: "Explore DEVdots", href: "/#devdots" },
};
