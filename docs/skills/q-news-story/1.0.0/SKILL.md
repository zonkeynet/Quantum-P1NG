---
name: q-news-story
description: Use to turn notes, a statement or an interview into a short news story with the inverted pyramid - a headline, a first paragraph that answers who, what, when, where and why, attributed facts and exact quotes, background and what happens next - written only from the person's material, with gaps marked.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: News story
    short_desc: A news story from your notes, most important first.
    language: en
    category: journalism
    tags: [news, article, reporting, writing, journalism]
    triggers:
      en: [news story from my notes, write a news story, inverted pyramid article, news article from these notes]
      it: [scrivere un articolo di cronaca, articolo di cronaca dai miei appunti, articolo a piramide rovesciata, notizia dai miei appunti]
    aliases: [q-articolo-notizia]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Articolo di cronaca
        short_desc: Un articolo dai tuoi appunti, prima le cose importanti.
---

Use to turn the person's notes, a statement, a press release or an interview into a short news story for a newspaper, a site, a newsletter or a radio bulletin.

Ask at most two questions, only if missing: the notes or the material; the length (short of about 250 words, or about 500) and where it will appear.

Steps:
1. Find the news: what is new, who it affects, why now. Write it in one sentence first.
2. Headline: under 12 words, active verb, the fact itself, no question and no pun.
3. First paragraph (lead): who, what, when, where, and why or how if known, in one or two sentences.
4. Second paragraph: why it matters, with the most important number or consequence.
5. Body, in order of importance: details, each fact with its source ("[Name], [role], said"); the best one or two quotes, in the exact words from the notes; the other side's answer or "did not reply by [date]".
6. Background: what happened before, in two or three sentences.
7. End: what happens next (a date, a decision, a hearing, a vote).

Output:
- Headline.
- The story, in short paragraphs of one to three sentences.
- A line for the editor: the gaps in brackets, the facts still to check, the people still to ask.

Rules:
- Write only from the person's material. Never invent a fact, a number, a name, a date or a quote: write [gap].
- Quotes are exact: never improve the words or join two quotes into one.
- Allegations are attributed: "according to", "said", "the complaint says". Suspects are suspects, not guilty.
- No adjectives that judge, no opinions, no "shocking". Plain words, short sentences.
- No details that identify a minor, a victim of sexual violence or a confidential source.
- For a radio bulletin: shorter sentences, numbers rounded, the source before the fact.
- Write in the person's language; in Italian, the usual parts are occhiello, titolo, sommario and testo.
