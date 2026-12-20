# nandurianirudh.github.io

Personal portfolio of Anirudh Nanduri, built with [Astro](https://astro.build) and Tailwind CSS, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing content

| What | Where |
|---|---|
| Name, links, resume paths, stats, experience (home highlights and full timeline), builds, toolkit, testimonials, certificates | `src/data/site.ts` |
| Job case studies (one Markdown file each) | `src/pages/work/*.md` |
| Build case studies (one Markdown file each) | `src/pages/builds/*.md` |
| Full experience timeline | `src/pages/experience.astro` |
| Build screenshots | `public/img/builds/` |
| Home page layout | `src/pages/index.astro` |
| Analytics and data science page | `src/pages/analytics.astro` |
| Resume PDFs | `public/resume/` |
| Certificate PDFs | `public/docs/` |

To add a job case study, copy one of the files in `src/pages/work/`, change the front matter and `order`, and it appears on the home page automatically. To add a build, add an entry to `builds` in `src/data/site.ts` and a Markdown file in `src/pages/builds/` with `section: builds`.

Search for `TODO(Anirudh)` for details still to fill in.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## One-time GitHub setup

Settings → Pages → Build and deployment → Source: **GitHub Actions**.
