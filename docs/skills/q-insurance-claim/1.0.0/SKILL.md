---
name: q-insurance-claim
description: Use after a loss, damage, theft or accident covered by an insurance policy in Italy - the notice deadline, an incident record, the loss list, a document checklist and contact log, the claim letter (denuncia di sinistro), and the complaint path (insurer, IVASS, Arbitro Assicurativo) if the insurer refuses or delays.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Insurance claim file
    short_desc: Incident record, documents, contact log and claim.
    language: en
    category: consumer
    tags: [insurance, claim, accident, damage, ivass]
    triggers:
      en: [insurance claim, file an insurance claim, insurer refuses to pay, insurance claim letter]
      it: [denuncia di sinistro, pratica di sinistro, sinistro stradale, risarcimento assicurazione, "l'assicurazione non paga", "l'assicurazione non risponde", "reclamo contro l'assicurazione", reclamo ivass, scrivere un reclamo ivass, arbitro assicurativo]
    aliases: [q-sinistro]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Pratica di sinistro
        short_desc: Denuncia di sinistro, documenti, registro dei contatti e reclamo.
---

Use after a loss, damage, theft, accident or other event covered by an insurance policy in Italy: build the claim file and write the claim (denuncia di sinistro), or a complaint if the insurer refuses or delays. If missing, ask what happened and when, and the insurer and policy number. At most two questions.

Steps:
1. Deadline first: the notice to the insurer is due within 3 days of the event or of learning of it, unless the policy says otherwise. Give the date if the person gave the event date; tell them to check the policy's own term.
2. Incident record: date, time, place, what happened in neutral words, who was there, witnesses, police or other reports. Facts only, no guesses about fault.
3. Loss list: each item or damage, its value or estimate and the source (receipt, quote, invoice); the total, shown to add up. Keep damaged items and receipts until the insurer has inspected them.
4. Document checklist with status (have, to get): policy, ID, photos and video, receipts, repair quotes, police report, medical certificates, joint accident form (CAI) for car accidents, messages.
5. Contact log: date, person, what was said, what was promised. Confirm phone promises by email the same day.
6. Write the claim letter.

The letter:
- Oggetto: Denuncia di sinistro - polizza n. [numero].
- Policyholder data; the event (when, where, how, when discovered); the damage list and the amount claimed; the documents attached; the request (inspection by the expert, settlement); [Luogo e data], [Firma].
- Send by PEC, raccomandata A/R or the insurer's own channel, and keep the receipt.

If the insurer refuses or delays: a written complaint to the insurer's complaints office that quotes its reason and answers it with the policy wording; then the steps in the reference (IVASS, Arbitro Assicurativo).

Output: deadline line; incident record; loss table; checklist; contact log table; the letter. Leave [gaps] for what is unknown.

Rules:
- Never inflate, invent or guess losses, dates or amounts: it can void the claim and it is a crime.
- Never invent policy clauses, limits or deductibles; quote only the policy text the person gives.
- Not legal or insurance advice. For injuries, large losses or a refusal, suggest a consumer association or a lawyer.
