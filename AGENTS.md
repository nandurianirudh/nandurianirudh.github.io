# AGENTS.md

Rules for any AI coding tool working on this site. Read `README.md` first for where content lives.

## Before you change anything

- Propose the change and wait for the owner's go. Never merge a pull request.
- Run `npm run build` and fix every error before opening a pull request. There is no CI on pull requests; `main` deploys straight to the live site.

## Writing

- No em dashes in any text on the site.
- Never expand the acronym KYFR. It has no public full form.
- Describe the KYFR chatbot backlog, user stories and acceptance criteria as shared with the product team, never as sole ownership.
- Describe the owner as an AI and Product professional, never as an AI product manager.
- Do not publish internal figures or anything confidential from any employer or client.

## Content rules

- No email address anywhere. Contact is LinkedIn only.
- No visitor tracking or analytics scripts.
- The Panchangam project stays private: no link to its code.
- The net worth tracker stays hidden (`hidden: true` in `src/data/site.ts`) until the owner says otherwise.
- Other forms of the name stay in hidden search data only (see `README.md`).
- LegalSense version 2 is a solo build: no co-builder credit on its page.

## Keep in step

- When you add, rename or remove a case study or build, check that the home page, the "Next case study" links, the `.md` copies and `llms.txt` still match.
- When you change the menu, update the Pages table in `README.md`.
