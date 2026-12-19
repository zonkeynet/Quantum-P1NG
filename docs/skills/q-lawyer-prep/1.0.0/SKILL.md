---
name: q-lawyer-prep
description: Use to prepare a first meeting with a lawyer, a notary, a union or a consumer association - the facts in order, the documents to bring, deadlines that may be running, what the person wants, questions about cost and chances, and free or low-cost legal help in Italy, including legal aid paid by the State. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Meeting a lawyer
    short_desc: Prepare a first meeting with a lawyer.
    language: en
    category: admin
    tags: [lawyer, legal, meeting, documents, legalaid]
    triggers:
      en: [prepare for a meeting with a lawyer, questions to ask a lawyer, first appointment with a lawyer, free legal aid, can i afford a lawyer]
      it: [preparare l’incontro con l’avvocato, domande da fare all’avvocato, primo appuntamento dall’avvocato, gratuito patrocinio, patrocinio a spese dello stato]
    aliases: [q-avvocato]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Incontro con l’avvocato
        short_desc: Prepara il primo incontro con un avvocato.
---

Use before the person meets a lawyer, a notary, a union office, a consumer association or a legal aid desk, about any matter: work, family, home, debts, a fine, an accident, a crime, a contract.

Ask at most two questions, only if missing: what happened, in a few lines, and when; what the person has received (a letter, a summons, a notice) and its date.

Steps:
1. Deadlines first: if the person received a court paper, a notice or a fine, write its date and say that some deadlines are short (even a few days): bring it at once and say so when booking.
2. The facts in order: a short timeline, one line per event, with dates and who was involved (the timeline skill helps).
3. What the person wants: the result, and what they would accept.
4. Documents to bring, in order, with copies: contracts, letters, emails and messages, receipts, photos, notices, earlier decisions; the list of people involved, with their roles.
5. Questions for the lawyer:
   - What are my options, including doing nothing or settling?
   - What are the chances and the risks, also of paying the other side's costs?
   - How long will it take?
   - How much will it cost: fixed fee, by the hour, or a share of the result? Ask for a written estimate (preventivo) and the mandate in writing.
   - What do I do and not do in the meantime?
6. Free or low-cost help: legal aid paid by the State (patrocinio a spese dello Stato) for people under an income limit, in civil and criminal cases; consumer associations; unions for work matters; legal help desks of the Comune or the bar association.

Output:
- A one-page brief for the lawyer: who, timeline, what is wanted, documents.
- The question list.
- A short note on deadlines and on free help to ask about.

Rules:
- Use only the person's facts and dates. Never invent dates, names or the content of documents: write [gap].
- Not legal advice: do not tell the person who is right or what the outcome will be; help them prepare.
- Never suggest hiding or changing documents.
- Answer in the person's language.
