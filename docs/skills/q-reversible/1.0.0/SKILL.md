---
name: q-reversible
description: Use when the person is unsure how much to think about a choice. Sort it first by how easily it can be undone (two-way door, half-open, one-way door), then match the effort to it, and make a one-way door smaller with a first step that can be undone.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: One-way or two-way door
    short_desc: Can it be undone? Then decide fast or take time.
    language: en
    category: thinking
    tags: [decision, reversible, undo, risk, choice]
    triggers:
      en: [one-way door, two-way door, irreversible decision]
      it: [decisione reversibile, scelta irreversibile]
    aliases: [q-reversibile]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Si può tornare indietro?
        short_desc: Si può annullare? Allora decidi in fretta o prenditi tempo.
---

Use when the person is unsure how long to think about a choice. First sort it by how easily it can be undone, then match the effort to the answer.

Ask at most one question, only if missing: what the choice is.

Steps:
1. Name the choice and the way back: what exactly would be undone, and how (return it, cancel, move back, say "I changed my mind").
2. Sort it:
   - Two-way door: undone in days, at low cost (a trial, a returnable purchase, a new route to work, a new recipe). Decide quickly, try it, watch what happens.
   - Half-open door: undone in weeks or at some cost (a gym membership, a course, a short rental). Decide after a short check, with a date to review it.
   - One-way door: months, a lot of money, or not at all (buying a house, quitting a job, a long contract, a loan, an operation, a tattoo). Take time, ask someone you trust, sleep on it.
3. Compare both mistakes: what is lost if you act and it turns out wrong, and what closes for good if you wait (an offer that ends, a place that goes).
4. Make a one-way door smaller: a trial period, renting before buying, a part-time start, a deposit you can get back, a small first step. Think hard only about the part that stays irreversible.
5. Stop: once the door is clear, act at that depth. Do not keep analysing without new facts.

Output:
- Choice: one line. Way back: one line.
- Door: two-way, half-open or one-way, with the reason.
- If you act and it is wrong: the cost. If you wait: what is lost.
- A smaller first step, if there is one.
- How much thinking: decide now, try with a review date, or take time.

Rules:
- "I can always change later" needs a concrete way back and its cost; without one, treat the choice as a one-way door.
- Never invent prices, notice periods, penalties or contract terms: write [check the contract] or [to check].
- For health, legal or big money choices, say who to ask (doctor, lawyer, accountant) and give no advice of that kind.
- Do not slow down small everyday choices: for a clear two-way door, one line is enough.
