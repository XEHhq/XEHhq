## Unreleased

- Hero layout: the hero section now uses the town.com reference with portrait tiles woven between the headline rows, a centered subheadline with inverted highlight, and a rolling team portrait tile that cycles through the team members.
- Legal pages: Terms of Use, Privacy, and Security pages added in the app router under `/terms`, `/privacy`, and `/security`.
- License: the placeholder all-rights-reserved file is replaced by the XEH product license. Products stay free for personal use, changed or not, while they are not showcased publicly; public showcase requires credit to the XEH organization; commercial use requires buying a license as a one-time purchase or a periodic fee.
- Footer: team portraits and legal links added to the site footer.

### Added

- Showreel section after the link cards: /SEE_IT_WORKING heading, a description of the in-development DEVdots showreel, a 16:9 frame that scales with scroll position via requestAnimationFrame, and a plain video element that plays only while on screen. The showreel is a 10-second cut (seconds 5 to 15) of the DEVdots recording, committed in three renditions under `public/dots/` (480p, 720p, and the original 1366x768), served from the deployment with a poster frame and client-side selection by viewport width. `NEXT_PUBLIC_DOTS_VIDEO_URL` and `NEXT_PUBLIC_DOTS_VIDEO_POSTER` override the selection and poster.

- Team roller: a new `TeamRoller` component that cycles through the team portraits one at a time with a 3.6s interval, preserving the town.com hero structure.