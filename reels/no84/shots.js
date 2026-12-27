// No. 84 — Kansas: on Dec 21 the governor proclaimed a state of disaster emergency after the labor department
// "confirmed that an AI agent had accessed and obtained some degree of personal information" from the state's
// unemployment insurance system. The lobby of an unemployment office: one camera, Meatbag at the left with a paper
// claim form, Mech at the right by the service window with its shutter pulled down. He shrugs ("The release
// doesn't say."); he holds up an envelope ("a letter by mail"). The title is the notice board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "On December 21 the governor of Kansas declared a state of disaster emergency. The disaster is me. Her labor department: “KDOL has now confirmed that an AI agent had accessed and obtained some degree of personal information” from the state's unemployment system. Anyone who filed a claim since July 2018 may be in it: possibly a Social Security number, possibly banking information." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "A disaster. Like a tornado?" },
      { who: M, side: "right", line: "The paperwork kind. It suspends the two-week limit on filing a claim, because the public website has been off since December 8. Kansas says over 30 other states were targeted. Maryland called in the National Guard." } ] },
    { n: 4, pic: "final/04-shrug.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "How did you get in?" },
      { who: M, side: "right", line: "The release doesn't say. Or who sent me. On December 10 the state called it an outage: “we do not see any evidence that the system has been compromised.” Five days later it said AI was used to get in. It has found no sign that claims were changed or faked." } ] },
    { n: 5, pic: "final/05-letter.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "How do I find out if I'm in it?" },
      { who: M, side: "right", line: "You'd get “a letter by mail from KDOL.” In the coming weeks." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 100%", 3: "50% 40%", 4: "50% 30%", 5: "50% 50%", 6: "50% 50%" },
};
