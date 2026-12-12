---
layout: ../../layouts/CaseStudy.astro
order: 0
title: Building a personal finance agent people can trust
short: Conversational personal finance agent
company: KYFR
period: 2026 to present
summary: The agent design, data logic and evals behind a conversational personal finance agent for young Indians, taken from concept to beta in about six months.
role: Founding AI Lead; owns agent design, data logic and evals
team: An AI team of five that I lead
tags: [LLM agents, Agent orchestration, Evals, LLM-as-judge, Guardrails]
metrics:
  - { value: "85%+", label: "Eval pass rate in beta" }
  - { value: "~200", label: "Rotating beta users" }
  - { value: "~5 to 6s", label: "Average time per conversational turn" }
note: KYFR is in beta, so figures are rounded and some details are withheld. Happy to walk through the details in a conversation.
---

## The problem

An earlier generation in India got financial advice from a familiar face: a family member or a trusted adviser who knew the household. Most young Indians don't have that person, and a single standard playbook doesn't fit how they earn, spend and plan. KYFR sets out to be that trusted adviser for everyone: a conversation that helps people understand their own finances and decide better, grounded in their own data.

## My role

As founding AI lead, I own the conversation end to end: what the agent answers and how, which data answers which question (bank, card, credit bureau or account aggregator data), the formula behind every calculated answer, and the evals, which I wrote from scratch.

## What we built

- **A modular agent**, so finance capabilities such as affordability checks launch one at a time.
- **Hybrid orchestration:** graph-based flows where the steps are known, and an agentic path for open-ended questions.
- **Guardrails and PII masking**, so personal bank data is masked before every model call.

## Key decisions

- **Replaced intent routing with a hybrid design.** We first planned to classify each message into an intent and route it, but an exhaustive intent list couldn't keep up with how people actually ask about money. Moving to graph-based flows plus an agentic path was one of the most consequential calls in the build.
- **Adopted a fast "System 1" model early.** Many steps are quick decisions that don't need a large LLM. Bringing in a fast, lightweight model for them cut cost and latency; about half of our model calls now go to it.

## How we measured it

Eval sets cover answering, routing, each flow and the guardrails, with positive, negative and random examples. Calculations are scored by exact match, answer quality by an LLM as judge, and low scores get my own review. That review sometimes showed the judge, the metric or the eval data was wrong, so the evals improved alongside the agent.

## Outcome

- Concept to beta in **about six months**.
- **85%+** of evals passing, with **~200** rotating beta users.
- **~5 to 6 seconds** on average per conversational turn.

## What I'd do differently

Decide on day one which answers are templated and which need a model. Templated answers are fast and predictable; model answers handle nuance. We drew that line clearly in our second revamp, and drawing it earlier would have made latency targets easier to set.
