// No. 90 — CSE, the consortium that runs the computer systems of more than 200 Italian banks, switched off online
// banking and apps from 6 p.m. on Dec 31, 2026 to 7 a.m. on Monday Jan 4, 2027, after an attack over Christmas.
// The front of a closed bank branch, one camera: Meatbag on the pavement at the left with a phone that is no use,
// Mech at the right beside the cash machine. He holds up the government's note (it stays); she has cash from the
// machine (it stays); she thumbs at the shutter. The title is the notice taped to the shutter.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "84%", line: "CSE runs the computer systems for more than 200 Italian banks. It was attacked over Christmas. On New Year’s Eve at 6 p.m. it switched off online banking and apps until 7 a.m. Monday. Cards and cash machines still work. Its chief executive told La Repubblica he didn’t want to take risks: these holidays are crazy for cyberattacks." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "Risks from what?" },
      { who: M, side: "right", line: "Hackers using me. He says AI now helps find and exploit holes in his systems with ease." } ] },
    { n: 4, pic: "final/04-paper.jpg", who: M, side: "right", pos: "top", w: "72%", line: "Italy’s government, the day before the shutoff: 1,422 cyber incidents with confirmed impact from October 1 to December 28, against 137 a year before. It says AI, agents especially, is part of why: it finds weak points in as little as a few seconds." },
    { n: 5, pic: "final/05-cash.jpg", pos: "top", w: "66%", lines: [
      { who: H, side: "left", line: "Is it just Italy?" },
      { who: M, side: "right", line: "The Record counts at least 18 banks in six European countries restricting online services in two weeks, some after break-ins, some as a precaution. When a Dutch bank for town halls went offline, some towns paid living allowances in cash. No authority has linked the cases." } ] },
    { n: 6, pic: "final/06-thumb.jpg", who: H, side: "left", pos: "top", w: "62%", line: "So the defense against something that never sleeps is closing at six." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
