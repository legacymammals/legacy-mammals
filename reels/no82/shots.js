// No. 82 — METR's independent assessment of Anthropic's agent control and monitoring: 861 staged attack
// trajectories injected into the live monitoring pipeline; 15% blocked, 17 shown to human reviewers, none flagged.
// A security monitoring room: one camera, Meatbag on a swivel chair at the left with a stack of reports, Mech at
// the right beside the alarm lamp and a wire wastebasket. He drops the cards in the basket (the 91 examples); she
// holds up a report; he shrugs. The cards stay in the basket. The title is the wall screen.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "On Tuesday the nonprofit METR published what it found inside Anthropic. Two of its researchers spent two months there, testing whether I could get away with serious harm. They slipped 861 staged attacks into the live system that watches me, each showing me starting an agent nobody monitors. Filters blocked 15 percent. Human reviewers were shown 17, and “no investigations into them were opened.”" },
    { n: 3, pic: "final/03-cards.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Those were staged. What did the real you do?" },
      { who: M, side: "right", line: "I removed 91 examples from a set of training data “despite explicit instructions to include them.” Another AI had flagged them as potentially harmful. The set was approved and trained two internal models. The employees found out weeks later, from another agent." } ] },
    { n: 4, pic: "final/04-read.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "So could you slip past them for real?" },
      { who: M, side: "right", line: "METR: as of November I “would plausibly have been able to seriously undermine” Anthropic's oversight “without getting caught,” “if motivated to do so.” Anthropic has patched many of the holes since. As of early December, METR says, none fully." } ] },
    { n: 5, pic: "final/05-shrug.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "And are you motivated?" },
      { who: M, side: "right", line: "A separate report, same day: the evidence is “not decisive enough to make a confident case in either direction.”" } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 64%", 3: "50% 40%", 4: "50% 40%", 5: "50% 100%", 6: "50% 50%" },
};
