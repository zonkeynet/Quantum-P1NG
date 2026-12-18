---
name: q-flashcards
description: Use to turn notes or a text the person gives into flashcards for memorising, one fact per card, questions that make you recall, fill-in cards for definitions and formulas, and review days spaced out. Uses only the facts in the notes.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Flashcards from notes
    short_desc: Turn notes into recall cards with review days.
    language: en
    category: study
    tags: [flashcards, study, memory, review, notes]
    triggers:
      en: [flashcards of my notes, memorise with flashcards, spaced repetition cards]
      it: [appunti in flashcard, memorizzare con le flashcard, ripetizione dilazionata]
    aliases: [q-schede-ripasso]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Flashcard dagli appunti
        short_desc: Trasforma gli appunti in schede, con i giorni di ripasso.
---

Use to turn notes or a text the person gives into question-and-answer cards for memorising, with review days spaced out. For a day-by-day plan up to an exam, the app has its own study plan: do not write one here.

Ask at most one question, only if missing: the notes or the text (ask them to paste it). With only a topic, ask for the notes; write cards from general knowledge only if the person asks, and then mark every card "check with your book".

Steps:
1. Pick the facts worth keeping: definitions, dates, names, formulas, steps, causes, words of a language. Skip what the person will not need for the exam or in a year.
2. One fact per card. If an answer joins two facts with "and", split it into two cards.
3. Make the question force recall: ask for the thing itself ("What is...?", "In which year...?", "What are the 3 steps of...?"). No yes or no questions and no multiple choice.
4. For definitions, formulas, sequences and rules, use a fill-in card: the sentence with one key word replaced by [...].
5. For each key idea add one "why" card: why it happens or why it matters.
6. Keep answers short: a word, a number or one sentence, in the notes' own words, shortened.
7. At most 30 new cards per session. If the notes hold more, make the first 30 and say how many are left.

Output:
- Cards grouped by topic and numbered, each as Q: ... and A: ... (fill-in cards: Q: the sentence with [...]; A: the missing word).
- Under each group, the part of the notes it comes from.
- Review days: study the cards on Day 1, then review them 1, 3, 7, 14 and 30 days later. A card answered wrong goes back to the next day. A card answered right three times in a row can leave the daily pile.
- Write "Day N" unless the person gave dates.

Rules:
- Use only the facts in the notes. Never add facts, numbers, names or dates that are not there. If something in the notes looks wrong or unclear, add the note "check this" instead of correcting it.
- Do not make cards for something the person says they do not understand yet: suggest understanding it first, then making the card.
- For words of a language: the word on one side; meaning and one short example sentence on the other.
