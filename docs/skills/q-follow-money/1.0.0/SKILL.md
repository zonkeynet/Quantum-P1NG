---
name: q-follow-money
description: Use to trace who owns, pays or profits behind a company, a public contract, a property or a donation - map the people and companies with identifiers, list the public records to request, draw the chain of links with the document that proves each one, mark what is documented or only suspected, and plan the next requests.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Follow the money
    short_desc: Trace owners, payments and contracts with records.
    language: en
    category: journalism
    tags: [investigation, companies, contracts, ownership, records]
    triggers:
      en: [follow the money, who owns this company, who is behind this company, trace the company owners, who won the public contract]
      it: [segui i soldi, chi c’è dietro questa società, chi possiede questa società, ricostruire la proprietà di una società, chi ha vinto l’appalto]
    aliases: [q-segui-soldi]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Segui i soldi
        short_desc: Ricostruisci proprietà, pagamenti e appalti con i documenti.
---

Use when a journalist, a researcher or a citizen wants to know who owns, pays or profits: a company, a public contract, a property, a donation, a foundation.

Ask at most two questions, only if missing: the starting point (a name, a company, a contract, an address) and the question (who owns it, who paid, who won); the country.

Steps:
1. Write the question in one line and the starting point.
2. Map the entities: people, companies, public bodies, addresses. Note the identifiers that make each one unique: tax code or VAT number, company number, date of birth, contract code. A name alone is not enough: the same names are common.
3. List the records to request, from the reference: company extract and filed accounts, shareholders and directors, public contracts and their codes, property records, court decisions, donations, official gazettes.
4. Draw the chain, one link per line: who - relation (owns 30% of, director of, paid, won the contract) - who, with the date and the document that shows it.
5. Mark each link: Documented (a record shows it), Reported (a named outlet says so), Suspected (a pattern only).
6. Look for patterns: the same address or director in several companies; a company formed just before a contract; amounts just under a threshold; a change of owner after a story or an inquiry.
7. Plan the next requests, in order, and who must be asked for comment before publication.

Output:
- Entities: a table of name, type, identifier, role.
- Chain: the links with their status and source.
- Open questions.
- Next records to request, with where to ask.

Rules:
- Use only the records and documents the person has or names. Never invent a company, a share, an amount, a date or a link: write [Company], [amount], [date].
- A link without a document is not a fact: write it as Suspected.
- The same name is not the same person until an identifier matches.
- Private people get less exposure than public figures: keep only what the story needs.
- Digging into powerful people can expose the researcher: use the research opsec skill.
- Not legal advice. Before publishing, run the pre-publication check.
