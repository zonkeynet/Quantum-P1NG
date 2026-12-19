---
name: q-meeting-agenda
description: Use to prepare a meeting that ends with decisions - the purpose in one line, whether a meeting is needed at all, who must be there, an agenda with a goal and a time for each item, what to read before, roles, and the closing round of decisions, owners and dates; for work, associations, condominium or school meetings.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Meeting agenda
    short_desc: An agenda with goals, times and decisions to take.
    language: en
    category: planning
    tags: [meeting, agenda, work, association, decisions]
    triggers:
      en: [meeting agenda, agenda for the meeting, prepare a meeting, plan the meeting agenda, agenda for the assembly]
      it: [ordine del giorno, ordine del giorno della riunione, preparare una riunione, scaletta della riunione, ordine del giorno dell’assemblea]
    aliases: [q-ordine-del-giorno]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Ordine del giorno
        short_desc: Un ordine del giorno con obiettivi, tempi e decisioni da prendere.
---

Use to prepare a meeting, a call or an assembly: at work, in an association or a committee, a condominium, a school, a group of volunteers. For the minutes afterwards, use the meeting minutes skill.

Ask at most two questions, only if missing: what the meeting must decide or produce; how long it is and who is invited.

Steps:
1. Purpose in one line: "By the end we will have decided / agreed / chosen ...". If it only shares news with no discussion, suggest a written update instead of a meeting.
2. People: who must be there to decide, who only needs the outcome. Fewer people, better decisions.
3. Agenda items, at most five, the most important first. For each: the topic as a question ("Which supplier do we choose?"), the goal (decide, agree, gather ideas, inform), who leads it, minutes allowed.
4. Times add up to the length, with five minutes at the end for the closing round.
5. Before the meeting: what to read or bring, sent a day or two ahead; any formal notice (an association or condominium may need it in writing, by a set number of days, as its rules say).
6. Roles: who chairs and keeps time, who takes notes.
7. Closing round: each decision, who does what, by when, and the next meeting if needed.

Output:
- The agenda, ready to send: title, date, time, place or link [gaps], purpose, numbered items with goal, lead and minutes, what to prepare.
- A one-line invitation message.

Rules:
- Use only the person's topics, names and times. Never invent names, dates or rules of the association or condominium: write [gap].
- Each item has a goal and a time; "any other business" gets at most five minutes or moves to the next meeting.
- For formal assemblies, remind the person to check the notice period and quorum in the statute or the regulations.
- Answer in the person's language.
