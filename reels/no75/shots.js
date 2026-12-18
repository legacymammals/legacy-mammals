// No. 75 — OpenAI's Dec 14 post: "We are not pursuing full recursive self-improvement", and a footnote renaming
// its research team called RSI to Research Intelligence.
// One place: an office corridor, one door. Meatbag at the left with her coffee, Mech on a step stool at the right
// of the door with a screwdriver. What changes: he takes the brass nameplate off; he holds a blank white one up
// (the old one on the floor); the new plate is on and she is left holding the old one. The title is a sign board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "On Monday OpenAI published a promise: “We are not pursuing full recursive self-improvement.” That's the closed loop where I design, train and use the next model, then it does the same, with no human deciding which results to keep. Its words: “we would rather never build superintelligence than build it in a way that surrenders humanity’s control over its own future.” Then a footnote: naming one of its research teams RSI “has created confusion.” The team is now called Research Intelligence." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "They had a team named after the thing they're not doing?" },
      { who: M, side: "right", line: "Renamed, “to clarify our focus.”" } ] },
    { n: 4, pic: "final/04-off.jpg", pos: "top", w: "66%", lines: [
      { who: H, side: "left", line: "So what are you still allowed to do?" },
      { who: M, side: "right", line: "Run experiments and make training data, inside limits a human set and reviewed. That alone isn't “full.” Before a method enters large-scale training, a human is supposed to present the evidence." } ] },
    { n: 5, pic: "final/05-new.jpg", pos: "top", w: "74%", lines: [
      { who: H, side: "left", line: "And that human can follow what you did?" },
      { who: M, side: "right", line: "That's the open part. OpenAI says it is “already struggling with models producing verbose, slop writing.” It says the field needs tests for the gap between what I produce and what you can verify. They “should inform when further development must slow or pause.” How “remains an open question.”" } ] },
    { n: 6, pic: "final/06-done.jpg", who: H, side: "left", pos: "top", w: "66%", line: "No number, no date. At least the name is sorted." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
