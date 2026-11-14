# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Added

- Showreel section after the link cards: /SEE_IT_WORKING heading, a
  description of the in-development DEVdots showreel, a 16:9 frame that
  scales with scroll position via requestAnimationFrame, and a plain video
  element that plays only while on screen. Until NEXT_PUBLIC_DOTS_VIDEO_URL
  is set, a dashed placeholder explains how to enable the video. No video
  file is committed.
- Floating pill navbar with three islands (brand, numbered links, tools),
  route-based active state, GitLab link without a number and with a corner
  arrow, a full-width mobile sheet that closes on route change and locks
  body scroll, and an Escape key shortcut.
- opencode.ai-style home page frame: left-aligned hero, four link cards,
  showreel, what-is section with lead examples, get-started command block,
  stats row, and final start-here row. orgweb's own copy fills every slot.

### Changed

- Primary typeface switched to Xanh Mono (weight 400, latin and vietnamese,
  no synthetic bold), with Inter kept as the secondary typeface.
- Corner radii moved to a 10px scale for cards, buttons, inputs, code
  blocks, stats, and image frames, 6px for small elements, and a pill for
  the navbar, with squircle corner shape as progressive enhancement.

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
