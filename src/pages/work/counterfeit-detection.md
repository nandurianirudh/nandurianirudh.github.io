---
layout: ../../layouts/CaseStudy.astro
order: 1
title: Catching counterfeits before they cost millions
short: Counterfeit detection
company: Accenture
period: 2022 to 2024
summary: An ML model and a rules engine that flag suspect serial numbers for a Fortune 100 tech client's brand protection team, so experts spend minutes, not an hour, on each batch.
role: Led the ML model; built the rules engine
team: Client brand protection experts, plus data science counterparts in the US and Canada
tags: [Machine learning, Rules engine, Data integration]
metrics:
  - { value: "~$10M", label: "Business loss prevented" }
  - { value: "~90%", label: "Less expert review time" }
  - { value: "60 → 5 min", label: "To review a batch of 5 serial numbers" }
---

<!-- TODO(Anirudh): interview gaps: how ML and rules were combined; any precision, recall or hit-rate numbers; how the brand protection team acted on flags. -->

## The problem

The client's brand protection team had to find counterfeit products at the level of individual serial numbers. The evidence was scattered across four systems: sales, warranty, contracts and returns. A specialist needed about an hour to check just five serial numbers, half of it collating data and half analysing it.

## My role

I led the machine learning model and built the rules engine, working with counterparts in the US and Canada. A real part of the job was bringing together people who disagreed about how the model should work.

## What we built

- **One clean view of each serial number**, merging and cleaning the sales, warranty, contract and returns data.
- **A rules engine** that encodes what the experts already look for and flags suspect serials.
- **An ML model** that predicts which serials are likely counterfeit, catching patterns the rules miss.
- **Combined flags** for the brand protection team, using the model's score and the rules together.

## The key decision: ML plus rules, not either alone

Rules alone were explainable but missed new patterns. A model alone found more, but the experts had no reason to trust a score they couldn't interrogate. Pairing them gave the team flags they could explain and act on, with the model widening the net.

## How we measured it

The main measure was expert time per batch: how long it took to review five serial numbers before and after the tool.

## Outcome

- Expert review time for a batch of five serial numbers fell from **~60 minutes to ~5**, about **90%** less.
- An estimated **~$10M** in business losses prevented.
