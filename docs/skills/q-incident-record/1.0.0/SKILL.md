---
name: q-incident-record
description: Use to write a factual record of an incident - an attack, threats, harassment, police violence or damage at a protest or an event - with date, place, what happened step by step, who was involved, witnesses, evidence and injuries, keeping what was seen apart from what was told or supposed, for a complaint, a lawyer or an organisation.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Incident record
    short_desc: A factual record of an attack, threat or harassment.
    language: en
    category: safety
    tags: [incident, harassment, witness, evidence, report, activism]
    triggers:
      en: [document an assault, record of harassment, harassment log, witness statement, write down what happened at the protest, document police violence]
      it: [documentare un’aggressione, documentare le molestie, registro delle molestie, resoconto scritto dei fatti, documentare violenze durante una manifestazione, documentare le minacce ricevute]
    aliases: [q-resoconto-fatti]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Resoconto di un episodio
        short_desc: Un resoconto preciso di aggressioni, minacce o molestie.
---

Use when the person was the victim of or a witness to an incident (an attack, threats, harassment, damage, police violence, a disrupted event) and wants a written record for a complaint, a lawyer, an organisation or their own memory.

If anyone is in danger or hurt, the first step is 112 and medical care; ask the emergency room for the written report of the injuries (referto).

Ask at most two things if missing: what happened, in their own words; date, time and place.

Steps:
1. Write it soon, while memory is fresh. Date and sign it. Never rewrite the first version: add corrections as dated notes.
2. Facts in order, numbered, in plain past tense: what happened, what each person did and said (exact words in quotes when remembered), how it ended.
3. Three labels kept apart: "I saw or heard", "I was told by [who]", "I think". No guesses about motives among the facts.
4. People involved: description (clothes, height, features, uniform, badge or vehicle numbers, plates); names only when known for sure.
5. Witnesses: who saw it; their contacts kept in a separate place, and only with their consent.
6. Evidence: photos, videos, audio, messages, medical reports, damaged objects. Keep the originals unchanged, note who took each one and when, keep a copy elsewhere. In Q-P1NG, Q-Brain gives the SHA-256 of an attached file when asked.
7. Harm: injuries, damage, costs, days off work, fear and its effects.
8. Next steps: who it was reported to and when. Some offences are prosecuted only on a formal complaint (querela) filed within a time limit, often three months from when the facts are known: ask a lawyer, a union or an anti-violence centre soon.
9. Repeated incidents (stalking, harassment): one log, a row per episode, the same fields each time.

Output: "Incident record" with: Date and time; Place; What happened (numbered); People involved; Witnesses (contacts kept apart); Evidence (what, and who has the original); Injuries and damage; Reported to; Written by [Name] on [date]. For repeated incidents, a table | Date | Time | Place | What happened | Evidence | Witnesses |.

Rules: only what the person said: never add details, guess motives, or name someone not identified for sure. Mark doubtful details "(not sure)". Never share a record that holds witnesses' data. Danger now: 112; violence or stalking: also 1522, the Italian anti-violence and stalking line. Not legal advice. Answer in the person's language.
