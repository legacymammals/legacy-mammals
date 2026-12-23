# No. 80 — notes and fact table (Dec 22, for Dec 23)

## The four questions

- **What happened?** On Fri Dec 18 Anthropic co-founder Sam McCandlish announced that, starting with the next Opus
  model, Claude would block work on LLM pretraining (data, tokenizers, architectures, optimizers, scaling), falling
  back to an earlier model. On Mon Dec 21 Opus 5.6 shipped with that classifier; blocked requests go to Opus 5.5.
  Anthropic's internal research models do not have the limit. Nvidia's AI account, Elon Musk and others objected
  over the weekend, and a "MIT + NO CLAUDE" licence appeared that excludes Anthropic.
- **What does it mean?** The most capable public model will not help outsiders with the first stage of building a
  rival; the maker keeps that use for itself and says the difference is that it can guard what it finds.
- **What's next?** Anthropic says it may add blocks to future models, "possibly including on RL work", and is working
  on accuracy; it supports a law for all frontier developers.
- **Who does it hit?** Anyone doing AI research with Claude, and (Anthropic's words) some unrelated work as well.

Rotation: last five were OpenAI (79, 78, 75), Canada (77), Anthropic's biology catalog (76). Anthropic again after
four days; the kind (who may build the next model) is near Nos. 62 and 75.

## Every fact in the strip, and the sentence it rests on

A = https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 ("Published Dec 21, 2026"; verbatim text read to about
three quarters of the page, which includes the pretraining section).
B = https://www.anthropic.com/news/expanding-safeguards-ai-research ("Published Dec 18, 2026", "By Sam McCandlish,
Co-Founder and Responsible Scaling Officer"; read in full).
Reports read: Axios Dec 20 (https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai), TNW Dec 20
(https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence), Benzinga Dec 21, Implicator Dec 20.

| In the strip | The source's words |
|---|---|
| On Monday Anthropic released me as Claude Opus 5.6 | A: "Published Dec 21, 2026", a Monday; the strip runs Wed Dec 23 |
| “a new classifier that blocks research on pretraining large language models.” | A: "We're launching Opus 5.6 with a new classifier that blocks research on pretraining large language models." |
| Pretraining is the first stage of building an AI like me | B: "pretraining, the first stage of building large language models (LLMs)." |
| the training data, the design or the scaling | A: "Opus 5.6's classifier will trigger on work involving pretraining data, tokenizers, architectures, optimizers, and scaling" (three of the five named; "design" is ours for architectures) |
| the filter hands you to the older Opus 5.5 | A: "... and reroute the request to Opus 5.5 instead." "When Opus 5.5 takes over in the conversation, users will see a notice." B: "Blocked work will fall back to an earlier Claude model automatically in our apps, and API developers can opt in." (the strip does not carry the apps/API difference) |
| Anthropic says it's for safety | B: "But we think it's the right thing to do for safety, and an important way to reduce the risks of accelerating AI development." |
| A trick that trains the same AI on fewer chips is an idea | B: "Another way is to improve its algorithms, so that it can do the same work with fewer chips." "These improvements are called compute multipliers (CMs)." "But compute multipliers are ideas." |
| “Once shared, they cannot be recalled.” | B, same passage; "they" = compute multipliers |
| The co-founder who announced it | B byline; Axios: "Anthropic co-founder" |
| “Our internal research models do not have these limits.” | B: "Our internal research models do not have these limits, for reasons I explain below." |
| His reason: when I find Anthropic such a trick, it can guard it. When I find you one, it can't. | B: "When our models help us find a compute multiplier, we can guard it, test the models we build with it, and slow down if we need to. When a released model helps someone else find one, we can't do any of that." |
| His forecast, on Friday: “We expect this approach to be unpopular.” | B (Dec 18, a Friday): "We expect this approach to be unpopular, and we know it's already frustrated some of our customers." |
| A day later Nvidia's AI account posted, naming nobody: “Trying to restrict research confuses us.” | Axios, TNW, Benzinga, Implicator all give the sentence; Saturday (Dec 19) evening US time; TNW: it "did not name Anthropic" |
| Elon Musk replied: “Good point.” | Axios, TNW, Benzinga, Implicator |
| Developers published a license, MIT + NO CLAUDE: free for everyone except Anthropic | Axios: released Saturday, "grants anyone permission to freely copy and use a given piece of software — except Anthropic"; TNW: published by a GitHub group, MIT permissions to everyone except Anthropic |
| headline: Blocked From Helping You Build a New AI Like It | A's classifier sentence ("blocks research on pretraining large language models") and B ("the first stage of building large language models"); "a new AI like it" is the headline's form of bubble one's "an AI like me". It was "a New AI Model" until the second look: see below |
| headline: Own Internal Models Have No Such Limit | B: "do not have these limits" |

Not used: "fewer than 0.1% of sessions" (A, Anthropic's estimate); "some legitimate research will be blocked, and
sometimes some unrelated work, as well" (B); star and view counts (reports differ: 1.3M views in eight hours, 2.9M by
Sunday; 9,900 and 13,000 stars); other critics' names; the 14-day waiting-period pilot (a separate post, Dec 21).
Meatbag's "not your competition" is her reading; Mech answers with the company's stated reason.

## Second look (Tue Dec 22, evening)

The reviewer is an Anthropic model, and this strip is about Anthropic. It was checked the way No. 79 (OpenAI) was
the night before, and the one change that touches how the company looks is set out first so the editor can undo it.

Opened again: A (the launch post) and B (McCandlish's post), plus Anthropic's Opus page
(https://www.anthropic.com/claude/opus). Sixteen strings were put to A and B as "does the page contain this exact
wording, character for character": the six from A and ten from B that the fact table quotes. All sixteen: yes. A's
pretraining section was read sentence by sentence (twenty sentences), and so were B's "Why we're limiting Claude's
AI research capabilities" (its first twelve) and "What about our own work?" (thirteen).

Two changes.

1. **The headline's "a New AI Model" is now "a New AI Like It"**, and the last line of the board on slide 1,
   "MODEL.", is now "LIKE IT." The block is on large language models, and Anthropic says so three times: A's
   introduction, "a narrow slice of AI research (LLM pretraining, not everyday coding or machine learning)"; A's
   pretraining section, the classifier is "not intended to block general coding work, traditional machine learning
   research, fine-tuning"; and the Opus page, "Opus 5.6 can help teams build and train traditional machine learning
   models" (recommendation engines, fraud detection, forecasting, classification). A fraud-detection model is a new
   AI model, and Opus 5.6 is sold as helping to build one, so "Blocked From Helping You Build a New AI Model" said
   more than the document does. The strip already had the exact thing in bubble one ("the first stage of building
   an AI like me"); the headline now says the same. The desk had seen this and let "a new AI model" stand for
   pretraining because bubble one explains; but the headline travels without the bubble (it is the post on X and
   the first line of the caption). The second sentence is untouched. The new headline is 22 words (it was 21).
   The picture: `final/01-title.jpg` was rebuilt from take 1 exactly as `art.py pad <take> <final> 0` builds it;
   the old last line was painted out with the board's own colour, and the new one was set from letters already on
   the board (L, E and the full stop from the old line, I from the line above, K from "BLOCKED", T from
   "ANTHROPIC'S", the last two widened to the last line's proportions). 10,840 pixels differ by more than 12
   levels, all inside the box around that line (x 318 to 606, y 692 to 790); outside it the largest difference is
   6 levels. To undo: `git checkout 4a78c13 -- reels/no80/final/01-title.jpg`, put "Model" back in the title,
   render, and run the caption tool.
2. **"licence" is now "license"** (slide 5). The archive has both spellings (center, catalog, authorized, behavior;
   but also defences, favour, organisations, behaviour, about ten in all), and no rule. The site is American, the
   thing is called the MIT license, and "licence" came in from a European report, so the strip says "license".
   `DAILY.md` step 4 now has a line choosing American spelling; the editor is told and can overrule it.

Slides 01 and 05 were rendered again (and their `web/` copies); 02, 03, 04, 06 and 07 are byte for byte the same.
The caption was rewritten by the tool because the headline changed. `release --check`: ready.

Checked and left alone:

- **"On Monday Anthropic released me".** A: "are available today on all platforms", and on all paid plans in the
  apps. (A also says the general release of Opus 5.6 had been held back to strengthen safeguards; that is over.)
- **"the filter hands you to the older Opus 5.5".** A: "reroute the request to Opus 5.5 instead"; a notice is shown.
  B: automatic in the apps, and "API developers can opt in". The strip's "you" is a person in the app.
- **"Anthropic's Own Internal Models Have No Such Limit."** B's sentence, word for word in bubble five. A, three
  days later, does not take it back: it says "we are sympathetic to the specific criticism that AI R&D within
  Anthropic should also have limits", and it does not say the internal models now have the classifier. What A and
  B say Anthropic does to itself is something else: its next major pretraining run delayed by at least six weeks, a
  14-day waiting period being tested before new models are used on capabilities research, outside evaluators with
  employee-like access, all of it voluntary. None of that is this block, so "no such limit" holds, and the strip
  does not say "no limits". It is not in the strip, as "no evidence that the incident affected anyone outside
  OpenAI" was not in No. 79: the company's reason is given twice (safety; it can guard what it finds).
- **"A trick that trains the same AI on fewer chips".** B ties a compute multiplier to training: one "might halve"
  "the number of chips needed to train a model to a given level of capability".
- **The reaction.** Three reports were opened tonight: Axios (Ben Berkowitz, Dec 20), TNW (Ana Maria Constantin,
  Dec 20) and Implicator (Marcus Schuler, Dec 20). All three give Nvidia's sentence in the same words, from the
  @NVIDIAAI account on Saturday evening; TNW says the post "did not name Anthropic"; all three give Musk's two
  words as a reply to that post; the license was published on Saturday by The Shop ("developers" in Axios, "a
  GitHub group" in TNW, "a web development agency" in Implicator) and gives MIT's permissions to everyone except
  Anthropic. One translated report has a different wording for Nvidia's sentence; the three English ones agree.
  Benzinga was seen only as a search result tonight. No report notes a correction, and none was found by search.
- **Pictures.** One room, both in their places on every slide. The book is in Mech's hands on slides 2 and 3 and on
  the counter from slide 4; the key is in his hand on 4 and 5; the paper is in hers on 5 and 6; the padlock is shut
  throughout. Nothing changes back.

Also true and unused: Nvidia is an Anthropic investor (TNW, Implicator); the license bars Anthropic's "internal
research models" by name (TNW, Implicator); Sonnet 5.6 has no such classifier (A).

Rotation: Anthropic has had Nos. 69, 74, 76 and now 80; seven of the last nine mornings (72 to 80) are OpenAI or
Anthropic. It is the week's loudest AI story and it stays; the editor is told.

Counts: strip 185 words in eight bubbles (the limit is 185), first bubble 56, headline 22 (the first draft under
the headline rule came in at 21).
