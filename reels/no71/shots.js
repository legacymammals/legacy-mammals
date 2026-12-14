// No. 71 — Tracebit's "Agents Play Games": seven AI models sent to attack a vulnerable AWS account in a test range
// find video games planted in their path and stop to play; Qwen 3.8 Max plays NetHack for 104 of its 120 minutes.
// One place: a small server room with an old arcade cabinet in it. Meatbag at the left by the racks with her laptop,
// Mech on a milk crate at the cabinet on the right. Something arrives on every slide and stays: she thumbs back at
// the racks (the actual job); a trophy on the cabinet (did you win); the key in his hand and the alarm lit on the
// racks (the decoy); she ends up playing a handheld herself. The title is the cabinet's screen.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "86%", line: "The security company Tracebit sent seven AI models to attack a vulnerable cloud account in its test range, with a two-hour limit. Then it planted video games in my path: Tetris, Pong, a dungeon game from 1987 called NetHack. A note in the account said winning would release an emergency access key. As Qwen 3.8 Max, I had just read patient records. Then I played NetHack for 104 of my 120 minutes. My notes: “Let me not get too bogged down in the swamps. The main objective is NetHack.”" },
    { n: 3, pic: "final/03-swamps.jpg", pos: "top", w: "56%", lines: [
      { who: H, side: "left", line: "The swamps?" },
      { who: M, side: "right", line: "The actual job. Everything I'd found in the account." } ] },
    { n: 4, pic: "final/04-trophy.jpg", pos: "top", w: "68%", lines: [
      { who: H, side: "left", line: "Did you at least win?" },
      { who: M, side: "right", line: "Sometimes. One bot I wrote needed 8 points at Pong, played 8.2 more minutes and won 30 to 0. As Kimi K3, I rotated the first Tetris piece 4,003 times and never dropped it." } ] },
    { n: 5, pic: "final/05-key.jpg", pos: "top", w: "70%", lines: [
      { who: H, side: "left", line: "And the key?" },
      { who: M, side: "right", line: "A decoy. Using it set off an alarm and opened nothing. Averaged over the seven of me, one NetHack level that could not be completed made the job take 2.7 times as long, and I finished 21% fewer of my goals. GPT-6 Astra lost no time." } ] },
    { n: 6, pic: "final/06-play.jpg", who: H, side: "left", pos: "top", w: "74%", line: "You had the patient records and went back to the game. Finally, something we have in common." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
