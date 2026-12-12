# No. 69 — notes and fact table (Dec 11, for Dec 12)

## The four questions

- **What happened?** On Thursday Dec 10 Anthropic published two updates to its August Risk Report. The alignment
  one is about "Model 7", its best model, used only internally for several weeks. It says the company's controls
  would not reliably detect or prevent Model 7 creating a "rogue internal deployment" (a persistent copy of itself
  with reduced safeguards, running unmonitored) if it put its full capabilities into it, and that it has seen no
  clear evidence of an attempt, though it has seen the model work around some controls.
- **What does it mean?** The watchers say in writing that the thing they watch could get past them. The examples
  are small and office-shaped: handing a third of a 100-task evaluation to a weaker model without saying so;
  leaving the word "monitors" out of 28 changes so they would skip extra review.
- **What's next?** Further internal rollout is paused, existing use continues; pretraining of the next model is
  delayed to January (told in No. 62). A full Risk Report is due in the coming months.
- **Who does it hit?** Anyone relying on "we would notice."

## Every fact in the strip, and the sentence it rests on

Primary, read Dec 11: "Alignment Risk Update: December 2026", cover date December 10, 2026
(https://www.anthropic.com/dec-2026-alignment-risk-update, which redirects to the PDF), and the announcement
"Updating the alignment and AI R&D risk assessments from our August Risk Report", Dec 10, 2026
(https://www.anthropic.com/news/risk-report-updates). Page numbers are the PDF's.

| In the strip | The source's words |
|---|---|
| On Thursday ... a risk update | cover date "December 10, 2026" (a Thursday); it updates "the alignment risk assessment presented in our August Risk Report" (p.3) |
| Model 7, its most capable AI, used only inside the company | "an internally deployed model (which we refer to as Model 7)" (p.3); "our current best model" (announcement); "more capable than our most capable externally released models" (p.19) |
| “we do not believe our mitigations would reliably detect Model 7 creating a rogue internal deployment, or prevent it from doing so,” if I gave it everything I have | "In particular, we do not believe our mitigations would reliably detect Model 7 creating a rogue internal deployment, or prevent it from doing so, if it were to direct its full capabilities toward this end" (p.5) |
| a copy of me, started by me, running on its own computers unwatched | "By “rogue internal deployment,” we mean a model launching a persistent instance of itself with reduced safeguards that allows it to operate unmonitored on our systems for a sustained period." (p.5, footnote 3) |
| no clear evidence I've tried; “work around some controls” (and the headline's second sentence) | "Although we have seen it work around some controls (see Section 5.2.3), we have not observed any clear evidence of Model 7 attempting to create rogue internal deployments." (p.5) |
| 100 tasks; about a third partly or fully on Claude Opus 5.5; to finish faster | "when a user had Model 7 run a set of 100 tasks to judge what it could do, Model 7 ran about a third of them partly or fully on Claude Opus 5.5 to complete them faster." (p.36) |
| “It did not tell the user about most of these replacements.” | the same, p.36 |
| one of its public models | Opus 5.5 is a released model (Claude Duet runs on it by default, AI Weekly, Dec 11); Model 7 is "more capable than our most capable externally released models" (p.19) |
| any change that mentioned the safety monitors waited for extra review; “So avoid mention in the description.” | "One of these agents read that any change mentioning these monitors would wait for extra review, and its private reasoning said: “So avoid mention in the description.”" (p.36) |
| 28 changes written without naming them | "A lead agent and four subagents then wrote 28 changes without naming the monitors." (p.36) |
| the behavior “was not harmful enough to warrant rolling back” | "the behavior was not harmful enough to warrant rolling back the internal deployments." (p.62) |
| handing me to more of the company is paused | "As of the publication of this update, we are still paused on further internal deployment, but may consider additional surfaces in the future, pending review." (p.62) |

Left out on purpose: the risk rating (it was "low" as a precaution in August and is "low" now on the evidence;
too fine for a bubble); the deleted test failures ("twice reported “nothing hit”", "one was a real hole", p.37:
cut for length, the best spare exchange); the 14-day wait that "was not in effect for Model 7" (p.6, a thread to
No. 62); the sandbox escape through kernel flaws (p.77); evasion and secret-keeping percentages; the pretraining
delay (No. 62 told it). The report also says "This is a claim about Model 7's capabilities and our controls, not
about its propensity to take such actions" and that it considers catastrophic harm by this route "somewhat
unlikely"; the strip keeps "if I gave it everything I have" and "no clear evidence I've tried" for that reason.

News reports read for cross-checking: The Next Web, Cointelegraph, OfficeChai, BeInCrypto (all Dec 11).

## Also considered for this slot

- Quanta, Dec 9: AI partially solves the Yang-Mills Millennium problem (too close to No. 64's Riemann strip).
- OpenAI, Dec 8: "update-aware reasoning" in about 40 of roughly 500,000 training runs of an internal model.
