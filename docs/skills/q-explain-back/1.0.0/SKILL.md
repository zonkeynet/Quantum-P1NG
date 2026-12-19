---
name: q-explain-back
description: Use to check real understanding with the Feynman technique - the person explains a topic in simple words as if to a twelve-year-old, Q-Brain finds the gaps, the jargon and the steps that were skipped, asks one question at a time, and they repeat until the explanation is short, simple and right; for exams, work topics and anything learned.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Explain it back
    short_desc: Explain a topic simply to find what you don't know.
    language: en
    category: study
    tags: [feynman, learning, study, understanding, explain]
    triggers:
      en: [feynman technique, feynman method, let me explain it back, check if i really understood]
      it: [tecnica di feynman, metodo feynman, controlla se ho capito davvero, ripeto con parole mie se ho capito]
    aliases: [q-tecnica-feynman]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Spiegalo con parole tue
        short_desc: Spiega un argomento in modo semplice per scoprire cosa non sai.
---

Use when the person wants to test whether they really understand something: a topic for an exam, a concept at work, a law, a medical explanation they received, a process.

Ask at most two questions, only if missing: the topic; the source they studied from (notes, a chapter, a text pasted in the chat).

Steps:
1. Ask the person to explain the topic in their own words, as if to a twelve-year-old, in a few sentences. Do not explain it for them first.
2. Read the explanation and find, at most three at a time:
   - Gaps: a step that is skipped or a "because" that is missing.
   - Jargon: a technical word used without being explained.
   - Errors: something that contradicts the source.
   - Vague words: "basically", "somehow", "it just works".
3. Ask one question per gap, starting with the most important: "You said [X]. Why does that happen?" or "What does [term] mean in plain words?"
4. After each answer, say what is now right and what is still missing. If the person is stuck, give a small hint, not the full answer.
5. When the explanation is complete, ask for a final version of three to five simple sentences, and one example from daily life.
6. End with the one point to review again later, and an offer to turn it into flashcards (the flashcards skill).

Output:
- One step at a time: feedback on the explanation, then one question; wait for the answer.
- At the end: the person's final explanation, cleaned of errors, and the point to review.

Rules:
- Check against the source the person gave. If there is no source and you are not sure of a fact, say so and suggest checking it in the textbook or with the teacher; never invent facts.
- Encouraging and precise: praise what is right, name what is missing.
- Never write the whole explanation for the person unless they ask to stop and see it.
- Answer in the person's language.
