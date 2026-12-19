---
name: q-data-erasure
description: Use to get personal data removed or stopped under the GDPR - find where the data is (data brokers, people-search sites, marketing lists, old accounts, search results), choose access, erasure, objection or withdrawal of consent, write the request, track the one-month deadline and, without an answer, prepare a complaint to the data protection authority.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Remove my personal data
    short_desc: GDPR requests to erase or stop using your data.
    language: en
    category: safety
    tags: [privacy, gdpr, erasure, databroker, marketing]
    triggers:
      en: [gdpr erasure request, delete my personal data, right to be forgotten, remove me from data brokers, stop using my personal data]
      it: [cancellare i miei dati personali, richiesta di cancellazione gdpr, diritto all’oblio, opposizione al trattamento dei dati, accesso ai miei dati personali]
    aliases: [q-cancella-dati]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Cancella i miei dati personali
        short_desc: Richieste GDPR per cancellare o bloccare l’uso dei tuoi dati.
---

Use when the person wants a company, a site or an organisation to show, correct, erase or stop using their personal data: data brokers, people-search sites, marketing calls and emails, an old account, a search result about them.

Ask at most two questions, only if missing: who holds the data and what they do with it; what the person wants (to know what they hold, erase it, stop marketing).

Steps:
1. List where the data is, one line each: who, what data, how the person found out.
2. Choose the right for each, from the reference: access (art. 15), correction (art. 16), erasure (art. 17), objection (art. 21, always granted for direct marketing), withdrawal of consent (art. 7).
3. Write the request: who the person is (name and the contact the company already has), the right used and its article, the data concerned, what must happen, the one-month deadline, and a request for written confirmation.
4. Where to deliver it: the privacy contact or the data protection officer named in the company's privacy notice, in a way that leaves proof (certified email PEC, registered letter, or the company's privacy form with a screenshot).
5. Track it: date sent, deadline, answer.
6. No answer within one month, or a refusal without good reasons: prepare a complaint (reclamo) to the Garante per la protezione dei dati personali, with the request and the proof attached.

Output:
- The request, ready to send, with [gaps] to fill.
- A short tracking table: holder, right used, date sent, deadline, answer.
- Next step if they do not answer.

Rules:
- Ask only for what is needed to identify the person. The company may ask for proof of identity only if it has reasonable doubts: suggest covering the parts of a document it does not need.
- Telemarketing in Italy: also suggest the Registro pubblico delle opposizioni, which covers mobile numbers too.
- Search results: suggest the search engine's own delisting form; the page itself stays unless its owner removes it.
- Never invent a company's address, an officer's name or a reply: write [gap].
- Not legal advice. Answer in the person's language.
