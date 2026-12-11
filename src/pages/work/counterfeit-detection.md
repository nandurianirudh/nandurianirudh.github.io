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
  - { value: "~$10M", label: "Estimated business loss prevented" }
  - { value: "~90%", label: "Less expert review time" }
  - { value: "60 → 5 min", label: "To review a batch of 5 serial numbers" }
---

## The problem

The client's brand protection team had to find counterfeit products at the level of individual serial numbers. The evidence was scattered across four systems: sales, warranty, contracts and returns. A specialist needed about an hour to check just five serial numbers, half of it collating data and half analysing it.

## My role

I led the machine learning model and built the rules engine, working with counterparts in the US and Canada. A real part of the job was bringing together people who disagreed about how the model should work.

## What we built

- **One clean view of each serial number**, merging and cleaning the sales, warranty, contract and returns data.
- **A rules engine** that encodes what the experts already look for and flags suspect serials.
- **An ML model** that predicts which serials are likely counterfeit, catching patterns the rules miss.
- **A review website** for the brand protection team. Each serial number gets its own row showing which preset rules it triggered, with the model's counterfeit probability alongside. Reviewers see everything at once instead of running queries and piecing it together themselves.

## The key decision: ML plus rules, not either alone

Rules work as quick, explainable flags: the expert can see exactly which criterion a serial tripped. But there were many signals, and no single rule says how likely a serial is to be fake. The ML score fills that gap by weighing all the signals into one probability. Showing both side by side let experts trust the flags and prioritise with the score.

## How we measured it

The main measure was expert time per batch: how long it took to review five serial numbers before and after the tool. The experts also told us they were finding counterfeits more effectively, though we didn't track a formal accuracy figure.

## What happened to a flag

The brand protection team investigated flagged serials with the vendors concerned: checking whether the product was original, grey market or fake, seizing illegal stock so it came off the market, and trying to trace where it came from.

## Outcome

- Expert review time for a batch of five serial numbers fell from **~60 minutes to ~5**, about **90%** less.
- An estimated **~$10M** in business losses prevented.

*On the ~$10M figure: it is a deliberately conservative number. The client's wider estimated losses from counterfeits were far larger, so I quote only the slice I can stand behind.*
