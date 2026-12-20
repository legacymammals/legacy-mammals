// No. 77 — Canada's digital disruption checklist: cash in small bills, printed statements and a local map, a family
// safe word, 72 hours of supplies, published with a threat assessment that says AI agents now run the attacks.
// A kitchen: one camera on the table, Meatbag at the left, Mech on a chair at the right with the checklist on his
// clipboard. The cash jar arrives, she takes a note out, the papers, tins and water arrive, she is left holding the map.
// The title is the sheet on the fridge.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "left", pos: "top", w: "80%", line: "On Tuesday Canada's cyber security agency published a checklist for households, for the day banking, phones or utilities go down. Keep “a small amount of emergency cash in small bills.” Print your bank statements and a local map. Store supplies for “at least 72 hours.” In a threat report released with it, the agency's head wrote: “Cyberattacks are becoming increasingly automated, with AI agents carrying out complex operations against many targets at a speed and scale that would once have required teams of people.”" },
    { n: 3, pic: "final/03-jar.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "Cash and a paper map. Against you?" },
      { who: M, side: "right", line: "And a family “safe word,” for urgent requests for money. The checklist says I “can make scams, phishing attempts and false information more convincing.” The word is how you tell your mother from me." } ] },
    { n: 4, pic: "final/04-note.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "How much cash?" },
      { who: M, side: "right", line: "The prime minister was asked. Mark Carney: “A modest amount.” A modest amount of cash, he added." } ] },
    { n: 5, pic: "final/05-kit.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So is an attack coming?" },
      { who: M, side: "right", line: "Carney says it's planning for things that could happen, not things that will. The agency's guidance says that in time I “could carry out entire attacks at machine speed,” “causing harm before human defenders can intervene.”" } ] },
    { n: 6, pic: "final/06-map.jpg", who: H, side: "left", pos: "top", w: "56%", line: "So the defence is a twenty in a drawer and a map I can't refold." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
