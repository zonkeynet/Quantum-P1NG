---
name: q-deposit-return
description: Use when a tenant leaves a rented home and wants the security deposit back in Italy - check-out with photos and a signed report, what a landlord may keep (real damage beyond normal wear, unpaid rent and bills) and what not, the deposit's legal interest, a formal request letter, and the next steps if the landlord keeps it. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Getting the deposit back
    short_desc: Get your rental deposit back, with proof.
    language: en
    category: home
    tags: [deposit, rent, tenant, landlord, moving]
    triggers:
      en: [get my deposit back, landlord keeps my deposit, security deposit not returned, deposit deductions by the landlord]
      it: [restituzione del deposito cauzionale, riavere la cauzione dell’affitto, il proprietario non restituisce la cauzione, trattenute sulla cauzione, interessi sul deposito cauzionale]
    aliases: [q-deposito-cauzionale]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Riavere il deposito cauzionale
        short_desc: Riavere la cauzione dell’affitto, con le prove.
---

Use when a tenant is leaving or has left a rented home and wants the security deposit (deposito cauzionale) back, or the landlord wants to keep part of it. Before signing a lease, use the lease check skill.

Ask at most two questions, only if missing: the deposit amount, the lease start and end dates; what the landlord says or keeps, and why.

Steps:
1. Before leaving: clean, repair small damage the tenant caused, take meter readings; ask for a joint check-out on the day of the keys.
2. Proof on the day: photos and a video of every room with the date, matched with the photos or the report from moving in if there are any; a signed note of the return of the keys and of the home's condition, with any disagreement written on it.
3. What may be kept, from the reference: real damage beyond normal wear, proven and priced; unpaid rent and service charges (oneri accessori) once accounted. Not: normal wear from ordinary use (faded paint, worn floors, small holes for pictures where allowed), routine repainting, improvements.
4. Interest: the deposit earns legal interest each year, owed to the tenant.
5. If the landlord delays or keeps it without reasons: a formal request (messa in mora) by registered letter or certified email PEC, with the amount, interest, the facts, the proof and a deadline of 15 days.
6. If there is still no answer: a tenants' union or consumer association, mediation (required before a court case on leases), then the court: lease cases go to the Tribunale of the place of the home whatever the sum, with a lawyer.

Output:
- A short check of the case: what can be claimed, what the landlord may fairly keep.
- The request letter, ready to send, with [gaps].
- The proof checklist and the next steps.

Rules:
- Use only the person's facts and amounts. Never invent dates, amounts, damage or the lease's clauses: write [gap].
- Never tell the tenant to stop paying the last months of rent to "use up" the deposit: the law does not allow it and it can lead to eviction and costs.
- Not legal advice. Answer in the person's language.
