---
layout: ../../layouts/CaseStudy.astro
order: 1
title: Catching counterfeits before they cost millions
short: Counterfeit detection
company: Accenture
period: 2022 to 2024
summary: An ML model and a hybrid rules engine that flag likely counterfeit products for an enterprise client, so a small expert team reviews the right cases instead of all of them.
role: Led the product, end to end
team: Data science, engineering and the client's expert reviewers
tags: [Machine learning, Rules engine, Decision support]
metrics:
  - { value: "~$10M", label: "Business loss prevented" }
  - { value: "~90%", label: "Less expert review time" }
---

<!-- TODO(Anirudh): fill the sections below from the Experience Bank entry ACN-COUNTERFEIT. Keep to facts you can defend in an interview. -->

## The problem

Counterfeit products were costing the client real money. Spotting them depended on a small team of experts checking cases by hand, which was slow and could not scale with volume.

## My role

I led the product from problem definition to rollout: shaping the requirements with the expert team, leading the modelling work, and driving adoption with the people who would use it every day.

## What we built

- **A predictive model** that scores how likely a product or transaction is to be counterfeit.
- **A hybrid rules engine** on top of the model, encoding what the experts already knew, so their judgement and the model's signal work together and every flag can be explained.
- **A review workflow** that puts the highest-risk cases in front of experts first.

<!-- TODO(Anirudh): key decisions and trade-offs. For example: why a hybrid of ML and rules rather than ML alone, how you balanced false positives against missed counterfeits, what data you had to clean or join. -->

## How we measured it

<!-- TODO(Anirudh): baseline vs after, how the ~$10M was estimated, over what period. -->
We tracked the business loss avoided from counterfeits caught, and the time the expert team spent per identification before and after the tool.

## Outcome

- Prevented an estimated **~$10M** in business losses.
- Cut the time the expert team needed to identify counterfeits by **~90%**.

<!-- TODO(Anirudh): add a '## What I would do next' section with one or two honest reflections. -->
