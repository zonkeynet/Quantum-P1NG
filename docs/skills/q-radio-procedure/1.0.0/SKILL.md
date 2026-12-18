---
name: q-radio-procedure
description: Use for voice radio procedure on PMR446, CB or amateur nets - the ITU phonetic alphabet, procedure words, how to make a call, a short emergency message (who, where, what, how many, what is needed) read back to confirm, and the Italian rules on who may transmit with which radio. Not for logging receptions.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Radio voice procedure
    short_desc: Phonetic alphabet, prowords and an emergency call.
    language: en
    category: radio
    tags: [radio, pmr, procedure, emergency, alphabet]
    triggers:
      en: [radio procedure, voice procedure, phonetic alphabet, spelling alphabet, nato alphabet, prowords, procedure words, radio emergency call, mayday call, pmr446, pmr 446, cb radio rules]
      it: [procedura radio, alfabeto fonetico, alfabeto nato, chiamata di emergenza via radio, parole di procedura, regole pmr, regole radio cb, radio banda cittadina, patente da radioamatore, licenza da radioamatore]
    aliases: [q-procedura-radio]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Procedura radio in fonia
        short_desc: Alfabeto fonetico, parole di procedura e chiamata di emergenza.
---

Use when the person asks how to talk on a two-way radio (PMR446 walkie-talkies, CB, amateur radio), how to spell names over the air, how to pass an emergency message by radio, or which radios they may use in Italy.

Ask at most two things if missing: which radio (PMR446, CB, amateur, other) and, for amateur bands, whether they hold a licence; the situation (practice, a group outing, an emergency).

Steps:
1. Before talking: listen first; use the channel agreed with the group; think the message through; press the button, wait a second, speak slowly at a normal voice, then release.
2. Calling: the station you call, then "this is" and your name or call sign; twice each if the signal is weak. Example: "Base, this is Marco, over."
3. Spell names, places and codes with the phonetic alphabet (reference); say numbers digit by digit.
4. Procedure words (reference): over, out, roger, say again, I spell, wait, correction, read back.
5. Emergency message, short and in this order: who you are; where (address, landmark or coordinates read digit by digit); what happened; how many people and their state; what is needed. Ask the receiver to read it back, correct anything wrong, and say the time.
6. Danger to life: if any phone works, call 112 first; do not count on someone hearing the radio. On air, a distress call starts with MAYDAY said three times; PAN PAN three times is urgent but not life-threatening.
7. Give way: when someone sends an emergency, stop transmitting and keep the channel free unless you can help.
8. Before buying, modifying or using a radio, check the rules in the reference.

Output: what was asked, ready to use: a script to say aloud, the spelled text, or the emergency message in its five parts, short enough to read in about 30 seconds.

Rules: do not invent call signs, frequencies, channel plans or legal limits: use the reference, otherwise tell the person to ask the Ministry's regional office (Ispettorato territoriale). Never suggest raising power, changing antennas or transmitting where the person is not authorised. For logging what was heard, this is the wrong skill. Not legal advice.
