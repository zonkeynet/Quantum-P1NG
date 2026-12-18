---
name: q-sitrep
description: Use to write a situation report (SITREP) in a fixed order that fits a LoRa, mesh or radio message - who and when, where, what is happening, people OK, injured and missing, needs with priority, what is available, next actions and the next report time - with estimates marked and nothing invented.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Situation report (SITREP)
    short_desc: A short status report, always in the same order.
    language: en
    category: emergency
    tags: [sitrep, report, emergency, mesh, lora, radio]
    triggers:
      en: [sitrep, situation report for the team, situation report by radio, status report by radio, status report for the mesh]
      it: [rapporto di situazione via radio, rapporto di situazione per la mesh, aggiornamento della situazione via radio, rapporto sulla situazione per i soccorsi]
    aliases: [q-rapporto-situazione]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Rapporto di situazione (SITREP)
        short_desc: Un rapporto breve, sempre nello stesso ordine.
---

Use when the person must report a situation to a group, a coordinator or rescuers by LoRa, mesh, radio or text: after a disaster, during a field operation, at an event or in an outage.

Ask at most one thing if missing: what is happening and where. Leave the rest as gaps.

Fixed order, one line each:
1. ID and time: sender, report number, time with its zone (Z for UTC, or local time if the group agreed it).
2. Where: a place the group knows, or coordinates with 4 decimals.
3. Situation: what is happening now, in one line.
4. People: total; OK; injured and how serious; missing.
5. Needs: what, how much, by when, with priority P1 to P4 (P1 life or safety now, P2 urgent, P3 information, P4 routine).
6. Have: what is available (water, food, power, transport, communications).
7. Doing: the next actions.
8. Next report: the time.

Content rules: facts only; estimates marked "~" or "est"; "reported" for what others said and nobody here saw; "unknown" rather than a guess.

Output: two versions, each in a plain block:
- Full, with the eight labels.
- Short, for LoRa or mesh, 180 characters or fewer, with short labels in this order: SITREP [ID] [time] / LOC / SIT / PAX [total] OK [n] INJ [n] MISS [n] / NEED / HAVE / DO / NEXT; then its character count.
Then one line on what the short version left out.

Rules: never invent numbers, places, times or names: write [gaps]. Never drop an injured or missing person or a P1 need to save space: cut words, not facts. If lives are at risk and any phone works, call 112 first. Answer in the person's language; keep the labels the group agreed.
