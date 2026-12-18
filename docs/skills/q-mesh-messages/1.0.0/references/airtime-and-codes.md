# Mesh and LoRa: airtime limits and message codes

Checked December 2026 against CEPT ERC Recommendation 70-03, Annex 1 (non-specific short range devices), edition of October 2025 (amended 17 October 2025, corrected 4 December 2025). National rules apply these conditions: use the EU region setting on the node and check its documentation.

## EU 868 MHz duty cycle (ciclo di lavoro, 868 MHz, LoRa)

Duty cycle: the share of time one transmitter is on, over a continuous one-hour period unless the annex says otherwise.

- 865 to 868 MHz: 25 mW e.r.p., 1% (or LBT+AFA).
- 868.0 to 868.6 MHz: 25 mW e.r.p., 1% (or LBT+AFA).
- 868.7 to 869.2 MHz: 25 mW e.r.p., 0.1% (or LBT+AFA).
- 869.4 to 869.65 MHz: 500 mW e.r.p., 10% (or LBT+AFA).
- 869.7 to 870 MHz: 5 mW e.r.p. with no limit, or 25 mW e.r.p. with 1% (or LBT+AFA).

Per hour that is: 0.1% = 3.6 seconds, 1% = 36 seconds, 10% = 6 minutes of transmitting.
LBT+AFA (listen before talk with adaptive frequency agility) can replace the duty cycle where the device supports it.

Source: ERC Recommendation 70-03, Annex 1 and Appendix 4.

## Saving airtime (tempo di trasmissione)

- Fewer, shorter messages: a long text is split into several packets and each one counts.
- Slower, longer-range radio settings need more airtime for the same message.
- Send routine status at agreed times; no automatic repeats on a busy channel.
- In Q-P1NG, the app's radio calculator can work out a packet's time on air with the duty cycle when given the size and settings.

## Priority tags (priorità)

- P1: life or safety, now.
- P2: urgent need.
- P3: information.
- P4: routine.

## Abbreviations (abbreviazioni)

ACK received; RPT repeat; NIL nothing to report; ETA expected arrival; LOC location; PAX people; INJ injured; MED medical; WX weather; QTY quantity; AFF yes; NEG no; OK all well; HLP help needed; PWR power; H2O water.

Agree the list with the group before you need it; spell out anything that is not on it.

## Example (esempio)

P2 M07
LOC ponte vecchio N side
3pax 1INJ leg, can walk
NEED H2O, MED kit
1432Z ACK pls

(87 characters, line breaks included.)
