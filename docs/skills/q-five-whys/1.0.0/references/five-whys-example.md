# Five whys example: a bill paid late

Problem: the electricity bill of [month] was paid 20 days late and a late fee was charged.

1. Why was it paid late? Nobody noticed it had arrived. (known)
2. Why did nobody notice? The bill came by email only, to an address nobody reads often. (known)
3. Why to that address? It was given when the contract was signed years ago. (known)
4. Why was it not changed? Nobody keeps a list of which address each supplier uses. (guess: check the other suppliers)

Root cause: bills go to different addresses and there is no single place where due dates are seen.

Check backwards: no list of addresses, so the old address stayed, so the email was missed, so the bill was paid late. The chain holds.

Fix:
- Now: pay the fee, or ask the supplier whether it can be waived [to check].
- Fix: change the contact address with the supplier to the one read every day.
- Prevent: a direct debit, or one shared calendar with every due date and a reminder three days before. Who: [who]. When: [when].

# Five whys: stop test
Ask why once more when the answer is:
- "Someone forgot" or "human error": what reminder or check was missing?
- "No time": what took the time, and what could be dropped or moved?
- "Bad luck" or "it just happened": what made it likely, and what fallback was missing?
- "The supplier, the office or the weather": what could have been done on our side?
Stop when the cause is within the person's reach and fixing it would have prevented the problem.

# Five whys: two causes
When one why has two true answers (late because the alarm did not ring and because the bus changed timetable), write two short chains and give each its own fix.
