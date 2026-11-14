# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

No pending changes. The first release section below holds the initial work.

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
