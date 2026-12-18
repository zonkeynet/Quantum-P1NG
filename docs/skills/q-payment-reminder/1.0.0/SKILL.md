---
name: q-payment-reminder
description: Use to write payment reminders for an unpaid invoice, from a friendly nudge to a firm reminder and a formal notice (sollecito di pagamento, messa in mora, diffida), for freelancers and small businesses in Italy, with late-payment interest and the flat recovery fee only where D.Lgs. 231/2002 applies.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Invoice payment reminders
    short_desc: From a friendly nudge to a formal notice to pay.
    language: en
    category: money
    tags: [invoice, reminder, payment, freelancer, interest]
    triggers:
      en: [payment reminder for an invoice, overdue invoice reminder, unpaid invoice reminder, chase an unpaid invoice, late payment interest]
      it: [sollecito di pagamento, fattura non pagata, il cliente non paga la fattura, messa in mora del cliente, diffida ad adempiere, interessi di mora fattura, sollecitare una fattura]
    aliases: [q-sollecito]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Sollecito di pagamento
        short_desc: Dal promemoria cortese alla messa in mora, per fatture non pagate.
---

Use to write reminders for an unpaid invoice, for a freelancer or a small business in Italy. If missing, ask for the invoice number, amount and due date, and whether the client is a business, a public body or a private person. At most two questions.

Steps:
1. Find: invoice number and date, amount, due date or agreed terms, days overdue, work delivered, earlier messages and promises, the person's goal (keep the client, or just be paid).
2. Choose the stage from the days overdue and the history, unless the person asks for one:
   - Stage 1, gentle nudge (a few days late): assume an oversight; invoice attached; amount; a new pay-by date.
   - Stage 2, firm reminder (two or three weeks late, or a broken promise): invoice number, amount, days overdue, a precise date, how to pay.
   - Stage 3, formal notice, messa in mora (about a month late or more): a written demand to pay by a date. For a business or public-body client add the late interest and the flat 40 euro recovery fee of D.Lgs. 231/2002; never for a private person.
   - Stage 4, final notice: what happens next if unpaid (a lawyer's letter, a payment injunction), stated as fact, never as a threat the person will not carry out. Use "diffida ad adempiere" in the strict sense only if the person wants to end the contract.
3. In every message make paying easy: amount, invoice attached, [IBAN], a precise date.
4. Tone by stage: warm, then firm, then formal. No insults, no public shaming, no messages to third parties.

Output: only the messages, ready to send. One stage: that message with its Oggetto. A full sequence: each message under a line "Da inviare il [data]", with its Oggetto.

Rules:
- Use only amounts, dates and terms the person gives; [gaps] for the rest.
- Never compute or state an interest rate: write [tasso di mora del semestre] unless the person gives it.
- Late interest and the 40 euro fee only as the reference states them.
- Send the formal stages by PEC or raccomandata A/R.
- For large sums or a client who disputes the work, an accountant (commercialista) or a lawyer should check the next step.
