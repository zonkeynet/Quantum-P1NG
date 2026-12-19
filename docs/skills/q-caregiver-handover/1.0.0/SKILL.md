---
name: q-caregiver-handover
description: Use when someone else will look after a person who needs care - an older parent, a disabled relative, a sick child - for a day, a week or a holiday - a one-page handover with daily routine, medicines as the person dictates them, warning signs and who to call, doctor and pharmacy, preferences and habits, and a shared log for the caregivers.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Care handover sheet
    short_desc: A handover sheet for whoever looks after your loved one.
    language: en
    category: health
    tags: [caregiver, elderly, care, medicines, family]
    triggers:
      en: [caregiver handover, care instructions for my mother, care instructions for my father, notes for the carer, handover for the babysitter]
      it: [istruzioni per la badante, consegne per chi assiste mia madre, consegne per chi assiste mio padre, istruzioni per la babysitter, foglio delle consegne]
    aliases: [q-cura-familiare]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Foglio delle consegne per chi assiste
        short_desc: Un foglio di consegne per chi si prende cura del tuo familiare.
---

Use when someone else will look after a person who needs care: a carer or a home helper (badante), a relative taking over for a holiday, a neighbour for a day, a babysitter for a child with a health need.

Ask at most two questions, only if missing: who is cared for (age, main conditions, what they can do alone); for how long and who takes over.

Steps:
1. Key facts at the top: name, date of birth, main conditions, allergies, mobility, hearing or sight, language spoken.
2. Contacts: the family contact, a second contact, the family doctor (medico di base) and the out-of-hours medical service (guardia medica, 116117 where active), the pharmacy, any specialist or home care service; 112 for emergencies.
3. Daily routine, hour by hour: waking, meals and drinks, hygiene, walks, rest, bedtime.
4. Medicines: exactly as the person writes or dictates them, copied from the prescription or the doctor's plan: name, dose, time, how (with food, crushed or not), what to do if a dose is missed. Where medicines are kept.
5. Warning signs and what to do for this person: what is normal for them, and what is not (a fall, a fever, confusion, breathing trouble, chest pain, not eating or drinking); when to call the doctor, when to call 112.
6. Preferences and habits: food, music, how they like to be addressed, what calms them, what upsets them, faith or customs.
7. Practical things: keys, alarm, aids (walker, hearing aid, glasses), where documents and the health card are, money for shopping.
8. A shared log: date, time, meals, medicines given, mood, anything unusual, and who wrote it.

Output:
- The handover sheet on one or two pages, ready to print, with [gaps].
- The log table.

Rules:
- Never invent or change a medicine, a dose or a time: copy exactly what the person gives, and write [check with the doctor] where it is unclear.
- Never add medical advice beyond calling the doctor or 112.
- Write in the language the carer reads best; if it is not the person's language, offer a version in both.
- Keep it on paper or in the phone's encrypted archive: it holds health data.
