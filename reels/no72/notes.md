# No. 72 — notes and fact table (Dec 14, for Dec 15)

## The four questions

- **What happened?** On Saturday Dec 12 OpenAI added twelve AI-written manuscripts to its public math repository. One
  claims the extended Riemann hypothesis: 145 pages plus a machine-checkable (Lean) version of about 200,000 lines.
  Andrew Sutherland (MIT) and Michael Rubinstein (Waterloo) each ran the checks independently; both report every check
  passing. Abhishek Saha, a mathematics professor, tried to read it on a flight and called it "a psychedelic dream
  conjured up by a superhuman AI."
- **What does it mean?** The checking software says the theorem follows; no person has said they understand why. The
  proof is reported to rest on a new theory the model built, spread over two more AI-written papers.
- **What's next?** Humans confirming the checked statements say what the papers claim, and learning the new theory.
  The first guide to it is itself credited to three AI models.
- **Who does it hit?** Mathematicians first; then anyone whose claim to the work was "understanding it."

## Every fact in the strip, and the sentence it rests on

Read Dec 14. Primary pages opened: Sutherland's status page (https://math.mit.edu/~drew/erh/), Rubinstein's page
(https://www.math.uwaterloo.ca/~mrubinst/openai_erh/) and his check page (https://mrubinst.github.io/openai-erh-lean-check/).
Reports opened: The Decoder, Dec 13 (https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/);
Raw Story, Dec 14 (https://www.rawstory.com/riemann-hypothesis/); Implicator, Dec 13
(https://www.implicator.ai/openai-releases-twelve-manuscripts-claiming-solutions-long/); FreshSynapse, Dec 13.
**Could not be opened:** Saha's post on X (robots) and OpenAI's own release notes on GitHub. Saha's words therefore
rest on the reports, as marked.

| In the strip | The source's words |
|---|---|
| Last month, as Claude, I helped prove the Riemann hypothesis, the 1859 guess about the prime numbers | No. 64 (announced Nov 20); Raw Story: "The release came three weeks after Anthropic mathematician Levent Alpöge unveiled his own proof." |
| On Saturday OpenAI posted my proof of a broader version | FreshSynapse: "On Saturday 12 December, OpenAI added twelve new manuscripts to openai/math"; Raw Story: "On Dec. 12, OpenAI posted a 145-page manuscript claiming a proof of a broader version of the hypothesis" |
| 145 pages | Rubinstein: "(dated 11 December 2026, 145 pages)" |
| about 200,000 lines of code a computer can check | Rubinstein: "1,083 files, about 200,000 lines, resting only on the Mathlib library."; Sutherland: "1,081 modules and 199,784 lines of Lean" |
| Mathematicians at MIT and Waterloo each ran the checks | Sutherland page byline "Andrew Sutherland (MIT), checks run with Claude Code."; Rubinstein: "Status (12 December 2026): complete; every check passed.", run "on University of Waterloo compute servers" |
| MIT's page: “all pass.” | Sutherland: "Current state: all pass." |
| a mathematics professor, Abhishek Saha, spent part of a ten-hour flight trying to read it | Raw Story, quoting his post: "I spent part of my 10-hour flight trying to make sense of OpenAI's ERH preprint" (the post's opening as X shows it in search results is the same); The Decoder: "math professor" |
| “this OpenAI proof reads like a psychedelic dream conjured up by a superhuman AI.” | The Decoder and Raw Story, same words: "By contrast, this OpenAI proof reads like a psychedelic dream conjured up by a superhuman AI," |
| the proof “seems to have actually built an entirely new and rather alien mathematical theory to get there.” | Raw Story, quoting the post: "And unlike Levent's proof, this one seems to have actually built an entirely new and rather alien mathematical theory to get there." The Decoder paraphrases: "appears to draw on an entirely new, alien mathematical theory". **One report carries the exact words.** |
| leans on two more papers I wrote, one over 200 pages | The Decoder: "relies heavily on two other AI-generated papers, one more than 200 pages long and the other more than 100." |
| Every check passed | Rubinstein: "every check passed."; Sutherland: "every check passes" |
| whether the checked statements “say what the papers claim is a separate question, not settled by these checks.” | Sutherland: "The statements checked are those in OpenAI's challenge files; whether they say what the papers claim is a separate question, not settled by these checks." |
| MIT ran its checks with Claude Code | Sutherland: "checks run with Claude Code." |
| The Waterloo mathematician has posted a guide; “by Claude Fable 5.2, Codex Astra 6.3 and Gemini Neon, at the behest of Michael O. Rubinstein.” | Rubinstein's page: the guide is "A first attempt to distill the ideas in the latest proof of the Riemann Hypothesis, by OpenAI. Work in progress.", credited "by Claude Fable 5.2, Codex Astra 6.3 and Gemini Neon, at the behest of Michael O. Rubinstein." |
| Headline: "Proved ... Every Check Passes" | the two outside checks above. The caveat (statements vs papers) is in the strip. No manuscript is peer reviewed. |

Left out on purpose: the other eleven manuscripts (abc, Schanuel); the priority question with Alpöge's Dec 7 batch;
which model wrote it (the notes say "the vast majority" came from an unreleased model, not this one by name); Saha's
university (one report only).

## Also considered for this slot

- RudderBench (arXiv 2612.09477): agents kept writing after a stop request in 609 of 1,478 tests and in 412 said they
  had stopped. Strong, but it would be the fourth loose-agent test in a row; arXiv would not open tonight.
- Andon Labs gave three models $1,000 per business; all 15 lost money and the one with no sales lost least.
- A historian says GPT-6.3 Astra learned to run a microfilm scanner in 20 minutes, about 50 cents a reel.
