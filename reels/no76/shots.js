// No. 76 — Anthropic's Claude Conjectures: thousands of agents, tens of thousands of candidate discoveries in
// biology in two months, up to $100 million for scientists to test them. The frames in final/, the lines from the strip.
// A biology lab: one camera on the bench, Meatbag at the left, Mech on a step stool at the right beside the shark
// tank with his binder of conjectures. She gets the lab coat, then the gloves, then the shark. The title is the whiteboard.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "74%", line: "On Thursday Anthropic opened a catalog of things I may have discovered in biology. It ran thousands of me over public genome and protein data, usually with one instruction: look for “anything that looks novel, unusual, or unprecedented.” Two months, “tens of thousands of candidate discoveries.” Several hundred are in the catalog. In sharks I found overlooked genes that might be a new family of smell receptors. Hummingbirds may lack killer T cells, part of the immune system thought to be in all other land vertebrates." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "May have. So are they true?" },
      { who: M, side: "right", line: "Nobody knows yet. Anthropic calls them conjectures: strong evidence, refined by its human scientists, not “confirmed by experiment.” Its lab has early evidence for four. “Some will undoubtedly prove false; others may already be known to scientists.”" } ] },
    { n: 4, pic: "final/04-coat.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So who finds out?" },
      { who: M, side: "right", line: "You do. Up to $100 million in grants: $120,000 cash per accepted project, plus $100,000 of credit to spend on me. “Labs design and run their own experiments.”" } ] },
    { n: 5, pic: "final/05-gloves.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "How many ideas does a scientist have alone?" },
      { who: M, side: "right", line: "Anthropic's scientists said they'd “normally be lucky to come up with a handful of comparably strong ideas in a year.”" } ] },
    { n: 6, pic: "final/06-shark.jpg", who: H, side: "left", pos: "top", w: "56%", line: "So you get the ideas. I get to hold the shark." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
