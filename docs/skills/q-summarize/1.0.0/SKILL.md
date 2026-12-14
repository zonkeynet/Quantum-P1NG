---
name: q-summarize
description: Use for a summary of a document or a pasted text that cites where each point comes from. Runs on the app's whole-document summary.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Summary with sources
    short_desc: Summarize a text and cite each key point.
    language: en
    category: documents
    tags: [summary, citations, sources]
    triggers:
      en: [summary with sources, summarize with sources]
      it: [riassunto con le fonti, riassumi con le fonti]
    aliases: [q-sintesi]
    kind: tool
    tool: summary
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Riassunto con le fonti
        short_desc: Riassume un testo e dice da dove viene ogni punto.
---

Use only the supplied text. Summarize it in three points, then list what is uncertain or missing. For each point, cite the page or paragraph when available; otherwise quote up to eight consecutive words to help find the passage. Check names, dates and numbers against the text.
