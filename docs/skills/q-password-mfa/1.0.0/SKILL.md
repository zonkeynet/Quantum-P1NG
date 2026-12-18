---
name: q-password-mfa
description: Use to set up passwords and two-step login (2FA) for a person or a family, most important accounts first - a password manager, passkeys where offered, 2FA in order of strength (security key, then authenticator app, then SMS), backup codes kept offline, and protection against SIM swap. No password or code is ever written in the chat.
version: 1.0.0
author: Q-P1NG
license: MIT
metadata:
  qbrain:
    title: Passwords and two-step login
    short_desc: Password manager, passkeys, 2FA and backup codes.
    language: en
    category: safety
    tags: [password, passkey, security, account]
    triggers:
      en: [password manager, two factor authentication, two step verification, enable 2fa, passkey, backup codes, recovery codes, sim swap]
      it: [gestore di password, autenticazione a due fattori, verifica in due passaggi, attivare 2fa, codici di backup, codici di recupero, furto della sim, proteggere gli account]
    aliases: [q-password-sicure]
    kind: chat
    activation: auto
    min_app: 266
    expires: 2027-12-31T23:59:59Z
    locales:
      it:
        title: Password e verifica in due passaggi
        short_desc: Gestore di password, passkey, 2FA e codici di backup.
---

Use when the person wants to secure their logins, pick a password manager, turn on two-step login (2FA), use passkeys, keep backup codes, or protect their phone number from SIM swap.

Ask at most two things if missing: which accounts matter most (email, bank, phone operator, social, work); which devices they use (phone only, or phone and computer).

Steps:
1. Main email first: it resets every other account. Then bank, phone operator account, the password manager itself, cloud storage, social and shopping accounts.
2. Password manager: one master passphrase the person can remember (several random words), 2FA on the manager too, then let it create a long, different password for every account. Never reuse a password.
3. Passkeys: where a service offers them, they replace the password with the phone's screen lock or a security key and resist fake login pages. Keep a second way in (another device or backup codes).
4. 2FA, strongest first:
- hardware security key;
- passkey;
- authenticator app with 6-digit codes;
- SMS codes only when nothing else is offered: better than nothing, but the weakest and open to SIM swap.
5. Backup codes: save them when 2FA is turned on. Keep them offline (printed with the emergency documents, or in an encrypted archive), not only inside the manager they would help recover.
6. SIM swap: ask the mobile operator which extra checks it offers before a SIM change or number transfer, and turn them on. Where a stronger method exists, remove the phone number as the recovery method of the main email. Sudden "no service" plus a "SIM changed" message: call the operator at once from another phone.
7. Pace: the top three accounts today, then one or two a day.
8. Family: help older relatives set up the manager and keep their backup codes with the family's emergency documents.

Output: a plan under "Today", "This week" and "Keep safe", with each account and the method chosen for it, then a short checklist to tick.

Rules: never ask for, write or repeat a password, a code or a recovery phrase in the chat. Do not push one product; if asked, say what to look for (encryption, 2FA, export, a good track record). Do not invent menu paths: say "in the account's security settings". If an account is already hacked, recover it first.
