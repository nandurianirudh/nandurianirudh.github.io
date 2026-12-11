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

For an earlier generation in India, financial advice came from a familiar face: a family member or a trusted adviser who knew the household and set up its savings, insurance and investments. Most young Indians today don't have that person. Traditional advisers rarely speak to how millennials and Gen Z earn, spend and plan, and a single standard playbook no longer fits people whose goals differ this much.

KYFR sets out to be that trusted adviser for everyone, shaped by what each person wants: a conversation that helps people understand their own finances and make better decisions, grounded in their own data.

## My role

As founding AI lead, I own everything about the conversation, from the experience a user sees to how it works underneath, and whether it is complete.

- **For the user:** what the agent should answer, how it should answer, and how each answer is structured.
- **In the backend:** which data answers which type of question, whether bank accounts, credit cards, credit bureau reports or account aggregator data; how answers are listed; and the formula behind every calculated answer.
- **Quality:** the agent design and orchestration, and the evals, which I wrote from scratch.

## What we built

- **A modular agent**, so finance capabilities such as affordability checks can launch one at a time, in the order users need them.
- **Hybrid orchestration:** graph-based flows where the steps are known, and an agentic, analytical path for open-ended questions, split by what the user is asking for.
- **Data logic per question type**, mapping each kind of question to the bank, card, credit bureau or account aggregator data that should answer it.
- **Guardrails and PII masking**, so personal bank data is masked before every model call.
- **A model router and long-term memory**, so each task uses the model that fits it best, without depending on a single vendor.

## Key decisions

- **Replaced intent routing with a hybrid architecture.** We first planned to classify each message into an intent and route it. It soon became clear that an exhaustive list of intents would not keep up with how people actually ask about money. I changed that part of the architecture to a mix of graph-based flows and an agentic approach. It was one of the most consequential calls in the build.
- **Adopted a fast "System 1" model early.** Many steps in a conversation are quick decisions that don't need a large LLM. I brought in a fast, lightweight model for those while it was still new, because it helped on both cost and latency. About half of our model calls now go to it instead of a large LLM.
- **Chose the stack on evidence, and changed it when the evidence changed.** This was the first time I picked the vendors for an entire architecture, such as the model router and the long-term memory store, so I compared the alternatives on their differences, strengths and risks before committing. When my own tests showed the router adding around a second of latency, more than its published figures suggested, I planned a move to a faster one. The vendor's own later figures confirmed the overhead.

## How we measured it

I built the eval sets from scratch, starting from the questions each flow has to answer. They cover the answering methodology, routing, each individual flow and the guardrails, with positive, negative and random examples.

- **Calculations** are scored by exact match.
- **Answer quality** is scored with an LLM as judge.
- **Low or questionable scores** get my own human review.

That review paid off. It sometimes showed that the judge was wrong, that we were measuring the wrong thing, or that the eval data itself needed fixing, so the evals improved alongside the agent. We also track latency per turn and how beta users engage.

## Outcome

- Taken from concept to beta in **about six months**.
- **85%+** of evals passing in beta.
- **~200** rotating beta users.
- **~5 to 6 seconds** on average per conversational turn.

## What I'd do differently

- **Set latency targets from measurements.** We began by aiming for 4 to 5 seconds at most, before measuring what a chain of model API calls really costs. Now I benchmark first and set the target from that.
- **Decide early what is templated and what needs a model.** Templated answers are fast and predictable; model answers handle nuance. We drew that line clearly in our second revamp, which also made the system more scalable. Next time I'd draw it on day one.
