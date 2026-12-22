# PaperWrite's website

One simple page: the logo, the download for the latest version (read from the public
releases repository), a link to that repository, and common questions, in Spanish and
English (the button in the header, `?lang=en` in a link, or the browser's language).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # the static site, in dist/
```

It's published on GitHub Pages at https://gioahumada.github.io/paperwrite-site/: each push to
`main` builds it and deploys it (`.github/workflows/pages.yml`). The version shown is read
from GitHub when the page opens, so a new release appears without touching the site.

## Where things are

- `src/App.tsx`: the page.
- `src/i18n.tsx`: every text, in Spanish and English. A new text goes in `Messages` and in
  both languages.
- `src/release.ts`: the latest release, from GitHub's API; without it, the buttons still
  download the latest DMG and Windows installer. 
- `src/Downloads.tsx`: the visitor's system's download, with the other one under it; both
  alike when theirs is neither (Linux, phones).
- `src/ui/`: PaperWrite's components for React (from `paperwrite-ui-react`, plus
  `Accordion` and `ButtonLink`, made for this page). Colors, sizes, and controls are the
  desktop app's; follow its look when adding to them.
- `src/site.css`: the page's own layout, after the résumé page of gioahumada.cl: one narrow
  column, little text, room around it.
- `public/`: the mark (`logo.svg`) and drawn name (`wordmark.svg`), from the app's
  `assets/brand/`; the favicon (`favicon.svg`, the mark dark or light with the browser, over
  `favicon.png`); and the app's icon for links and the home screen, from its
  `assets/app-icon/prod/flat.png`.
