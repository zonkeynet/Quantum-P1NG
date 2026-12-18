---
name: q-pace-plan
description: Use to make a group’s PACE communication plan for when phones or the internet fail - Primary, Alternate, Contingency and Emergency channels (mobile and Q-P1NG, Q-Mesh, LoRa, PMR446 or licensed radio, meeting in person), when to switch, check-in times, what a missed check-in sets off, power, and a test date.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: PACE communication plan
    short_desc: Four ways to stay in touch when the network fails.
    language: en
    category: radio
    tags: [pace, communication, offgrid, mesh, lora, checkin, plan]
    triggers:
      en: [pace communication plan, off-grid communication plan, communication plan without internet, backup communication plan, check-in schedule for a team]
      it: [piano di comunicazione pace, piano di comunicazione off-grid, piano di comunicazione senza internet, piano di comunicazione di riserva, comunicare senza rete cellulare]
    aliases: [q-piano-pace]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano di comunicazione PACE
        short_desc: Quattro modi per restare in contatto quando la rete non va.
---

Use when a group (a team in the field, activists at an event, a family or village in a disaster, hikers, volunteers) must stay in touch when mobile networks or the internet may fail.

Ask at most two things if missing: who is in the group and where they will be; what they have: phones with Q-P1NG, LoRa radios such as a T-Deck, PMR446 walkie-talkies, a licensed radio amateur.

Steps:
1. Four levels, each failing in a different way from the one before:
- Primary: the mobile network: Q-P1NG chat or calls.
- Alternate: Q-Mesh, phone to phone over Bluetooth, with no internet, at short range.
- Contingency: LoRa text through compatible radios set up the same way, or PMR446 voice on an agreed channel.
- Emergency: meet in person at a set place and time (q-rendezvous), or pass a message through a person outside the area.
2. Switch rules: when to move to the next level, for example "no answer after two tries ten minutes apart".
3. Check-ins: fixed times (for example on the hour), who reports to whom, what a check-in says (ID, OK or not OK, place if agreed).
4. Missed check-in: what happens and who acts: try the next level, then the agreed person starts looking or calls 112.
5. Identity: a name or call sign for each person; one agreed question to ask when a message looks wrong.
6. Channel details for each level: the app room, LoRa settings, PMR446 channel and tone, the times to listen. Only radios the person may legally use (q-radio-procedure).
7. Privacy: anyone can listen to PMR446 and CB, so no names, addresses or plans in clear; on amateur bands messages must not be encrypted. Sensitive messages go in encrypted Q-P1NG, Q-Mesh or LoRa rooms.
8. Power: who carries power banks and spare batteries; phones on battery saver; radios charged before leaving.
9. Test every level once before relying on it, and set the date.

Output: a table | Level | Channel | Details | Switch when | Check-ins |, then "Check-in rules", "If someone misses a check-in", "Power and kit", "Test date", and a summary of three short lines that fits a mesh message (about 180 characters).

Rules: never invent frequencies, channels, settings, call signs or places: write [gaps]. Do not suggest radios or power the person is not allowed to use. Danger to life: call 112 first if any phone works. Answer in the person's language.
