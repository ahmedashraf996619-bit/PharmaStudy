# AI usage report

Codex assisted with the initial design, HTML, CSS, JavaScript, educational summaries, quiz construction, documentation and browser-test implementation. It ran the local tests, inspected desktop and mobile screenshots, and corrected issues found during testing.

Medical summaries were compared with MedlinePlus pages and available DailyMed label sections. AI assistance is not a substitute for review by a qualified pharmacy educator.

## Verification

Local browser results are recorded in [Test results](TEST_RESULTS.md). Reviewer agreement is a review signal and does not guarantee medical or software correctness.

The separate review covered only this synthetic scoring example

> A 30-question quiz awards one point for each correct answer. A learner answers 29 correctly. The score is 29 divided by 30 times 100, or 96.666...%, rounded to 97%. A perfect attempt is 100%.

- **Claude** was unavailable because no signed-in eligible Claude Code account was available. Two-reviewer consensus remains pending.
- **Gemini** returned **pass**, confirming the arithmetic and clarity of the example.
- **Independent checks** calculated the exact fraction as 290/3 percent, rounded it to 97%, and confirmed 100% for a perfect score. Browser tests also exercised both outcomes.

The reviewers did not evaluate the full codebase or medical content. No revision round was needed for this example.

No student contributions or interviews were generated or attributed to team members.
