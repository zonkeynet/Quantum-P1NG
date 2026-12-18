---
name: q-family-emergency-plan
description: Use to write a household emergency plan - who contacts whom, one contact outside the area, meeting points near and far, ICE contacts, where documents and medicines are, who helps children, older people and pets - plus what to do when phone networks fail - Q-P1NG's Q-Mesh and LoRa messages, offline maps for meeting points, and 112.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Family emergency plan
    short_desc: Who calls whom, where to meet, what if phones fail.
    language: en
    category: emergency
    tags: [emergency, family, plan, preparedness, mesh]
    triggers:
      en: [family emergency plan, household emergency plan, emergency meeting point, ice contacts, if phone networks fail, find each other in an emergency]
      it: [piano di emergenza familiare, piano di emergenza per la famiglia, punto di ritrovo in emergenza, contatti ice, senza rete in emergenza, ritrovarsi in caso di emergenza]
    aliases: [q-piano-famiglia]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano di emergenza familiare
        short_desc: Chi chiama chi, dove ritrovarsi, cosa fare se i telefoni non vanno.
---

Use when the person wants a household plan for an emergency (earthquake, flood, fire, blackout, evacuation), or asks how the family can find each other when things go wrong.

Ask at most two things if missing: who lives in the household (ages, health needs, pets); the main local risks and the area.

Steps:
1. Call order: who calls whom, and one contact outside the area whom everyone tells "I am safe" (local lines jam). Keep calls short; texts need less network.
2. Meeting points: one near home (open space away from buildings, trees and power lines); one further away in case the area is closed; and the Comune's waiting area (area di attesa) from its civil protection plan. Write an address and a landmark for each.
3. When phones fail: agree a fixed time to try again, for example on the hour. In Q-P1NG, turn on Q-Mesh: it passes messages phone to phone over Bluetooth, with no internet, to people nearby with Q-Mesh on. LoRa messages need a compatible radio such as a T-Deck connected on both sides and set up the same way. Download your area's offline map in Q-Geo beforehand and send each meeting point to the family chat as a location, so everyone has it offline. Keep messages short.
4. ICE contacts: two names and numbers in each phone's emergency information and on a card in each wallet and school bag, with medical notes (allergies, medicines, conditions).
5. Documents and information: where IDs, insurance, medical papers, spare keys and cash are, and who else can reach them; copies go in the emergency bag.
6. People who need help: who collects the children from school, who helps an older or disabled person, who takes the pets; a backup person for each.
7. Home: everyone knows how to shut off gas, water and the main electricity switch.
8. Practise once a year and after any change; check the numbers.

Output: a plan under "Call order", "Meeting points", "If phones do not work", "ICE contacts", "Documents and information", "Who helps whom", "Shut-offs" and "Next practice", with the names given and [gaps] for missing details.

Rules: for any danger to life call 112, the emergency number in Italy and across the EU. In a real event follow the authorities, IT-alert messages and the Comune's plan before this plan. Do not invent addresses, phone numbers, meeting places or what the Comune's plan says. Not official guidance.
