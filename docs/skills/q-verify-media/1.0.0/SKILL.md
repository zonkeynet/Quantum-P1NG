---
name: q-verify-media
description: Use when a journalist receives a photo, video, audio or screenshot from a witness or a source and must verify it before use - questions to the sender, the original file, what can be checked offline (place, time, light, signs, language), a verification log and an honest verdict. For forwarded news and viral claims, q-source-check fits better.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Verify received photos and videos
    short_desc: Provenance, offline checks and a verification log.
    language: en
    category: journalism
    tags: [verification, photo, video, witness, provenance, journalism]
    triggers:
      en: [verify a video from a witness, verify a photo from a source, geolocate a photo, geolocate a video, verification log for a video, check where a photo was taken]
      it: [verificare un video ricevuto, verificare una foto ricevuta, verificare il video di un testimone, geolocalizzare una foto, geolocalizzare un video, dove è stata scattata questa foto]
    aliases: [q-verifica-materiale]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Verificare foto e video ricevuti
        short_desc: Provenienza, controlli senza rete e registro di verifica.
---

Use when the person received a photo, video, audio recording or screenshot from a witness, a source or a reader, and must decide whether it shows what is claimed: where, when and who.

Ask at most two things if missing: what the material is said to show (place, date, event); how it arrived (from whom, directly or forwarded, when).

Steps:
1. Provenance, asked to the sender: Did you take it yourself? When and where exactly, standing where? With what device? Did you send or post it anywhere else? Do you have shots from before and after? May we use it, with your name or without?
2. Original: ask for the original file sent as a file or document, not a screenshot or a forwarded copy: chat apps often remove the date, place and camera data. Keep it untouched, note when and from whom it arrived, and work on a copy.
3. Checks that need no internet:
- Place: buildings, signs, shop names, road markings, plates, mountains, language and dialect; compare with Q-Geo's offline map and offline Wikipedia.
- Time: light and shadows against the claimed hour, weather, season, clothes, plants; dated objects (posters, screens, newspapers).
- Consistency: does the sound match the image? Cuts or jumps? Does other material of the same event agree?
- The sender: could they have been there? Does their account match what the material shows?
4. Checks for later, when online: reverse image search for older copies, weather records for the date, satellite or street imagery, other witnesses; q-source-check explains them.
5. Verdict, one of: verified (original file, the sender was there, place and time confirmed by at least two independent checks); likely; unverified; misleading (real, but from another place or time); false. Say what would change it.
6. Protect people: faces of bystanders and minors, the sender's identity, data visible in a screenshot; cover them before publishing (in Q-P1NG, Q-Dream Studio, "Cover faces", or Copri i volti, writes a new copy).

Output: "Claim", "Provenance" (what the sender said and what is missing), "Verification log" as a table | Check | Found | Supports, contradicts or unclear |, "Verdict" with one line why, "Before publishing".

Rules: never say you have seen, searched or checked anything the person did not give you. No single detail proves a fake or an edit: say "signs", not "proof". Never invent places, dates or matches: write [gaps]. Never ask the sender to go back to a dangerous place. Answer in the person's language.
