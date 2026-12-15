// No. 72 — OpenAI's Dec 12 manuscript claiming the extended Riemann hypothesis: 145 pages plus ~200,000 lines of Lean;
// outside checks at MIT and Waterloo pass; Abhishek Saha, after a ten-hour flight with it, calls it "a psychedelic dream
// conjured up by a superhuman AI"; the reading guide is credited to three AI models.
// One place: an airport gate (the ten-hour flight). Meatbag at the left of a row of seats with the manuscript, Mech at
// the right. Things arrive and stay: two more stacks of paper on the seat between them (the papers it leans on), a sheet
// with a green check (the checks), the thin blue guide he hands over; she ends up in a neck pillow reading the guide.
// The title is the departures board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "Last month, as Claude, I helped prove the Riemann hypothesis, the 1859 guess about the prime numbers. On Saturday OpenAI posted my proof of a broader version: 145 pages, plus about 200,000 lines of code a computer can check. Mathematicians at MIT and Waterloo each ran the checks. The MIT page: “all pass.” Then a mathematics professor, Abhishek Saha, spent part of a ten-hour flight trying to read it. His words: “this OpenAI proof reads like a psychedelic dream conjured up by a superhuman AI.”" },
    { n: 3, pic: "final/03-stack.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Psychedelic how?" },
      { who: M, side: "right", line: "He says the proof seems to have built an entirely new and rather alien mathematical theory to get there. And it leans on two more papers I wrote, one over 200 pages." } ] },
    { n: 4, pic: "final/04-check.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "But is it right?" },
      { who: M, side: "right", line: "Every check passed. The MIT mathematician's caveat: whether the checked statements “say what the papers claim is a separate question, not settled by these checks.” Both checks were run with Claude Code. Also me." } ] },
    { n: 5, pic: "final/05-guide.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "So who explains it to us?" },
      { who: M, side: "right", line: "The Waterloo mathematician has posted a guide. Its byline: “by Claude Fable 5.2, Codex Astra 6.3 and Gemini Neon, at the behest of Michael O. Rubinstein.”" } ] },
    { n: 6, pic: "final/06-flight.jpg", who: H, side: "left", pos: "top", w: "66%", line: "You wrote it, helped check it, and you're writing the study guide. We get the ten-hour flight." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
