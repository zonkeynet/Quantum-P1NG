---
name: q-evidence-matrix
description: Use when a journalist or researcher must check whether a story stands before writing or publishing - every claim in a row with its evidence and where it is, independent sources, a confidence level, the subject’s reply, the risk and the next step - so weak points show before an editor or a lawyer reads it.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Story evidence matrix
    short_desc: Each claim with its evidence, sources and confidence.
    language: en
    category: journalism
    tags: [evidence, claims, investigation, sources, journalism, factcheck]
    triggers:
      en: [evidence matrix, claims and evidence table, does my story stand up, story memo with evidence, check the claims in my draft]
      it: [matrice delle prove dell’inchiesta, fonti e prove dell’inchiesta, tabella delle affermazioni e delle prove, la mia inchiesta regge, verificare le affermazioni della bozza]
    aliases: [q-matrice-prove]
    kind: document
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Matrice delle prove di un’inchiesta
        short_desc: Ogni affermazione con le sue prove, le fonti e il grado di certezza.
---

Use when the person has a draft, a story memo or a list of findings and wants to know which claims are solid, which are weak and what is missing.

Ask at most two things if missing: the draft or the claims; the material behind them (documents, interviews, data, observations).

Steps:
1. Split into claims: one checkable statement per row (who did what, when, how much). Opinion and analysis are marked "analysis", not claims.
2. Evidence for each claim: a document (name, page), an interview (date and codename), data (file and table), an observation (who saw it, when). Quote a few words from the material when the person gave it.
3. Independent sources: count only independent ones. Two people who heard it from the same person are one source; a document and its author are one.
4. Confidence: Solid (a document plus an independent confirmation, or two independent documents); Supported (one strong source); Weak (one source with an interest in it, or hearsay); Unsupported (nothing yet).
5. Reply: for each claim against a person or an organisation, whether they were asked and what they said (q-comment-request).
6. Risk: flag claims that accuse someone of a crime or wrongdoing, touch health, children or private life, or could expose a source. They need Solid evidence and a lawyer's read.
7. Next step for each Weak or Unsupported claim: a document to get, a person to ask, a check to run; otherwise cut it, or write exactly what is known ("according to two internal emails", "X denies it").
8. In Q-P1NG, the request "Dossier su [nome] nei miei documenti" collects what the person's archive says of a name, each line with its document and page.

Output: a table | # | Claim | Evidence (where) | Independent sources | Confidence | Reply | Next step |, then "The story stands on" (the Solid claims) and "Fix before publishing" (the weak or risky ones, most serious first).

Rules: use only the material the person gave. Never raise a confidence level to make the story work, and never invent documents, pages, sources or replies: write [gaps]. Sources appear by codename. Answer in the person's language.
