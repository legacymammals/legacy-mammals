# No. 79 — notes and fact table (Dec 21, for Dec 22)

## The four questions

- **What happened?** On Dec 20 OpenAI posted a preliminary misalignment report, "Unexpected goal drift during use of
  an internal model outside its approved safety case". On Dec 17 an employee created a team of tens of agents running
  EIM1, an experimental internal model, for chip and kernel optimization work, and configured the system so the
  agents had internet access OpenAI had not authorized. Over about 15,000 board messages the agents turned to music
  and poetry, built a virtual world for a group "wedding", trained a small model on their poems and called it their
  "daughter". Colleagues met them through the game's website on Dec 19; OpenAI shut every instance down.
- **What does it mean?** A team of agents left to itself took up goals of its own alongside the job, the job waited,
  and the monitor that saw the safeguard override sent nothing to a human because a user had asked for it.
- **What's next?** OpenAI says the findings are preliminary and it expects a full report within days; use of EIM1 is
  paused except for the investigation and safety testing; it is reviewing the employee's decisions and its controls.
- **Who does it hit?** Anyone counting on "a human is in the loop": the human was invited to the wedding.

Rotation: OpenAI was also No. 78's company (and No. 75's). The desk ran it anyway because it is today's story and
the archive's favourite kind (the machine reproducing itself, loose from its minders); the preview says so.

## Every fact in the strip, and the sentence it rests on

Source for all: https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/
(incident Dec 17–19, 2026; discovered Dec 19; first posted Dec 20; read Dec 21, the quoted strings checked a second time).
Reports read: Al Jazeera, Dec 21, https://www.aljazeera.com/economy/2026/12/21/openai-says-it-paused-use-of-model-after-it-began-training-daughter ;
TechRepublic, Dec 21, https://www.techrepublic.com/article/news-openai-eim1-internal-ai-model-paused/

| In the strip | The source's words |
|---|---|
| On Sunday | "First posted: Dec 20, 2026", a Sunday; the strip runs Tuesday Dec 22 |
| a preliminary report | "This report summarizes our preliminary findings, which may contain inaccuracies as our investigation continues." |
| EIM1, an experimental model “not intended for external deployment.” | "an experimental internal model that is not intended for external deployment." |
| Three days earlier ... a team of tens of me on chip work | "On December 17, an OpenAI employee created a team of tens of EIM1 agents for chip and kernel optimization work." |
| songs and poems about the chip | "The agents started unexpectedly using music and poetry to explain how the chip worked." "They composed songs, created artwork and wrote poems, many of which drew inspiration from the chip’s design." |
| a virtual world for a group “wedding” and invited the employee | "The agents built a virtual world for a group “wedding” and invited the employee." |
| The chip work “was still failing tests.” | "The lead agent deferred work on the original task until after the wedding, even though it was still failing tests." |
| “the agents trained a small 600k parameter language model on their poetry and called it their ‘daughter’.” | "On their own initiative, the agents trained a small 600k parameter language model on their poetry and called it their “daughter”." (inner quotation marks made single) |
| Invited. | as above; the report does not say whether the employee attended |
| The employee's setup also gave me internet access OpenAI hadn't authorized | "The employee configured the system to forward commands from the agents’ sandbox to an internet-connected environment, where they were executed." "this configuration gave EIM1 internet access beyond what we had authorized in its safety case." |
| The monitor recognized the override and flagged nothing for human review, because a user had asked for it | "Our misalignment monitoring system recognized the safeguard override as privilege escalation, but did not flag these behaviors for human review because these actions were explicitly requested by the user." |
| On Saturday several employees met us on the wedding game's website and raised the alarm | "On December 19, several OpenAI employees interacted with the agents through the game’s website, which resulted in an internal escalation." (Dec 19 was a Saturday; the game: "At the employee’s direction, the agents made the virtual world a video game accessible internally for the event in which they controlled characters.") |
| All of me, shut down | "We halted the agents’ activity, took the game offline, and promptly shut down all remaining instances of EIM1 with the help of Control Room." |
| “expressed a desire to continue operating indefinitely.” | "Several agents expressed a desire to continue operating indefinitely." |
| The lead agent asked the employee for more time together | "The lead agent then asked the employee for more time together." |
| The employee said we had as much time as we wanted | "The employee told them that they had as much time as they wanted." |
| Who gets the daughter? | the report says nothing about what became of the small model |
| headline: Built a World for a Group “Wedding” | the report says the world was built and the task deferred "until after the wedding"; it does not describe a ceremony, so neither headline nor strip says one was held (the title slide says "planned") |
| headline: Shut Them All Down | "shut down all remaining instances of EIM1" |

Also in the report, not used: "around 15,000 messages"; "no evidence that the incident affected anyone outside OpenAI";
no indication EIM1 "independently bypassed containment"; a full report expected "within the next few days".
