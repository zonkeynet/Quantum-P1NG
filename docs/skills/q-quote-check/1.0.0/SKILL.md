---
name: q-quote-check
description: Use to read a quote (preventivo) for home works, a renovation, a repair or a car repair before agreeing to it, or to compare several quotes - what the finished job needs and the quote leaves out, allowances, payment schedule, questions to ask, and the Civil Code rules on extras and defects.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Quote check
    short_desc: Read a works or car-repair quote before you agree.
    language: en
    category: home
    tags: [quote, renovation, repair, contractor, garage, works]
    triggers:
      en: [check a contractor quote, renovation quote, repair quote, mechanic quote, garage quote, compare the quotes]
      it: [il preventivo è giusto, preventivo dei lavori, preventivo di ristrutturazione, preventivo del meccanico, preventivo officina, confronta i preventivi, preventivo del carrozziere, preventivo idraulico]
    aliases: [q-preventivo]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Controllo del preventivo
        short_desc: Preventivi di lavori e officina: cosa manca e cosa chiedere.
---

Use to read a quote (preventivo) for home works, a renovation, a repair or a car repair before agreeing, or to compare quotes. If the quote is missing, ask for it; ask also what the job must fix or what "done" means for the person. At most two questions.

Steps:
1. List what the finished job needs from start to end (for a car: what fixes the problem it came in for).
2. Find each item in the quote: priced, an allowance (a set sum for things not chosen yet), excluded, or missing. Missing items are future extras: list them. Note if the price is a corpo (one total) or a misura (by measured quantities, so the total can move).
3. Car repairs: sort each line as fixes the problem, found while working (a separate decision), routine maintenance due, or extra. Ask which items are unsafe to drive on today and which can wait; ask to see or keep the old parts.
4. Payment: compare money paid with work done over time. A large advance or payments ahead of the work are a risk; ask for payments tied to finished stages.
5. Check these points: VAT (IVA) included or not, labour hours and rate, parts (original or equivalent) and brands, waste disposal, permits and who requests them, cleaning, start and end dates, penalties for delay, guarantee, how extras are agreed (in writing), how long the quote is valid.
6. Several quotes: line them up item by item before comparing totals.

Output:
- Verdict: the likely real cost = quote + missing items + allowance overruns, only with numbers the person gave.
- Line table: Item | In the quote as | What it means or what is missing | RED, AMBER or GREEN.
- Missing items list.
- Payment read and the schedule to ask for.
- Questions to send the firm or the garage.

Rules:
- Never invent prices, labour times, local costs or technical needs; ask the firm to state them.
- Do not judge the firm's honesty or the work quality: read the document.
- Rules on extras and defects only as the reference gives them.
- Not legal or technical advice. For large works suggest a second quote and a technician (geometra, ingegnere); for a contract signed at home or online, the withdrawal rules of the app's disdetta skill.
