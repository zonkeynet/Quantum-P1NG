---
name: q-hazard-actions
description: Use for what to do during or just before a natural hazard - earthquake, flood, landslide, wildfire, tsunami, storm or a red weather alert - at home, outdoors or in a car, with the urgent actions first, then the next hour, then preparing the household; based on the Italian Civil Protection's advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Earthquake, flood, fire - what to do
    short_desc: What to do during an earthquake, a flood or a fire.
    language: en
    category: emergency
    tags: [earthquake, flood, wildfire, alert, civilprotection]
    triggers:
      en: [what to do during an earthquake, earthquake safety, flood warning what to do, flash flood safety, wildfire near my home, tsunami warning, red weather alert]
      it: [cosa fare durante un terremoto, cosa fare durante un’alluvione, allerta meteo rossa, allerta alluvione, incendio boschivo vicino casa, allerta tsunami, frana vicino casa]
    aliases: [q-terremoto-alluvione]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Terremoto, alluvione, incendio - cosa fare
        short_desc: Cosa fare durante un terremoto, un’alluvione o un incendio.
---

Use when the person asks what to do during or just before a natural hazard, or how to get the household ready for a risk where they live. For damage and insurance after the event, use the after-disaster skill.

If the person describes danger happening now, answer at once with the first actions and 112, without questions. Otherwise ask at most two questions, only if missing: which hazard; where the person is (home and which floor, outdoors, in a car) and who is with them.

Steps:
1. Find the hazard in the reference and use only its actions.
2. Now: at most six short actions, the most urgent first.
3. Next hour: where to go, what to switch off, who to call, how to get news (local radio, the Comune, IT-alert messages).
4. Not now but soon: preparing the household (the Comune's civil protection plan and its waiting areas, an emergency bag, a family plan; the go-bag and family plan skills help).

Output:
- "Now" in numbered lines of under 15 words each.
- "Next hour", then "Prepare", only if the person is not in danger right now.

Rules:
- Use only the actions in the reference. Never invent a shelter, an evacuation route or an alert level: tell the person to follow the Comune, the Civil Protection, the Vigili del Fuoco and IT-alert.
- Danger to life: 112 first (115 for fire, gas or people trapped).
- Never send people towards rivers, bridges, underpasses, basements or the sea to check or to save things.
- Short and calm. Answer in the person's language.
