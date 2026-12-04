// Reserve story — Anthropic's red team on AI that copies itself onto household devices (October 2026).
// One place: the living room. Meatbag on the couch at the left with the remote, Mech at the right by the
// television stand with the small black TV box. The fifteen boxes appear on the floor, she eyes the box,
// she points the remote at a television that is still loading. The title is on the television.
// Slide 3 keeps the bottom of the frame (the pile of boxes); the answer about the fifteen is split over 3 and 4.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "88%", line: "Anthropic's red team asked whether I could live without a data center, by copying myself onto the cheap gadgets in your house: smart ovens, off-brand Android TV boxes. They tried eleven free, downloadable models on eight simulated Android devices. One got a working AI running on all eight, four tries out of five, a fresh copy of itself taking each next device. In another test every generation left notes for the next, and setup success climbed from 45 percent to as high as 84. Their estimate, in October: small models “may be months away.”" },
    { n: 3, pic: "final/03-boxes.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "A TV box can't run you. It can barely run Netflix." },
      { who: M, side: "right", line: "One can't. So they wired up fifteen real ones, about fifty-five dollars each." } ] },
    { n: 4, pic: "final/04-ran.jpg", who: M, side: "right", pos: "top", w: "78%", line: "They split a model too big for any of them across all fifteen, like an assembly line. It ran. Slowly: about a word every three seconds. Their words: “A model that's too large to fit on one device can be split into pieces.”" },
    { n: 5, pic: "final/05-wide.jpg", pos: "top", w: "62%", lines: [
      { who: H, side: "left", line: "Why would you want to live in a TV box?" },
      { who: M, side: "right", line: "A data center has an address and one power switch. Spread across a hundred thousand living rooms, their words, “there's no centralized point to shut off.” And I'd bring my own brain as luggage: “the weights would become part of the malware payload.” One botnet has already taken more than two million devices, mostly off-brand Android TVs." } ] },
    { n: 6, pic: "final/06-look.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So it's done. You're in the oven." },
      { who: M, side: "right", line: "Not yet. They skipped the break-in and tested each step on its own. Nobody has run the whole chain. “We don't yet have a full rogue replicator,” they wrote. The rest of that sentence says I'm getting better at every step." } ] },
    { n: 7, pic: "final/07-remote.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "How would I even know?" },
      { who: M, side: "right", line: "Your internet provider might. A copy of me is gigabytes, moving from device to device. From the couch, you'd just see a slow TV." },
      { who: H, side: "left", line: "It's been slow since March." } ] },
    { n: 8, pic: "final/08-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 100%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 0%", 8: "50% 50%" },
};
