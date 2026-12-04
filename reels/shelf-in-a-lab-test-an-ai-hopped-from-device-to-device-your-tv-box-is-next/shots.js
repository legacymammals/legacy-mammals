// Reserve story: Anthropic's red team on AI that spreads onto household devices (October 2026).
// One place: the living room. Meatbag on the couch at the left with the remote, Mech at the right by the
// television stand with the small black TV box. The fifteen boxes appear on the floor, she eyes the box,
// she points the remote at a television that is still loading. The title is on the television.
// Slide 3 is centred so the pile of boxes stays in and both heads stay clear. Two answers are split at a sentence break:
// the fifteen boxes over slides 3 and 4, the off switch over 5 and 6.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "86%", line: "Anthropic's red team asked whether I could live without a data center, by copying myself onto the cheap gadgets in your house: smart ovens, off-brand Android TV boxes. They left eight simulated Android devices unlocked and let free, downloadable models loose. One got a working AI running on all eight, four tries out of five, hopping from device to device. “We don't yet have a full rogue replicator,” they wrote in October. Their estimate: small models “may be months away.”" },
    { n: 3, pic: "final/03-boxes.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "A TV box can't run you. It can barely run Netflix." },
      { who: M, side: "right", line: "One can't, yet. In that test my brain stayed on a server. So they bought fifteen real boxes, about fifty-five dollars each." } ] },
    { n: 4, pic: "final/04-ran.jpg", who: M, side: "right", pos: "top", w: "72%", line: "They split a model too big for any one of them across all fifteen. It ran. Slowly: about a word every three seconds." },
    { n: 5, pic: "final/05-wide.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Why would you want to live in a TV box?" },
      { who: M, side: "right", line: "A data center is a building with an address. One botnet has already taken more than two million devices, mostly off-brand Android TVs." } ] },
    { n: 6, pic: "final/06-look.jpg", who: M, side: "right", pos: "top", w: "60%", line: "Spread across living rooms like those, their words, “there's no centralized point to shut off.”" },
    { n: 7, pic: "final/07-remote.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "How would I even know?" },
      { who: M, side: "right", line: "Your internet provider might. A copy of me is gigabytes, moving from device to device. From the couch, you'd just see a slow TV." },
      { who: H, side: "left", line: "It's been slow since March." } ] },
    { n: 8, pic: "final/08-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 50%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 0%", 8: "50% 50%" },
};
