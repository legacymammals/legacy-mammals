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
| Developers published a licence, MIT + NO CLAUDE: free for everyone except Anthropic | Axios: released Saturday, "grants anyone permission to freely copy and use a given piece of software — except Anthropic"; TNW: published by a GitHub group, MIT permissions to everyone except Anthropic |
| headline: Blocked From Helping You Build a New AI Model | A's classifier sentence; fine-tuning, RL and kernel work are not blocked (A: "not intended to block general coding work, traditional machine learning research, fine-tuning"), so the headline's "build a new AI model" stands for pretraining and bubble one says so |
| headline: Own Internal Models Have No Such Limit | B: "do not have these limits" |

Not used: "fewer than 0.1% of sessions" (A, Anthropic's estimate); "some legitimate research will be blocked, and
sometimes some unrelated work, as well" (B); star and view counts (reports differ: 1.3M views in eight hours, 2.9M by
Sunday; 9,900 and 13,000 stars); other critics' names; the 14-day waiting-period pilot (a separate post, Dec 21).
Meatbag's "not your competition" is her reading; Mech answers with the company's stated reason.
