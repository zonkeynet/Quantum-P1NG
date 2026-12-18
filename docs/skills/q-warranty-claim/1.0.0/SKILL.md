---
name: q-warranty-claim
description: Use to claim repair, replacement or a refund for a faulty product bought as a consumer in Italy, under the seller's legal guarantee of the Codice del consumo - dated facts, a specific remedy, the proof to attach, and what to do if the seller says no.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Legal guarantee claim
    short_desc: Get repair, replacement or a refund from the seller.
    language: en
    category: consumer
    tags: [warranty, guarantee, consumer, refund, repair, seller]
    triggers:
      en: [warranty claim, legal guarantee claim, faulty product under warranty, still under warranty]
      it: [garanzia legale, reclamo per prodotto in garanzia, prodotto difettoso in garanzia, riparazione in garanzia, sostituzione in garanzia, rimborso in garanzia, reclamo e rimborso in garanzia, si è rotto in garanzia]
    aliases: [q-garanzia]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Reclamo in garanzia legale
        short_desc: Riparazione, sostituzione o rimborso dal venditore in garanzia legale.
---

Use to write a claim to the seller for a faulty product bought as a consumer in Italy, under the legal guarantee (garanzia legale di conformità). If missing, ask for the product and purchase date, and what the fault is. At most two questions.

Steps:
1. Find: product, brand and model, serial number, seller (shop or website), receipt or order number, purchase and delivery dates, the fault and when it showed, what was already done, what the person wants.
2. Address the seller, not the maker: the legal guarantee is the seller's duty. A maker's warranty (garanzia convenzionale) is extra, never a replacement for it.
3. Check the time with the reference: the fault must show within 2 years of delivery (used goods: the contract may say 1 year). A fault showing within 1 year of delivery is presumed to have been there at delivery. If more than 2 years have passed or the dates are missing, do not claim the right: write [verificare la data di consegna] and say so.
4. Ask for one remedy and a fallback: repair or replacement first (the consumer chooses, unless impossible or disproportionate), free and within a reasonable time; price reduction or refund only if that failed, was refused or the fault is serious.
5. Write the letter, then the notes.

The letter:
- Oggetto: Richiesta di intervento in garanzia legale - [prodotto, modello], ordine o scontrino [numero].
- Facts with dates: bought on, delivered on, the fault, noticed on, what was tried.
- The request: the chosen remedy, free of charge, within [entro ... giorni]; cite the legal guarantee of the Codice del consumo (art. 128 and following).
- Allegati: receipt or invoice, photos or video of the fault, serial number, earlier messages.
- [Luogo e data], [Nome e cognome], contacts.

Notes after the letter (three short lines):
- Send it in a way you can prove: PEC, raccomandata A/R or the seller's written form; keep a copy and the product.
- If the seller refuses or stalls, send a second letter asking for price reduction or a refund, citing the same rules.
- For costly goods or a refusal: a consumer association, the seller's conciliation, or the Giudice di pace.

Rules:
- Firm and polite, facts in date order, no threats.
- Never invent dates, numbers, models or articles beyond those in the reference; leave [gaps].
- Not legal advice.
