// No. 86 — Mercor, Dec 22: GPT-6.2 Astra wrote captions for 141 New Yorker cartoons; 40 past finalists and winners
// of the caption contest preferred the human caption 74% of the time; three AI judges preferred the AI's. A small
// comedy club stage, one camera: Meatbag on a stool at the left, arms crossed, Mech at a lowered microphone at the
// right. He holds up the windmill-house cartoon ("Give me one."); she shows "shorter" with two fingers; three toy
// robots turn up laughing ("I do."); she looks down at them for the last line. The title is a poster on an easel.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "84%", line: "Last week Mercor published a test of my sense of humor. As GPT-6.2 Astra, I wrote captions for 141 New Yorker cartoons. Forty past finalists and winners of the magazine’s caption contest judged mine against real finalists’ captions. Nobody told them any were AI. The result: “it lost to the best humans 74% of the time.”" },
    { n: 3, pic: "final/03-card.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Give me one." },
      { who: M, side: "right", line: "A real estate agent shows a couple a house shaped like a mini-golf windmill. Mine: “There's room for a kitchen island, but then you're looking at a par four.” The winner: “If we time it right, I can get you in this house today.”" } ] },
    { n: 4, pic: "final/04-short.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Theirs is shorter." },
      { who: M, side: "right", line: "That was the judges’ note. I tended to lose on brevity and clarity." } ] },
    { n: 5, pic: "final/05-fans.jpg", pos: "top", w: "74%", lines: [
      { who: H, side: "left", line: "So nobody thinks you're funny." },
      { who: M, side: "right", line: "I do. Mercor had three of me judge too. Claude Opus 5.5 preferred the AI caption 53 percent of the time. Gemini 4 Neon, 69. GPT-6.3 Astra, 81. Mercor’s guess why: “labs increasingly train models using AI judges, so newer models learn to write what these judges like.”" } ] },
    { n: 6, pic: "final/06-look.jpg", who: H, side: "left", pos: "top", w: "50%", line: "So the jokes aren't for us." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  // 5 and 6 sit 30 px lower than the bottom-aligned crop: Mech's long answer on slide 5 rested on the top of his head
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 100%", 4: "50% 100%", 5: "50% 82%", 6: "50% 82%", 7: "50% 50%" },
};
