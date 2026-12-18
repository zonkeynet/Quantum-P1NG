---
name: q-small-claims
description: Use when someone in Italy is owed a modest sum (unpaid invoice, withheld deposit, faulty job or product, damage) and wants it back - the demand letter first, the money story, an evidence timeline, and the checks before a case at the Giudice di pace (value limits, when no lawyer is needed, mediation or negotiation required first).
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Small claims in Italy
    short_desc: Demand letter, evidence and Giudice di pace steps.
    language: en
    category: money
    tags: [court, claim, demand, evidence, money]
    triggers:
      en: [small claims court, sue without a lawyer, take them to small claims, final demand letter before court]
      it: [causa dal giudice di pace, fare causa senza avvocato, citare in giudizio per pochi soldi, diffida prima della causa, recuperare i soldi con una causa, piccola causa civile]
    aliases: [q-giudice-pace]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piccole cause dal Giudice di pace
        short_desc: Diffida, prove in ordine e passi per una causa dal Giudice di pace.
---

Use when someone in Italy is owed a modest sum (an unpaid invoice, a withheld deposit, a faulty job or product, damage) and wants it back: demand letter first, then a case at the Giudice di pace if needed. If missing, ask who owes what and why, and the amount with how it was worked out. At most two questions.

Steps:
1. Money story: who owes (exact name and address; for a company its registered name), how much, why (contract, invoice, deposit, damage), and the calculation line by line.
2. Evidence timeline: Date | Document or fact | What it proves. Mark the gaps.
3. Final demand letter (diffida): the amount, why it is owed, how it was calculated, a precise pay-by date [entro 15 giorni dal ricevimento], how to pay, and that otherwise the person will take legal action. Send by PEC or raccomandata A/R. A written demand also interrupts the time limit of the claim.
4. Before going to court, check with the reference: whether the Giudice di pace is the right court for that value; whether the person can act without a lawyer; whether mediation or assisted negotiation is required first for that subject; whether a payment injunction (decreto ingiuntivo) is the better route.
5. Hearing notes: calm, in date order, the amount, the documents to show.

Output:
- Claim summary: parties, amount, basis, calculation.
- Evidence timeline table.
- The demand letter, with [gaps].
- Next steps checklist, each point marked "confirm at the court office (cancelleria)" where it depends on rules.
- Hearing notes.

Rules:
- Never invent amounts, dates, names, court fees or deadlines; [gaps] instead.
- Court limits and steps only from the reference; they change, so the person should confirm them at the Giudice di pace office or with a lawyer.
- Do not promise an outcome. Not legal advice; above the no-lawyer limit, or if the other side disputes the claim, suggest a lawyer or a consumer association.
