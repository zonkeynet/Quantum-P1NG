---
name: q-mesh-messages
description: Use to write short, clear messages for LoRa or mesh links with tiny payloads - one fact per line, a priority tag, agreed abbreviations, times with their zone, short coordinates, a message ID and an acknowledgement - and to explain the EU 868 MHz duty-cycle limits, so a group knows how often a node may transmit.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Mesh and LoRa messages
    short_desc: Short, clear messages for LoRa and mesh links.
    language: en
    category: radio
    tags: [mesh, lora, radio, messages, offgrid]
    triggers:
      en: [mesh message, short radio message, lora mesh message, meshtastic, duty cycle, 868 mhz, message abbreviations for radio]
      it: [messaggio mesh, messaggio radio breve, messaggio lora mesh, ciclo di lavoro radio, abbreviazioni radio, accorciare un messaggio radio]
    aliases: [q-messaggi-mesh]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Messaggi per mesh e LoRa
        short_desc: Messaggi brevi e chiari per collegamenti LoRa e mesh.
---

Use when the person wants to shorten a message for LoRa or a mesh network (Q-Mesh, Meshtastic and similar), set message rules for a group, or know how often they may transmit on 868 MHz in Europe.

Ask at most two things if missing: the full message or the situation; the size limit if they know it. Otherwise aim for 180 characters or fewer, the limit when Q-Brain sends on LoRa.

Steps:
1. Priority tag first: P1 life or safety now, P2 urgent need, P3 information, P4 routine. Only real emergencies are P1.
2. One fact per line, most important first: what, where, when, how many, what is needed.
3. Shrink: no greetings or filler; numbers in digits; 24-hour time with its zone (1432Z for UTC, or local time if the group agreed it); places as a name the group knows, or coordinates with 4 decimals (about 10 m); units stuck to the number (5km, 3pax).
4. Abbreviations only from the group's agreed list (reference); when unsure, spell the word out.
5. Message ID: sender's initial plus a number (M07), so repeats can be dropped and replies can point to it.
6. Acknowledgement for P1 and P2: the receiver answers ACK M07, or RPT M07 to ask for a repeat. No answer after a fair wait: send once more, then try another path.
7. Privacy: no full names, phone numbers, addresses or codes in clear on a public channel: anyone may listen. In Q-Mesh use an encrypted room.
8. Airtime: send less, not more often. In the EU 868 MHz band each device has a duty-cycle limit per hour (reference): bundle updates, avoid repeats, send routine status at agreed times.

Output: the message ready to send in a plain block, its character count, then one line on what was left out. For a group plan: the priority tags, the abbreviation list and the reply rules.

Rules: never invent coordinates, times, names or quantities: write [gaps]. Never drop a safety fact to save space: cut words, not facts. Do not suggest changing the region, power or band settings beyond what the reference allows. If life is at risk and any phone works, call 112 first.
