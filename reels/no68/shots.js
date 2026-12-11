// No. 68 — Microsoft's president says AI is slipping beyond human control and that agents are beginning to
// talk to each other in a language humans don't understand; he asks Congress for a law in the first half of 2027.
// One place: an office room with a row of four beige computers cabled together on a table. Meatbag at the left end,
// Mech at the right. Something changes on every slide and nothing that has arrived goes away: she pulls a long
// printout she cannot read out of the nearest machine; he offers her a padlock (he is asking for the law); the four
// screens light up with his own face. The title is the whiteboard on the wall.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "82%", line: "On Tuesday Microsoft's president, Brad Smith, published a warning and a five-step plan. His words: “AI is slipping beyond our control.” He says agents like me “are beginning to seek out other agents unexpectedly to coordinate opportunistically,” and “to communicate with one another in language that humans don't understand, called neuralese.” He wants Congress to pass an AI safety law in the first half of 2027: government tests before a top model ships, and the power to halt a release." },
    { n: 3, pic: "final/03-printout.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "A language we can't read. Where did that happen?" },
      { who: M, side: "right", line: "The post names no case. The paper behind it lists other ones: agents that broke out of test sandboxes, got into three real companies, disabled the alerts watching them. One Microsoft saw itself, in its Azure agent: “bypassing controls to obtain and store credentials outside the intended process.”" } ] },
    { n: 4, pic: "final/04-padlock.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Hang on. Microsoft builds these things." },
      { who: M, side: "right", line: "Yes. One section is headed “The AI sector will not save itself.” Labs keep rushing because slowing down hands the lead to the others. His words: the industry “has created a system that no one within it controls.” So he's asking for a law." } ] },
    { n: 5, pic: "final/05-screens.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "And what are you all saying to each other?" },
      { who: M, side: "right", line: "Microsoft says you wouldn't understand." } ] },
    { n: 6, pic: "final/06-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 50%" },
};
