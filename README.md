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
| Link preview cards (1200×630, shown when a link is shared) | `public/og.jpg` for every page; `ogImage` in a case study's front matter to use another card from `public/img/og/` |
| Home page layout | `src/pages/index.astro` |
| Analytics and data science page | `src/pages/analytics.astro` |
| Resume PDFs | `public/resume/` |
| Certificate PDFs | `public/docs/` |

To add a job case study, copy one of the files in `src/pages/work/`, change the front matter and `order`, and it appears on the home page automatically. To add a build, add an entry to `builds` in `src/data/site.ts` and a Markdown file in `src/pages/builds/` with `section: builds`.

Search for `TODO(Anirudh)` for details still to fill in.

## Pages

| Page | Address | Notes |
|---|---|---|
| Home | `/` | Hero, Case studies (`#work`), Builds (`#builds`), Experience highlights, testimonials, recognition, contact |
| Job case studies | `/work/<slug>/` | One per file in `src/pages/work/`, linked from the home Case studies section |
| Build case studies | `/builds/<slug>/` | One per file in `src/pages/builds/`, linked from the home Builds section |
| Experience | `/experience/` | Full timeline, in the menu |
| Awards and certificates | `/certificates/` | In the menu as Awards |
| Analytics profile | `/analytics/` | Not in the menu; linked from Experience and the footer |
| Plain text copies | `/work/<slug>.md`, `/builds/<slug>.md` | Made automatically from each case study |
| Summary for AI tools | `/llms.txt` | Made by `src/pages/llms.txt.ts` from the same data |

The menu (Case studies, Builds, Experience, Awards, LinkedIn, Resume) is in `src/components/Header.astro`, and the footer links are in `src/components/Footer.astro`.

## Site rules

- **No email address anywhere.** Contact is LinkedIn only, on pages, in `llms.txt` and in search data. The resume PDF in `public/resume/` should follow the same rule.
- **No visitor tracking or analytics scripts.**
- **Other forms of the name** (Anirudh Nanduri, Nanduri Anirudh) appear only in hidden search data: `alternateName` in `src/layouts/Base.astro`, the default meta description, and `llms.txt`. There is no visible line for them.
- **To hide a build** without deleting it, set `hidden: true` on its entry in `builds` in `src/data/site.ts`.
- **Link previews:** the home page title and sharing line come from `person.role` and `person.current` in `src/data/site.ts`. Call him an AI and Product professional, not an AI product manager. WhatsApp and LinkedIn keep an old preview for a few days after a change.
- Rules for AI coding tools are in [`AGENTS.md`](AGENTS.md).

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## One-time GitHub setup

Settings → Pages → Build and deployment → Source: **GitHub Actions**.
