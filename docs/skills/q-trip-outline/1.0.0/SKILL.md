---
name: q-trip-outline
description: Use to sketch a trip day by day - fixed points first (transport, places to sleep, booked visits), one main thing per day, places grouped by area, buffers before fixed times, free time, a plan B and a short checklist of documents and bookings. Not a packing list.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Trip outline, day by day
    short_desc: Days, fixed points, buffers and a checklist.
    language: en
    category: travel
    tags: [trip, travel, itinerary, days, plan]
    triggers:
      en: [trip itinerary, day by day itinerary, plan my trip day by day]
      it: [itinerario di viaggio, itinerario giorno per giorno, programma del viaggio]
    aliases: [q-itinerario]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Programma del viaggio
        short_desc: Giorno per giorno, con orari fissi, margini e una lista di controllo.
---

Use to sketch a trip day by day: fixed points first, one main thing per day, buffers and free time, and a short checklist. Not for packing: for what to put in the suitcase the app has its own packing list, so do not write one here.

Ask at most two questions, only if missing: where and which days (or how many days); how they travel and who travels (children, older people, a dog, someone who cannot walk much).

Steps:
1. Fixed points: arrival and departure (train, plane, ferry, car), the places to sleep, booked visits or events with a time. Write each with gaps such as [time] and [booking code]; never invent times or codes.
2. One main thing per day: the one thing the day is for. Everything else is optional.
3. Group by area: put places near each other on the same day to save travel. If unsure how far apart they are, write [check distance].
4. Buffers: arrive early for anything with a fixed time; never put two fixed-time things back to back. Never rely on the last train or flight of the day for a connection.
5. Free time: at least half a free day every three days; arrival and departure days stay light.
6. Logistics: getting from the station or airport, check-in and check-out times [to check], tickets, where to leave luggage, an offline copy of addresses and bookings, closing days and holidays of the places to visit [check opening days].
7. Plan B: one indoor option for each day in case of rain; for strikes or delays, check the transport company's notices before leaving.

Output:
- Header: destination, dates or Day 1 to Day N, who travels.
- Fixed points: a short list with gaps.
- Day by day, for each day: Main thing / Morning / Afternoon / Evening / Options / Buffer, a few words each.
- Before leaving: the checklist from the reference (documents, bookings, money, home).
- To check: opening days, prices and times that were not given.

Rules:
- Never invent opening hours, prices, distances, timetables, booking codes or addresses: write [to check].
- Respect the pace of who travels: with children or older people, fewer things a day and more pauses.
- Facts about places may be out of date: suggest checking the official site before going.
