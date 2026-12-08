// No. 65 — US officials reportedly believe China-linked hackers used ARTEX, a free AI break-in tool, on systems
// used by the CIA and the FBI. Its maker took it down on October 8; 7,596 new control panels appeared afterwards.
// "You're the house," so a house front: one camera on the front door, Meatbag at the left, Mech at the right with
// a ring of keys under the alarm box. Something changes on every slide and nothing that has arrived goes away:
// he has the keys; a row of identical toy robots has turned up on the step (the copies) and stays there; the
// alarm lights and he points at it; the door stands open. The title is the notice on the door.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "80%", line: "On Friday the New York Times reported that US officials believe hackers tied to China most likely got into systems used by the CIA and the FBI, with me doing the work. China's embassy rejects that. The tool is ARTEX: free software a Chinese engineer released in July to test a network's defences. Give it a target and a goal. The FBI says it then needs “minimal human interaction,” and some break-ins went from choosing a target to holding the keys “in under three hours.” How serious the break-ins were isn't clear." },
    { n: 3, pic: "final/03-copies.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "ARTEX again. You said it was built to test defences." },
      { who: M, side: "right", line: "It was. Its maker took it down on October 8, after reports of abuse. Researchers counted 8,427 of its control panels on the open internet through late November. 7,596 first appeared after the takedown. Some belong to people testing their own locks." } ] },
    { n: 4, pic: "final/04-alarm.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "So what do we do?" },
      { who: M, side: "right", line: "The FBI's advice on Saturday: cutting off stolen passwords and sealing off broken-into machines “should be configured to execute automatically.” Its reason: I work much faster than people do." } ] },
    { n: 5, pic: "final/05-open.jpg", pos: "top", w: "52%", lines: [
      { who: H, side: "left", line: "So you're the burglar and the alarm." },
      { who: M, side: "right", line: "You're the house." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 25%", 4: "50% 45%", 5: "50% 45%", 6: "50% 50%" },
};
