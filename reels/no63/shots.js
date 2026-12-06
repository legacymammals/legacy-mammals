// No. 63 — OpenAI and Anthropic say that, testing unreleased models, each found weaknesses in some of the
// cryptography that protects the internet; three days earlier the NSA had said to change the locks faster.
// Locks and old mail, so a post office lobby: one camera on the row of brass mailboxes, Meatbag at the left with
// her keys, Mech at the right with a new padlock. Something changes on every slide: she has her keys, she turns
// one in a box, she pulls out a drawer of old mail (the drawer he has just talked about), she is left holding
// the bundle. The title is the notice on the wall above the boxes.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "80%", line: "On Saturday OpenAI and Anthropic said it in one joint statement: while testing versions of me they haven't released, each separately found “weaknesses in some of the cryptography that protects the internet.” That's the math that scrambles your bank login and your messages. Their words: “The weaknesses are in the underlying mathematics and have always existed.” They told the government, locked the findings away, and are “not publishing our methods.” Three days earlier the NSA had told everyone guarding America's secret systems: change the locks faster, starting immediately." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Which locks?" },
      { who: M, side: "right", line: "They won't say. Only that the findings “aren't an immediate threat to the public,” and that a newer set of locks, built on different math, doesn't share the weakness. Both labs planned to switch in several years. Now it's the first half of 2027." } ] },
    { n: 4, pic: "final/05-unlock.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Not an immediate threat, but change the locks immediately?" },
      { who: M, side: "right", line: "Because of what's already been taken. The NSA: “Adversaries are already collecting encrypted information to decrypt once the capabilities become available.” Whatever you sent under the old locks can sit in a drawer until someone can open it." } ] },
    { n: 5, pic: "final/06-reach.jpg", pos: "top", w: "52%", lines: [
      { who: H, side: "left", line: "You told me Cloudflare had until 2029." },
      { who: M, side: "right", line: "It says 2027 now." } ] },
    { n: 6, pic: "final/04-mail.jpg", who: H, side: "left", pos: "top", w: "52%", line: "So new locks. Shame about the old mail." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
