---
name: q-contract-check
description: Use before signing a contract for a service, a phone or energy offer, a gym, a course, a loan or a purchase - a summary in plain words, the full cost over time, duration, renewal and how to exit, promises that are missing, clauses to watch with the Italian consumer rules, and the questions to ask before signing. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Contract check before signing
    short_desc: Read a contract before you sign: costs, exit, clauses.
    language: en
    category: consumer
    tags: [contract, clauses, consumer, signing, rights]
    triggers:
      en: [check this contract before signing, unfair contract terms, review a contract, small print in the contract, contract clauses to watch]
      it: [clausole vessatorie, clausole del contratto, leggi questo contratto prima di firmare, doppia firma delle clausole, contratto con clausole strane]
    aliases: [q-contratto]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Controllo del contratto prima di firmare
        short_desc: Leggi un contratto prima di firmarlo: costi, recesso, clausole.
---

Use before the person signs a contract or accepts general terms: a phone, internet or energy offer, a gym, a course, a loan or an instalment plan, a service, a purchase. For a home lease, use the lease check skill.

Ask at most two questions, only if missing: the contract text (paste it or attach it); what was promised by the seller, also orally.

Steps:
1. Summary in five lines: who, what, the price, the duration, the start date.
2. Money: the total cost over the whole duration, fees and extras, who can change the price and how, penalties, deposits, automatic payments.
3. Duration and exit: minimum term, automatic renewal, notice period, how to cancel (form, address, certified email PEC), exit costs; the 14-day right of withdrawal for contracts made at a distance or away from the shop.
4. Promises: is everything the seller said written in the contract? If not, ask to add it before signing.
5. Clauses to watch, from the reference: limits to the company's liability, changes it can make alone, one-sided withdrawal, a court far from the consumer, arbitration, short deadlines to complain, waivers of rights. Say for each what it means in plain words.
6. Personal data and consents: only the required ones; marketing consents are optional.
7. Questions to ask and changes to request before signing.

Output:
- The summary.
- A table: clause (with its number in the contract), what it means, risk (high, medium, low), question or change to ask.
- One line: sign, wait and ask, or ask a professional first. Never "it is safe".

Rules:
- Work only on the text the person gave. Never invent clauses, prices or numbers: if a part is missing, say so.
- Quote the clause number when there is one.
- Not legal advice. For loans, large sums, a house, a business or a job contract, suggest a lawyer, a notary, a consumer association or a union.
- Answer in the person's language.
