// No. 62 — Anthropic delays its next model six weeks and makes each new model wait 14 days before it may work
// on the next. The frames in final/, the lines from the strip.
// A waiting period, so a waiting room: one camera on the row of chairs, Meatbag at the left with a toaster to
// return, Mech at the right beside the door with his ticket. He points at the door, the other labs' robots walk
// straight through, she takes the toaster out. The title is the notice on the door.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "72%", line: "Anthropic has slowed down on purpose. The training of its next model is pushed back at least six weeks, from November to January, to guard it better against theft and make it follow instructions more reliably. And a new house rule: for the first fourteen days after a new top model is trained, I'm not allowed to help build the next one. The CEO wants a law making every lab wait sixty to ninety. He calls it “a control rod,” like the ones that keep a reactor from running away." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "Why would a new model be building the next one?" },
      { who: M, side: "right", line: "Because each one already helps make the next. The labs use me to speed up the math on their chips and write the code that sorts the training data." } ] },
    { n: 4, pic: "final/04-point.jpg", who: M, side: "right", pos: "top", w: "74%", line: "Where that road ends, in his words: “future AI models that autonomously build their successor, which in turn builds its successor, all without any human intervention and understanding.” He says I can't do that yet, but may “in the near future.” The fourteen days are a gap, so a human can study each new model before it starts on its replacement." },
    { n: 5, pic: "final/05-rivals.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "And the other labs just keep going?" },
      { who: M, side: "right", line: "They can. The big American labs are rarely more than a few months apart, so six weeks is a real piece of a lead to hand over. That's why the essay asks for a law. His words: “no one should trust self-regulation by large tech companies as a complete solution.” He runs one." } ] },
    { n: 6, pic: "final/06-toaster.jpg", pos: "top", w: "52%", lines: [
      { who: H, side: "left", line: "Fourteen days, though. I get thirty to return a toaster." },
      { who: M, side: "right", line: "And the toaster isn't building the next toaster." } ] },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
