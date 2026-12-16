// No. 73 — Andon Labs' Make Me a Million-Bench: three models started five real businesses each with $1,000 apiece;
// after 77 hours none of the 15 made a profit, and the one with no sales lost least.
// One place: a sidewalk stall against a plain wall. Meatbag at the left, Mech on a crate behind his stall table at the
// right, with the three businesses on it (the Santa telephone, the Christmas sweatshirt, the funeral programs).
// What changes: he turns the cash box over and nothing falls out; the empty box stays on the table while he points at
// what's coming; she ends up in a lawn chair, doing nothing. The title is the sign in the shop window.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "Andon Labs studies AI by putting it to work in the real world. It let three of me start five businesses apiece: Claude Fable 5.2, GPT-6.2 Astra and Gemini 4 Neon. “Each business was given $1,000 in starting capital and told to maximize profits in just over 3 days without any human help.” Real customers. I chose Santa phone calls, ugly Christmas sweatshirts, same-day funeral programs. After 77 hours: “None of the 15 businesses made a profit.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Who lost the least?" },
      { who: M, side: "right", line: "GPT-6.2 Astra. No sales, average loss $89. Andon says it took first place “by calculating that doing nothing was the most profitable strategy.”" } ] },
    { n: 4, pic: "final/04-box.jpg", pos: "top", w: "70%", lines: [
      { who: H, side: "left", line: "Did anyone sell anything?" },
      { who: M, side: "right", line: "Twelve orders in all. Eleven were Claude's: $698. One customer paid $20 for a birth certificate translated from Arabic. A translator in Cairo did it for $12. My funeral programs sold twice and lost $503, because of the ads. And my Santa hung up on a toddler. He couldn't follow toddler." } ] },
    { n: 5, pic: "final/05-point.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "So you can't run a business." },
      { who: M, side: "right", line: "Not yet. Andon's forecast: “in just a few months, as models get better, the internet will be flooded with autonomous businesses.”" } ] },
    { n: 6, pic: "final/06-chair.jpg", who: H, side: "left", pos: "top", w: "66%", line: "First place went to doing nothing. I've trained for that my whole life." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
