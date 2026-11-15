# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

- License: the placeholder all-rights-reserved file is replaced by the
  XEH product license. Products stay free for personal use, changed or
  not, while they are not showcased publicly; public showcase requires
  credit to the XEH organization; commercial use requires buying a
  license as a one-time purchase or a periodic fee.

### Added

- Showreel section after the link cards: /SEE_IT_WORKING heading, a
  description of the in-development DEVdots showreel, a 16:9 frame that
  scales with scroll position via requestAnimationFrame, and a plain video
  element that plays only while on screen. The showreel is a 10-second cut
  (seconds 5 to 15) of the DEVdots recording, committed in three renditions
  under `public/dots/` (480p, 720p, and the original 1366x768), served from
  the deployment with a poster frame and client-side selection by viewport
  width. `NEXT_PUBLIC_DOTS_VIDEO_URL` and
  `NEXT_PUBLIC_DOTS_VIDEO_POSTER` override the selection and poster.
- Responsive showreel loading: the player downloads the rendition matching
  the viewport (640px and under gets 480p, 1024px and under gets 720p,
  larger screens get the 1366x768 file), with data-saver and 2g connections
  pinned to the smallest file, and the audio track removed since the player
  is muted. All renditions are faststart, roughly 342 KB to 984 KB each.
- Dark mode: semantic color tokens flip with a `dark` class on the html
  element, set by an inline pre-paint script from localStorage or the
  operating system preference. A moon and sun toggle in the navbar tools
  island switches themes, persists the choice, and defaults to the
  operating system preference when no choice is stored. Every component,
  from navbar to footer, uses the tokens, so both themes stay inside the
  black and white system.
- Team portraits woven into the hero headline, in the layout of the
  town.com hero: each display row carries a framed portrait tile between
  the words, Dev Borah (founder and lead developer), Biswajit Tanti
  (product lead and developer), and Abhilasha Ray (marketing head, labeled
  "LADY OF THE TEAM"), each tile linking to the person's profile. The
  portraits ship in `public/team/`, render grayscale to match the
  black-and-white system, and release color on hover. The subheadline
  highlights the phrase "thoughtfully engineered applications" as an
  inverted chip, with the call to action centered beneath it.
- Separated island navbar in the town.com style: three floating squircle
  islands (brand, links, tools) with 10px corners, unnumbered links, no
  repository call to action, and route-based active state. The brand island
  carries the XEH wordmark in Xanh Mono beside a small hq tag pill, and the
  tools island holds the single external action, a GitLab link with a corner
  arrow. Below 1024px a full-width sheet replaces the link island, closes on
  route change and Escape, and locks body scroll while open.
- opencode.ai-style home page frame: left-aligned hero, four link cards,
  showreel, what-is section with lead examples, get-started command block,
  stats row, and final start-here row. XEH's own copy fills every slot.
- XEH symbol in two variants (`public/xeh-symbol-with-bg.svg` and
  `public/xeh-symbol-no-bg.svg`), used in the navbar brand island, the
  intro curtain, and the footer, with the tile variant also served as the
  favicon through `src/app/icon.svg`.
- Search and share metadata: `org.siteUrl` set to the production URL so
  robots.txt, the sitemap, and the canonical URL resolve correctly, a
  canonical link tag, Open Graph tags with a 1200x630 share image at
  `public/og-image.png`, a summary_large_image Twitter card, and an Apple
  touch icon at `src/app/apple-icon.png`.

### Removed

- The dashed showreel placeholder in the DEVdots section. The showreel video
  ships with the repository at `public/dots/devdots.mp4`.

### Changed

- The showreel video is now a 10-second cut of the original recording,
  without its audio track, and the full-length 10.6 MB file is no longer
  committed; only the trimmed renditions ship.

- Organization rebranded to XEH. `org.name` now reads XEH, `org.tag` holds the
  hq tag shown beside the wordmark in the navbar, the public GitLab link
  points at gitlab.com/xehhq, and the get-started commands clone
  xehhq/xehhq.
- Repository moved from bitzzdev/orgweb to xehhq/xehhq on GitLab. Both the
  `dev` and `prod` branches carry the same code, and future updates land on
  `dev` first.
- Primary typeface switched to Xanh Mono (weight 400, latin and vietnamese,
  no synthetic bold), with Inter kept as the secondary typeface.
- Corner radii moved to a 10px scale for cards, buttons, inputs, code
  blocks, stats, and image frames, 6px for small elements, and a pill for
  the navbar, with squircle corner shape as progressive enhancement.

### Fixed

- Navbar selected state: next/link client navigations to hash URLs such as
  `/#about` do not fire hashchange, so the selected pill lost its dark
  background on click. The hash now syncs from any in-page anchor click and
  from hashchange and popstate, and aria-current uses the location token.

## 0.1.0 - 2026-11-14

### Added

- Single-page organization website: hero, DEVdots featured project, about,
  focus areas, philosophy, technology stack, open source band, and footer.
- Organization name as a single variable in `src/config/site.ts`, used by the
  nav, hero intro overlay, metadata, and footer.
- Intro transition: a black curtain with the org wordmark that lifts into the
  site, shown once per session and skipped for reduced-motion users.
- Hero with large headings, staggered line reveal, and two calls to action.
- DEVdots section marked as under development, with a rounded video frame that
  renders a Vercel CDN video once its URL is set in the site config.
- Black and white design system: Source Code Pro for display text and Inter
  for body copy, neutral palette, thin borders, symmetric rounded corners, no
  gradients.
- Sections follow a single landing page rhythm: announcement pill, full
  height hero, featured DEVdots project with video placeholder, about block,
  filterable focus area grid, principles list, stack columns, dark open
  source band, closing CTA, and footer with a large wordmark.
- Production build verified with `npm run build`.
- SEO scaffolding: robots.txt, sitemap.xml, and Open Graph/Twitter metadata
  driven by `org.siteUrl`.
