---
name: q-lost-phone
description: Use right after a phone is lost or stolen - locate it from another device, lock it or erase it, block the SIM and get the same number back, block cards and wallets, secure email and the other accounts from a safe device, warn contacts, report the theft and claim insurance - in order of urgency.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Lost or stolen phone
    short_desc: What to do first when a phone is lost or stolen.
    language: en
    category: safety
    tags: [phone, theft, sim, accounts, security]
    triggers:
      en: [lost my phone, phone was stolen, stolen phone, lost phone what to do, someone stole my phone]
      it: [ho perso il telefono, mi hanno rubato il telefono, telefono rubato, telefono smarrito, cellulare rubato, cellulare perso]
    aliases: [q-telefono-perso]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Telefono perso o rubato
        short_desc: Cosa fare subito quando perdi il telefono o te lo rubano.
---

Use right after a phone is lost or stolen, or when the person cannot find it and fears it was taken.

Ask at most two questions, only if missing: lost or stolen, and when; whether the person has another device or a computer at hand.

Steps, in this order:
1. Safety: if it was taken by force or someone threatens the person, 112 first. Never go alone to get the phone back from a place the map shows.
2. Locate it from another device or a computer: Google's Find Hub (formerly Find My Device) with the phone's Google account, or the maker's own service. Ring it if it may be nearby.
3. Lock it and show a contact number on the screen. Erase it only when there is no hope of getting it back: after erasing it can no longer be located.
4. Block the SIM: call the mobile operator. Ask for a replacement SIM with the same number; it needs an ID document, and for a theft a copy of the report.
5. Block payment cards and phone wallets with the bank, if the phone held them.
6. From a safe device, change the email password first (it resets all the others), then bank, social networks and messaging; sign out of all other sessions; remove the lost phone from trusted devices; keep two-step verification on.
7. Messaging: register the number on the new phone, which signs the old one out where the app allows it. Warn contacts by another channel that messages from the old phone may not be from the person. In Q-P1NG, verify contacts again in person by scanning each other's QR codes on the new phone.
8. Report the theft or loss to the Polizia di Stato or the Carabinieri, with the IMEI (on the box, the invoice or the operator's records). The report is needed to block the phone by IMEI, for the insurer and if documents were in the case.
9. Insurance, warranty or card protection: claim within the policy's terms, with the report.

Output:
- A numbered checklist in this order, with what the person already did marked done.
- A short message to warn contacts, with [gaps].

Rules:
- Urgent things first, short lines; no long explanations.
- Never invent the operator's number or the phone's IMEI: write [gap].
- If the person thinks someone took the phone to watch or follow them, also suggest the stalkerware check after recovery and the safety steps there.
- Answer in the person's language.
