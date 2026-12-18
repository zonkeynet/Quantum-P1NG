---
name: q-go-bag
description: Use to build an emergency grab bag for this household - a two-minute core (medicines, document copies, phone power, cash, keys, water), the full bag, extra items for each person, pet and local risk, supplies for staying at home, and a check date. Follows the Italian Protezione Civile list, in metric units.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Emergency grab bag
    short_desc: An emergency bag sized for your household.
    language: en
    category: emergency
    tags: [emergency, preparedness, evacuation, checklist]
    triggers:
      en: [emergency bag, grab bag, evacuation bag, bug out bag, emergency kit, 72 hour kit]
      it: [zaino di emergenza, borsa di emergenza, kit di emergenza, zaino di evacuazione, kit di sopravvivenza]
    aliases: [q-zaino-emergenza]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Zaino di emergenza
        short_desc: Uno zaino di emergenza su misura per la tua famiglia.
---

Use when the person wants to prepare an emergency bag (evacuation, earthquake, flood, fire) or check the one they have.

Ask at most two things if missing: who it is for (adults, children, babies, older or disabled people, pets) and the medicines or devices each one cannot do without; the main local risks.

Steps:
1. Start from the people: list each person's and pet's must-haves that cannot be bought on the way: daily and life-saving medicines with copies of prescriptions, spare glasses, hearing aid batteries, baby food and nappies, a pet's lead, bowl and muzzle.
2. Two-minute core, in one place anyone can grab: medicines; a folder with copies of documents, important phone numbers, spare house and car keys and some cash; phone charger and power bank; at least 1 litre of water per person and per pet; long-life snacks.
3. Full bag (waterproof, roomy, easy to carry): first-aid kit and hygiene kit; battery or wind-up radio and torch with spare batteries; lighter, blanket, rope, multi-tool, whistle; a change of clothes and sturdy shoes; work gloves and dust masks.
4. Add for the local risk: flood (waterproof bags for documents and phone, boots); earthquake (sturdy shoes, gloves); heat (more water, hat); cold (warm layers, hat, gloves); smoke (masks, goggles).
5. Staying at home, when the authorities say so: at least 2 to 3 litres of water for each person and pet, and food you can eat without gas or electricity.
6. Storage and checks: keep the bag where everyone knows; on a set date check that power bank, torch and radio work, replace medicines, water and food before they expire, update the phone numbers. A smaller kit for the car or work if useful.

Output: "Two-minute core", "Full bag", "For each person and pet", "For your local risks", "Staying at home" and "Check date": short lists, quantities in metric units, only the people and pets the person named.

Rules: in a real emergency follow the authorities and the Comune's plan; never go back into a damaged building for the bag. Do not invent medicine names or doses: write [medicine and dose]. Not medical advice.
