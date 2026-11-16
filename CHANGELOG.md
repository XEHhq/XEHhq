## Unreleased

- Hero layout: the hero section now uses the town.com reference with portrait tiles woven between the headline rows, a centered subheadline with inverted highlight, and a rolling team portrait tile that cycles through the team members.
- Legal pages: Terms of Use, Privacy, and Security pages added in the app router under `/terms`, `/privacy`, and `/security`.
- License: XEHkit is free to use in open source projects, personal projects, and portfolios with no contribution requirement. Credit is appreciated but not required. Commercial use, including company websites and revenue-generating products, requires a paid license as a one-time purchase or periodic fee.
- XEHkit page: the /xehkit component list now renders a live inline preview of each component alongside the component metadata, so users can see the component in action without leaving the page. A separate link opens the full component detail page for documentation and copy prompts.
- XEHkit repositioned: XEHkit is a Next.js component library, the second product released by XEH after DEVdots, not a small collection.
- XEHkit pin bumped to v0.2.0, which rewrites the XEHkit README and LICENSE: the README presents XEHkit as a component library and drops the fixed small set language, and the LICENSE now matches the site license (free for open source, personal, and portfolio use; paid license for commercial use).
- /xehkit component cards rebuilt: the grid now renders uniform, structured cards with an index and kind header, the whole card navigates to the component detail page on click, and preview interactions stay inside the preview, so links rendered by the components no longer redirect the browser (including the Navbar preview pointing at the XEH home page).
- /xehkit previews now scale to fit: each component renders at a virtual 1200px width and scales to the card width, so the complete component is always visible with no internal scrolling and the cards size themselves to their content.
- /xehkit is now a bento grid: each component gets its own span (Navbar full width, PeopleCard one third, VideoContainer two thirds, WhatWeBuild two thirds, Footer one third) and only the height its container needs, the Navbar canvas dropped from 340px to 110px, so the page reads as a modular mosaic instead of a uniform table.
- /xehkit cards: removed the Client/Server kind chip. It had no explained purpose, duplicated what description.md and the "use client" directive already say, and cluttered the bento header.
- XEHkit detail pages: previews there are wrapped the same way, so component links stay inert there too.
- Footer: team portraits and legal links added to the site footer.
- Home page: the open source closing section (Built in the open, better with contributors) no longer touches the separator line above it; its inner container uses the same symmetric vertical padding as every other section.

### Added

- Showreel section after the link cards: /SEE_IT_WORKING heading, a description of the in-development DEVdots showreel, a 16:9 frame that scales with scroll position via requestAnimationFrame, and a plain video element that plays only while on screen. The showreel is a 10-second cut (seconds 5 to 15) of the DEVdots recording, committed in three renditions under `public/dots/` (480p, 720p, and the original 1366x768), served from the deployment with a poster frame and client-side selection by viewport width. `NEXT_PUBLIC_DOTS_VIDEO_URL` and `NEXT_PUBLIC_DOTS_VIDEO_POSTER` override the selection and poster.

- Team roller: a new `TeamRoller` component that cycles through the team portraits one at a time with a 3.6s interval, preserving the town.com hero structure.