---
layout: ../../layouts/CaseStudy.astro
section: builds
order: 2
title: "Saarathi: daily rites, step by step"
short: Guided daily rites
company: Build
period: 2026
summary: A guide for daily rites in Telugu or English, with the Sankalpam filled in from today's Panchangam for your time and place.
role: Product, design and engineering
team: Solo build
tags: [React, TypeScript, Python, FastAPI, Offline app, Vercel]
live: https://saarathi.nandurianirudh.com
repo: https://github.com/nandurianirudh/spiritual_companion
ogImage: /img/og/saarathi.jpg
ogImageAlt: "Saarathi: daily rites, step by step"
hero: /img/builds/saarathi-home.webp
heroAlt: "Saarathi home: the Panchangam for right now and the daily practices"
metrics:
  - { value: "3", label: "Guided practices, step by step" }
  - { value: "2", label: "Languages: Telugu and English" }
  - { value: "300+", label: "Automated tests on every change" }
note: The texts are still waiting for a priest's review. When in doubt, follow your acharya.
---

## The problem

Daily rites like Sandhyavandanam have dozens of steps, and the Sankalpam changes every day: it names the year, season, month, tithi and nakshatra for the exact time and place. Most people learn from a parent or a printed book and lose the thread, or skip the Sankalpam details.

## What it does

- **Guided practices:** Sandhyavandanam, Yajnopavita dharana and Shodashopachara pooja, one step at a time, with what to say and what to do.
- **A Sankalpam from the live Panchangam** for your date, time and place, including changes in the middle of the day.
- **Telugu or English,** a library of every part on its own, and an FAQ from the source book with page numbers.
- **Works offline** once opened, installs like an app, and needs no account.

<figure>
  <img src="/img/builds/saarathi-sankalpam.webp" alt="A pooja step: the Sankalpam with today's Panchangam words highlighted, and the step list on the left" width="1280" height="800" loading="lazy" />
  <figcaption>The Sankalpam step: the highlighted words come from today's Panchangam.</figcaption>
</figure>

## Key decisions

- **Private by design.** Name, gotra and place stay on the device. No account, no ads, no tracking.
- **Grounded in a published source.** The text follows a 2001 Sandhyavandanam book, with page numbers; the English is marked as an AI translation checked against the Telugu.
- **Works where people pray.** Offline first, large tap targets, and India time by default with a time zone setting for families abroad.

## How it's built

A React and TypeScript app with a service worker for offline use, and a FastAPI backend that builds each Sankalpam from Panchangam data, deployed as one Vercel project. 300+ automated tests and security checks run on every change.

<figure>
  <div style="display: flex; gap: 1rem; justify-content: center;">
    <img src="/img/builds/saarathi-phone-home.webp" alt="Saarathi home on a phone" width="500" height="900" loading="lazy" style="width: 45%; max-width: 240px; margin: 0;" />
    <img src="/img/builds/saarathi-phone-sankalpam.webp" alt="The Sankalpam step on a phone" width="500" height="900" loading="lazy" style="width: 45%; max-width: 240px; margin: 0;" />
  </div>
  <figcaption style="text-align: center;">On a phone: home and the Sankalpam step.</figcaption>
</figure>
