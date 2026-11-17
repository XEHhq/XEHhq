# XEH Blueprint

The complete blueprint of XEH: who we are, what we ship, how it is built, and
how the pieces fit together. This document is public-safe on purpose. The
organization, its repositories, and its products are all open source, so
everything here can be read by anyone who wants to understand or reuse the
work.

## What XEH is

XEH is an independent open-source engineering organization building Linux
tools, developer utilities, frontend systems, and practical software. The
name is three letters, the tag is `hq`, and the tagline is "Engineering
beyond the ordinary."

The description on the public site reads: an independent open-source software
organization building Linux tools, developer utilities, frontend systems, and
practical software.

The work sits on six focus areas:

- Linux systems
- Developer tools
- UI systems
- Desktop applications
- Automation and AI
- Open source

And it follows seven engineering principles, published on the site and used as
the bar for every product:

1. Practicality over complexity. Every feature has a clear purpose.
2. Lightweight by design. No unnecessary dependencies, background processes,
   or bloat.
3. Open by default. People can inspect, understand, improve, and adapt the
   work.
4. Modularity and composability. Independent components with clear boundaries.
5. Engineering quality. Maintainable code, consistent architecture, meaningful
   documentation, sensible defaults, practical testing.
6. User control. Transparent settings, self-hostable options where
   appropriate, no unnecessary data collection.
7. Continuous improvement. Software is never finished; it is evaluated,
   refined, and improved from practical use.

Contact: contact.xeh@gmail.com. Everything lives on GitLab at
https://gitlab.com/xehhq.

## The products

XEH has two shipped products and one website that presents them.

### DEVdots, the first product

A riced Arch Linux and Hyprland setup with automatic matugen Material You
dynamic theming, built to be lean and low-end optimized. Change the wallpaper
and the status bar, launcher, notifications, terminal, logout screen, audio
visualizer, and the Qt and KDE applications all adapt to match. It is tested
on Arch Linux and Arch-based systems and is in active development on the
`matugenExtended` default branch.

Repo: https://gitlab.com/xehhq/DEVdots (public, XEH Product License).

### XEHkit, the second product

A Next.js component library. Every component lives in its own directory with
a `description.md` that doubles as its documentation: what it is, its props,
and how to install it. The first release carries five components:

| Component      | What it is |
|----------------|------------|
| `Navbar`       | Floating pill navbar with separated islands and a mobile sheet. |
| `PeopleCard`   | Auto-advancing portrait and info card with swipe and keyboard control. |
| `VideoContainer` | Video frame with scroll reveal and a zoom toggle. |
| `WhatWeBuild`  | Lead paragraph plus a grid of numbered cards. |
| `Footer`       | Brand block, link columns, tagline, giant wordmark, legal row. |

Components ship as source, not as a package you install blindly: copy a
directory into your project and import `xehkit.css` once for the tokens.

Repo: https://gitlab.com/xehhq/XEHkit (public, default branch `dev`, XEH
Product License). Latest tag: `v0.4.2`.

### The organization website

This repository, https://gitlab.com/xehhq/xehhq (public, default branch
`dev`), is the public face of XEH and the home of the XEHkit live demo. It is
a single page that lays out the hero, focus areas, DEVdots showreel, engineering
philosophy, technology stack, and the open source band, followed by `/terms`,
`/privacy`, and `/security`, plus the XEHkit component library pages.

## Repositories at a glance

| Repo | What it is | Default branch | Visibility | License |
|------|------------|----------------|------------|---------|
| `xehhq/xehhq`  | Organization website (this repo) | `dev` | public | XEH Product License |
| `xehhq/DEVdots` | Arch Linux and Hyprland dotfiles, first product | `matugenExtended` | public | XEH Product License |
| `xehhq/XEHkit` | Next.js component library, second product | `dev` | public | XEH Product License |

All three are built with the openness the license promises: the source is
readable, the issues are open, and the license terms are the same everywhere.

## How the website is built

Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Xanh
Mono for display type, Inter for body copy. The site is a static export of
routes with no backend, no database, and no tracking scripts.

Routes:

| Route | What it renders |
|-------|-----------------|
| `/` | The single page: intro curtain, navbar, hero with the team roller, showreel, what-is, focus areas, stack, philosophy, open source band, stats, start here, footer. |
| `/xehkit` | The XEHkit store: XEH nav, search bar, tag filters, bento grid of live component previews. |
| `/xehkit/[component]` | One component per page: live preview, docs (rendered from the pinned `description.md`), copy-ready prompts for AI agents. |
| `/terms` | Terms of Use, rendered through the shared `legal-doc.tsx` frame. |
| `/privacy` | Privacy policy, same frame. |
| `/security` | Security policy, same frame. |
| `/robots.txt` | Allows all crawlers, points at the sitemap. |
| `/sitemap.xml` | Emits the production URLs from `org.siteUrl`. |

Design rules:

- Xanh Mono is the primary typeface, weight 400 only. Emphasis comes from
  color, size, and letter spacing, never synthetic bold. Inter is the
  secondary typeface.
- The palette is black and white in both themes. No gradients. Dark mode
  inverts the same system, and the toggle sits in the navbar, persists in
  localStorage, and is applied by an inline script before first paint.
- Corners use a 10px radius scale for cards, buttons, inputs, code, stats,
  and frames, 6px for small elements, and a pill for the navbar.
  `corner-shape: squircle` is a progressive enhancement over border-radius.
- One config file, `src/config/site.ts`, holds the organization identity:
  name, tagline, description, nav links, GitLab URL, contact email,
  production URL. Change the org name in one place and metadata, nav, hero,
  and footer all follow.
- Motion respects `prefers-reduced-motion` throughout.

## How XEHkit loads into the website

The website does not call the GitLab API at build time or runtime. Instead,
`scripts/fetch-xehkit.mjs` shallow-clones the XEHkit repository at a pinned
tag into `.vendor/xehkit` (gitignored, regenerated on every build). The
component registry, `src/app/xehkit/registry.tsx`, reads the vendored
sources, renders each component inline in the card grid, renders the pinned
`description.md` files as HTML with `marked`, and builds copy-ready prompts
for AI agents (one self-contained with the full source inline, one that
references the repo and tag).

Two wrappers keep previews from leaking into the page:

- `PreviewFrame` intercepts clicks on links inside a preview so component
  links never navigate the browser.
- `ScaledPreview` renders each component at a fixed virtual width and scales
  it to the card width, so the full component is always visible and cards
  size themselves to their content.

Previews may not control the host page. The Navbar preview renders a
preview-local toggle whose state never leaves the preview, and the vendored
Navbar is passed `lockScroll={false}` (an XEHkit prop added in v0.3.0) so its
mobile sheet never freezes page scroll.

The `/xehkit` page is the library store: the site navbar, a sticky toolbar
with a search bar (keyboard shortcut `/`, `Escape` to clear), tag filter
chips with counts, a live result count, an empty state, and clickable tag
chips on the cards. Components carry their tags in the registry.

## Branches and releases

The working branch is `dev`. The release branch is `prod`; pushing it builds
the production site on Vercel. There are no CI workflow files: deploys are
branch-driven, and production pushes are deliberate, explicit decisions, not
something that happens on every commit.

XEHkit releases are tags on the XEHkit repo:

| Tag | What it is |
|-----|------------|
| `v0.1.0` | The five components extracted from the website. |
| `v0.2.0` | README repositioned as the second product after DEVdots; LICENSE aligned to the XEH Product License. |
| `v0.3.0` | Navbar gained `lockScroll` so embeds and previews never freeze the host page; `package.json` version corrected. |
| `v0.4.0` | MegaNav (marketing nav with hover and focus mega menus) and Hero (full-height marketing hero with a display headline, pill CTAs, and a visual slot) added; `.font-body` helper class in `xehkit.css`. |
| `v0.4.1` | MegaNav Escape handler returns focus to the trigger that opened the panel, closing without a nested state update. |
| `v0.4.2` | Hero copy row starts under the headline instead of bottom-aligning against a tall visual; MegaNav brand and triggers form the left cluster with the login and sign up pills pinned right. |

The website pins XEHkit by tag in `scripts/fetch-xehkit.mjs` and
`src/app/xehkit/registry.tsx`. Shipping a newer XEHkit is a pin bump.

## License

Everything XEH releases is under the XEH Product License. The short version:

- Free to use, run, and modify in open source projects, personal projects,
  and portfolios. No contribution requirement. Credit is appreciated but not
  required.
- Commercial use, including company websites and revenue-generating products,
  requires a paid license, offered as a one-time purchase or a periodic fee.

The full license is in the `LICENSE` file of each repository and covers
source code, binaries, artwork, and site assets.

## How the work stays honest

- Builds are green before anything ships; pages are verified over HTTP, not
  assumed.
- The site has no tracking scripts and no analytics. The stats section says
  so plainly.
- Copy is written by the maintainer, in plain language, for people who read
  it.
- Docs, changelogs, and licenses travel with the code in the same commits.

## Where to start

- Want to use or contribute to XEHkit? https://gitlab.com/xehhq/XEHkit
- Want DEVdots on your machine? https://gitlab.com/xehhq/DEVdots
- Want to see the live XEH site? https://xehhq.vercel.app
- Want to read the XEHkit components running live?
  https://xehhq.vercel.app/xehkit
- Want to talk to the org? contact.xeh@gmail.com
