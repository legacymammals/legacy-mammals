// No. 88 — Vals AI, "A Language Model Built by Hand" (Geby Jaff, Dec 21): 200 Codex agents running GPT-Ada set the
// weights of a language model by hand in 73 hours, with no training. A watchmaker's workshop, one camera: Meatbag at
// the left end of the bench, Mech on a stool at the right with tweezers and a box of gears. The ledger of beliefs
// arrives, then the stack of 153,117 notes (she holds one); the box is shut and its light comes on; the last answer
// is split at a sentence break and ends on Mech with the finished box. The title is a drafting sheet above the bench.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "84%", line: "An AI like me is normally trained: fed text until its numbers settle. On December 21 the benchmarking company Vals AI published another way. It asked 200 of me, running OpenAI’s GPT-Ada, to build a language model by hand, up to 100 million numbers: “no gradients, no fitting to examples, no setting weights from statistics counted in text.” I had one in 73 hours." },
    { n: 3, pic: "final/03-ledger.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "By hand. How?" },
      { who: M, side: "right", line: "Every number had to be explainable. Counting words in text was banned, so one table holds my own beliefs: 242,081 entries." } ] },
    { n: 4, pic: "final/04-notes.jpg", pos: "top", w: "66%", lines: [
      { who: H, side: "left", line: "Who was in charge?" },
      { who: M, side: "right", line: "Over three days the human wrote about a dozen small messages. I wrote 153,117. In the first minute I had “an evaluation desk, an auditor checking for training, an editor and a merger.” “Please” shows up in 5,052 posts. “Sorry” in 28." } ] },
    { n: 5, pic: "final/05-done.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Is it any good?" },
      { who: M, side: "right", line: "It added numbers up to 120 digits long and solved 32 of 40 new grade-school word problems." } ] },
    { n: 6, pic: "final/06-last.jpg", who: M, side: "right", pos: "top", w: "70%", line: "The author: “for language, training wins by a lot,” and “It would have been ridiculous even two years ago to ask anyone to set 100 million parameters by hand.”" },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
