# [ORG NAME] Website

The organization website: a single-page site covering the hero, the DEVdots
featured project, focus areas, engineering philosophy, technology stack, and
the open source contribution band.

Built with Next.js 15, TypeScript, Tailwind CSS v4, Source Code Pro, and Inter.
Black and white, no gradients, rounded corners throughout. Source Code Pro is
the primary typeface for display text, nav, and labels, and Inter is the
secondary typeface for body copy.

## Quick start

```bash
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
  name: "DEVdots", // <- change this
  ...
};
```

The nav wordmark, hero intro overlay, metadata title, and footer copyright all
read from `org.name`. Change it in one place and the whole site follows. The
current value is a working placeholder, not a final name.

The same file also holds the tagline, description, nav links, GitHub URL, and
contact email. Leave `githubUrl` or `contactEmail` as an empty string and the
matching link hides itself.

## DEVdots demo video

The DEVdots section shows a placeholder frame until the demo video exists.
After the first deploy, upload the video to the Vercel CDN, then set its URL
in `src/config/site.ts`:

```ts
export const devdots = {
  ...
  videoUrl: "", // <- paste the CDN URL here, e.g. https://.../devdots.mp4
};
```

Once set, the section renders the video muted, looping, and autoplaying inside
the rounded frame. No other change is needed.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, Inter font, metadata
    page.tsx          Section composition
    globals.css       Tailwind, theme tokens, intro and reveal animations
  components/
    intro.tsx         Black curtain that lifts into the site, once per session
    site-header.tsx   Sticky nav with wordmark and links
    hero.tsx          Big headings with staggered reveal
    devdots.tsx       Featured project section with video placeholder
    sections.tsx      About, focus areas, tech stack
    closing.tsx       Philosophy, open source band
    site-footer.tsx   Footer with org variable
  config/
    site.ts           Org name variable and all site content
```

## Design rules

- Inter is the only font, loaded with `next/font` in `src/app/layout.tsx`.
- Palette is black and white only: white surfaces, `neutral-950` text, thin
  `neutral-200` borders. No gradients.
- Corners are symmetric and rounded: `rounded-3xl` for cards and frames,
  `rounded-full` for pills and buttons.
- Motion respects `prefers-reduced-motion`: the intro curtain is skipped and
  reveal animations are disabled.

## Design reference

The section order and layout rhythm follow a modern landing page pattern: an
announcement pill, a full height hero, a featured project block, a filterable
card grid, a dark trust band, and a large footer wordmark. All code, copy,
fonts, and styling on this site are original. No text, images, logos, or code
from any reference site were copied.
