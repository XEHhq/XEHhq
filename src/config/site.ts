/**
 * Single source of truth for organization identity.
 * Change the values here and the whole site follows:
 * nav wordmark, hero, metadata, footer, and copy.
 */
export const org = {
  /**
   * The organization name. This is the variable to change.
   * The wordmark is set as the letters XEH in Xanh Mono, shown beside the
   * XEH symbol from public/xeh-symbol-with-bg.svg. The background-free
   * variant, public/xeh-symbol-no-bg.svg, is used on dark surfaces such as
   * the intro curtain.
   */
  name: "XEH",
  /**
   * Short brand tag shown next to the wordmark in the navbar. It reads
   * as a small mono pill beside the XEH letter mark.
   */
  tag: "hq",
  tagline: "Engineering beyond the ordinary.",
  description:
    "An independent open-source software organization building Linux tools, developer utilities, frontend systems, and practical software.",
  /**
   * Public links. Leave a value as an empty string to hide the link.
   */
  githubUrl: "",
  gitlabUrl: "https://gitlab.com/xehhq",
  contactEmail: "contact.xeh@gmail.com",
  /**
   * Production base URL, without a trailing slash. Used for the sitemap,
   * robots.txt, canonical URL, and social metadata.
   */
  siteUrl: "https://xehhq.vercel.app",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#devdots" },
  { label: "Focus", href: "/#focus" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Open source", href: "/#open-source" },
];

/**
 * DEVdots, the Linux UI under development.
 * The showreel video ships in the repository at public/dots/devdots.mp4 and
 * is served from the deployment. NEXT_PUBLIC_DOTS_VIDEO_URL overrides it.
 */
export const devdots = {
  name: "DEVdots",
  status: "Under development",
  description:
    "DEVdots is a Linux UI in early development. It grows out of our dotfiles and desktop configuration work, and it shares the same approach as our web components: small composable parts, tuned defaults, and a desktop that stays out of the way.",
};

export const hero = {
  eyebrow: "Independent open-source engineering organization",
  headline: [
    "Engineering tools",
    "for a better",
    "computing experience.",
  ],
  sub: "We build Linux utilities, developer tools, frontend systems, automation, and thoughtfully engineered applications.",
  /**
   * Phrase inside sub rendered as an inverted highlight, in the style of
   * the reference hero. Empty string renders sub as plain text.
   */
  highlight: "thoughtfully engineered applications",
  primaryCta: { label: "See DEVdots", href: "/#devdots" },
};

/**
 * The team, in the order the hero used to show them. The order drives the
 * team rectangle section: Abhilasha first, Biswajit second, Dev third.
 * Images live in public/team/, rendered with a grayscale filter that
 * releases on hover.
 */
export const team = [
  {
    name: "Abhilasha Ray",
    role: "Marketing head",
    label: "LADY OF THE TEAM",
    image: "/team/abhilasha-ray.jpg",
    width: 560,
    height: 560,
    href: "https://www.instagram.com/bwuberieee/",
  },
  {
    name: "Biswajit Tanti",
    role: "Product lead and developer",
    label: "BISWAJIT TANTI",
    image: "/team/biswajit-tanti.jpg",
    width: 560,
    height: 476,
    href: "https://biswa.is-a.dev/",
  },
  {
    name: "Dev Borah",
    role: "Founder and lead developer",
    label: "DEV BORAH",
    image: "/team/dev-borah.jpg",
    width: 560,
    height: 560,
    href: "https://bitz.is-a.dev/",
  },
];

/**
 * Four link cards under the hero. Each card links to a real route on this
 * site and carries our own wording.
 */
export const cards = [
  {
    title: "About",
    body: "Who we are, what we believe software should be, and who it is for.",
    href: "/#about",
  },
  {
    title: "DEVdots",
    body: "Our Linux UI, in early development, with the showreel below.",
    href: "/#devdots",
  },
  {
    title: "Focus areas",
    body: "Linux systems, developer tools, UI systems, and automation.",
    href: "/#focus",
  },
  {
    title: "Open source",
    body: "Transparent development, clear licensing, practical documentation.",
    href: "/#open-source",
  },
];

/**
 * Showreel section copy. The video ships at /dots/devdots.mp4.
 */
export const showreel = {
  heading: "/SEE_IT_WORKING",
  body: "DEVdots is our Linux UI in early development. The showreel shows it coming together.",
};

/**
 * What-is section: one lead paragraph plus lead examples drawn from our own
 * focus areas. No invented products, no invented numbers.
 */
export const whatIs = {
  lead: "an independent open-source engineering organization building practical software for Linux systems, developer workflows, and modern frontends, keeping the work open so people can read it, fork it, and improve it.",
  examples: [
    {
      title: "Arch Linux post-install automation",
      body: "Scripts and configuration that take a fresh system to a working desktop without guesswork.",
    },
    {
      title: "Command-line utilities",
      body: "Small tools that remove repetitive steps from everyday development work.",
    },
    {
      title: "Reusable frontend components",
      body: "React and Next.js building blocks with predictable APIs and accessible defaults.",
    },
  ],
};

/**
 * Get-started command block. Every command here was run in this repository
 * during development and is documented in the README.
 */
export const getStarted = {
  heading: "Get started",
  body: "Run the site locally with three commands.",
  commands: [
    "git clone git@gitlab.com:xehhq/xehhq.git",
    "cd xehhq",
    "npm install",
    "npm run dev",
  ],
};

/**
 * Stats row. These describe this site, not the organization, because the
 * content brief forbids inventing adoption or release claims.
 */
export const stats = {
  caption: "This site, measured.",
  items: [
    { value: "0", label: "tracking scripts" },
    { value: "6", label: "focus areas" },
    { value: "7", label: "engineering principles" },
    { value: "2", label: "typefaces" },
  ],
};

/**
 * Final start-here row.
 */
export const startHere = {
  heading: "Start here.",
  body: "Explore DEVdots, read the engineering philosophy, or follow the repository on GitLab.",
  primary: { label: "Explore DEVdots", href: "/#devdots" },
  secondary: { label: "Open source", href: "/#open-source" },
};
