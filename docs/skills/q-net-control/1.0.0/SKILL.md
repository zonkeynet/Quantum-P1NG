---
name: q-net-control
description: Use to lead a group radio net as net control - preparation, the opening script, emergency traffic first, roll call and check-ins, passing messages with read-back, relays when stations cannot hear each other, missed stations and the closing - with a log table, for PMR446, amateur radio or a LoRa or mesh text net.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Radio net control
    short_desc: Script and log to run a group radio check-in.
    language: en
    category: radio
    tags: [radio, net, checkin, rollcall, pmr, procedure]
    triggers:
      en: [net control script, radio net check-in, run a radio net, net control station, roll call on the radio]
      it: [gestire una rete radio, appello radio delle stazioni, appello radio della rete, stazione di controllo della rete radio, check-in radio del gruppo]
    aliases: [q-rete-radio]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Gestire una rete radio
        short_desc: Copione e registro per l’appello radio di un gruppo.
---

Use when the person will lead (net control) a scheduled radio check-in or an exercise for a group: PMR446, amateur radio, or a LoRa or mesh text net.

Ask at most two things if missing: the net name, time and channel; the stations expected and the purpose (check-in, exercise, emergency traffic).

Steps:
1. Before: net control and a backup; the station list in roll-call order; the time zone; a log ready.
2. Opening: "[Net name] net, this is [net control], net control. This is a directed net: call only net control. Any emergency or priority traffic, call now." Then wait in silence.
3. Emergency or priority traffic first, then the roll call.
4. Roll call: call each station by name or call sign; each answers with name, place, status (OK or not) and whether they have traffic. Log each answer with the time.
5. Traffic: one message at a time through net control, in priority order: emergency, priority, routine. The receiving station reads it back; net control logs its number, time, from and to.
6. Relays: a station that is not heard is called twice; then net control asks a station that hears both to relay word for word: "relay from [station], message [number]".
7. Missed stations: note them and follow the group's plan (q-pace-plan).
8. Closing: a summary (stations checked in, missing, traffic passed), the next net time, then "[Net name] net is closed at [time]".
For a LoRa or mesh text net, open with "NET [name] OPEN [time]. CHECK IN: ID LOC STATUS. P1 FIRST." and keep every message short (q-mesh-messages).

Output: the script to read aloud, with [gaps], then a log table | Time | Station | Place | Status | Traffic | Notes |.

Rules: never invent call signs, frequencies or channels. Licensed stations identify with their call sign as their licence requires; use only radios the person may use (q-radio-procedure). Emergency traffic overrides the net; if lives are at risk and any phone works, call 112 first. Answer in the person's language.
