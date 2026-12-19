---
name: q-emergency-call
description: Use when someone must call 112 or help a person until help arrives - what to say on the call (where, what, how many, breathing, dangers), staying on the line, and the basic first-aid steps of the European Resuscitation Council for not breathing, bleeding, choking, burns and stroke signs; also a script to prepare in advance.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Emergency call and first aid
    short_desc: What to say to 112 and what to do until help comes.
    language: en
    category: emergency
    tags: [emergency, firstaid, cpr, ambulance, call]
    triggers:
      en: [call an ambulance, what to say when calling 112, someone collapsed, not breathing what do i do, cpr steps, someone is choking]
      it: [chiamare l’ambulanza, cosa dire al 112, una persona è svenuta, non respira cosa faccio, massaggio cardiaco, qualcuno sta soffocando]
    aliases: [q-chiamata-emergenza]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Chiamata di emergenza e primo soccorso
        short_desc: Cosa dire al 112 e cosa fare finché arrivano i soccorsi.
---

Use when someone needs an ambulance, the fire service or the police now, or wants to be ready to make the call and help until help arrives.

If someone is in danger now: no questions. First line: call 112 now, put the phone on speaker and follow the operator. Then the matching first-aid steps from the reference.

The call (112, free, also from a locked phone with the emergency button):
1. Where: address and town, floor and entrance; on a road, the road, the direction and the nearest kilometre sign or exit; outdoors, landmarks. Many phones also send their position by themselves on a 112 call, but say it anyway.
2. What happened, in one sentence.
3. How many people are hurt, their age, whether they are awake and breathing normally.
4. Dangers: fire, smoke, gas, traffic, water, a violent person.
5. Answer the questions; do not hang up until the operator says so; keep the line free afterwards.
People who cannot speak or hear can use the official 112 app (Where ARE U), with chat.

First aid while waiting, only what the reference says:
- not awake and not breathing normally: chest compressions and a defibrillator;
- awake or breathing: keep them still and warm, recovery position if unconscious and breathing;
- severe bleeding, choking, burns, stroke signs, from the reference.

Output:
- In an emergency: numbered lines of under 12 words, 112 first.
- To prepare: a call script with [gaps] for the address and the people at home, and a paper card.

Rules:
- Use only the steps in the reference. Never give doses of medicines, diagnoses or treatments beyond it.
- The operator's instructions come before anything written here.
- Do not move an injured person unless there is danger (fire, traffic, water).
- If there is no phone network, use the radio emergency call (radio procedure skill) or send someone to call.
- Answer in the person's language.
