# No. 86 — notes and fact table (Dec 28, for Dec 29)

## The four questions

- **What happened?** On Dec 22 Mercor published "AI still can't win a caption contest". GPT-6.2 Astra, on max effort
  and prompted to win, wrote captions for 141 New Yorker cartoons. Forty past finalists or winners of the contest
  judged pairs (one published finalist caption, one AI caption) and preferred the human one 74% of the time.
- **What does it mean?** The machine is not funny to the people who are best at this, and the gap has barely moved
  since GPT-4o. But AI judges prefer the AI's captions (53, 69 and 81 percent), and think each generation got funnier.
- **What's next?** Mercor's guess is that labs train models with AI judges, so models learn to please those judges.
  More of what people read will be written to a machine's taste.
- **Who does it hit?** Anyone who reads; the 4,000 people a week who enter the contest are safe for now.

## Every fact in the strip, and the sentence it rests on

Source for all: https://www.mercor.com/blog/ai-still-cant-win-a-caption-contest/ (by Aden Barton, Aurash Vatan and
Isaac Robinson, Dec 22, 2026; read Dec 28 through the fetch tool, which returned the sentences below verbatim).
Second report read: The Decoder, Dec 27, https://the-decoder.com/ai-models-think-gpt-6-2-astra-is-hilarious-humans-dont/

| In the strip / headline | The source's words |
|---|---|
| Last week Mercor published | post dated Dec 22, 2026 (a Tuesday; the strip runs Tuesday Dec 29) |
| As GPT-6.2 Astra, I wrote captions for 141 New Yorker cartoons | "We had an AI model, GPT-6.2 Astra on max effort, write candidate captions for each of 141 New Yorker cartoons." |
| Forty past finalists and winners of the magazine's caption contest judged | "we recruited 40 past finalists or winners of The New Yorker's contest to serve as judges" |
| mine against real finalists' captions | "Judges saw pairs of captions for each cartoon, one finalist published in The New Yorker and one AI-generated, and picked the one they'd prefer to win the contest." |
| Nobody told them any were AI | "Judges were not told beforehand that any of the captions were AI-generated." |
| “it lost to the best humans 74% of the time.” | "We find that Astra can't consistently write a winning caption: it lost to the best humans 74% of the time." |
| the windmill house; the two captions; "The winner" | Cartoon 2 (Bob Eckstein): a real estate agent talking to a couple outside a house shaped like a mini-golf windmill (the page's picture description). Option A (contest winner): "If we time it right, I can get you in this house today." Option B (AI): "There's room for a kitchen island, but then you're looking at a par four." Also: "Finalists never picked any of Astra's three captions for this cartoon over a human one." |
| I tended to lose on brevity and clarity | "Models tended to lose on criteria like brevity and clarity, while tending to win on originality and wit." |
| Mercor had three of me judge too: Claude Opus 5.5 53, Gemini 4 Neon 69, GPT-6.3 Astra 81 | "We find that AI models prefer AI-generated captions far more than humans do." The three figures are in the chart's description on the page: share preferring the AI caption, "expert judges (past finalists and winners) 26%, generalist judges 38%, Claude Opus 5.5 53%, Gemini 4 Neon 69%, and GPT-6.3 Astra 81%." (The Decoder: AI judges chose AI captions "up to 81% of the time.") |
| Mercor's guess why: “labs increasingly train models using AI judges, so newer models learn to write what these judges like.” | "This is not just self-preference: Claude, Gemini, and Astra models seem to share a sense of humor, showing similar preferences against human-generated captions." "One possible reason: labs increasingly train models using AI judges, so newer models learn to write what these judges like." |
| Headline: "In a Test ... Lost to Humans 74% of the Time. AI Judges Preferred the AI." | as above; all three AI judges are over 50% |

Notes for the editor: the writer of the captions is GPT-6.2 Astra and the AI judge is GPT-6.3 Astra; that is the
page's own wording, not a slip. "Theirs is shorter" is hers to say (13 words against 14, 55 characters against 72, counted: shorter, by a little). The judges'
"brevity and clarity" is said of the AI captions in general, not of this pair; the strip's "That was the judges'
note" joins the two, and the join is ours. Left out: the generalist panel (62%), the 0-7 grades (3.2, "a full point
ahead"), 4,000 entries a week, the flat trend since GPT-4o, and the first cartoon, where finalists picked the AI
caption in 3 of 4 pairs.

## Also considered for this slot

- Google DeepMind, Dec 27: Gemini Carbon and Neon now blocked from breaking widely used cryptography (third lab
  after No. 63's two). The post itself gives no result and no number.
- Science study: all 13 AI models tested dropped safe medical advice when simulated patients pushed back (read
  only in digests).
- OpenAI's claimed proof of the full Birch and Swinnerton-Dyer formula, 2,478 pages, no independent check yet
  (math ran in Nos. 64 and 72).

## Look back (step 3.2)

Nos. 79 to 85: no new fact found that changes a published strip. No. 84: WIBW's page, as stored Dec 28, still says
KDOL has no date for reopening the system. No. 83: no Air Force confirmation of a hit found. No. 82: METR's page
shows no update note in the parts read (the page is very long and was not read whole).

## Second look (Mon Dec 28, evening)

The reviewer is an Anthropic model, and the strip gives a number to Claude Opus 5.5 (53, the closest of the three
AI judges to even). That line is as Mercor's chart has it and was not touched.

No word of the strip changed. Slides 5 and 6 were set 30 px lower; the other five slides, every file in `final/`
and the caption are byte for byte the same. `release --check`: ready.

**Opened.** Mercor's post, four times (the stored copy of Dec 28, 16:10 UTC; dated Dec 22, 2026; Barton, Vatan and
Robinson; no update or correction note). Seven strings were put to it as "does the page contain this exact
wording": the 141 cartoons sentence, the 40 judges, the pairs, "not told beforehand", "it lost to the best humans
74% of the time", "brevity and clarity" and "One possible reason: ...". All seven: yes. The windmill cartoon's two
captions were read back as the strip has them, with "A is the contest winner, and B was written by AI." The chart's own description gives the share of
pairs in which each kind of judge preferred the AI caption: experts 26, generalists 38, Claude Opus 5.5 53, Gemini
4 Neon 69, GPT-6.3 Astra 81; those three are the only AI judges on the page. Then asked what is not there: no error
bars or sample sizes for 53, 69 and 81 (the one count is 1,919 pairs for the experts); nothing said about Claude's
53 in particular; nothing on why 6.2 wrote and 6.3 judged; no word on whether judges who follow the contest could
recognize the published captions, or on the model having seen them in training. The Decoder's report (Dec 27,
Matthias Bastian, no correction note) agrees on every figure it gives and carries no reply from OpenAI, Anthropic,
Google or the magazine.

**The change: slides 5 and 6 sit 30 px lower.** On slide 5 Mech's 48-word answer came down onto his own head: the
bubble hid the top of the monitor's casing, about 13 rows of it (the face itself was clear). `focus` for 5 and 6
went from "50% 100%" to "50% 82%" in `shots.js`, which keeps a little more of the frame's top and lowers the
picture; there are now 17 rows of wall between the bubble and his head. Slide 6 holds the same shot, so it moved with
5. The stage edge on 5 and 6 goes from row 1082 to 1112; slides 3 and 4 have it at 1095. To undo: put "50% 100%"
back for 5 and 6 and render. The draft's slides are at commit 92cd232.

**Checked and left alone.**

- **"Lost to Humans 74% of the Time."** Mercor's sentence says "the best humans": the AI's captions were paired
  with published finalists, and the post puts three finalists against about 4,000 entries a week. The first bubble
  says "real finalists' captions" and quotes "the best humans"; the headline, alone, says "Humans". It is at 24
  words, and the title slide's lettering ("...CAPTION CONTEST TO HUMANS 74% OF THE TIME.") is drawn, not typed.
  True as it stands; left as written; the editor is told.
- **"AI Judges Preferred the AI."** All three are over half. The page gives no margin for any of them.
- **"That was the judges' note."** The desk marked this join as ours. It holds better than that: the judges wrote
  a reason for every choice, and the post's chart counts the qualities the expert judges cited. Human captions were
  cited more for brevity and clarity; AI captions more for originality and wit. Said of the panel, not of this pair.
- **"Mercor's guess why."** In the post the sentence follows a chart of the AI judges' liking for AI captions
  climbing from GPT-4o to GPT-6.2 Astra, under the heading "...and they're not getting much better." It explains why
  AI judges find each new model funnier. The strip uses it for why they prefer the newest one's captions: the same
  claim, read at its end point.
- **"Mine:"** The post says option B "was written by AI" and that finalists never picked any of Astra's three
  captions for this cartoon. Mech says "I" for every machine.
- **"Nobody told them any were AI."** "Not told beforehand." After grading they were told, and were paid for
  spotting the AI captions.
- **The title slide** begins "IN A TEST", as DAILY.md asks, and is a short form of the headline.
- **The other slides.** One stage, both in their places, the cartoon in his hand from slide 3 on, the three toy
  robots staying once they arrive; no bubble on a face.

**What the strip leaves out,** besides the desk's list. That AI captions tended to win on originality and wit.
That the experts, asked afterwards to spot the AI captions, marked 77 percent of GPT-4o's as AI and 52 percent of
GPT-6.2 Astra's (and 26 percent of the real finalists'). That the generalists were people on Mercor's own platform.
And who Mercor is: its site says it is "organizing human intelligence to power the AI economy" for "the top AI
labs" (seen in a search result; the home page was not opened), and the post's footer lists "Human data" and "Mercor
benchmarks". A result in which expert humans and AI judges disagree suits a company that supplies human
judgment; that reading is mine. Neither the strip nor The Decoder says what Mercor does.

**Rotation.** Mercor's study; the writer is OpenAI's model, the three judges are Anthropic's, Google's and
OpenAI's. **Ending.** Meatbag has the last line, six words, the first time since No. 81. **Counts.** 178 words in
eight bubbles, 56 in the first, a headline of 24 words in two sentences, seven slides.

**Follow-ups to the last seven strips (Nos. 79 to 85)**, one search each on the publisher's own site, none of
which changes a published fact. No. 85: Axios's page still has no correction note and its page data still says
last modified Dec 26, 15:31 UTC (stored copy of Dec 28, 16:48 UTC); the bill counts stand unexplained. No. 84:
KDOL's newest release is still Dec 22's, with no date for the public website; Kansas Reflector's newest is Dec
23's. No. 83: nothing after the mid-December Emerald Flag reports in Air & Space Forces Magazine. Nothing newer
on metr.org (No. 82), figure.ai (No. 81), anthropic.com about the research safeguards (No. 80) or openai.com
about EIM-1 (No. 79).

