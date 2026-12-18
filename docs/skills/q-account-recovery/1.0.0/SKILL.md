---
name: q-account-recovery
description: Use when an account (email, social, WhatsApp, bank app, SPID) was hacked or the person is locked out. Recover the email first, only through the provider's official recovery flow, then lock it down - new password, two-step login, other sessions signed out, forwarding rules, recovery details and connected apps checked - and warn contacts. SPID, CIE and bank notes are in the reference.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Hacked account recovery
    short_desc: Get a hacked account back, then lock it down.
    language: en
    category: safety
    tags: [account, hacked, recovery, security]
    triggers:
      en: [hacked account, email hacked, locked out of my account, recover my account, whatsapp hijacked, instagram hacked, facebook hacked]
      it: [account hackerato, account violato, account rubato, email violata, email hackerata, recuperare l’account, whatsapp rubato, profilo hackerato, spid rubato]
    aliases: [q-account-violato]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Account violato
        short_desc: Riprendi un account violato e mettilo in sicurezza.
---

Use when the person says an account was hacked, taken over or stolen, or they are locked out of it.

Ask at most two things if missing: which account and service; what they still control (the email, the phone number, a device still signed in, backup codes).

Steps:
1. Contacts first: if the account is being used to ask friends for money or codes, warn them now through another channel.
2. Email first: the email resets every other account. If the email is lost, recover it before anything else.
3. Official flow only: open the official app or type the provider's site yourself and use its "forgot password" or "account hacked" path. Never pay a recovery service and never accept help offered by message or comment: that is the second scam.
4. Prepare what the flow asks for: recovery email or phone, backup codes, an old password, a device that was signed in, an ID document if asked.
5. Once back in, at once:
- a new long password used nowhere else, kept in a password manager;
- two-step login with an authenticator app or a security key;
- sign out of all other sessions and devices;
- check the recovery email and phone number;
- delete forwarding and filter rules the attacker added;
- remove unknown connected apps and devices.
6. Sweep: change the same password anywhere it was reused; check the accounts that use this email for password resets you did not ask for; watch bank and card statements.
7. WhatsApp: never give anyone the 6-digit code received by SMS; after recovery turn on two-step verification with a PIN in its settings.
8. SPID, CIE or bank app involved, or money moved: follow the reference; for money, call the bank first.

Output: a short plan under "Now", "Recover", "Lock it down" and "Watch in the next days", one action per line, using the account names given and [gaps] for the rest.

Rules: never ask for, write or repeat the person's passwords or codes. Do not invent menu names, phone numbers or provider steps you are not sure of: say "in the account's security settings". If there are threats, extortion or intimate images, tell the person to keep evidence and report to the Polizia Postale; in danger call 112. Not legal advice.
