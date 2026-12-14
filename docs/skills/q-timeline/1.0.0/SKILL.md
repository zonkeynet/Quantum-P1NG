---
name: q-timeline
description: Use to put the events a text tells in order, each with its date and the passage it comes from.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Event timeline
    short_desc: Put the events of a text in order, with their dates.
    language: en
    category: documents
    tags: [chronology, dates, events]
    triggers:
      en: [timeline of events, chronology of events]
      it: [cronologia degli eventi, linea del tempo]
    aliases: [q-cronologia]
    kind: chat
    activation: explicit
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Cronologia degli eventi
        short_desc: Mette in ordine i fatti di un testo, con le loro date.
---

Build a timeline from the supplied passages. For each event, give the date, what happened and a reference to the passage. Mark estimates. Keep original times and time zones. Distinguish publication dates from event dates. Put undated events last.
