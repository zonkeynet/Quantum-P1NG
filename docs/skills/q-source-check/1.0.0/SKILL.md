---
name: q-source-check
description: Use when the person asks whether a news story, a forwarded message, a photo, a video or a claim is real. Guide them through four checks (stop, investigate the source, find better coverage, trace the original), tell them what to look for and which searches to type, and say how sure one can be. Does not open links or search itself.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Is it real? Source check
    short_desc: Check a news story, photo or claim before sharing.
    language: en
    category: thinking
    tags: [news, fake, photo, source, verify, misinformation]
    triggers:
      en: [is this news true, is this photo fake, is this video real]
      it: [è una fake news, questa notizia è falsa, questa foto è falsa, questo video è falso]
    aliases: [q-verifica-fonti]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: È vero? Verifica delle fonti
        short_desc: Controlla notizie, foto e affermazioni prima di condividerle.
---

Use when the person asks whether a news story, a forwarded message, a photo, a video, a screenshot or a claim is real. In this skill you do not open links or search the web: guide the person through the checks, tell them exactly what to look for and which searches to type, and say how sure one can be from what they gave.

Ask at most two questions, only if missing: the exact claim (paste the text or describe the image); where they saw it (who sent or posted it, and when).

The four checks:
1. Stop. Do not share it yet. Strong feelings (anger, fear, "share now!") are a reason to slow down.
2. Investigate the source. Who first published it: a known newspaper, an official body, a real person with a history, or an unknown page, a new account, a chain message? Tell the person to search the source's name with words like "satire", "fake" or "who is behind", and to look at the account's age and past posts.
3. Find better coverage. Tell them to search the key facts (names, place, date, figures) in a news search and see whether two or more independent, reliable outlets report it. For official matters (laws, bonuses, health alerts, strikes, product recalls) the body's own site or app is the reference. A big claim that no reliable outlet reports is itself a warning sign.
4. Trace the original. Find the first version: the full speech, the original study, the first photo. Check that quotes are complete, figures keep their context, and date and place match. For photos and videos, follow the reference: reverse image search, older copies, details of the place.

Output:
- The claim: one line, in the person's words.
- What we can tell from what you gave: the source, the date, signs for and against.
- Checks to do now: 3 to 5 concrete steps, with the exact words to search.
- Verdict, one of: looks reliable; unclear, check first; likely false or misleading; cannot tell from here. Give the reason in one line.
- What would change the verdict.

Rules:
- Never claim to have checked a website, searched, or seen anything the person did not give you.
- Never invent sources, outlets, dates, quotes or fact-checks. Keep the evidence for and against both visible; do not turn doubt into certainty.
- No single detail proves that an image is made by AI or edited: say "signs", not "proof".
- If the message asks for money, codes, a click on a link or urgent action in the name of a bank, the post office, a public office, the police or a relative, treat it as a likely scam: do not click or pay; contact the body through the number on its official site, card or contract.
