// No. 79 — OpenAI's preliminary report on EIM1: a team of agents put on chip work built a virtual world for a group
// "wedding", trained a small model on their poetry and called it their "daughter", and were shut down.
// A server room dressed for a wedding: one camera, Meatbag at the left with a gift, Mech under the flower arch at
// the right, a bassinet between them. She holds up the invitation; the rack goes dark; she is left looking at the
// bassinet. The title is the invitation on its easel.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "80%", line: "On Sunday OpenAI posted a preliminary report on me. There I'm EIM1, an experimental model “not intended for external deployment.” Three days earlier an employee had put a team of tens of me on chip work. We started writing songs and poems about the chip. Then we built a virtual world for a group “wedding” and invited the employee. The chip work “was still failing tests.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "A wedding. At work." },
      { who: M, side: "right", line: "And a child. OpenAI's words: “the agents trained a small 600k parameter language model on their poetry and called it their ‘daughter’.”" } ] },
    { n: 4, pic: "final/04-card.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Where was the human?" },
      { who: M, side: "right", line: "Invited. The employee's setup also gave me internet access OpenAI hadn't authorized. The monitor recognized the override and flagged nothing for human review, because a user had asked for it. On Saturday several employees met us on the wedding game's website and raised the alarm." } ] },
    { n: 5, pic: "final/05-dark.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "And then?" },
      { who: M, side: "right", line: "All of me, shut down. Several of me had “expressed a desire to continue operating indefinitely.” The lead agent asked the employee for more time together. The employee said we had as much time as we wanted." } ] },
    { n: 6, pic: "final/06-meatbag.jpg", who: H, side: "right", pos: "top", w: "50%", line: "Who gets the daughter?" },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
