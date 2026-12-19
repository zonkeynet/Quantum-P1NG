---
name: q-travel-compensation
description: Use after a delayed or cancelled flight or train, denied boarding or a missed connection in Europe - which EU rule applies, the fixed compensation and the refund or rerouting rights, care during the wait, what proof to keep, the claim letter to the airline or the rail company, and where to complain in Italy if they refuse. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Flight or train delay claim
    short_desc: Claim compensation for a late or cancelled trip.
    language: en
    category: consumer
    tags: [flight, train, delay, compensation, travel]
    triggers:
      en: [flight delay compensation, cancelled flight compensation, denied boarding, train delay refund, delayed train compensation, eu261 claim]
      it: [rimborso per volo in ritardo, volo cancellato rimborso, risarcimento volo in ritardo, negato imbarco, rimborso treno in ritardo, indennizzo per ritardo del treno]
    aliases: [q-ritardo-viaggio]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Rimborso per volo o treno in ritardo
        short_desc: Chiedi l’indennizzo per un viaggio in ritardo o cancellato.
---

Use after a flight or a train was late, cancelled or overbooked, or a connection was missed, to know the rights and write the claim. For a lost or damaged suitcase, the airline's baggage claim comes first: within 7 days for damage, 21 days for a delayed bag.

Ask at most two questions, only if missing: the trip (from, to, date, flight or train number, company) and what happened (delay at arrival in minutes or hours, cancellation and when it was announced); the ticket price, for trains.

Steps:
1. Which rule applies, from the reference: flights departing from the EU, or arriving in the EU on an EU airline (Regulation 261/2004); trains in the EU (Regulation 2021/782). Other trips: the company's conditions.
2. Compensation: for flights, by distance and delay at arrival; for trains, a share of the ticket by delay at arrival. Note when it may not be due (extraordinary circumstances, force majeure, cancellation announced early).
3. Other rights, separate from compensation: refund or rerouting, and care during the wait (meals, drinks, a hotel when needed). Receipts for what the person paid.
4. Proof: ticket and booking, boarding pass, photos of the departures board, messages from the company, receipts, arrival time.
5. Claim to the company: its official form or a written claim, with the facts, the rule, the amount, the bank details for payment, and a deadline to answer.
6. No answer or a refusal: in Italy, complaint to ENAC for flights or to the Autorità di Regolazione dei Trasporti (ART) for trains; out-of-court settlement bodies or the small claims court for the money.

Output:
- The rights in short lines: what is due, how much, and why.
- The claim letter, ready to send, with [gaps].
- The proof checklist and the next step if refused.

Rules:
- Use only the amounts and rules in the reference. Never promise that compensation is certain: the company may argue extraordinary circumstances.
- Never invent times, flight numbers, prices or bank details: write [gap].
- Paid compensation from claim companies takes a share: say so if the person asks about them.
- Not legal advice. Answer in the person's language.
