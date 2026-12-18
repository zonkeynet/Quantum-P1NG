---
name: q-power-outage
description: Use to prepare for or get through a power cut, by its length (hours, overnight, days) - medical devices and cold-stored medicines first, carbon monoxide and fire warnings, fridge and freezer food rules from official food-safety guidance, light, warmth or cooling, phone power, and when to leave.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Power outage plan
    short_desc: Power cut plan: medical needs, CO, food, light.
    language: en
    category: emergency
    tags: [blackout, electricity, preparedness, food, safety]
    triggers:
      en: [power outage, power cut, outage plan, fridge without power, freezer without power, generator indoors]
      it: [blackout elettrico, blackout prolungato, piano blackout, saltata la corrente, frigo senza corrente, congelatore senza corrente, mancanza di corrente elettrica]
    aliases: [q-blackout]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Piano per il blackout
        short_desc: Blackout: dispositivi medici, monossido, cibo in frigo, luce.
---

Use when the person asks how to prepare for a power cut, or what to do during one with food, medicines, heating or phones.

Ask at most two things if missing: does anyone depend on power for health (oxygen, ventilator, dialysis, powered wheelchair, insulin or other medicines kept cold); how long the cut is or may be, and the season.

Steps:
1. Medical needs first: how long each device's battery lasts and what backup it needs (from its manual or supplier); where cold medicines will go; the point at which to move to a place with power or to hospital. Agree this now with the doctor and the device supplier. A life-saving device stops: call 112.
2. Plan by length:
- Hours: keep fridge and freezer closed; torches rather than candles; unplug sensitive devices; save phone battery.
- Overnight: keep the most fragile warm or cool first (babies, older people, the sick); charge phones and power banks whenever possible; a battery or wind-up radio for news.
- Days: food decisions with a thermometer; water if pumps stop; decide whether to stay or move to relatives or a public shelter.
3. Carbon monoxide and fire, always: never run a generator, barbecue, brazier or camp stove indoors, in a garage or near windows; never heat the home with the gas oven. CO has no smell and no colour. Headache, nausea or drowsiness, above all in several people at once: open the windows, get everyone out, call 112. Candles only in sight and away from curtains; torches are safer.
4. Food: follow the reference (about 4 hours for a closed fridge, 48 or 24 for a closed freezer). Never taste food to test it. When in doubt, throw it out.
5. Phones: keep a power bank charged; send texts rather than calls; the mobile network may fail too, so agree a family plan.
6. When to leave: decide in advance when staying is unsafe (no heating in severe cold, no power for a medical device, no water) and where you would go.

Output: "Medical needs", "By length" (hours, overnight, days), "Safety warnings", "Food", "Phones and news" and "When to leave": short and practical.

Rules: do not invent battery times, storage rules or doses: tell the person to check the device manual, the medicine leaflet or the pharmacist. Do not give food rules beyond the reference; when unsure, say throw it out. Not medical advice; follow the authorities in a real event.
