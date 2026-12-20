# THE LAST LOGIN — PlayParallax landing page

Landing page app for **THE LAST LOGIN**, an original animated series.
Watch on YouTube: https://www.youtube.com/@PlayParallax

## Stack

Vite + React + TypeScript, custom CSS, no UI libraries. Mobile-first.

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Hero artwork

Default hero is Hero 2 (ROOK close-up in Grav-Canyon, chosen by Gift):
`public/images/hero-rook-canyon.webp`, wired as the `HERO_IMAGE`
constant at the top of `src/App.tsx`. Alternates are kept in
`public/images/options/` (`hero-option-1-cast-lineup.webp`,
`hero-option-3-two-worlds.webp`) — swap the constant to change.

## Font

Display headings use **Big John Pro Regular**, self-hosted at
`public/fonts/big-john-pro-regular.woff2`, downloaded from
https://assets.fontdiff.com/webfonts/big-john-pro-regular.woff2 and
declared via `@font-face` as `'Big John Pro'` in `src/styles.css`.
Body text uses a system/Inter-like stack.

Licensing note: sources conflict on Big John Pro licensing — some
describe it as free for personal and commercial use, others as
personal use only. Confirm the licence before commercial launch, or
swap the `@font-face` source for a licensed copy.
