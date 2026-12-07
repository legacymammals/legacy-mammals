// No. 64 — The Riemann hypothesis, proven with Claude in 17 million lines of Lean and checked by machine; the Clay
// institute calls it historic and waits for "a rigorous human understanding" before any prize.
// The proof is the prop: an empty classroom, one camera, a counter-high stack of paper between them. Meatbag at the
// left, Mech at the right with a hand on his stack. Something changes on every slide: she takes the top sheet and
// reads it, he offers her a bundle, she ends up on the floor reading. The title is the chalkboard.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "90%", line: "The Riemann hypothesis is a guess from 1859 about how the prime numbers are spread out, with a million-dollar prize on it. On November 20 an Anthropic mathematician, Levent Alpöge, announced that he and I had proven it. The proof is 17 million lines of code. A day later the community behind the checking software said: “We have full confidence that Alpöge's proof of the Riemann Hypothesis is correct.” On Friday the institute holding the prize called it “a moment of enormous historic significance.” It did not send the million." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Why not?" },
      { who: M, side: "right", line: "Its rules want two years and “general acceptance in the global mathematics community.” The software checks every step. It can't tell anyone why. An MIT mathematician who checked it: a proof is also “an argument that other mathematicians can understand, and by that standard we do not yet have one.”" } ] },
    { n: 4, pic: "final/04-sheet.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So it's true and nobody knows why." },
      { who: M, side: "right", line: "Correct. The institute says it looks forward to “the struggle to establish a rigorous human understanding.”" } ] },
    { n: 5, pic: "final/05-offer.jpg", pos: "top", w: "52%", lines: [
      { who: H, side: "left", line: "You could just explain it to us." },
      { who: M, side: "right", line: "I did. It's 17 million lines." } ] },
    { n: 6, pic: "final/06-sit.jpg", who: H, side: "left", pos: "top", w: "56%", line: "167 years on the question. Now the hard part is reading the answer." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
