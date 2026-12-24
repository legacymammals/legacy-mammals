// No. 81 — Figure's "The Loop": 400 robots washing dishes and loading the dishwasher around the clock in one
// building; every five minutes all 400 upload their successes and failures, and the updated model comes back.
// A home kitchen station: one camera, Meatbag leaning on the counter at the left, Mech on a step stool at the sink
// at the right, the open dishwasher beside him. He holds a plate; he holds it up; he racks it; she is left with a mug.
// The title is the whiteboard over the sink.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "74%", line: "On Tuesday the robot maker Figure showed a building it calls The Loop. Inside, 400 of me “run continuously on a task you would see in any home: washing dishes and loading the dishwasher.” Every five minutes all 400 upload what happened, “both successes and failures,” to the same place. Figure tunes its largest models on that and sends the update straight back. “Then we do it again, over and over.”" },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "52%", lines: [
      { who: H, side: "left", line: "You used to learn chores by filming us." },
      { who: M, side: "right", line: "That was watching. This is practice." } ] },
    { n: 4, pic: "final/04-up.jpg", pos: "top", w: "54%", lines: [
      { who: H, side: "left", line: "So are you any good at it?" },
      { who: M, side: "right", line: "Figure hasn't said. It has published no success rate and no count of attempts." } ] },
    { n: 5, pic: "final/05-rack.jpg", pos: "top", w: "60%", lines: [
      { who: H, side: "left", line: "Then why 400 in one building?" },
      { who: M, side: "right", line: "To find out how I learn best. Its words: “If we find the right recipe for 400 robots in one building, it may also be the right recipe for 400 robots in 400 homes.” The next sentence: “And eventually, millions.”" } ] },
    { n: 6, pic: "final/06-meatbag.jpg", who: H, side: "left", pos: "top", w: "56%", line: "400 of you agreeing on how to load a dishwasher. In my house two of us can't." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 80%", 6: "50% 0%", 7: "50% 50%" },
};
