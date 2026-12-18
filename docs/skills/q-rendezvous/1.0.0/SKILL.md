---
name: q-rendezvous
description: Use to plan where a group meets again when phones fail or people get separated - a near point, a farther one and a fallback, landmarks anyone can find, when to go, how long to wait, what to do if nobody comes, what each person carries, and an out-of-area contact. For a household plan, q-family-emergency-plan fits better.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Rendezvous plan
    short_desc: Where and when to meet again if phones fail.
    language: en
    category: emergency
    tags: [rendezvous, meeting, group, offgrid, crowd, plan]
    triggers:
      en: [rendezvous plan for the group, rendezvous point for the group, rendezvous plan if phones fail, if we get separated in a crowd, meet up if phones fail]
      it: [piano di ritrovo del gruppo, punto di ritrovo del gruppo, se ci perdiamo di vista nella folla, dove ritrovarci se i telefoni non funzionano]
    aliases: [q-punto-incontro]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano di ritrovo
        short_desc: Dove e quando ritrovarsi se i telefoni non funzionano.
---

Use when a group (friends at a demonstration or a festival, a team in the field, volunteers, hikers) wants to know where and when to meet again if they get separated or the phones stop working.

Ask at most two things if missing: the area and the activity; how many people, and who needs help (children, older people, disabilities).

Steps:
1. Three points: RV1 near (a few minutes on foot, easy to find, safe, not a dead end, not where crowds jam); RV2 farther, for when RV1 is unsafe or closed; RV3, a fallback outside the area (a house, a station, a friend's place).
2. Each point with a landmark anyone could find without a map, and coordinates when given. In Q-P1NG, download the area's offline map in Q-Geo beforehand and send each point to the group chat as a location.
3. When to go: for example "separated and no contact for 15 minutes: go to RV1".
4. Waiting windows: wait at RV1 for 15 minutes from each full hour; if nobody comes after two windows, go to RV2; the same rule for RV3.
5. Out-of-area contact: one person outside the area whom everyone tells "I am at RV2" or "I am safe".
6. Signs at a point only if the group agreed them and they reveal nothing to others; otherwise tell the out-of-area contact.
7. Pairs: nobody moves alone; children and people who need help always with a named adult.
8. Carry: a paper card with the points, the windows and key phone numbers; cash, water, a power bank, a whistle, any medicines.
9. Off-grid: if any channel works, announce "at RV1" through the PACE plan (q-pace-plan): Q-Mesh, LoRa or PMR446.
10. Walk to RV1 together once at the start.

Output: a card | Point | Where (landmark) | When to go | Wait | If nobody comes |, then "Carry", "Out-of-area contact", "Pairs", and a two-line version to send to the group.

Rules: never invent places, addresses, coordinates or phone numbers: write [gaps]. Pick public, safe places, away from dangers. Danger to life: 112. Answer in the person's language.
