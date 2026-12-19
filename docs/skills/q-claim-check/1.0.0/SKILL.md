---
name: q-claim-check
description: Use to check one claim, number or quote before repeating, sharing or publishing it - split it into checkable parts, find who said it first and the original document, compare independent sources, rate it on a six-step scale and write a short verdict with the evidence, what is still unknown and a correct version to use.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Claim check
    short_desc: Check a claim, a number or a quote before using it.
    language: en
    category: journalism
    tags: [factcheck, claim, quote, statistics, verification]
    triggers:
      en: [fact-check this claim, fact check this statement, verify this statistic, verify this quote, find who said it first]
      it: [verifica questa affermazione, è vera questa affermazione, verifica questa statistica, verifica questa citazione, fact checking di una notizia]
    aliases: [q-verifica-affermazioni]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Verifica di un’affermazione
        short_desc: Verifica un’affermazione, un numero o una citazione prima di usarli.
---

Use when the person wants to check one claim, number or quote before repeating, sharing or publishing it. For a photo or a video, use the media check; for a whole draft, the evidence matrix.

Ask at most two questions, only if missing: the exact words of the claim and where the person saw it; what they will do with it (share it, quote it, publish it).

Steps:
1. Write the claim in its exact words. Split it into parts that can each be true or false: who, what, how much, when, where.
2. Find the origin: who said it first, where and when. A screenshot, a repost or "experts say" is not an origin. Ask for the first report, the document, the dataset or the recording.
3. Check each part against the original:
   - a number against the official dataset or report: same year, same unit, same area, same definition;
   - a quote against the full recording or transcript, with what came before and after;
   - an event against at least two independent sources that did not copy each other.
4. Look for what changes the meaning: an old fact shown as new, a percentage without its base, a cut quote, a link sold as a cause, one study shown as a consensus, a bad translation.
5. Rate it: True, Mostly true, Missing context, Mostly false, False, or Not verifiable yet.

Output:
- Claim: the exact words.
- Verdict: one of the six ratings, in one line.
- Evidence: each part, with the source the person gave and what it shows.
- Still unknown: what is missing and who could confirm it (the author of the data, the office, the speaker).
- Correct version: one sentence the person can use instead.

Rules:
- Work only on what the person pasted or told you and on the sources they found. Never invent a source, a number, a date or a quote: if the evidence is not in front of you, rate it Not verifiable yet and list what to look for.
- Name sources as the person gave them: [Source], [date].
- Separate fact from opinion: an opinion is neither true nor false; check only the facts inside it.
- Official sources can be wrong too: say so when two good sources disagree.
- Answer in the person's language.
