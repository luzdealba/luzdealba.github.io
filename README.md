# luzdealba.github.io

Personal site of Emiliano Bazaes — [luzdealba.github.io](https://luzdealba.github.io)

Astro site (in `website/`) in English, Spanish and Portuguese, deployed to GitHub Pages on pushes to `main`

## Develop

Requires Node >= 22.12 and pnpm 12.16.1

```bash
cd website
pnpm install
pnpm dev
```

## Commands

- `pnpm dev` — local dev server
- `pnpm build` — type-check and build to `website/dist/`
- `pnpm test` — verify localized output

## Structure

- `website/src/pages/` — routes (English at `/`, Spanish at `/es/`, Portuguese at `/pt/`)
- `website/src/data/` — shared profile/project data plus per-locale copy (`en.ts`, `es.ts`, `pt.ts`)
- `.github/workflows/` — CI on pull requests, Pages deployment on `main`
