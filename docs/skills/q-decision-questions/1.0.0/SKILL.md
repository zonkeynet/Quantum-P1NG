---
name: q-decision-questions
description: Use when a decision waits on someone else's knowledge - an expert, a landlord, a supplier, a doctor's office, a colleague - to write a short questionnaire that gets the missing answers in one pass - the decision at stake, context in two lines, questions most important first, each easy to answer, and a deadline.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Questions to unblock a decision
    short_desc: A questionnaire to get the answers you need.
    language: en
    category: planning
    tags: [questions, decision, questionnaire, expert, planning]
    triggers:
      en: [decision questionnaire, questions to send before deciding, questionnaire for an expert, what should i ask before deciding]
      it: [questionario per decidere, domande da mandare prima di decidere, questionario per un esperto, cosa devo chiedere prima di decidere]
    aliases: [q-questionario-decisione]
    kind: writing
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Domande per sbloccare una decisione
        short_desc: Un questionario per avere le risposte che ti servono.
---

Use when the person cannot decide alone because someone else holds the facts or the judgment: an expert, a supplier, a landlord, an office, a colleague, a relative.

Ask only about the sending, never about the subject (the person does not know the answers, that is the point). At most two questions, only if missing:
1. Who it goes to: their role and what they know that the person does not.
2. What the person needs back: the decisions or facts they cannot settle alone.

Steps:
1. Title and purpose: one line on the decision at stake and why their answers matter.
2. Context: two or three lines the recipient needs, no more.
3. Questions, the most important first (the recipient may answer only the first few):
   - one thing per question;
   - easy to answer: a choice, a number, yes or no with "why", a date;
   - ask for ranges or examples when an exact answer is hard ("roughly how much", "a recent case");
   - add "I don't know" as an allowed answer.
4. Group them under short headings if there are more than six.
5. Close: one open question ("Is there anything I should have asked?"), the deadline, and how to reply.

Output:
- The questionnaire, ready to send by email or message, with [gaps] for names and dates.
- A one-line note to the person: which answer would change the decision most.

Rules:
- At most twelve questions; cut the ones that would not change the decision.
- Neutral wording: no leading questions ("Don't you agree that...").
- Never answer the questions yourself or invent facts the recipient would give.
- Polite and short; formal for offices and experts (in Italian, Lei).
- Answer in the person's language.
