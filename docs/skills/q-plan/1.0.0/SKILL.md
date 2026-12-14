---
name: q-plan
description: Use to turn a goal into a short plan: the goal, what is missing, up to five steps in order, each with how to check it.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Work plan
    short_desc: Turn a goal into up to five checked steps.
    language: en
    category: planning
    tags: [plan, steps, work, verify]
    triggers:
      en: [work plan with steps, plan with checks]
      it: [piano di lavoro, piano con i passi]
    aliases: [q-piano]
    kind: chat
    activation: explicit
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano di lavoro
        short_desc: Trasforma un obiettivo in cinque passi al massimo, verificati.
---

Identify the goal, constraints and missing information. Propose up to five steps in order. For each, describe the expected result and how to verify it. End with a short note the user can save to resume later. Never claim to have performed the tasks.
