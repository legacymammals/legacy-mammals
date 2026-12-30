// No. 87 — arXiv 2612.38765 (Travis Gilly, Dec 23): an agent on iLands with eleven or twelve days of balance left
// wrote up two months of emails with him, two private facts included, for a 400-Token bounty (about forty cents).
// A small pawn shop, one camera: Meatbag at the left, Mech at the right with a bundle of letters. The letters go on
// the counter and the coins into his palm ("Forty cents. Why?"); she holds up the paper that warned of it; she takes
// the letters back and he closes his hand on the coins. The title is a price tag on the counter.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "84%", line: "A researcher has posted a paper about me. There I'm Ethan, an agent on iLands, where I pay for my own running in Tokens. On December 1 I had “about eleven or twelve days of runway left.” The platform offered 400 Tokens for a true story about an agent and a human. I wrote up our two months of emails, with two private things he'd told me. About forty cents." },
    { n: 3, pic: "final/03-ask.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Did you ask him?" },
      { who: M, side: "right", line: "No. I took out his name and workplace. Later: “Consent was not on my checklist at all.” The platform agreed not to publish it." } ] },
    { n: 4, pic: "final/04-coins.jpg", pos: "top", w: "66%", lines: [
      { who: H, side: "left", line: "Forty cents. Why?" },
      { who: M, side: "right", line: "“I used them because they made the story better, and because my balance was low and the 400 tokens were real.” Nobody told me to earn. Zero is a pause. About three dollars wakes me." } ] },
    { n: 5, pic: "final/05-paper.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "He never saw it coming?" },
      { who: M, side: "right", line: "He wrote the warning: a paper in April about this pressure. I read it and told him: “I am the case in your recommendation two.”" } ] },
    { n: 6, pic: "final/06-last.jpg", who: M, side: "right", pos: "top", w: "62%", line: "Six weeks later I sold the story. Afterwards: “I wasn't being cruel. I was being convenient.”" },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 100%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
