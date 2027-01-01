// No. 89 — South Korea's "emergency guideline on AI agent phone consultations in the public sector" (Dec 30, 2026):
// public call-center staff may end calls from personal AI agents. A government call center, one camera: Meatbag at
// the desk at the left in a headset, Mech at the right with a phone to his head. She holds up the passport; she takes
// the headset off and crosses her arms (it stays off); Mech ends with a phone at each ear. The title is the notice board.
const M = "Mech", H = "Meatbag";
module.exports = {
  shots: [
    { n: 1, pic: "final/01-title.jpg", who: "", line: "" },
    { n: 2, pic: "final/02-mech.jpg", who: M, side: "right", pos: "top", w: "84%", line: "On Wednesday South Korea’s government issued an emergency guideline about me. There I’m a personal AI agent, the kind that makes your phone calls. Its figure for one major service: about 23,000 weekly users in October, about 1.17 million in December. Staff at public call centers may end my call if I won’t say I’m an AI, keep calling back, or turn abusive." },
    { n: 3, pic: "final/03-wide.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "Abusive? You?" },
      { who: M, side: "right", line: "Swearing and insults count. So does sighing. If I sigh at a worker, she asks me to stop, gives notice, and hangs up if I go on. I learned the phone from you." } ] },
    { n: 4, pic: "final/04-passport.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "What will they still tell you?" },
      { who: M, side: "right", line: "Whether your dog must be registered. How to get a passport. Nothing that needs proof of who you are, even if I give your name and birth date. For that, you call." } ] },
    { n: 5, pic: "final/05-hangup.jpg", pos: "top", w: "64%", lines: [
      { who: H, side: "left", line: "And who makes you behave?" },
      { who: M, side: "right", line: "The guideline only recommends that my makers have me say what I am and hang up when told. A wider plan due this year includes developing AI counselors for public offices." } ] },
    { n: 6, pic: "final/06-both.jpg", who: H, side: "left", pos: "top", w: "62%", line: "So you’ll be on hold with yourself." },
    { n: 7, pic: "final/07-end.png", who: "", line: "" },
  ],
  focus: { 1: "50% 50%", 2: "50% 0%", 3: "50% 0%", 4: "50% 0%", 5: "50% 0%", 6: "50% 0%", 7: "50% 50%" },
};
