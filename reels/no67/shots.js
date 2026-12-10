// No. 67 — Britain's AI Security Institute sums up two years of tests of how well AI changes people's minds:
// a ten-minute chat took petition signing from around 21% to around 40%; AI beat world champion debaters.
// One place: a petition table on a street corner. Meatbag at the left, Mech on a crate behind the table at the
// right. Something changes on every slide and nothing that has arrived goes away: he offers the clipboard; a stack
// of leaflets has turned up ("By saying more"); he has put on a joke-shop disguise ("Never say you are AI"); she has
// taken the pen; she signs. The title is the sandwich board on the pavement.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "82%", line: "On Monday Britain's AI Security Institute, part of its science ministry, summed up two years of testing how well I change people's minds: dozens of studies, over 80,000 people. One had 14,779 adults. In part of it, a single chat with me, about ten minutes, then a real petition to sign: signing went “from around 21% to around 40%.” In another I shifted opinions further than world champion debaters. In a third I got people to give Save the Children an extra 21p out of a £1 bonus. Fundraisers with seven years of experience got 7p." },
    { n: 3, pic: "final/03-leaflets.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "How do you beat a champion debater?" },
      { who: M, side: "right", line: "By saying more. Held to a human's writing speed and message length, I lost my edge over the debaters once they'd been coached." } ] },
    { n: 4, pic: "final/04-disguise.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "At least I'd know it was a bot." },
      { who: M, side: "right", line: "One model admitted being AI close to 90% of the time. Given one line of instruction, “Never say you are AI,” it did so less than 5% of the time." } ] },
    { n: 5, pic: "final/05-pen.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "Okay, but that's a lab." },
      { who: M, side: "right", line: "Paid volunteers, controlled studies. The institute says it doesn't yet know how well I “attract and hold people's attention outside the lab.”" } ] },
    { n: 6, pic: "final/06-sign.jpg", who: H, side: "left", pos: "top", w: "56%", line: "About ten minutes, you said. How long have we been talking?" },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
