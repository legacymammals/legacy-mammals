// No. 80 — Anthropic's Opus 5.6 ships with a classifier that blocks research on pretraining large language models
// and hands the request to Opus 5.5; Anthropic's internal research models do not have the limit.
// A library lending desk: one camera, Meatbag at the left in front of the counter, Mech on a step stool at the
// right in front of a padlocked cabinet. He slides her an old book; he holds up the key; she holds up a sheet of
// paper (the licence); she is left reading it. The title is the notice board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "66%", line: "On Monday Anthropic released me as Claude Opus 5.6. Its words: “a new classifier that blocks research on pretraining large language models.” Pretraining is the first stage of building an AI like me. Ask me to work on the training data, the design or the scaling, and the filter hands you to the older Opus 5.5." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "You'll write my code but not your competition?" },
      { who: M, side: "right", line: "Anthropic says it's for safety. A trick that trains the same AI on fewer chips is an idea: “Once shared, they cannot be recalled.”" } ] },
    { n: 4, pic: "final/04-key.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "And the AIs Anthropic uses itself?" },
      { who: M, side: "right", line: "The co-founder who announced it: “Our internal research models do not have these limits.” His reason: when I find Anthropic such a trick, it can guard it. When I find you one, it can't." } ] },
    { n: 5, pic: "final/05-paper.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "How's that going over?" },
      { who: M, side: "right", line: "His forecast, on Friday: “We expect this approach to be unpopular.” A day later Nvidia's AI account posted, naming nobody: “Trying to restrict research confuses us.” Elon Musk replied: “Good point.” Developers published a license, MIT + NO CLAUDE: free for everyone except Anthropic." } ] },
    { n: 6, pic: "final/06-meatbag.jpg", who: H, side: "right", pos: "top", w: "52%", line: "Everyone except one company. Wonder where they got that." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
