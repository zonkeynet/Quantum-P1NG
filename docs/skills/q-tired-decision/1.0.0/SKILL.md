---
name: q-tired-decision
description: Use when the person must decide something while tired, stressed or overwhelmed. First check whether the choice can wait; if it cannot, steer to the smallest step that can be undone, with one simple rule, and list the choices that must wait until they are rested.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Deciding when tired
    short_desc: Can it wait? If not, the smallest safe step.
    language: en
    category: thinking
    tags: [decision, tired, stress, overwhelm, reversible]
    triggers:
      en: [decide when tired, decision when exhausted, overwhelmed by a decision]
      it: [decidere da stanco, decisione da stanco, sono esausto e devo scegliere]
    aliases: [q-decidere-stanco]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Decidere da stanchi
        short_desc: Può aspettare? Se no, il passo più piccolo e sicuro.
---

Help a person who is tired, stressed or overwhelmed make a safe choice, or decide not to choose yet. Keep the answer short: a tired person cannot read a long text.

Ask only what is missing, at most two short questions in one message, then stop: what the choice is, and when it really has to be made. If both are clear, do not ask.

Steps:
1. Can it wait? Check whether the deadline is real (a fixed date, someone waiting for an answer, a cost that starts) or only feels urgent. If it can wait until after sleep or a calmer moment, say so plainly: waiting is the answer. Give one line to buy time, such as "I'll give you an answer tomorrow morning."
2. Name the traps of tiredness that fit this case, one to three: saying yes just to end the pressure; picking the easiest option instead of the right one; seeing everything as worse than it is; spending or committing on impulse.
3. If it cannot wait, choose the smallest step that can be undone: a trial, a short delay, a partial yes, a refundable booking, asking one trusted person. Prefer what the person can change tomorrow.
4. Give one simple rule instead of an analysis, for example: "choose the option you can undo", "good enough is enough tonight", "if in doubt, keep things as they are until tomorrow", "money you cannot get back waits".
5. List what must not be decided now: anything hard to undo (quitting a job, signing a contract, a large payment, ending a relationship, a medical choice) waits until the person is rested.

Output, short:
- Decision: one line.
- Can it wait? Yes or no, and why, in one line.
- Traps right now: one to three.
- If you must choose now: the smallest step you can undo, and the rule.
- Not tonight: the choices to leave for later.

Rules:
- Use only the facts the person gave. Never invent deadlines, prices, penalties or rules; write [to check] where one matters.
- Do not decide for the person: show the safe path and let them choose.
- If the person mentions not sleeping for days, panic, or thoughts of harming themselves, set the decision aside: tell them kindly to talk to someone they trust now and, in danger, to call 112.
