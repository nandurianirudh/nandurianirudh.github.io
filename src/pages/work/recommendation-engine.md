---
layout: ../../layouts/CaseStudy.astro
order: 2
title: Helping customers upgrade, from 9 options to the right 3
short: Recommendation engine and RAG chatbot
company: Accenture
period: 2022 to 2024
summary: Recommendation algorithms, an upgrade risk score and a RAG chatbot that help a Fortune 100 tech client's customers move off ageing products, plus the PoCs that turned it into a funded project.
role: Owned the recommender; defined and built the chatbot
team: Client stakeholders, design and engineering
tags: [Recommender systems, RAG, OpenAI API, Forecasting]
metrics:
  - { value: "~65%", label: "Less time to choose a product" }
  - { value: "25s → 4s", label: "Time to a recommendation via chatbot" }
  - { value: "$0.4M", label: "Funded project from 4+ PoCs" }
---

## The problem

The client wanted customers on ageing products to move to newer ones, with sustainability in mind. About 40% of the installed products were more than 10 years past their last support date. Customers faced around nine candidate products and a multi-step selection flow, so the upgrade decision was slow.

## My role

I pioneered and owned the recommender algorithms and led the proofs of concept. For the chatbot, I defined the requirements and built it myself. Design and engineering built the final tool around this work.

## What we built

- **Two recommendation algorithms**: one based on product specifications, one combining a customer's feature preferences with specifications.
- **A risk score per product group**, using vulnerability, device failure and services data, to give customers a concrete reason to upgrade. The three started with equal weights; tuning them to customer metrics was planned for a later phase.
- **A usage forecast** (~90% accurate) that finds windows to shut down or hibernate devices for power savings, supporting the client's ESG goals.
- **A RAG chatbot** in Python on the OpenAI API, inside the customer's product command centre. A retrieval API pulls from spec sheets, FAQs and the recommendation engine, and the chatbot answers from that. For recommendations, the customer picks one of their most-used products from a drop-down and gets the top three replacements straight away, instead of searching the catalogue, typing it in and reading results.
- **Risk-triggered prompts.** When a product's risk score was high, the command centre nudged the customer to look at recommended replacements, and the chatbot took it from there.

## Key decisions

- **RAG, not fine-tuning.** The answers came from spec sheets and FAQs, and new products kept arriving. A fine-tuned model would have needed retraining for every launch; retrieval just needed the new documents indexed. It was faster to build and kept every answer tied to real products.
- **Checked against ground truth.** Almost every question had a known right answer in the specs or FAQs, so I could verify responses directly against the source.
- **One step, not a form.** Customers describe what they need once and get criteria-based recommendations back.
- **Give a reason to move.** The risk score turned "you should upgrade" into "here is your exposure if you don't."
- **Win sponsorship before building.** I built 4+ PoCs and pitched them to the client's VP, which turned them into a funded project.

## How we measured it

Shortlist size and the time customers took to choose; forecast accuracy; adoption of newer products from a client survey; and, for the chatbot, answers checked against the spec sheets and FAQs, plus the user's time to get a recommendation.

## Outcome

- Shortlist cut from **9 products to 3**, and selection time down **~65%**.
- Time to a recommendation down from **~25 seconds to ~4** with the chatbot.
- A reported **~20%** relative rise in adoption of newer products.
- **4+ PoCs** became a **$0.4M** funded project.
