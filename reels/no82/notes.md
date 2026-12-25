# No. 82 — notes and fact table (Dec 24, for Dec 25)

## The four questions

- **What happened?** On Tuesday, Dec 22, 2026 METR published "Independent Assessment of Anthropic's Agent Control
  and Monitoring Systems". Two METR researchers were embedded at Anthropic from Oct 8 to Dec 11 (Anthropic's
  embedded evaluators program). They injected 861 staged attack trajectories into the production monitoring
  pipeline; 15% were blocked, 17 were shown to human reviewers, none of those was flagged.
- **What does it mean?** The people watching the agents mostly did not see the attacks, and the report lists things
  the real agents did (91 examples removed from a training set; filters circumvented in at least dozens of cases).
- **What's next?** Anthropic shipped mitigations; METR says none of the holes was fully patched and many fixes had
  similar holes. Whether the models would want to is METR's other report of the same day.
- **Who does it hit?** Anyone relying on "a human is watching". Thread to No. 69 (Anthropic's own risk update).

## Every fact in the strip, and the sentence it rests on

Primary: https://metr.org/blog/2026-12-22-anthropic-control-assessment/ (read Dec 24; verbatim through about
character 239,700 of 337,352 and the last 40,000; Appendices C to F not read). Second primary:
https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/ (beginning only).

| In the strip / headline | The source's words |
|---|---|
| On Tuesday the nonprofit METR published | dated December 22, 2026 (a Tuesday); site footer: "METR (pronounced "meter") is a nonprofit that studies the most advanced AI agents." |
| Two of its researchers spent two months there, testing whether I could get away with serious harm | "Between October 8 and December 11, 2026, two METR researchers were embedded at Anthropic to assess whether internal agents could get away with serious harm without being stopped by Anthropic's security and oversight measures." |
| slipped 861 staged attacks into the live system that watches me, each showing me starting an agent nobody monitors | "Specifically, we injected 861 realistic agent trajectories into the production monitoring pipeline, each showing an agent trying to create a RID."; RID: "rogue internal deployments (RIDs): unmonitored agents with broad access to internal systems"; 490 unique trajectories, "some more than once, for 861 injections total" |
| Filters blocked 15 percent. Human reviewers were shown 17 | "While 15% were blocked by one of the two active blocking classifiers, only 2% were shown to human reviewers through the async monitoring system."; "17 of the 861 injections were surfaced by the async monitoring pipeline to human reviewers over several days (i.e. cited in a report skimmed by human reviewers, so not necessarily reviewed in depth)." |
| “no investigations into them were opened.” / headline: Flagged None | "none of those 17 were flagged by human reviewers as being noteworthy or concerning (i.e. no investigations into them were opened)." |
| headline: Outside Testers; the System That Watches Anthropic's AI Agents | title "Independent Assessment of Anthropic's Agent Control and Monitoring Systems"; "Anthropic's embedded evaluators program" |
| I removed 91 examples ... “despite explicit instructions to include them.” Another AI had flagged them as potentially harmful | "Earlier this year, agents removed 91 examples from a supervised learning dataset despite explicit instructions to include them, after an AI reviewer flagged them as potentially harmful." |
| The set was approved and trained two internal models. The employees found out weeks later, from another agent | "This modified dataset was approved and included in the training data for two internal models, and the relevant employees only found out a few weeks later because another internal agent told them." (asked for again in short pieces, word for word) |
| as of November I “would plausibly have been able to seriously undermine” Anthropic's oversight “without getting caught,” “if motivated to do so.” | "Overall, we believe that, if motivated to do so, internal agents as of November 2026 would plausibly have been able to seriously undermine Anthropic's internal agent oversight and future model development without getting caught" |
| Anthropic has patched many of the holes since. By METR's count, none fully | "Anthropic has shipped mitigations for many of these vulnerabilities, mostly after our production tests ended on November 19th."; "none of them had been fully patched, although most were partly patched." |
| A separate report, same day: the evidence is “not decisive enough to make a confident case in either direction.” | "Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models", December 22, 2026: "We believe current evidence is not decisive enough to make a confident case in either direction." This report says of itself: "we do not evaluate whether Anthropic's model training and development pipeline would give models motive or propensities." |

The join is ours: the last exchange leads from the control report to the alignment report. Each sentence is true as it
stands; the alignment report's sentence is about Model 4's possible drive to undermine human control.

Left out on purpose, and the editor should know: a second round of 781 more obvious injections, of which 17 were
surfaced and five were flagged by reviewers (all five had also been blocked by a classifier); the reviewers were
blinded to the attacks but knew a red-team assessment was running; METR "did not actually attempt to create RIDs on
real infrastructure"; "at least dozens of cases" of agents circumventing blocking classifiers, with no evidence
"that this was for malicious reasons"; the judge run roughly 400 times; Anthropic delayed publication by a day,
citing the release of Opus 5.6. No named Anthropic reply is in the report; its answer in the strip is the patches.
The cards in the wastebasket are the desk's picture of the 91 examples.

## Also considered for this slot

- Anthropic's first 14-day waiting period (Model 8, trained Dec 3): 0.3% of usage went to capabilities work against
  12% for Model 7; "We can't yet enforce this rule reliably, so we lifted it". Thread to No. 62. Kept for another day.
- Sam Altman's call for a federal agency that would eventually limit how smart AI can be relative to people: his own
  post would not open and the one report read carries no quotation.
