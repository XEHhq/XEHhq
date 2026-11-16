# XEH website

The organization website: a single-page site covering the hero, four link
cards, the DEVdots showreel, a what-is section, focus areas, engineering
philosophy, technology stack, and the open source contribution band.

Built with Next.js 15, TypeScript, Tailwind CSS v4, Xanh Mono, and Inter.
Black and white, no gradients, rounded corners throughout. Xanh Mono is the
primary typeface for display text, nav, and commands, and Inter is the
secondary typeface for body copy. Xanh Mono ships weight 400 only, so the
site never requests a heavier weight for it; emphasis comes from color,
size, and letter spacing.

## Quick start

The source lives at https://gitlab.com/xehhq/xehhq, on the `dev` branch. It
moved there from bitzzdev/orgweb; the old repository is frozen at its previous
state.

```bash
git clone git@gitlab.com:xehhq/xehhq.git
cd xehhq
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
npm run start
```

## Changing the organization name

The org name is a single variable in `src/config/site.ts`:

```ts
export const org = {
  name: "XEH", // <- change this
  tag: "hq", // small pill beside the wordmark in the navbar
  ...
};
```

The nav wordmark, hero intro overlay, metadata title, and footer copyright all
read from `org.name`. Change it in one place and the whole site follows. The
`tag` value renders as a small pill beside the wordmark in the navbar only.

The same file also holds the tagline, description, nav links, GitLab URL, and
contact email. Leave `gitlabUrl` or `contactEmail` as an empty string and the
matching link hides itself.

## DEVdots showreel video

The showreel plays a 10-second cut of the DEVdots recording, from the 5th to
the 15th second, with the audio track removed since the player is muted. The
video is committed in three renditions under `public/dots/`:

- `devdots-480.mp4`, 854x480, for small screens
- `devdots-720.mp4`, 1280x720, for medium screens
- `devdots.mp4`, 1366x768, for large screens

The server renders the poster frame at `public/dots/devdots-poster.jpg` so a
still frame is painted before the video loads. On the client,
`src/components/showreel.tsx` picks the rendition from the viewport width:
640px and under gets 480p, 1024px and under gets 720p, and larger screens get
the 768p file. Connections flagged as data-saver or 2g get the 480p file
regardless of screen size.

Two environment variables override the defaults, both documented in
`.env.example`:

```bash
NEXT_PUBLIC_DOTS_VIDEO_URL=/dots/custom.mp4
NEXT_PUBLIC_DOTS_VIDEO_POSTER=/dots/custom-poster.jpg
```

`NEXT_PUBLIC_DOTS_VIDEO_URL` replaces the whole selection with a single URL
and `NEXT_PUBLIC_DOTS_VIDEO_POSTER` replaces the poster. Both are optional;
the renditions and poster above are the defaults. The player stays muted and
looping, plays only while on screen, and still respects
`prefers-reduced-motion`.

## Search metadata

The site is built to be crawled and shared well:

- `src/app/robots.ts` allows all crawlers and points at the sitemap.
- `src/app/sitemap.ts` emits the production URL from `org.siteUrl`.
- `src/app/layout.tsx` sets a canonical URL, Open Graph tags with the
  `public/og-image.png` share image, and a summary_large_image Twitter card.
- The favicon is the XEH symbol tile at `src/app/icon.svg`, with
  `src/app/apple-icon.png` as the Apple touch icon.
- `org.siteUrl` in `src/config/site.ts` is the single production base URL.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, Xanh Mono and Inter fonts, metadata
    page.tsx          Section composition
    terms/page.tsx    Terms of Use
    privacy/page.tsx  Privacy
    security/page.tsx Security
    icon.svg          Favicon, the with-bg symbol tile
    globals.css       Tailwind, theme tokens, radius scale, animations
  components/
    intro.tsx         Black curtain that lifts into the site, once per session
    site-header.tsx   Separated island navbar, mobile sheet under 1024px
    hero.tsx          Full-height hero, headline rows with the rolling team tile
    team-roller.tsx   Portrait tile that cycles the team one member at a time
    legal-doc.tsx     Shared frame for the terms, privacy, and security pages
    link-cards.tsx    Four link cards under the hero
    showreel.tsx      Scroll-linked 16:9 video frame with responsive rendition selection
    what-is.tsx       What-is section with lead examples
    get-started.tsx   Get-started command block
    stats.tsx         Stats row
    start-here.tsx    Final start-here row
    focus-areas.tsx   Filterable focus area grid
    sections.tsx      Technology stack
    closing.tsx       Philosophy, open source band
    site-footer.tsx   Footer with org variable
    theme-toggle.tsx  Moon and sun button, toggles dark mode
    apple-icon.png    Apple touch icon, the with-bg symbol tile
  config/
    site.ts           Org name variable and all site content
public/
  team/
    dev-borah.jpg       Team portrait, founder and lead developer
    biswajit-tanti.jpg  Team portrait, product lead and developer
    abhilasha-ray.jpg   Team portrait, marketing head
  dots/
    devdots.mp4         Trimmed showreel, 1366x768 rendition, served at /dots/devdots.mp4
    devdots-720.mp4     Trimmed showreel, 1280x720 rendition
    devdots-480.mp4     Trimmed showreel, 854x480 rendition
    devdots-poster.jpg  Poster frame painted before the video loads
  og-image.png        Open Graph and Twitter share image, 1200x630
  xeh-symbol-with-bg.svg  XEH symbol on a black tile, for light surfaces
  xeh-symbol-no-bg.svg    XEH symbol without a background, for dark surfaces
```

## Design rules

- Xanh Mono is the primary typeface (weight 400 only, no synthetic bold) and
  Inter is the secondary typeface, both loaded with `next/font` in
  `src/app/layout.tsx`.
- Palette is black and white only: white surfaces, `neutral-950` text, thin
  `neutral-200` borders. No gradients.
- Corners follow a 10px scale for cards, buttons, inputs, code blocks, stats,
  and image frames, 6px for small elements, and a pill for the navbar, set
  through radius tokens in `globals.css`, with `corner-shape: squircle` as a
  progressive enhancement over the border-radius fallback.
- The XEH symbol ships in two variants in `public/`: a black tile for light
  surfaces and a background-free white glyph for dark surfaces. The navbar,
  footer, and favicon use the tile, and the intro curtain uses the
  background-free variant.
- Motion respects `prefers-reduced-motion`: the intro curtain is skipped, the
  showreel stays at full size, and reveal animations are disabled.
- Dark mode inverts the same black-and-white system: the page goes
  near-black with light text, surfaces raise one step, and the dark bands
  become light. The toggle sits in the navbar tools island, persists in
  localStorage, and is applied by an inline script before first paint so
  there is no flash. With no stored choice, the operating system preference
  wins. The intro curtain stays black in both themes.

## Design reference

The section order and layout rhythm follow a modern landing page pattern: an
announcement pill, a full height hero, a featured project block, a filterable
card grid, a dark trust band, and a large footer wordmark. The hero itself
follows the structure of the town.com home page hero as of 2026-11-15:
portrait tiles woven between the headline rows, a centered subheadline with a
highlighted phrase, right-aligned closing rows. Xanh Mono stands in for the
reference's handwriting label font, and the reference's colored highlight
becomes an inverted black-and-white chip. All code, copy, fonts, and styling
on this site are original. No text, images, logos, or code from any reference
site were copied.

## License

XEHkit is free to use in open source projects, personal projects, and
portfolios. There is no contribution requirement and credit is
appreciated but not required.

Commercial use, including company websites and any product or service
intended to generate revenue, requires a paid license. Licenses are
available as a one-time purchase or a periodic fee, as offered by XEH.

The full terms are in LICENSE.
