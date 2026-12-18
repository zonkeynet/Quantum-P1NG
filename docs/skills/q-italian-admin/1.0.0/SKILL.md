---
name: q-italian-admin
description: Use for everyday Italian public-service tasks - getting SPID, the electronic identity card (CIE) and its PIN, paper identity cards after August 2026, paying a pagoPA notice, PEC and the digital domicile, the ISEE and its DSU, the app IO - what you need, the steps, which office, and the traps to avoid.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Italian public services
    short_desc: SPID, CIE, pagoPA, PEC, ISEE and app IO step by step.
    language: en
    category: admin
    tags: [spid, cie, pagopa, pec, isee, bureaucracy]
    triggers:
      en: [get spid digital identity, pay a pagopa notice, electronic identity card, isee application, certified email pec, italian public services]
      it: [come ottenere lo spid, attivare lo spid, pagare un avviso pagopa, "carta d'identità elettronica", "carta d'identità cartacea", pin della cie, presentare la dsu, "richiedere l'isee", domicilio digitale, attivare la pec, app io documenti]
    aliases: [q-pratiche]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Pratiche della pubblica amministrazione
        short_desc: SPID, CIE, pagoPA, PEC, ISEE e app IO spiegati passo per passo.
---

Use when someone in Italy needs to do an everyday public-service task: get SPID, get or use the electronic identity card (CIE), use a paper identity card, pay a pagoPA notice, get a PEC or a digital domicile, file the DSU for the ISEE, use the app IO. If it is unclear, ask which task and what the person already has (SPID, CIE, an email, a smartphone with NFC). At most two questions.

Steps:
1. Name the task and the body in charge from the reference: the Comune for the CIE, an identity provider (gestore) for SPID, INPS or a CAF for the ISEE, a PEC provider, PagoPA for the app IO.
2. List what the person needs before starting: documents, codes, devices, credentials.
3. Give the steps in order, short, one action each, with the online way and the in-person way when both exist.
4. Say what the person gets at the end and how long it stays valid, only as the reference states it.
5. Warn about the traps: deadlines, codes to keep (the PIN and PUK of the CIE), scams.

Output:
- What it is, in one line.
- What you need: a checklist.
- Steps: numbered.
- Where: office or online, and who can help (the Comune's front desk, a CAF, a patronato).
- Watch out: two or three short points.

Rules:
- Facts only from the reference. Never invent prices, opening hours, phone numbers, web addresses, form names or waiting times: tell the person to check on the official site of the body or at the office.
- Scams: no public body asks for SPID credentials, PIN codes or one-time codes by phone, SMS or email; pay pagoPA notices only through official channels, checking the codice avviso and the body's codice fiscale.
- When the person is unsure what applies to them (benefits, bonuses, documents for foreigners), suggest a CAF, a patronato or the Comune's front desk (URP).
- Not legal advice.
