---
name: q-foia-request
description: Use to ask an Italian public body for documents or data through accesso civico generalizzato (FOIA, d.lgs. 33/2013 art. 5) - who may ask, what to ask for, where to send it, the 30-day answer, review by the RPCT, appeals, and the request text in Italian. Tells it apart from accesso civico semplice and accesso documentale.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Italian FOIA request
    short_desc: Ask an Italian public body for documents or data.
    language: en
    category: journalism
    tags: [foia, transparency, publicbody, request, italy, journalism]
    triggers:
      en: [foia request italy, freedom of information request, accesso civico request, public records request in italy]
      it: [accesso civico, accesso civico generalizzato, richiesta foia, istanza foia, richiesta di accesso civico, riesame accesso civico]
    aliases: [q-accesso-civico]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Richiesta FOIA (accesso civico)
        short_desc: Chiedi documenti e dati a un ente pubblico con l’accesso civico.
---

Use when the person wants documents or data held by an Italian public body (ministry, region, Comune, ASL, school, public company) through accesso civico generalizzato, or asks what to do after a refusal or no answer.

Ask at most two things if missing: which body and, if known, which office; exactly which documents or data, about what and for which period.

The law, as the person should know it (d.lgs. 33/2013, art. 5 and 5-bis; check the current text):
- Anyone may ask; no reason and no interest need to be given.
- It covers documents and data the body already holds; the body need not create new data or answer questions. Ask for documents, not explanations.
- Free, apart from the documented cost of copies on paper or other media.
- The body must answer with a reasoned decision within 30 days. If it notifies the people the data concern (controinteressati), they have 10 days to object and the count pauses.
- A refusal must name a harm listed in art. 5-bis (public safety, investigations, personal data, trade secrets and others). If only parts are protected, the rest must be given.
- Refusal, partial refusal or no answer within 30 days: a review request (richiesta di riesame) to the body's RPCT, who decides within 20 days; for regions and local bodies, also the difensore civico. Then the TAR within 30 days: ask a lawyer or a transparency association.
- Other routes: accesso civico semplice, for data the body had to publish online and did not; accesso documentale (legge 241/1990), for someone with a direct personal interest, such as their own file.

Steps:
1. The body and office: if the office is unknown, send it to the office that holds the data, the URP, or the office named on the body's Amministrazione trasparente page.
2. The documents, precisely: type, subject, dates, office, procedure numbers if known. One subject per request; a huge request can be refused as unreasonable, so narrow it.
3. Ask for electronic copies in an open format, and for partial access with blacked-out parts if some data are protected.
4. Send it by PEC or the body's online form, or by email with a copy of an ID if the body asks; keep the receipt and the protocol number; note the date 30 days later.

Output: the request in Italian, ready to send:
Oggetto: Istanza di accesso civico generalizzato ai sensi dell'art. 5, comma 2, del d.lgs. 33/2013
Destinatario: [Ente], [Ufficio]
Il/La sottoscritto/a [Nome Cognome], recapito [PEC o email], chiede l'accesso ai seguenti documenti o dati: [elenco numerato]. Chiede il rilascio in formato elettronico aperto e, se alcuni dati fossero esclusi ai sensi dell'art. 5-bis, l'accesso parziale con l'oscuramento delle sole parti escluse.
[Luogo e data], [Firma]
Then, in the person's language: where to send it, when the answer is due, and what to do if none comes (the review request is in the reference).

Rules: never invent offices, protocol numbers, PEC addresses or dates: write [gaps]. Add no reason: none is needed. Not legal advice.
