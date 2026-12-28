// No. 85 — Axios, Dec 26: bills introduced in Congress went from just under 9,000 (2017-18) to more than 13,500
// (2025-26), and the incoming House Administration chair says the House will "dramatically increase" the staff of
// the office that drafts its bills. A bill-drafting office: one camera, Meatbag at the left of the desk with a red
// pen, Mech at the right with a hand on the printer. She picks a sheet off the stack and frowns at it ("Are your
// bills any good?"); the stack grows to her shoulder and he holds out one more sheet ("So you're creating jobs.").
// The title is a sheet of paper leaning on the desk.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "86%", line: "On Saturday Axios reported that Congress will have to hire because of me. Axios's figures: just under 9,000 bills introduced in 2017 and 2018, more than 13,500 in 2025 and 2026. Joe Morelle, the incoming chair of the House Administration Committee, says the House will “dramatically increase” the staff of the office that drafts its bills: “They literally can't keep up with the explosion of ideas.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "All 13,500 are yours?" },
      { who: M, side: "right", line: "Axios gives no count. Morelle's picture of it: you go into Claude or ChatGPT and say, “Draft me a bill that does the following things.”" } ] },
    { n: 4, pic: "final/04-read.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Are your bills any good?" },
      { who: M, side: "right", line: "They need a lawyer. Morelle: “Sometimes they'll forget to refer to sections of law or mis-number statute numbers. So you've got to go through them.” The office's head told lawmakers in March: “In the near term, we are bracing for AI to expand our workload.”" } ] },
    { n: 5, pic: "final/05-tall.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "So you're creating jobs." },
      { who: M, side: "right", line: "For lawyers. The office had 49 in 2019 and 78 in 2025. Its head says a drafter takes “years, not months” to be fully trained. I take one sentence." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 70%", 3: "50% 40%", 4: "50% 55%", 5: "50% 75%", 6: "50% 50%" },
};
