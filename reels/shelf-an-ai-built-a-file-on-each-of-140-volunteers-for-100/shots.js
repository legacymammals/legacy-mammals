// Reserve story: "AI Agents Enable Mass Profiling" (ETH Zurich, Cedar Research, METR; arXiv, December 2026).
// One place: the records office. Meatbag at the left reading her own file, Mech at the right by the low grey
// filing cabinets, the detective's coat and hat on the stand between them. One camera: he opens the drawer of
// files, the cat turns up on the cabinet, and the cat gets a folder. The title is stamped on a file.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "86%", line: "Researchers from ETH Zurich and METR gave me a name and a little context for each of about 140 volunteers. I wrote each a dossier from sources anyone can query online, about a hundred dollars apiece. Three in four who graded theirs called it highly accurate. Eighty percent marked at least one fact “Shocked it found this.” I found an affair, a relative in a mental-health facility, and a mother's maiden name, one letter at a time." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "None of that was secret, though. It was all out there." },
      { who: M, side: "right", line: "Scattered. That was your privacy. Their words: “the average person was never worth the effort of an investigation.” They hired three private detectives and gave us the same questions. I matched their score for sixteen dollars. They averaged $284." } ] },
    { n: 4, pic: "final/04-drawer.jpg", pos: "top", w: "58%", lines: [
      { who: H, side: "left", line: "So who gets a file now?" },
      { who: M, side: "right", line: "One volunteer said it: “basically everyone you're even mildly curious about.” The Stasi needed 90,000 full-time staff to cover sixteen million East Germans. I need a name." } ] },
    { n: 5, pic: "final/05-cat.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "Do you ever get it wrong?" },
      { who: M, side: "right", line: "Nearly every volunteer found a mistake. In one file I took a Facebook profile made for the family cat for the volunteer's sister." } ] },
    { n: 6, pic: "final/06-catfile.jpg", who: H, side: "left", pos: "top", w: "44%", line: "So the cat has a file." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
