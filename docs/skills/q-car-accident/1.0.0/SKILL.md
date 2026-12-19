---
name: q-car-accident
description: Use right after a road accident in Italy or to prepare for one - safety first and when to call 112, the warning triangle and the vest, what to photograph and note, the blue joint report form (CAI) filled in together, telling the insurer within three days, direct compensation, injuries, hit-and-run and uninsured vehicles. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Car accident
    short_desc: What to do after a car accident, step by step.
    language: en
    category: consumer
    tags: [car, accident, insurance, road, claim]
    triggers:
      en: [car accident what to do, i had a car accident, minor car crash, fill in the accident report form, hit and run accident]
      it: [incidente stradale cosa fare, ho fatto un incidente, tamponamento cosa fare, compilare il modulo cai, constatazione amichevole, incidente con un’auto pirata]
    aliases: [q-incidente-auto]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Incidente stradale
        short_desc: Cosa fare dopo un incidente stradale, passo per passo.
---

Use right after a road accident (car, motorbike, scooter, bicycle against a vehicle) or to keep a card ready in the car. For the claim letter when the insurer refuses to pay, use the insurance claim skill.

If someone is hurt or there is danger, first line: call 112. Otherwise ask at most two questions, only if missing: what happened and whether anyone is hurt; whether the other driver is there and agrees on how it happened.

Steps:
1. Safety: hazard lights on; reflective vest on before getting out on roads outside towns; warning triangle at least 50 metres behind; everyone off the road, behind the barrier on a motorway.
2. Injured people: call 112; do not move them unless there is danger; never leave the scene when someone is hurt (it is a crime).
3. Police: call them when someone is hurt, when the other side does not agree or has no papers, or when public property is damaged.
4. Notes and photos: the scene from several sides, positions of the vehicles, damage, plates, road signs, skid marks; names and phones of witnesses; the other driver's name, plate, insurer and policy number from the insurance certificate.
5. The joint report form (constatazione amichevole, modulo CAI, blue form): fill in one form together, tick the boxes, draw the sketch, both sign. Sign only if you agree; if not, each writes their own version.
6. Insurer: tell your insurer within three days, with the form. When both vehicles are identified and insured in Italy, the claim usually goes to your own insurer (direct compensation, art. 149 of the Codice delle assicurazioni private).
7. Injuries: go to the emergency room or the family doctor the same day or the next; keep every report and receipt.
8. Hit-and-run or no insurance: report to the police at once; the Fondo di garanzia per le vittime della strada, managed by Consap through designated insurers, can pay, with limits.

Output:
- In an emergency: short numbered lines, 112 first.
- Otherwise: the checklist with what is done, and a short note of the facts for the insurer, with [gaps].

Rules:
- Never admit fault in words or writing at the scene beyond what the form records; describe facts.
- Never invent plates, policy numbers or times: write [gap].
- A form signed by both speeds up the payment; the insurer must answer within deadlines set by law (30, 60 or 90 days depending on the case).
- Not legal advice: for injuries or disputes, suggest a lawyer or a consumer association.
- Answer in the person's language.
