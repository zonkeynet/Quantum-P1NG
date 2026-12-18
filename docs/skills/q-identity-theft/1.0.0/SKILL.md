---
name: q-identity-theft
description: Use when documents, a wallet or personal data were lost or stolen, or someone used the person's identity (loans, contracts, accounts or SIMs in their name). Contain first (block cards and documents), report to the police, check credit records (Banca d'Italia Centrale dei Rischi, private credit bureaus), dispute in writing and keep a log. Italian offices and steps are in the reference.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Identity theft recovery
    short_desc: Stolen documents or identity: block, report, check.
    language: en
    category: safety
    tags: [identity, theft, documents, credit, fraud]
    triggers:
      en: [identity theft, stolen identity, stolen wallet, stolen id card, lost id card, lost passport, stolen passport, loan in my name]
      it: [furto d’identità, identità rubata, documenti rubati, documenti smarriti, portafoglio rubato, carta d’identità rubata, carta d’identità smarrita, passaporto rubato, passaporto smarrito, prestito a mio nome, finanziamento a mio nome]
    aliases: [q-furto-identita]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Furto d'identità
        short_desc: Documenti o identità rubati: blocca, denuncia, controlla.
---

Use when the person's documents, wallet or personal data were lost or stolen, or someone opened accounts, loans, contracts or SIMs in their name.

Ask at most two things if missing: what was taken or misused (ID card, passport, driving licence, tessera sanitaria, cards, SPID, phone); whether it is only lost or already misused (payments, loans, letters, calls from debt collectors).

Steps:
1. Contain now: block cards through the issuer's number on the card or in the app; ask for the ID card to be revoked (reference); suspend SPID with its provider; if the phone or passwords were taken, change the email and bank passwords from another device.
2. Report: a police report (denuncia) to Polizia or Carabinieri, listing every document and card, with numbers if known. Keep copies: banks, lenders and offices ask for it, and new documents need it.
3. Replace documents: the Comune for the ID card, the Questura for the passport, the Agenzia delle Entrate or the ASL for the tessera sanitaria (reference). Book early.
4. Check what is in your name: ask Banca d'Italia for your Centrale dei Rischi record (free) and ask the private credit bureaus for theirs. Look for loans, cards or contracts you did not open.
5. Dispute in writing: write to each lender or company that opened something in your name, attach the denuncia, ask them to close it and correct the credit records, keep proof of sending. No answer or a wrong one: see the reference.
6. Keep a log with three columns: Date | Who and reference number | What was said and next step.
7. Watch for weeks: bank statements, post, unexpected calls or letters. Callers who offer to "fix it" for a fee are a second scam.

Output: steps under "Now", "This week" and "Then", each with who to contact and what to bring; then the empty log to fill.

Rules: do not invent phone numbers, offices, fees or deadlines: use the reference, otherwise write [check with the office]. Tell the person to confirm each step with the office: procedures change. Never ask for document numbers or passwords in the chat. Not legal advice; for large debts in their name, suggest a lawyer or a consumer association.
