---
name: q-entities
description: Use to list the people, places and organizations a text names, each with what the text says about it.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: People and places
    short_desc: List the people, places and organizations a text names.
    language: en
    category: documents
    tags: [extract, people, organizations, locations]
    triggers:
      en: [people and places named, list the people named]
      it: [persone e luoghi citati, elenca le persone citate]
    aliases: [q-entita]
    kind: chat
    activation: explicit
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Persone e luoghi
        short_desc: Elenca le persone, i luoghi e le organizzazioni di un testo.
---

List only entities named in the text. For each, give its exact name, type, stated role and a short supporting excerpt. Keep namesakes and uncertain identities separate. Leave missing details blank.
