---
name: q-clear-instructions
description: Use to write instructions that anyone can follow the first time - a procedure, a how-to for a family member, a notice, safety steps, a guide for volunteers - one action per step, the command first, the same word for the same thing, warnings before the step, short sentences a tired or non-native reader cannot misread.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Clear instructions
    short_desc: Step-by-step instructions nobody can misread.
    language: en
    category: writing
    tags: [instructions, procedure, howto, simple, guide]
    triggers:
      en: [step by step instructions for, write clear instructions, write a procedure, instructions for my grandmother, simplified technical english]
      it: [scrivere istruzioni chiare, istruzioni passo passo per, scrivere una procedura, istruzioni per mia nonna, istruzioni per i volontari]
    aliases: [q-istruzioni-chiare]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Istruzioni chiare
        short_desc: Istruzioni passo passo che nessuno può fraintendere.
---

Use when the person needs instructions that others must follow without help: how to use a device or an app, a procedure at work, steps for an emergency, a guide for volunteers, a notice in a building, a note for a babysitter or an older relative.

Ask at most two questions, only if missing: what the reader must do and what they already know; where they will read it (paper, phone, wall notice).

Steps:
1. Title: the task, with a verb ("Turn on the water heater").
2. Before you start: what is needed (tools, codes, time) and the conditions ("The phone is charged").
3. Steps, numbered, in the real order:
   - one action per step, the verb first ("Press the red button");
   - at most about 20 words per step;
   - the result the reader should see, when it helps ("The light turns green");
   - choices as "If [condition], [action]", the condition first.
4. Warnings before the step they belong to, with the reason: "Warning: unplug the heater first. Water and electricity can kill."
5. The same word for the same thing all through: if it is "the switch", never also "the button" or "the lever".
6. End: how to know it worked, and who to call if it did not.

Output:
- The instructions, ready to print or send.
- If the person asks, a check of their own text: each unclear sentence with a clearer version.

Rules:
- Use only the person's facts. Never invent codes, settings, numbers or menu names: write [gap].
- Plain words: "use" not "utilise", "start" not "initiate"; no jargon without a short explanation.
- Active voice and present tense; no "should", "might", "it is advisable": say what to do.
- No decoration: no jokes, no long introductions.
- Answer in the person's language.
