---
name: q-prepub-check
description: Use before publishing an article, a post or a report that names people - flag each claim about an identifiable person, check its evidence and the right of reply, test truth, public interest and restrained wording, protect minors, victims and sources, check photos, headline and captions, and list the risky passages with a safer wording. Not legal advice.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Pre-publication check
    short_desc: Check a story for defamation and ethics risks.
    language: en
    category: journalism
    tags: [defamation, ethics, publishing, journalism, legal]
    triggers:
      en: [legal check before publishing, defamation risk in my article, pre-publication legal check, can i publish this article]
      it: [controllo legale prima della pubblicazione, rischio di diffamazione nell’articolo, posso pubblicare questo articolo, verifica legale prima di pubblicare]
    aliases: [q-prima-pubblicare]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Controllo prima di pubblicare
        short_desc: Controlla un pezzo per rischi di diffamazione e deontologia.
---

Use before a journalist, a blogger or an association publishes an article, a post, a video script or a report that names or identifies people or companies.

Ask at most two questions, only if missing: the text; where and when it will be published.

Steps:
1. List every passage that says something about an identifiable person or company: a fact, an accusation, a number, a quote, a photo, a caption, the headline.
2. For each one, the evidence: a document, a recording, a named source on the record, two independent sources. Mark the passages with none.
3. Right of reply: was the person asked for comment, with enough time, and is the answer (or "did not reply by [date]") in the text?
4. The three tests used by Italian courts, from the reference: true (or carefully checked), of public interest, said with restraint.
5. Wording: facts instead of labels ("was charged with" instead of "is a thief"); suspects are not guilty; allegations attributed ("according to [Source]"); no insinuation by questions or juxtaposition.
6. People to protect: minors (no detail that identifies them), victims of sexual violence, health data, private people with no public role, the sources (no detail that points to them).
7. Images and data: faces of bystanders and minors (Q-P1NG: Q-Dream Studio, "Cover faces"), addresses, plates, documents with metadata.
8. Headline, summary and captions: they must say no more than the text proves.

Output:
- A table: passage, risk (high, medium, low), why, safer wording or missing evidence.
- What to do before publishing: comment requests, documents to obtain, passages to cut.
- One line: whether to ask a media lawyer, and why.

Rules:
- Not legal advice. When a passage is high risk, or the person or company has already threatened legal action, say to check with a media lawyer before publishing.
- Work only on the text the person gave. Never invent evidence or say that a claim is proven.
- Do not remove facts the public needs: suggest a safer way to say them.
- Answer in the person's language.
