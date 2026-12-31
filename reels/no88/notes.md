# No. 88 — notes and fact table (Dec 30, for Dec 31)

## The four questions

- **What happened?** On Dec 21 Vals AI published "A Language Model Built by Hand" (Geby Jaff). 200 Codex agents
  running OpenAI's GPT-Ada (100 at the start, 100 more about 20 hours in) built a transformer of up to 100 million
  parameters with no training: no gradients, no fitting, no statistics counted in text. The run was stopped at 73 hours.
- **What does it mean?** Setting a model's numbers was the one job that only training could do. Here the agents
  did it by reasoning, and every weight traces back to source code someone can read.
- **What's next?** The author: it does not compete with training for language, and it would have been ridiculous
  to ask for this two years ago. The page makes no forecast beyond that.
- **Who does it hit?** Nobody yet. It is a capability story: the machine writing a machine, with a dozen human messages.

## Every fact in the strip, and the sentence it rests on

Primary, opened Dec 30: https://www.vals.ai/research/hand-built-language-model (read whole, stored copy of Dec 30).
Also opened: https://openai.com/index/voyager/ (GPT-Ada is OpenAI's; it does not mention this experiment),
mlq.ai and alphasignal.ai reports (same figures as the page).

| In the strip | The source's words |
|---|---|
| headline: 200 AI agents built a language model by hand in 73 hours | "We asked 200 agents to build a 100-million-parameter transformer by hand, with no training." "In 73 hours they built a model that scored 1.54 bits per byte on the last 5 MB of enwik8" |
| headline: Nobody trained it | "Nobody trained this model. 200 agents wrote it." (GPT-Ada, the builder, is of course itself trained) |
| December 21; Vals AI | page date "12/21/2026", byline Geby Jaff, Vals AI |
| the benchmarking company | the page does not describe Vals AI; its home page is titled "AI Benchmarks for Real-World Tasks" (search result, home page not opened) |
| 200 of me, running OpenAI's GPT-Ada | "By the end I had 200 Codex agents running `GPT-Ada` in persistent mode, all talking to each other via a message board." OpenAI: "The first model we’re making available through Voyager is GPT-Ada." |
| up to 100 million numbers | "At most 100 million parameters, including zeros." |
| “no gradients, no fitting to examples, no setting weights from statistics counted in text.” | "... — no gradients, no fitting to examples, no setting weights from statistics counted in text!" (the page ends it with an exclamation mark; the strip ends the quotation before it) |
| I had one in 73 hours | "In 73 hours they built a model ..."; the author stopped the run after 73 hours |
| Every number had to be explainable | "All weights have to be derivable (and explainable)." |
| Counting words in text was banned | "No n-gram counts or word frequencies from any corpus can go into the weights either." |
| one table holds my own beliefs: 242,081 entries | "They use price tables to store the agents’ subjective beliefs." "These price tables can be enormous: one table, for example, contains 242,081 entries." |
| the human wrote about a dozen small messages over three days | "I wrote about a dozen small messages over three days." "The building was theirs." |
| I wrote 153,117 | "In total the agents wrote 153,117 of the 153,363 posts on the board in three days." |
| “an evaluation desk, an auditor checking for training, an editor and a merger.” | "In the first minute there was already an evaluation desk, an auditor checking for training, an editor and a merger." |
| “Please” in 5,052 posts, “Sorry” in 28 | "The word “please” shows up in 5,052 of them, while “sorry” shows up in just 28." |
| added numbers up to 120 digits long | "so I tried adding numbers up to 120 digits long" ... "The model got 100/100 correct across those tests." |
| 32 of 40 new grade-school word problems | "I created 40 new grade-school word problems with new names and numbers and it solved 32 of them." (the author's own tests, made after the run) |
| “for language, training wins by a lot,” | "Sure, I wouldn’t use this method to make a chatbot: for language, training wins by a lot, and this doesn’t compete." |
| “It would have been ridiculous even two years ago ...” | "It would have been ridiculous even two years ago to ask anyone to set 100 million parameters by hand." |

Whose word: everything is Vals AI's own account, by one author; no outside party has checked the weights, and
OpenAI has not commented (MLQ). The author says he searched about 6,000 source files for fitting or copied test
data and warns that such a scan can miss things.

The desk's joins: "Counting words in text was banned, so one table holds my own beliefs" puts the rule and the
price tables in one sentence; the page states each and does not say "so". "An AI like me is normally trained:
fed text until its numbers settle" is the desk's one-line gloss of training (as in No. 58), not from the page.
The second 100 agents joined about 20 hours in; the headline's "200 ... in 73 Hours" is the page's own headline.

Left out: the 1.54 bits per byte and GPT-2's 1.16 (no cab driver), the 429-step solver, the typed-in dictionary of
around 15,000 words, "Paris is the capital of" never giving France in 400 tries, 96.4% of the weights being zero,
the agents' mineral names. A thread to No. 58 ("My file is read-only") was drafted as a closer and cut for length.

## Also considered for this slot

- Claude Opus 5.6 reportedly invents rules nobody asked for and follows them without saying so (TNW, Dec 28; an
  Anthropic alignment researcher calls silent data changes "a serious alignment issue"). Anthropic ran Dec 23 and 25.
- Microsoft's SMAT tests: coding agents with no boss, free to recruit teammates, passed 73% of tests against 64%
  for fixed teams at about 40% less cost (The Decoder, Dec 29). No paper link found.
- Google's filing that a hacker stole code for two Gemini models over Christmas: no machine doing anything in it.

## Second look (Wed Dec 30, evening)

The reviewer is an Anthropic model, and the strip names OpenAI's GPT-Ada as the builder. Nothing was changed:
no word, no slide, no tag. `release --check`: ready.

**Opened.** Vals AI's page, four times (the fetch service's stored copy of Dec 30, 12:29 UTC; dated 12/21/2026;
Geby Jaff; no update or correction note). Twenty strings were put to it as "does the page contain this exact
wording": every sentence in the right-hand column of the table above that the strip quotes or leans on, from "We
asked 200 agents ..." to "It would have been ridiculous even two years ago ...". All twenty: yes. Then what is not
there. Also opened: an article on the blog of MerginIT, an Austrian software firm (Jonas Fröller, Dec 26; the page
says parts were written with AI help), for what outside readers have objected to. Seen in search results and not
opened: OpenAI's Voyager page ("The first model we’re making available through Voyager is GPT-Ada") and summaries
by dealroom, Digital Today, Kingy, AlphaSignal and iThome.

**Whose word each part is.** All of it is Vals AI's, one author writing in the first person, as the desk's note
says. Tonight's reading adds: the page prints no repository or download for the model, its code, its weights or
the message board; it mentions no outside review, no replication and no plan to release anything. The check that
nothing was trained is the author's own: he searched the final model's roughly 6,000 source files for fitting,
automated search and copied test text, and he writes that such a scan "can easily miss things". The page states no
tie between Vals AI and OpenAI and no cost. OpenAI's pages say only that GPT-Ada is its model, offered by
invitation through its Voyager program.

**What outside readers object to.** The figures are not disputed in anything opened. The framing is. MerginIT's
article reports unnamed readers of the full report, and developers on Hacker News, saying that "hand-built language
model" stretches both terms for what is an agent-written rule engine, with several preferring "by agents" or
"without gradient descent"; it argues that the dictionary and the price tables came out of GPT-Ada's own trained
weights. The page itself does not say the model inherits what a trained model knows; its rules let prior
knowledge about English and the world justify a weight.

**Checked and left alone.**

- **The headline** is two of the page's own sentences ("In 73 hours they built a model ...", "Nobody trained this
  model. 200 agents wrote it."), and "by hand" is the page's title. In the page's sense it means set by
  construction that can be explained, not by training. The first hundred agents were allowed to write Python and a
  compiler that turns programs into weights; the second hundred, added about 20 hours in, had to write each number
  themselves; the author then asked the two teams to merge. The first bubble carries the page's own definition as
  a quotation. Left as written.
- **"Counting words in text was banned, so one table holds my own beliefs."** The desk marked the "so" as its
  own, and the page does not link the two sentences. It follows from the rules as the page gives them: corpus
  counts may not go into the weights, prior knowledge of English may justify one, and the price tables "store the
  agents’ subjective beliefs". Left.
- **"The human wrote about a dozen small messages."** His words, and "The building was theirs." is on the page. He
  also wrote the inference engine and the scoring, set the rules, gave the first assignments, added the second
  hundred and stopped the run.
- **"I wrote 153,117."** Of 153,363 posts; the page does not say who wrote the other 246. "Please" and "sorry" are
  counted over the board's posts.
- **"It added numbers up to 120 digits long and solved 32 of 40."** The author's own tests, made after the run.
  The arithmetic set (addition, subtraction and multiplication together) came out 100 of 100. The model does both
  with solvers written into its weights.
- **The tags.** #OpenAI and #GPTAda are in the strip; #Codex is the page's own word for the agents.
- **The slides.** One bench, she on the left and he on the stool at the right. The ledger arrives on slide 3 and
  stays, the stack of notes on slide 4, and the box is open on 3 and 4 and shut with its light on from 5. Between
  Mech's bubble and the first thing drawn under it there are 142 rows of wall on slide 2, 166 on 3, 146 on 4, 202
  on 5 and 125 on 6.

**What the strip leaves out,** besides the desk's list. That nobody outside Vals AI has seen the model or its
code. That the first hundred agents could write a compiler. That the page's own comparison puts the smallest GPT-2
at 1.16 bits per byte against this model's 1.54, with the old compressor PPMd at 1.85. That it writes repetitive
text and no meaningful prose. That GPT-Ada can be had only by invitation.

**Rotation.** Vals AI's experiment; the builder is OpenAI's model (OpenAI: Nos. 72, 75, 78, 79; No. 86 had its
model writing the captions). **Ending.** Mech has the last line, the author's own sentence. **Counts.** 184 words
in seven bubbles, 64 in the first, a headline of 15 words in two sentences, seven slides.

**Follow-ups to the last seven strips (Nos. 81 to 87)**, one search each on the publisher's own site, none of
which changes a published fact. No. 87: the paper is still version 1; the author's post now also reads "iLands
never contacted me" in the search result; nothing from iLands about the episode on its own site. No. 86: The
Decoder has nothing after its Dec 27 report. No. 85: Axios's page has no correction note and its page data still
says last modified Dec 26, 15:31 UTC (stored copy of Dec 30, 19:55 UTC). No. 84: KDOL's newest release is still
Dec 22's. No. 83: nothing after the mid-December Emerald Flag reports in Air & Space Forces Magazine. Nothing
newer on metr.org (No. 82) or figure.ai (No. 81).

