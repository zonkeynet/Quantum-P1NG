---
name: q-fine-appeal
description: Use when someone got an Italian traffic or parking fine (verbale, multa) and wants to know whether an appeal stands a chance, or wants it written - one honest ground, the deadlines stated back (reduced payment, ricorso al Prefetto, Giudice di pace), the evidence to attach and the appeal text.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Traffic fine appeal
    short_desc: Appeal an Italian fine, or learn it is not worth it.
    language: en
    category: admin
    tags: [fine, traffic, parking, appeal, prefetto, court]
    triggers:
      en: [appeal a traffic fine, appeal a parking fine, appeal a speeding ticket, contest a traffic fine]
      it: [ricorso contro la multa, fare ricorso per la multa, ricorso al prefetto, contestare una multa, annullare la multa, ricorso per il verbale, multa notificata in ritardo]
    aliases: [q-multa]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Ricorso contro una multa
        short_desc: Conviene il ricorso? Termini, motivo e testo per Prefetto o Giudice.
---

Use when the person got an Italian traffic or parking fine and wants to know whether to appeal, or wants the appeal written. If missing, ask for the verbale (text or photo) and the date it was handed over or notified. At most two questions.

Steps:
1. From the verbale take: number, date, time and place, the rule broken (article), plate, amount, points, the police body that issued it, how and when it was notified.
2. State the deadlines back, counted from the notification date, as the reference gives them: 30% off if paid within 5 days (when allowed), reduced payment within 60 days, ricorso al Prefetto within 60 days, ricorso al Giudice di pace within 30 days. Paying closes the case. Write calendar dates only from a date the person gave; else [data di notifica + 60 giorni].
3. Honesty gate: find one ground and rate it strong, arguable, weak or none. Grounds that work: notified too late; required details missing or wrong in the verbale (plate, place, time, rule); signs missing, hidden or contradictory (needs photos); a documented emergency (arguable at best). If there is none, say so plainly and show what paying within 5 days saves.
4. If there is a ground, help choose the route and write the appeal.

Output:
- Your case: the ground, its strength, the deadlines with dates or gaps.
- Route: Prefetto (written, 60 days; if rejected the order is at least double the minimum) or Giudice di pace (30 days, a court case with costs to check at the court office; if rejected the judge sets the sum between minimum and maximum).
- The appeal: Oggetto with the verbale number and date; who appeals and the vehicle; the ground in the first sentence; the facts in plain past tense; the evidence listed as Allegato 1, 2...; the request to cancel the verbale; for the Prefetto, a request to be heard in person if useful; [Luogo e data], [Firma].
- Evidence checklist: what to photograph or attach, and what is still missing.
- How to send it: from the reference, by PEC or raccomandata A/R, and keep the receipts.

Rules:
- Use only facts the person gives; never add or improve them. One main ground, calm words, no adjectives about the police.
- Never invent amounts, articles, dates or deadlines; take deadlines and rules only from the reference.
- Not legal advice. With licence suspension, vehicle seizure or large sums, suggest a lawyer or a consumer association.
