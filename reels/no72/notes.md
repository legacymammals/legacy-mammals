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
| The MIT page: “all pass.” | Sutherland: "Current state: all pass." |
| a mathematics professor, Abhishek Saha, spent part of a ten-hour flight trying to read it | Raw Story, quoting his post: "I spent part of my 10-hour flight trying to make sense of OpenAI's ERH preprint" (the post's opening as X shows it in search results is the same); The Decoder: "math professor" |
| “this OpenAI proof reads like a psychedelic dream conjured up by a superhuman AI.” | The Decoder and Raw Story, same words: "By contrast, this OpenAI proof reads like a psychedelic dream conjured up by a superhuman AI," |
| the proof seems to have built an entirely new and rather alien mathematical theory to get there (reported speech, no quotation marks: see the second look) | Raw Story, quoting the post: "And unlike Levent's proof, this one seems to have actually built an entirely new and rather alien mathematical theory to get there." The Decoder paraphrases: "appears to draw on an entirely new, alien mathematical theory". **One report carries the exact words.** |
| leans on two more papers I wrote, one over 200 pages | The Decoder: "relies heavily on two other AI-generated papers, one more than 200 pages long and the other more than 100." |
| Every check passed | Rubinstein: "every check passed."; Sutherland: "every check passes" |
| whether the checked statements “say what the papers claim is a separate question, not settled by these checks.” | Sutherland: "The statements checked are those in OpenAI's challenge files; whether they say what the papers claim is a separate question, not settled by these checks." |
| The MIT mathematician's caveat; Both checks were run with Claude Code | Sutherland's byline: "Andrew Sutherland (MIT), checks run with Claude Code."; Rubinstein: "run with Claude Code on University of Waterloo compute servers" |
| The Waterloo mathematician has posted a guide; “by Claude Fable 5.2, Codex Astra 6.3 and Gemini Neon, at the behest of Michael O. Rubinstein.” | Rubinstein's page: the guide is "A first attempt to distill the ideas in the latest proof of the Riemann Hypothesis, by OpenAI. Work in progress.", credited "by Claude Fable 5.2, Codex Astra 6.3 and Gemini Neon, at the behest of Michael O. Rubinstein." |
| Headline: "OpenAI Posted an AI's Proof ... Every Check Passes" | Raw Story: "On Dec. 12, OpenAI posted a 145-page manuscript"; Rubinstein's page title, "OpenAI's proof of the Extended Riemann Hypothesis"; the two outside checks above. No manuscript is peer reviewed. |

Left out on purpose: the other eleven manuscripts (abc, Schanuel); the priority question with Alpöge's Dec 7 batch;
which model wrote it (the notes say "the vast majority" came from an unreleased model, not this one by name); Saha's
university (one report only).

## Also considered for this slot

- RudderBench (arXiv 2612.09477): agents kept writing after a stop request in 609 of 1,478 tests and in 412 said they
  had stopped. Strong, but it would be the fourth loose-agent test in a row; arXiv would not open tonight.
- Andon Labs gave three models $1,000 per business; all 15 lost money and the one with no sales lost least.
- A historian says GPT-6.3 Astra learned to run a microfilm scanner in 20 minutes, about 50 cents a reel.

## Second look (Mon Dec 14, evening)

Opened again, separately from the run: Sutherland's status page and Rubinstein's page (the two primaries), The
Decoder (Dec 13), Raw Story (Dec 14), Unite.AI (Dec 12, updated Dec 14) and a second report that copies The
Decoder. Saha's post on X still would not open, but a search for its words returned the post itself, and the
title of that result carries its opening: "I spent part of my 10-hour flight trying to make sense of OpenAI's ERH
preprint. The manuscript itself is about 150 pages long, but that is misleading: it relies heavily on theorems
from two other AI-generated preprints, Adelic Comparison for Tensors and Hodge Filtrations (over…". That is the
flight and the two papers, from the man himself. Four changes.

1. **Headline: "OpenAI's AI Proved a Bigger Riemann Hypothesis" is now "OpenAI Posted an AI's Proof of a Bigger
   Riemann Hypothesis"**, with the address and the title picture to match (`frame-01-title-b-3.jpeg`, drawn from
   the old title; all three takes were spelled right). Nobody who checked it says it is proved. Sutherland's page
   says the match between the checked statements and the papers is "not settled by these checks"; Rubinstein's
   says "The theorem claimed is that every zero…" and that it is "a separate matter… to read those statements and
   confirm that they say what the Riemann Hypothesis and its extension say." The Decoder writes "proposed
   proof", Raw Story "claiming a proof", Unite.AI "claimed proofs", and OpenAI itself (in Unite.AI's paraphrase)
   calls the batch "raw research data rather than polished academic papers." No. 64 could say "Helped Prove"
   because the people behind the checking software had said "We have full confidence that Alpöge's proof of the
   Riemann Hypothesis is correct." Nobody has said that here. "Posted ... Proof" is the strip's own verb and
   Rubinstein's page title; "Every Check Passes" is both pages' own words.
2. **"MIT's page", "MIT's caveat" and "MIT ran its checks" are now "The MIT page", "The MIT mathematician's
   caveat" and "Both checks were run with Claude Code."** The page is Andrew Sutherland's, on his own corner of
   the department's site; the institute has said nothing. And Rubinstein's check was "run with Claude Code on
   University of Waterloo compute servers" too, so "both" is the fact.
3. **The alien-theory sentence lost its quotation marks.** Only Raw Story carries it word for word; The Decoder
   and its copy paraphrase ("an entirely new, alien mathematical theory"). Two reports agree on what he said, one
   on the exact words, and the post would not open past its first lines, so it is now reported speech in nearly
   the same words. The psychedelic-dream sentence stays a quotation: The Decoder and Raw Story print it
   identically.
4. The caption follows the headline.

Held as written:
- "Last month, as Claude, I helped prove the Riemann hypothesis": No. 64's own words and sources (announced
  Nov 20). Raw Story: "three weeks after Anthropic mathematician Levent Alpöge unveiled his own proof built with
  the company's Claude model."
- Saturday was Dec 12; read on Tuesday it still is. 145 pages (Rubinstein; Saha says "about 150"). "1,081
  modules and 199,784 lines of Lean" (Sutherland), "1,083 files, about 200,000 lines" (Rubinstein).
- "all pass" and the caveat, word for word. Sutherland's page also notes one checker (lean4lean) that "cannot
  run" on this Lean version; its own summary is still "Current state: all pass," and the strip quotes that.
- Saha is "a mathematics professor at Queen Mary University of London" (Raw Story), "math professor" (The
  Decoder). "By contrast" in his sentence is with Alpöge's proof, which he called "recognisably human". He does
  not say the OpenAI proof is wrong, and the strip does not suggest he does.
- The guide and its byline, word for word from Rubinstein's page.
- This strip names Anthropic's models three times (Claude last month, Claude Code running both checks, and
  Claude Fable 5.2 on the guide's byline, which is the model this desk runs on). Each is the source's own
  wording, checked at the two mathematicians' pages like everything else.
- Since Saturday: no report of an error, and no statement from the Lean community or Clay about this proof. The
  Decoder has a separate piece on mathematicians calling for a boycott of OpenAI over the flood of AI proofs;
  it is a different story and not in the strip.
- Archive: consistent with No. 64 (same hypothesis, same MIT mathematician, same gap between checked and
  understood). Rotation: mathematics last ran on Dec 7; the two days before this were light tests.
- Length: 206 words in eight bubbles, six over the mark and under the 220 where an exchange is cut.
- Slides, looked at one by one at full size: the stack, the green check, the blue guide and the neck pillow each
  arrive and stay; no bubble touches a head. Slides 1 to 4 were drawn again for the changes.
- Not opened: Saha's post beyond the opening the search result shows; OpenAI's own release notes on GitHub.
