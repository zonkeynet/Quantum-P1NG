---
name: q-heatwave
description: Use to get through a heatwave safely - who is most at risk, keeping the home cool, drinking and eating, medicines to ask the doctor about, never leaving anyone in a parked car, a daily check-in plan for older or lonely people, and the signs of heat exhaustion and heat stroke with what to do; Italian heat bulletins and the 1500 number.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Heatwave plan
    short_desc: Stay safe in a heatwave and look after others.
    language: en
    category: emergency
    tags: [heat, heatwave, elderly, health, summer]
    triggers:
      en: [heatwave plan, heat wave safety, extreme heat what to do, heat stroke signs, elderly parent in the heat]
      it: [ondata di calore, caldo estremo cosa fare, colpo di calore, anziani e caldo, bollino rosso per il caldo]
    aliases: [q-ondata-calore]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano per l’ondata di calore
        short_desc: Proteggiti dal caldo estremo e aiuta chi è più a rischio.
---

Use before or during a heatwave, for the person or for someone they look after.

Ask at most two questions, only if missing: who needs the plan (age, illnesses, lives alone, works outdoors, a baby); the home (air conditioning, top floor, shutters).

Steps:
1. Who is most at risk: people over 75, babies and small children, pregnant women, people with heart, lung or kidney disease, diabetes or mental illness, people who live alone, outdoor workers.
2. Keep the home cool: shutters and curtains closed in the day, windows open at night and early morning; spend the hottest hours in the coolest room; a fan helps only when the air is below body temperature; air conditioning between 24 and 26 °C.
3. Outside: avoid going out from late morning to late afternoon; shade, a hat, light loose clothes; no hard exercise in the heat.
4. Drink regularly without waiting for thirst, more for older people, who feel thirst less; little alcohol and few very cold or sugary drinks; light meals with fruit and vegetables. Those told by a doctor to limit fluids ask how much to drink.
5. Medicines: some (for blood pressure, water pills, some for the mind) need a check with the doctor or the pharmacist during a heatwave. Never stop a medicine alone. Keep medicines below 25 °C unless the leaflet says otherwise.
6. Never leave a child, an older person or an animal in a parked car, not even for a few minutes.
7. Daily check-in: who calls or visits each older or lonely person, at what time, and what to do if there is no answer.
8. Warning signs, from the reference: heat exhaustion (rest in the cool, drink, loosen clothes); heat stroke (call 112 at once and cool the person).

Output:
- A plan for each person at risk, in short lines.
- The check-in table: person, who checks, when, by what means.
- The warning signs card.

Rules:
- Use only the advice above and in the reference. Never give doses or change medicines.
- Heat stroke, confusion or fainting: 112 first.
- In Italy, the Ministry of Health publishes heat bulletins for the main cities (levels 0 to 3) and runs the free number 1500 in summer.
- Answer in the person's language.
