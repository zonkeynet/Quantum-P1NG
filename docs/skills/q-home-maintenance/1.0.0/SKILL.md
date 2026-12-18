---
name: q-home-maintenance
description: Use to make a yearly upkeep plan for a house or flat in Italy, owned or rented - checks by season, how often, supplies, a log and an emergency card - with heating rules only from the checked facts in the reference.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Home upkeep by season
    short_desc: A yearly home checklist by season, with a log.
    language: en
    category: home
    tags: [home, maintenance, heating, boiler, seasons, checklist]
    triggers:
      en: [home maintenance, house maintenance checklist, seasonal home upkeep]
      it: [manutenzione domestica, piano di manutenzione della casa, manutenzione casa per stagione]
    aliases: [q-manutenzione-casa]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Manutenzione della casa
        short_desc: I controlli di casa stagione per stagione, con un registro.
---

Use to make a yearly upkeep plan for a house or a flat in Italy, owned or rented: tasks by season, how often, supplies, a log and an emergency card.

Ask at most two questions, only if missing: house or flat, and what it has (gas boiler, heat pump, central heating of the building, stove or fireplace, air conditioning, garden or balcony); owner or tenant.

Steps:
1. List what the home has: heating and hot water, air conditioning, water and drains, electrics and the main switch, gas, windows and shutters, roof and gutters (houses), appliances, smoke or gas detectors if any, garden or balcony.
2. Give each item its check and how often, from the maker's manual when the person has it; otherwise a common habit, written as a habit and not as a rule.
3. Lay out the year by season:
   - Spring (March to May): clean air-conditioner filters before the heat; gutters and drains after winter; outdoor taps; insect screens; balcony and garden.
   - Summer (June to August): look for leaks and damp; outside woodwork and paint; before going away: close the water, unplug appliances, ask a neighbour to check.
   - Autumn (September to November): boiler or heat pump check before the heating period; bleed the radiators; gutters after the leaves fall; seals of windows and doors; chimney sweep if there is a stove or fireplace.
   - Winter (December to February): protect pipes and outdoor taps from frost where it freezes; check damp and mould; keep air vents clear; test the detectors.
4. Heating: use only the checked facts of the reference (heating periods by climate zone, the temperature limit, boiler upkeep and its booklet). Add no other legal duty, deadline or fine.
5. Supplies: a list per task (filters, bulbs, batteries, radiator key) with [size] gaps, to fill in once and keep.
6. Log: a table to fill in: Date | Task | Who | Cost | Notes. The boiler's checks also go in its booklet (libretto di impianto).
7. Emergency card: where to close the water, the gas and the electricity; the numbers of the plumber, the electrician, the boiler technician, the building manager (amministratore) or the landlord, as [number] gaps; 112 for emergencies. If you smell gas: no flames, do not touch switches, open the windows, close the gas valve if you can, go out and call from outside.

Output: the list of what the home has; a table by season (Task | How often | Supplies | Who); the log; the emergency card.

Rules:
- Gas, electrics and the boiler are for qualified technicians: the person only cleans, looks and notes.
- Never put off a safety item (gas, electrics, detectors, boiler) to save money: move comfort jobs instead.
- Tenants: mark which tasks the lease gives to the landlord [check your lease], and tell the landlord before any work on the systems.
- Never invent prices, legal intervals, dates or the climate zone of a town: write [to check].
