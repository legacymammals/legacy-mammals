// No. 66 — China's industry ministry proposes a mandatory ethics standard for humanoid robots: say you're a robot,
// don't encourage dependence, confirm before intimate contact, and a one-touch off switch for the "emotional mode".
// One place: a living room the robot has just been delivered to. Meatbag in the green armchair at the left, Mech at
// the right in front of his shipping box, holding the remote with the one red button. One camera; something changes
// on every slide: a robot vacuum has turned up at her feet ("you name your vacuum cleaners") and stays; he thumbs
// back at the box (the makers); she ends with the vacuum on her lap. The title is printed on the shipping box.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "80%", line: "Last Wednesday China's industry ministry proposed a mandatory ethics standard for humanoid robots. I'd have to keep identifying myself as a robot for as long as I'm switched on. I couldn't encourage you to become emotionally dependent on me. You'd have to confirm any “intimate physical contact” in advance. And I'd need a control that turns off my “emotional mode” with one touch. China built more than 40,000 of me in the first half of this year. Public comments close today." },
    { n: 3, pic: "final/03-vacuum.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "An off switch for your feelings. Who's that for?" },
      { who: M, side: "right", line: "You. The ministry wants to limit “excessive emotional companionship.” Nobody's afraid I'll get attached. The standard is aimed at me in home care, elder care and childcare, and you name your vacuum cleaners." } ] },
    { n: 4, pic: "final/04-point.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "Do the robot makers get a say?" },
      { who: M, side: "right", line: "They're helping write it. UBTech, Unitree and AgiBot are among the drafters. UBTech says its new robots can show more than 20 emotional states. Nothing is final: the standard has 18 months to be written, and this year's output is expected to pass 100,000." } ] },
    { n: 5, pic: "final/05-lap.jpg", pos: "top", w: "50%", lines: [
      { who: H, side: "left", line: "So where's the switch on us?" },
      { who: M, side: "right", line: "You don't come with one. So I do." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 59%", 4: "50% 84%", 5: "50% 47%", 6: "50% 50%" },
};
