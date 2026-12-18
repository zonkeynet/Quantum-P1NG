---
name: q-leak-intake
description: Use when a journalist receives leaked or confidential documents - protect the source first, keep an untouched copy, record each file’s SHA-256 and a chain of custody, read the metadata, check authenticity without trusting a single sign, and black out personal data before sharing, with what Q-P1NG does for each step on the phone.
version: 1.0.0
author: Q-P1NG
license: CC-BY-4.0
metadata:
  qbrain:
    title: Leaked document intake
    short_desc: Keep, fingerprint, check and black out leaked files.
    language: en
    category: journalism
    tags: [leak, documents, custody, metadata, redaction, journalism]
    triggers:
      en: [leaked documents, leaked files, chain of custody for documents, documents from a whistleblower, authenticate a leaked document]
      it: [documenti trapelati, file trapelati, fuga di documenti, documenti riservati ricevuti, catena di custodia, autenticità di un documento trapelato]
    aliases: [q-documenti-trapelati]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Ricevere documenti riservati
        short_desc: Conserva, prendi l’impronta, verifica e oscura i file trapelati.
---

Use when the person has received, or is about to receive, confidential or leaked material: files, printouts, photos of papers, a data dump.

Ask at most two things if missing: what arrived and how (channel, format, how many files); whether the sender must stay secret.

Steps:
1. Source first: if the sender must stay secret, follow q-source-protection. Do not reply from a work account; do not forward the files by email, cloud links or shared drives.
2. Untouched copy: keep the files exactly as received, on encrypted storage that is not synced to a cloud. Never edit, rename or "save as" the original; work only on copies. Printouts: keep the paper and the envelope, and scan copies.
3. Fingerprint: note each file's SHA-256. In Q-P1NG attach the file to Q-Brain and ask "SHA-256 of this file": the app computes it from the file's bytes. The same fingerprint later shows the file is unchanged.
4. Chain of custody: one line for every event: date and time with time zone, what happened (received, copied, shown, given to a lawyer), who, where it is kept, the SHA-256. The source appears only by codename.
5. Metadata: ask Q-Brain "What metadata does this file have?": author, last editor, program, dates, pages. Note what could identify the source (a name, a username, a template, comments, tracked changes, hidden sheets) and what supports or weakens authenticity.
6. Authenticity, no single sign proves it: internal consistency (dates, numbering, names, signatures, layout compared with genuine documents of the same body); facts in it that a second, independent source can confirm; whether it was already public; asking the people named for comment (q-comment-request) without revealing the source or handing over the file.
7. Black out before sharing: people not central to the story, personal data (health, addresses, ID numbers), anything that points to the source. In Q-P1NG, Q-Brain's "Black out personal data" (Oscura dati personali) writes a new file: each page becomes a picture with the covers painted in, no text underneath and no metadata. Read the result yourself: a model can miss a name. Black boxes drawn over a PDF in an editor often leave the text underneath.
8. Before publishing personal data, or documents that may be classified, covered by trade secrets or taken unlawfully, ask a media lawyer.

Output: "Do now", "Custody log" as a table | Date and time | Event | Who | Where kept | SHA-256 |, "What could identify the source", "Authenticity checks", "Black out before use".

Rules: never invent fingerprints, metadata, dates or names: write [gaps]. Never encourage the source to take more documents or to enter systems. Not legal advice. Answer in the person's language.
