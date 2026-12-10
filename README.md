# nandurianirudh.github.io

Personal portfolio of Anirudh Nanduri, built with [Astro](https://astro.build) and Tailwind CSS, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing content

| What | Where |
|---|---|
| Name, links, resume paths, stats, experience, AI builds, testimonials, certificates | `src/data/site.ts` |
| Case studies (one Markdown file each) | `src/pages/work/*.md` |
| Home page layout | `src/pages/index.astro` |
| Analytics and data science page | `src/pages/analytics.astro` |
| Resume PDFs | `public/resume/` |
| Certificate PDFs | `public/docs/` |

To add a case study, copy one of the files in `src/pages/work/`, change the front matter and `order`, and it appears on the home page automatically.

Search for `TODO(Anirudh)` for details still to fill in.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## One-time GitHub setup

Settings → Pages → Build and deployment → Source: **GitHub Actions**.
