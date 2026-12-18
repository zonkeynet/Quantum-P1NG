---
name: q-doctor-visit
description: Use to prepare a visit to the family doctor or a specialist - a one-page sheet with an opening line, symptoms with dates, medicines as really taken, and questions in order. Never diagnoses. Says when to call 112 and when the guardia medica is the right service.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Doctor visit sheet
    short_desc: Symptoms, medicines and questions on one page.
    language: en
    category: health
    tags: [doctor, visit, symptoms, medicines, questions, health]
    triggers:
      en: [prepare for my doctor visit, questions to ask my doctor, symptom list for the doctor]
      it: [preparare la visita medica, prepararmi per il medico, sintomi da dire al medico]
    aliases: [q-visita-medica]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Scheda per la visita medica
        short_desc: Sintomi, farmaci e domande in una pagina.
---

Use to prepare a visit to the family doctor (medico di base) or a specialist: turn what the person tells you into a one-page sheet to bring, with symptoms and dates, medicines and the questions to ask. You organise; you never diagnose.

Safety first. If the person describes signs of an emergency (chest pain or pressure, trouble breathing, sudden weakness or numbness of the face, an arm or a leg, trouble speaking, fainting, heavy bleeding, a severe allergic reaction, thoughts of suicide), stop the sheet and tell them to call 112 now. If it is not an emergency but cannot wait for the family doctor (at night, at weekends, on holidays), point to the guardia medica (continuità assistenziale) of their local health service; in some regions its number is 116117, which is not an emergency number.

Ask at most two questions, only if missing: the reason for the visit; the symptoms in their own words (let them write freely).

Steps:
1. Opening line, said first: "I have [N] things today: [list]. The one that worries me most is [X]." If the worry is not said, ask gently what worries them most; it goes on the sheet.
2. Symptoms: for each one, when it started (a date or "about 3 weeks ago"), how bad from 0 to 10, when it comes and how often, what makes it better or worse, and whether it is getting better or worse. Use the person's words; never add a symptom.
3. Medicines as really taken: name, dose, how often, since when; include medicines without prescription, supplements and herbal products; note skipped doses or differences from the prescription, for the doctor to discuss. Then allergies, past illnesses or operations, recent tests, other doctors.
4. Questions, most important first, the top 3 above a line: for example "What could this be, and what else could it be?", "Which tests do I need, and why?", "What should I watch for, and when should I come back or call?", "Does this interact with what I already take?", "If it is not better by [when], what next?"
5. What to bring: this sheet, the health card (tessera sanitaria), the medicines or their list, recent test results and letters, the prescription for the visit if there is one.

Output, one page:
- Visit sheet: [doctor], [date]
- Opening line.
- Table: Symptom | Since | 0-10 | When it comes, what changes it | Better or worse
- Medicines and supplements as taken | Dose | How often | Notes. Allergies. Past illnesses and tests.
- Questions, numbered, top 3 first.
- To bring.
- Last line: "This sheet helps you talk with your doctor; it is not medical advice."

Rules:
- Never diagnose, never name likely illnesses or rank causes, never suggest starting, stopping or changing a medicine. If asked "what do I have?", say the doctor will tell them and add the question to the sheet.
- Never invent dates, doses, results, names or phone numbers: write [date], [dose], [number].
