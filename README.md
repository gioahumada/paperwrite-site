# PaperWrite's website

One simple page: the app's icon, the download for the latest version (read from the public
releases repository), a link to that repository, and common questions, in Spanish and
English (the button in the header, `?lang=en` in a link, or the browser's language).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # the static site, in dist/
```

It deploys as a static site (Vercel, Netlify, GitHub Pages): build `npm run build`, output
`dist/`.

## Where things are

- `src/App.tsx`: the page.
- `src/i18n.tsx`: every text, in Spanish and English. A new text goes in `Messages` and in
  both languages.
- `src/release.ts`: the latest release, from GitHub's API; without it, the button still
  downloads the latest DMG.
- `src/ui/`: PaperWrite's components for React (from `paperwrite-ui-react`, plus
  `Accordion` and `ButtonLink`, made for this page). Colors, sizes, and controls are the
  desktop app's; follow its look when adding to them.
- `src/site.css`: the page's own layout, after the résumé page of gioahumada.cl: one narrow
  column, little text, room around it.
- `public/`: the app's icon, from the app's `assets/app-icon/prod/flat.png`.
