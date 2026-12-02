# Sameer Raza — personal archive

A static Astro rebuild of the existing personal website. Article content lives in `src/content/writing/` as Markdown collection entries. The original `.html` article routes are retained.

## Local development

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The build runs Astro diagnostics, generates the static site, then flattens the generated HTML routes so GitHub Pages serves the original `.html` paths directly.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on pushes to `main` or a manual workflow run. The repository’s Pages source must be set to GitHub Actions. The original ZIP did not include Git metadata or GitHub repository settings, and this local rebuild has not been published.

See [the migration report](docs/MIGRATION-REPORT.md) for content counts, route coverage, source caveats, and verification.
