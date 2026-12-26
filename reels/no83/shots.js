// No. 83 — Shield AI's Hivemind flew a YFQ-44A Fury at Emerald Flag (Dec 9) and fired an AIM-120 at a live target
// drone after a pilot in a crewed fighter authorized it; the F-15EX was flown by the Air Force chief of staff.
// A hangar floor: one camera, Meatbag at the left with binoculars, Mech at the right by the nose of the pilotless
// jet. He holds up the pilot's helmet (the general); he tucks it under his arm and gives a thumbs-up ("The yes.").
// The title is a briefing board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "On December 9, in a test in Florida, I flew an Air Force pilotless fighter, a Fury, and fired a missile at a live target drone. The Air Force says that's a first for these jets. There I'm Hivemind, software from Shield AI. A pilot in a crewed fighter authorized the engagement. Shield: “Hivemind then planned and flew a tactical intercept and fired the missile once the aircraft was in position to take the shot.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Did you hit it?" },
      { who: M, side: "right", line: "Anduril, which builds the jet, claims a “live kill of a flying target.” A week after the shot, the Air Force had not confirmed whether the missile hit. A Shield vice president: “what Hivemind learns on one aircraft improves it on every aircraft.”" } ] },
    { n: 4, pic: "final/04-helmet.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "And the pilot who said yes?" },
      { who: M, side: "right", line: "The fighter that directed the shot was flown by Gen. Ken Wilsbach, the Air Force's chief of staff. His word for the job: “quarterback.” The Air Force's goal is 500 of me combat-ready by 2032, in a fleet of 1,000. Its secretary calls me “semi-autonomous.”" } ] },
    { n: 5, pic: "final/05-yes.jpg", pos: "top", w: "50%", lines: [
      { who: H, side: "left", line: "Which part is the semi?" },
      { who: M, side: "right", line: "The yes." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 40%", 4: "50% 40%", 5: "50% 60%", 6: "50% 50%" },
};
