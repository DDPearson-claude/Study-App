# Explanation anchors (Dan, 7 Dec 2026)

Two versions of the same teaching, for calibrating any review against CLAUDE.md's "How to explain".
Dan read the first and said it was "written very poorly and is hard to understand"; the second is
the rewrite he asked for, modelled on a breakdown he preferred.

## Needs improving: one screen, three ideas, a detour

> A logarithm is an index. log₂ 8 = 3 because 2³ = 8. Both say the same thing in a new order. A
> number in front of a log moves up as a power. So 6 log p² = log p¹² = 12 log p, because a power of
> a power multiplies the indices. Take (6 log p² − 2 log p³) ÷ 4 log p. The top is 12 log p − 6 log p
> = 6 log p. log p cancels, leaving 6 ÷ 4 = 1.5.

What is wrong: three ideas on one screen (what a log is, the power rule, a worked question); the
definition is a bare statement, not a question in everyday words; the rule is reached by a detour
(the number moves *up* to make log p¹², then comes back down) instead of being stated; the worked
question does two steps at once and never writes the expression again; nothing ties it to what he
already knows.

## Fine: the same teaching as three screens

> **A log is an index.** A logarithm is a backwards way of asking: what power do I need? 2³ = 8 says
> 2 to the power 3 is 8. log₂ 8 = 3 asks: what power of 2 gives 8? The answer is 3. When no base is
> written, the base is 10. So log 100 asks what power of 10 gives 100. The answer is 2.

> **The power rule.** The power rule: a power inside a log drops down to the front and multiplies.
> So log p² = 2 log p, and log p³ = 3 log p. It works because a log is a power, and a power of a
> power multiplies. If a number is already in front, multiply the two. 6 log p² = 6 × 2 log p = 12 log
> p. 2 log p³ = 2 × 3 log p = 6 log p.

> **Logs worked to a number.** Now the whole question: (6 log p² − 2 log p³) ÷ 4 log p. First, drop
> each power to the front. The top becomes 12 log p − 6 log p. Next, combine the top. Treat log p
> like x: 12x − 6x = 6x. So the top is 6 log p. Last, log p is on the top and the bottom, so it
> cancels. That leaves 6 ÷ 4 = 1.5.
> *(Its picture shows the fraction, then 1 "drop each power to the front", the fraction again, 2
> "treat log p like x", the fraction again, 3 "log p cancels", 6/4 = 1.5.)*

Why it is fine: one idea a screen; the new idea is an everyday question with its symbols read out;
the rule is stated in one line with one sentence of why and shown at once on the example; the
worked question goes First / Next / Last, each step one action, the expression written again after
each; "treat log p like x" ties it to what he knows.
