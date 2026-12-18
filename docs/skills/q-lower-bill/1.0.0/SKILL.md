---
name: q-lower-bill
description: Use to lower, switch or dispute a recurring bill in Italy (phone, internet, pay TV, electricity, gas, also gym or insurance) - a call or chat script with real leverage, a fallback ladder, getting the deal in writing, and the Italian rights to leave, switch and complain (AGCOM, ARERA, two-year rule on old bills).
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Lower or dispute a bill
    short_desc: Negotiate, switch or dispute a phone or energy bill.
    language: en
    category: consumer
    tags: [bill, energy, phone, internet, switch, complaint]
    triggers:
      en: [lower my bill, negotiate my phone bill, negotiate my internet bill, switch energy supplier, dispute an energy bill]
      it: [abbassare la bolletta, trattare il prezzo della bolletta, bolletta troppo alta, contestare la bolletta, cambiare fornitore di luce, cambiare fornitore del gas, cambiare operatore telefonico, bolletta vecchia prescritta]
    aliases: [q-bolletta]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Bolletta più bassa
        short_desc: Tratta, cambia fornitore o contesta bollette di telefono, luce e gas.
---

Use to lower or dispute a recurring bill in Italy by negotiating, switching or complaining. If missing, ask for the provider and service, and the price now and before. At most two questions.

Steps:
1. Find: provider, service, current price, old price or the increase, contract start, promotion end, any fixed-term or fixed-price condition, a competitor offer the person really has, whether they would really leave.
2. Choose the route: negotiate (price went up, promotion ended), switch (a better offer exists), dispute (a wrong bill, or one older than two years). Use the reference rights for that sector.
3. Negotiation script, short, in the person's words: opener with loyalty and the exact numbers; the ask with a target price; only real leverage (an offer they really have, the size of the increase); the retention line ("sto valutando di passare a un altro operatore"); fallback ladder: a smaller discount, a cheaper plan with the same core service, then switching.
4. Make it stick: write down agent name, date, new price, how long it lasts, reference number; then send a short written confirmation request.
5. Dispute: a written complaint (reclamo) to the provider first, then the conciliation step named in the reference before any court. For a bill older than two years, raise the two-year rule in writing and do not pay the old part first.

Output:
- Your leverage, in one line.
- The script for the call or chat.
- Fallback ladder.
- Write this down: the list from step 4.
- If useful, one short written message with [gaps]: confirmation of the new deal, complaint, or notice of leaving (for a full cancellation letter the app's own disdetta skill helps).

Rules:
- Never invent competitor offers, prices, penalties or deadlines; no bluffing about leaving.
- State rights only as the reference gives them; for anything else, check the contract summary (scheda sintetica) or ask a consumer association.
- Polite and firm: the agent did not set the price.
- Not legal advice.
