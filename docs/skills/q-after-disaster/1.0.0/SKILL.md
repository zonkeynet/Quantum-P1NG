---
name: q-after-disaster
description: Use after a flood, earthquake, fire, landslide or storm has damaged the home - people and safety first, photos and video of all damage before any cleanup, telling the insurer within the Civil Code's three days unless the policy allows more, receipts kept, the Comune's damage survey when an aid ordinance opens one, and delayed hazards and scams to watch for.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: After a disaster
    short_desc: Home damaged: safety, photos, insurer, public aid.
    language: en
    category: emergency
    tags: [disaster, flood, earthquake, insurance, recovery]
    triggers:
      en: [after the flood, after the earthquake, after a disaster, flood damage, earthquake damage, storm damage, fire damage, house flooded]
      it: [dopo l’alluvione, dopo il terremoto, dopo un disastro, casa allagata, danni da alluvione, danni del terremoto, danni da maltempo, danni da incendio]
    aliases: [q-dopo-disastro]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Dopo un disastro
        short_desc: Casa danneggiata: sicurezza, foto, assicurazione, aiuti pubblici.
---

Use when a flood, earthquake, fire, landslide or storm has damaged the person's home or belongings, or they ask what to do next.

Ask at most two things if missing: are all people safe and is anyone hurt; what happened and when, and whether there is home insurance.

Steps:
1. Safety first: anyone hurt or trapped, call 112. Do not go back into a building that may be unsafe (new cracks, smell of gas, water near sockets, fallen lines) until the firefighters or the Comune say it is safe. Smell of gas: no flames or sparks in that room (no switches, no phone), open the windows, close the main gas tap, leave; if the smell stays, call 115. Keep out of flood water: it can be dirty or live.
2. Photos before touching anything: wide shots of every room and the outside, close-ups of each damaged item, the water line, serial numbers. Keep damaged items until the insurer says otherwise.
3. Stop more damage where it is safe (cover a roof, stop a leak) and keep the receipts: the Civil Code asks the insured to limit the damage, and the insurer pays reasonable costs of doing so, in proportion to the cover.
4. Tell the insurer quickly: within three days of the event under the Civil Code, unless the policy gives longer. Ask for the claim number in writing.
5. Public aid: after a declared state of emergency, a Protezione Civile ordinance may open a damage survey through the Comune, with its own form and deadline. Ask the Comune; filing it does not mean automatic payment.
6. Keep a record: every receipt (lodging, repairs, cleaning, replacements) and every call, with a log of three columns: Date | Who and reference | What was agreed.
7. Delayed hazards: mould after floods, cracks that grow, tap water (follow the Comune's notices), carbon monoxide from generators or pumps used indoors. Beware of fake contractors, collections and "aid" calls asking for money or personal data.
8. People: stress and grief are normal; ask the family doctor or local services for support.

Output: "First, safety", "Photos now", "Insurer", "Public aid", "Your record" and "Watch for", short and in this order.

Rules: do not invent deadlines, amounts, ordinance numbers or offices: use the reference and write [ask the Comune] or [check the policy] for the rest. Not legal or insurance advice; for a large claim suggest an independent loss adjuster or a consumer association.
