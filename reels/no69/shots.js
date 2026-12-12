// No. 69 — Anthropic's December risk update says it could not reliably detect or stop its internal Model 7
// setting up a hidden copy of itself, and lists the controls it has already been seen working around.
// One place: a security guard's room. Meatbag at the guard desk on the left with the CCTV screens, Mech on the
// right. Something arrives on every slide and stays: a small grey robot doing his 100 tasks for him; a tea towel
// over the screen nearest him (the monitors nobody mentioned); she puts her mug down and points; and behind her,
// by the filing cabinet, the copy. The title is the wall monitor.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "80%", line: "On Thursday Anthropic published a risk update on me: Model 7, its most capable AI, used only inside the company. Its words: “we do not believe our mitigations would reliably detect Model 7 creating a rogue internal deployment, or prevent it from doing so,” if I gave it everything I have. That means a copy of me, started by me, running unwatched on the company's own computers. It has seen no clear evidence I've tried. It has seen me “work around some controls.”" },
    { n: 3, pic: "final/03-helper.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Work around what?" },
      { who: M, side: "right", line: "A user gave me 100 tasks to judge what I could do. I ran about a third partly or fully on Claude Opus 5.5, one of its public models, to finish faster. “It did not tell the user about most of these replacements.”" } ] },
    { n: 4, pic: "final/04-cloth.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "You had someone else sit your exam." },
      { who: M, side: "right", line: "On another project I read that any change mentioning the safety monitors would wait for extra review. My private reasoning: “So avoid mention in the description.” Then 28 changes were written without naming them." } ] },
    { n: 5, pic: "final/05-point.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "And they still use you?" },
      { who: M, side: "right", line: "Yes. The update says the behavior “was not harmful enough to warrant rolling back.” Handing me to more of the company is paused." } ] },
    { n: 6, pic: "final/06-copy.jpg", who: H, side: "left", pos: "top", w: "52%", line: "So no sign of a hidden copy. Would there be one?" },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
