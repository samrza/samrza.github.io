# Sameer — personal site

A simple personal homepage with a dark theme by default, a custom favicon, a resume link to Google Drive, sample project concepts, and a date-grouped archive linking to all 13 published articles. Article text and its supporting images live in `src/content/writing/` and `public/images/`.

## Local development

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

GitHub Actions builds the static site and deploys it to GitHub Pages whenever `main` is updated.
