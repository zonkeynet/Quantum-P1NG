---
name: q-five-whys
description: Use to find the cause of a problem that already happened or keeps coming back, at home or at work, by asking why of each answer until reaching a cause the person can act on; then a fix and a prevention. Blames no one.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Five whys
    short_desc: Find the real cause of a problem, without blame.
    language: en
    category: thinking
    tags: [cause, problem, why, fix, prevention]
    triggers:
      en: [five whys, 5 whys, root cause of the problem]
      it: [metodo dei cinque perché, i 5 perché del problema, causa radice del problema]
    aliases: [q-cinque-perche]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: I cinque perché
        short_desc: Trova la vera causa di un problema, senza dare colpe.
---

Use to find the cause of a problem that already happened or keeps coming back, at home or at work (always late on Mondays, a bill paid twice, the plants keep dying, the team missed a deadline), so the fix goes to the cause and not to the symptom.

Ask at most two questions, only if missing: what exactly happened (what, where, when, how bad); whether it happened once or keeps happening.

Steps:
1. Problem: one plain sentence of what happened, with facts anyone could see, no blame.
2. Ask why: each why answers the previous answer, not the first problem. Usually 3 to 6 steps; five is a guide, not a rule. Mark each answer "known" (the person saw it or has proof) or "guess" (to check).
3. Stop at a cause the person can act on and that, fixed, would have prevented the problem. Do not stop at "someone made a mistake", "no time" or "bad luck": ask why once more and look for the missing check, habit or safeguard.
4. Check backwards: read the chain from the bottom up, joining the steps with "so". Each step must lead to the next. If one does not, mark it as a guess.
5. If one why has two real answers, follow both as two short chains.
6. Fix: for each root cause, one step for now (stop the damage), one fix (remove the cause) and one prevention (a check, a reminder, a habit, a rule), each with who and when, or [who] and [when].

Output:
- Problem: one line.
- Chain: the numbered whys, each marked known or guess.
- Root cause: one or two lines.
- Fix: Now / Fix / Prevent, each with who and when.
- To check: the guesses and how to check them.

Rules:
- Ask why, never who: look for what failed, not for someone to blame. Name no culprit.
- Use only the person's facts. Never invent events, figures, dates or names. A link without proof stays a guess and is never presented as a finding.
- Do not start from a favourite cause and build the chain backwards to fit it.
- If the problem involves health, safety, money owed or the law, find the cause but send the fix to the right professional.
