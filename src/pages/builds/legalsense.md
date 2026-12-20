---
layout: ../../layouts/CaseStudy.astro
section: builds
order: 1
title: "LegalSense: contract review by an AI council"
short: AI contract review
company: AI build
period: 2026
summary: An AI council that reviews contracts clause by clause, rebuilt from the first version to be about ten times faster with far fewer model calls.
role: Product, design and engineering
team: "Version 2: solo build"
tags: [Multi-LLM council, LLM as judge, Python, FastAPI, React, TypeScript, Vercel]
live: https://legalsense.nandurianirudh.com
repo: https://github.com/nandurianirudh/legal_sense
ogImage: /img/og/legalsense.jpg
ogImageAlt: "LegalSense: contract review by an AI council"
hero: /img/builds/legalsense-report.webp
heroAlt: "LegalSense report: a risk gauge, the clauses to fix first and safer wording beside the original"
metrics:
  - { value: "~10x", label: "Faster per clause than version 1" }
  - { value: "6 to 10", label: "Model calls per contract, down from 45+" }
  - { value: "6", label: "Contract types with their own rule sets" }
note: Not legal advice. Every sample contract on the site is fictional.
---

## The problem

Most people in India sign rental agreements, offer letters and NDAs without reading them clause by clause, and paying a lawyer for every document isn't practical. A single AI model can read a contract, but one model's opinion on a risky clause is easy to get wrong and hard to trust.

## What it does

- **Splits the contract into clauses** and checks the split for coverage and numbering.
- **Up to three AI reviewers** score every clause against a checklist of fair terms for six everyday contract types, based on Indian law and market practice.
- **A council for disagreements only:** where reviewers differ, they read each other's reasoning and revise; a judge settles anything still open.
- **A report you can act on:** a risk gauge, the clauses to fix first, and safer wording you can download as a Word file with tracked changes.

<figure>
  <img src="/img/builds/legalsense-council.webp" alt="Three AI reviewers in the council round, with the agreement board" width="1440" height="900" loading="lazy" />
  <figcaption>The live review: three reviewers in the council round.</figcaption>
</figure>

## Version 1 to version 2

The first version, built in early 2026, proved the council idea but sent every clause through every step, one at a time. I rebuilt it around one rule: only spend model calls where the reviewers disagree.

| | Version 1 | Version 2 (live) |
|---|---|---|
| Time per clause | ~42 seconds | **2 to 4.5 seconds** |
| Model calls, 15-clause contract | 45 to 105 | **6 to 10** |
| Splitting | One model call | Python rules; a model only if checks fail |
| Council | Clause by clause | All disputed clauses in one round |
| Judge | On every flagged clause | Only if the council still disagrees |
| Try it | Run it locally | Live site, demo replay or your own key |

The timings are not a like-for-like benchmark: the models, documents and setup differ.

## Key decisions

- **Demo replay by default.** Visitors watch a real recorded run with no key, so the site costs nothing to run.
- **Bring your own key, store nothing.** The file is read in the browser; the key lives only in the tab and is used for that one review.
- **Strict outputs.** Every model answer is checked against a schema, repaired once and retried, so one bad reply doesn't break a review.

## How I test it

130+ backend tests run on every change with scripted models, so the pipeline is checked without spending on real API calls.

<figure>
  <img src="/img/builds/legalsense-phone-report.webp" alt="The LegalSense report on a phone" width="390" height="850" loading="lazy" style="max-width: 260px; margin-left: auto; margin-right: auto;" />
  <figcaption style="text-align: center;">The report on a phone.</figcaption>
</figure>
