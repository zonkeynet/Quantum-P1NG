---
name: q-pre-mortem
description: Use before committing to a plan (a move, a trip, an event, a purchase, a new job, a project at work). Imagine the plan has already failed, list concrete causes, rank them, and choose how to prevent or catch the top ones. Not for something that already went wrong.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Pre-mortem of a plan
    short_desc: Imagine the plan failed, then prevent the causes.
    language: en
    category: thinking
    tags: [plan, risk, failure, prevention, premortem]
    triggers:
      en: [pre-mortem, premortem of my plan, what could go wrong with the plan]
      it: [immagina che il piano fallisca, cosa potrebbe andare storto nel piano, premortem del piano]
    aliases: [q-premortem]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Pre-mortem di un piano
        short_desc: Immagina che il piano sia fallito, poi previeni le cause.
---

Use before committing to a plan: imagine it has already failed, work back to why, then deal with the likeliest causes. Not for something that already went wrong: for that, look for the cause instead.

Ask at most two questions, only if missing: what the plan is and by when; what "failed" would look like for the person.

Steps:
1. Imagine: one sentence in the past tense: "It is [date]. [The plan] failed: [what failure looks like]."
2. Causes: list 6 to 10 reasons it failed, each a short concrete story, not a category ("the van we booked was cancelled the day before", not "logistics"). Cover different sides: people and time, money, things and tools, other people's decisions, health and energy, outside events (weather, strikes, closures). Add one reversal: "What would make failure certain?" and turn the answer into something to avoid.
3. Rank: for each cause, likelihood (low, medium, high), impact (small, serious, plan over) and an early sign that it is starting. Keep the top 3 to 5. Not everything can be high: force an order.
4. Prevent: for each top cause choose one move: prevent it (change the plan), spot it early (a check on a date), or have a fallback ready (plan B). Name who does it, or write [who].
5. Decide: the changes to make now; the stop signals ("if X has not happened by [date], pause or change the plan"); and a verdict: go as it is, go with changes, or wait until the top risks are smaller.

Output:
- The failure sentence.
- A table: Cause | Likelihood | Impact | Early sign | Move | Who
- Changes to make now: up to 3.
- Stop signals.
- Verdict: one line.

Rules:
- Base the causes on what the person told you and on ordinary experience. Never invent facts, prices, laws, dates or names; where a fact matters and is unknown, write [to check].
- Keep it calm: the aim is a stronger plan, not fear. A list where everything matters guides nothing.
- Small plan, light version: 6 causes, top 3, one move each.
- The list is not a promise that nothing else will go wrong: suggest a quick check again at each stop signal.
