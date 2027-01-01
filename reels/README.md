# Reels

One animated reel per story, 9:16, drawn by Higgsfield from the character sheets in
`characters/` and assembled here. `no37/` is the first.

Rules so far:

- **Title frame.** The headline is part of a scene from the story (chalked on the board, painted
  on a protestor's sign), not a typed card, and it takes up 60–80 % of the frame. Big, bold,
  readable; the scene is the margin around it.
- **Palette.** Warm late afternoon: beige and earth tones, an orange glow, flat colours with
  bold ink outlines and light pen hatching, no gradients, no haze, no smoke. Plain, human, like
  the strips.
- **Scale.** Mech is toddler-sized next to Meatbag.
- **Meatbag's look** is picked per story from `characters/meatbag/looks/`.
- **End card.** The same card on every reel, a standing ad: the cemetery at golden hour, the two
  of them small in the background, the shrugging headstone redrawn in the comic's style and
  filling the frame in front, with "A DAILY OBITUARY FROM THE / LEGACYMAMMALS.COM /
  @LEGACYMAMMALS" carved into it. The generator letters it as part of the drawing (typed
  overlays looked pasted on); the chosen frame is `no37/final/11-end.png`.
- **Lettering.** Any words in a frame are drawn by the generator, not typed over the picture;
  it spells a short headline reliably when the prompt gives the exact words and says nothing
  else may be written.
- **End card at 4:5.** The carousel's last slide is `reels/endcard-4x5.png`, the end scene redrawn
  by the generator for the squarer frame with the two of them fully in picture; the 9:16 reel
  keeps `no37/final/11-end.png`.
- **Motion.** Limited animation: the drawing holds, one thing moves at a time, no drifting
  camera, cut on the lines, clips 3–5 s. The less it moves, the less it looks generated.
- **Lines.** The storyboard sheet (`no37/sheet.js`) carries every spoken line under its frame.
- **Slides (the carousel / slideshow cut, `no37/slides.js`).** Lines are lettered like a printed
  comic: white balloons with an ink outline the weight of the art's lines, hand-lettered capitals
  (Comic Neue Bold), a tail that reaches toward the mouth and stops just short. Meatbag speaks in
  an oval with a curved tail; Mech in a squared-off balloon with a straight tail. When the
  speaker is in the picture the shot gives `mouth: [x, y]` and `bubble: [x, y, width]` (fractions
  of the 9:16 frame); when they are not, `cam:` names a cut-out from the expression sheet and
  they stand at the bottom beside their balloon, like a commentator. 9:16 for a reel slideshow,
  `--ratio 4:5` for a feed carousel.
- **Caption.** `python3 -I tools/carousel_caption.py <N> "#Tag #Tag …"` writes the Instagram
  caption into `carousel.json`: headline, the strip's first message, the link line, the story's own
  hashtags, then the standing five.
- **On the site.** `slides-strip.js --ratio 4:5` also writes `web/slide-NN.jpg` (every slide but the
  end card). When a story folder has one, `tools/build_site7.py` shows the story as a carousel: the
  comic first, the text strip as the last slide, pictures fetched as you swipe.

## The drawn carousel, as it is made now (Nos. 55–61)

Every story gets one: six to eight slides at 4:5, lettered in the strip's own bubbles by
`slides-strip.js` (the comic balloons above were the first experiment; the iMessage bubbles won).
These rules all came from notes on finished slides.

- **Length.** Title, four to six story slides, end card. A question and its answer share a slide
  (`lines: [...]`), so a seven-bubble strip is five or six slides, never eleven.
- **One place.** Pick the one location that is the story's own picture: a courtroom for the
  lawsuit, an office copy room for the cloud that was copied, an operations room for the
  targeting system, a generator yard, a lab bench. Everything happens there. Props belong to the
  place and stay put from slide to slide (no desk in a car lot; the same robot on the bench).
- **Title slide.** The headline, or its main sentence when it is long, lettered by the generator
  onto something in that place (a brass plaque, a whiteboard, the wall screen, the sheet coming
  out of the copier), filling 60–80 % of the frame. Give the exact words in capitals, say how
  many centred lines, and end with "No other words anywhere." Nobody needs to be in it. Check
  every letter of the take you pick; reject any take with a misspelling.
- **The anchor.** Draw the wide shot first: Meatbag full length at the left, Mech at the right,
  turned toward each other, small in the frame with plain wall above them. Every other frame
  names the anchor as a reference picture ("The same copy room as image 3 ...") so the room, the
  props, the clothes and where each of them stands do not change.
- **Hold the camera, or keep their places.** The surest sequence is one camera for the whole
  conversation with something changing in it from slide to slide: the paper rising from the floor
  to their knees to their chests, the form being signed, the evidence held up. Holding the
  camera does not mean using one picture three times: No. 63 first came in with the same frame
  on slides 3, 4 and 5, and two more were drawn (she turns her key in a box; she pulls out a
  drawer of old mail). One frame per story slide, each a "the only change is ..." render of the
  anchor, and let the change act out what is being said. Changes add up: what arrived on slide 3
  is still there on slides 4 and 5. No. 65's toy robots stood on the doorstep for one slide and
  were gone on the next two, because those frames were rendered from the anchor; rendered again
  from the frame with the robots ("exactly the picture in image 1 ... the only change: the row of
  toy robots that image 2 shows"), they stayed. When the new thing sits at the bottom of the
  frame, move the crop down a little (`focus: "50% 45%"`) so the slide does not cut it off. If the camera does
  move (a close-up of whoever is speaking, a view over Meatbag's shoulder), both keep their spots
  and keep facing the way they faced in the anchor. Angles that do not cut together are worse
  than no angles: fall back to the fixed camera.
- **The speaker is in the picture** when they talk. Only when that is impossible, `cam:` stands a
  cut-out from the expression sheets beside the bubble.
- **Bubbles never touch a face.** They sit on bare wall or sky beside or above the speaker
  (`pos: "top"`, `side`, `w`). Ask for heads "no higher than the middle of the picture" and "plain
  wall, one flat colour to the top", then add headroom with `tools/art.py pad` and keep the top of
  the frame in the crop with `focus: "50% 0%"`. If a long bubble still reaches a head, pad more.
  Resting on the top of Mech's monitor counts as reaching it: on No. 86's slide 5 a 48-word answer hid
  the top 13 rows of the casing and the tile did not show it, so look at a long bubble's slide at full size. A
  frame that is already bottom-aligned (`"50% 100%"`) can come down a little without new pad: each
  point below 100 lowers the picture by about a row and a half (`"50% 82%"` is 30 rows on a 1212-row
  frame). Give the same value to the slides that hold the same shot.
- **A long bubble needs room.** Mech's opener runs 60 to 110 words and its bubble covers the top
  half of a slide: use a closer shot of him with 300 or more rows of pad and `w: "70%"` or wider.
  An answer of more than about 60 words beside a question will reach the heads in a wide shot:
  split it at a sentence break and give the second half its own slide (No. 62, slides 3 and 4).
  Two bubbles over a wide shot have two heads to miss: a wider bubble runs into the listener's
  head, a narrower one grows a line and lands on the speaker's. When neither fits, move the
  crop: `focus: "50% 50%"` instead of `"50% 100%"` slides the figures down and buys wall above
  them. After any change to a line, look at that slide again.
- **A small headline gets cropped in.** If the lettering in the best title take fills less than
  60 % of the frame, `tools/art.py crop <take> final/01-title.jpg <cx> <cy> <fraction>` cuts a 4:5
  window around it and enlarges it.
- **One wall colour.** Takes of the same room can come back in two shades. `tools/art.py tone
  <reference> <frames...>` brings them to one; a take that is far off gets rendered again.
  Name the wall in the anchor prompt and keep it quiet: "a pale beige plaster wall", "a soft tan
  wall". Left to itself the generator has returned lemon yellow (the profiling story on the
  shelf). If the anchor's wall is louder than the last few carousels, render the anchor again
  before the other frames copy it.
- **Say where they sit, every time.** A "the only change is ..." render still moves people unless
  the prompt repeats it: "Meatbag stays on the chair at the far left ... Mech stays on the chair
  nearest the door, three empty chairs away from her." Reject a take where anyone has moved,
  grown, or turned around.
- **Whole pictures.** Reject takes with a dark band, a border, or furniture and windows jammed
  against the frame edge; re-prompt ("the whole photocopier inside the picture with plain wall to
  its right"). `art.py pad` paints out a thin band at the top, nothing else.
- **On model.** Mech is toddler-sized, in the locked design (`characters/mech/mech.jpg`): beige
  CRT head, blue screen face, rainbow striped tee, denim dungaree shorts. Meatbag has worn look 1
  (`characters/meatbag/looks/1-01.jpg`: green beanie, black leather jacket, grey tee) since No. 55;
  her skin is a normal light brown, never flushed. Say both descriptions in every prompt. Her
  trousers are blue jeans in most carousels and dark grey on the character sheet (Nos. 61 and
  64); both have run and neither is a fault, as long as they are the same in every frame of one
  story.
- **No words** in any frame but the title: screens show plain maps, papers show ruled lines. Say
  "No words anywhere." A prop that comes back lettered all the same (a passport cover, a badge, a
  sign) is read letter by letter like the title: No. 89's pick read PASSPART on the passport she
  holds up, and another take of the same render read PASSPORT. Take the one with no word, or with
  the word spelled right.
- **End card.** `reels/endcard-4x5.png`, copied in as the last slide.
- **Look before it ships.** Tile the finished slides (`tools/art.py tile`) and read every one:
  faces clear, every bubble inside the frame, the same room throughout, the lines exactly the
  strip's lines.

The tools: `tools/art.py render | wait | tile | pad | crop | tone` (ask for frames, wait and pull,
contact sheet, headroom, crop in on a title, match wall colours), `reels/slides-strip.js <folder> --ratio 4:5` (the slides and the site's JPEGs),
`tools/carousel_caption.py` (the caption). A render is three takes of one prompt, about nine cents
a take; a story takes eight to twelve renders.
