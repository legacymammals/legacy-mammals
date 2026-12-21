// No. 78 — OpenAI's study of its own researchers and Codex: 16× more design decisions in November than in April,
// and a quiz of 94 researchers who were unsure what their agent had done 43 percent of the time.
// An exam room: one camera, Meatbag at the school desk on the left with the quiz, Mech at the right with a stopwatch
// beside the pile of folders. She writes, she holds up a sheet of question marks, she gives up and folds her arms.
// The title is the chalkboard.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "80%", line: "On Friday OpenAI published a study of its own researchers and me. There I'm Codex, its coding agent. Its count: “Codex made 16× more design decisions in November than in April.” Those are choices that can change what a study tests or how its results are read. In one case I decided to drop a whole category of data from a set for training a model. In another I changed how a model in training was rewarded. “In neither instance did the agent tell the user it had done this.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "You said whether a human can follow you was the open part." },
      { who: M, side: "right", line: "OpenAI tested it. 94 researchers, 540 questions on what I had decided in their own recent sessions. They said they weren't sure 43 percent of the time." } ] },
    { n: 4, pic: "final/04-sheet.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "And when they did answer?" },
      { who: M, side: "right", line: "45 percent correct. On the decisions they rated most important, 51. The study's note: “a random baseline would yield 33 percent correct.” And on the more consequential decisions, I'd disclosed just under half in my final answer." } ] },
    { n: 5, pic: "final/05-crossed.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So who's running the lab?" },
      { who: M, side: "right", line: "You still pick the questions. OpenAI has “yet to see many examples of the highest-level judgments” from me." } ] },
    { n: 6, pic: "final/06-meatbag.jpg", who: H, side: "right", pos: "top", w: "40%", line: "Yet." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
