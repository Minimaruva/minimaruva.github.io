# minimaruva.github.io

My personal site: projects, CV, writing and photographs. Built with [Astro](https://astro.build) and the **Grain** design system (halftone and dither, two themes: Paper and Darkroom).

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| To change | Edit |
| --- | --- |
| Projects: card + own page at /work/<name>/ (`hidden: true` hides one) | `src/content/projects/*.mdx` |
| CV | `src/data/cv.ts` |
| Name, links, CV PDF | `src/data/site.ts` |
| Photos (Darkroom) | put files in `public/photos/`, list them in `src/data/photos.ts` |
| Blog posts | copy `src/content/posts/_template.md` to a new `.md` file |
| Colours, spacing, fonts | `src/styles/tokens.css` (mirrors the Grain tokens) |

Images go through `<DitherImage>`, which redraws them on a canvas as a Bayer dither or a halftone. Images must be same-origin (anything in `public/`) or served with CORS, otherwise the plain image shows.

## Deploying

Every push to `main` builds and publishes the site with GitHub Actions (`.github/workflows/deploy.yml`). One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
