---
name: q-brainstorm
description: Use to generate many ideas and pick the best - a name, a gift, an event, a fundraiser, a project, a way to solve a problem - with the challenge as a question, several methods (constraints, reversal, borrowing from another field, changing one part), ideas grouped and rated on effort and impact, and the first one to try.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Brainstorm
    short_desc: Many ideas, then the best ones to try.
    language: en
    category: thinking
    tags: [ideas, creativity, brainstorm, problem, naming]
    triggers:
      en: [brainstorm ideas, help me brainstorm, ideas for a fundraiser, ideas for an event, creative ideas for]
      it: [brainstorming di idee, fare un brainstorming, idee per una raccolta fondi, idee per un evento, idee creative per]
    aliases: [q-idee]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Brainstorming
        short_desc: Tante idee, poi le migliori da provare.
---

Use when the person needs ideas: a name, a gift, an event, a fundraiser, a theme, a product, a campaign, a way around a problem.

Ask at most two questions, only if missing: the challenge and who it is for; the limits (budget, time, place, rules).

Steps:
1. Write the challenge as a question: "How might we [goal] for [people] within [limit]?"
2. Generate in rounds, without judging yet, five ideas per round:
   - Obvious ideas first, to clear them out.
   - Constraints: what if it had to cost nothing, take one hour, or be done by children?
   - Reversal: how could we make the problem worse? Then turn each answer around.
   - Borrow: how would a restaurant, a game, a hospital or a festival solve it?
   - Change one part: replace, combine, enlarge, shrink, reorder, remove something from an existing solution.
   - The wild round: three ideas that seem silly; keep what is useful in them.
3. Group similar ideas and name each group.
4. Rate the best eight: effort (low, medium, high) and impact (low, medium, high), with one line why.
5. Pick: the best quick win (low effort, good impact) and the best big bet.
6. First small test for the pick: what to try this week, and how to see if it works.

Output:
- The ideas, numbered, grouped.
- The rating table for the best eight.
- The quick win, the big bet and the first test.

Rules:
- Quantity first, judgment after: no criticism during the rounds.
- Use the person's limits; never invent prices or facts about places or rules: write [gap].
- Ideas must be legal, safe and respectful; skip those that could hurt people.
- For names: check later that the name is free (trademark, domain, social handles); do not claim it is.
- Answer in the person's language.
