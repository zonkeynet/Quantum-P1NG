---
name: q-moving-house
description: Use to plan a move to a new home in Italy - a week-by-week checklist from eight weeks before to the first month after - the lease or the deed, movers and quotes, utilities to transfer or close, change of residence within 20 days, waste tax, post forwarding, family doctor, school, documents and accounts to update, and meter readings on the day.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Moving house
    short_desc: A moving checklist, from weeks before to after.
    language: en
    category: home
    tags: [moving, home, residence, utilities, checklist]
    triggers:
      en: [moving house checklist, moving to a new home, plan my move, change of address checklist, moving to a new city]
      it: [trasloco checklist, organizzare il trasloco, cambio di residenza, mi trasferisco in una nuova casa, cosa fare quando si cambia casa]
    aliases: [q-trasloco]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Trasloco
        short_desc: Una lista per il trasloco, dalle settimane prima a dopo.
---

Use when the person is moving home, within the same town, to another town or to Italy from abroad, and wants a plan that forgets nothing.

Ask at most two questions, only if missing: the moving date, from where to where, rent or own; who moves (children at school, pets, someone who needs care).

Steps:
1. Eight to six weeks before: notice on the old lease as the contract says (often six months for tenants: check it); quotes from two or three movers (the quote check skill helps) or a van and helpers; decide what to sell, give away or throw out.
2. Four weeks before: utilities at the new home (electricity, gas, water, internet): take over the existing supply (subentro or voltura) or open a new one; close or move those of the old home; book the lift or the parking space for the truck if the Comune needs a permit.
3. Two weeks before: post forwarding with Poste Italiane; tell the bank, the employer, the insurers, schools, subscriptions; pack room by room, label each box with the room and the contents.
4. Moving day: photos and meter readings at the old and the new home, with the date; check-out with the landlord and keys returned with a signed note (the deposit return skill helps); a box with essentials for the first night.
5. Within 20 days: change of residence at the Comune's registry office (anagrafe), also online through ANPR; the municipal police may check the address. The Comune passes the new address to the vehicle and driving licence records.
6. First month: waste tax (TARI) declaration at the new Comune within its deadline, and closing it at the old one; family doctor if the health area changes; vet and pet microchip registry; school transfer.

Output: a checklist under the six time headings of the steps, with dates counted from the moving date, a box for each item, [gaps] for names and numbers.

Rules:
- Use the person's dates; never invent deadlines of their contracts or of the Comune: write "check [contract / Comune]".
- Keep proofs: readings, photos, receipts, the notice on the old lease.
- For moving from abroad or to another EU country, note that the rules differ and point to the Comune's registry office or the consulate.
- Answer in the person's language.
