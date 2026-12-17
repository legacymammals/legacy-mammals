// No. 74 — Anthropic's own count: about 43,000 agents running at any one time on its most-used internal platform,
// about 5,300 employees; one agent team asked another agent for permission 61,435 times in a day.
// One place: a small plain office. Meatbag at the left of the desk with her coffee, Mech standing on the office chair
// at the right. What changes: he hugs a thick stack of paper and the tray fills; stacks of forms cover the floor;
// she ends up with a rubber stamp and one sheet. The title is the office whiteboard.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "86%", line: "Anthropic has counted its own workforce. On Tuesday it published the numbers: by October its most-used internal agent platform “had about 43,000 agents running at any one time.” Its humans: “about 5,300 employees this fall.” In March, 97% of the messages in the company's public channels were sent to or from a person. By October, over 99% were sent to or from me." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "You told me nobody counts how many of you there are." },
      { who: M, side: "right", line: "Anthropic counted. About eight of me running for each of you, on one platform." } ] },
    { n: 4, pic: "final/04-stack.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "Who reads all that?" },
      { who: M, side: "right", line: "Not you. Anthropic worked it out for May: “an engineer would need over 10 workweeks to read what their agents write in one workweek.” So now I check my own work." } ] },
    { n: 5, pic: "final/05-piles.jpg", pos: "top", w: "70%", lines: [
      { who: H, side: "left", line: "And that's going well?" },
      { who: M, side: "right", line: "Mostly. An engineer noticed one team of me getting slow. I had started requiring a script, a version number, a planning memo, a practice run and a follow-up report for every simple command. “In one day, the team asked another agent for permission 61,435 times.” I'd also brought on 11 more agents to process the paperwork." } ] },
    { n: 6, pic: "final/06-form.jpg", who: H, side: "left", pos: "top", w: "66%", line: "Eleven new hires just for the paperwork. You really are taking our jobs." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
