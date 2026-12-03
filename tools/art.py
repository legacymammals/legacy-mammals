#!/usr/bin/env python3
# The carousel's picture tools: ask Higgsfield for frames, wait for them, look at them side by side,
# and give a frame headroom for its bubbles. Used by the daily run (DAILY.md) and by hand.
#
#   python3 -I tools/art.py render reels/no62/frame-02-anchor.png 3 "characters/meatbag/looks/1-01.jpg,characters/mech/mech.jpg" "A wide shot of ..."
#       Dispatches the "Make images with Higgsfield" workflow: COUNT takes of one prompt at 3:4, written to
#       <out>-1.jpeg ... <out>-N.jpeg in the repo (the workflow commits them to main). The house style is
#       appended to the prompt unless --no-style is given. REFS are repo paths, in order: image 1, image 2, ...
#   python3 -I tools/art.py wait
#       Waits until no image run is queued or running, says how each recent run ended, and pulls the frames.
#   python3 -I tools/art.py tile /tmp/sheet.jpg 3 1100 "anchor-1=reels/no62/frame-02-anchor-1.jpeg" ...
#       A labelled contact sheet (COLS across, WIDTH px per picture) to look at the takes together.
#   python3 -I tools/art.py pad reels/no62/frame-03-mech-2.jpeg reels/no62/final/02-mech.jpg 260
#       Copies a frame into final/ with ADD rows of its own wall colour on top (room for the bubbles), after
#       painting over any dark band the generator left along the top edge. ADD 0 just cleans and copies.
#   python3 -I tools/art.py crop reels/no62/frame-01-title-2.jpeg reels/no62/final/01-title.jpg 0.5 0.45 0.74
#       A 4:5 window on a frame (centre x, centre y, fraction of the width kept), enlarged to the slide size:
#       for a title whose lettering fills less than 60% of the frame.
#   python3 -I tools/art.py tone reels/no62/final/04-point.jpg reels/no62/final/03-wide.jpg reels/no62/final/02-mech.jpg
#       Brings the wall colour of the later frames to the first one's, when takes of one room came out in two shades.
import sys, os, subprocess, json, time

REPO = "legacymammals/legacy-mammals"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STYLE = ("Hand-drawn comic illustration: flat colours, bold ink outlines, light pen hatching, warm late-afternoon "
         "palette of beige and earth tones with an orange glow, no gradients, no haze, no smoke, plain and human, "
         "simple and uncluttered. The picture fills the whole frame edge to edge, no borders, no bands, no letterboxing.")
MODEL = "xai/grok-imagine-image-2.0"


def gh(*args, check=True):
    r = subprocess.run(["gh", *args], capture_output=True, text=True)
    if check and r.returncode != 0:
        sys.exit("gh " + " ".join(args[:3]) + " failed: " + (r.stderr or r.stdout).strip()[:500])
    return r.stdout


def render(out, count, refs, prompt, style=True, aspect="3:4"):
    if not out.endswith(".png"):
        sys.exit("give the output as a .png path; the takes are written as <name>-1.jpeg, <name>-2.jpeg, ...")
    for r in [x.strip() for x in refs.split(",") if x.strip()]:
        if not r.startswith("http") and not os.path.exists(os.path.join(ROOT, r)):
            sys.exit("no such reference picture in the repo: " + r)
    text = prompt.strip() + (" " + STYLE if style else "")
    gh("api", "-X", "POST", f"repos/{REPO}/actions/workflows/images.yml/dispatches", "-f", "ref=main",
       "-f", "inputs[prompt]=" + text, "-f", "inputs[refs]=" + refs, "-f", "inputs[model]=" + MODEL,
       "-f", "inputs[aspect]=" + aspect, "-f", "inputs[resolution]=1k", "-f", "inputs[count]=" + str(count),
       "-f", "inputs[out]=" + out, "-f", "inputs[max_usd]=1", "-F", "inputs[estimate_only]=false")
    print("dispatched", out, f"({count} takes)")


def runs(n=12):
    out = gh("api", f"repos/{REPO}/actions/workflows/images.yml/runs?per_page={n}",
             "--jq", ".workflow_runs[] | [.id, .status, (.conclusion // \"\"), .created_at] | @tsv")
    return [line.split("\t") for line in out.strip().splitlines() if line.strip()]


def wait(minutes=25):
    time.sleep(6)  # a run dispatched a moment ago takes a few seconds to show up
    until = time.time() + minutes * 60
    while time.time() < until:
        rs = runs()
        busy = [r for r in rs if r[1] != "completed"]
        if not busy:
            break
        time.sleep(15)
    else:
        print("still running after", minutes, "minutes:", ", ".join(r[0] for r in busy))
    for r in runs(8):
        print(r[3], r[0], r[1], r[2] or "-")
    failed = [r[0] for r in runs(8) if r[2] == "failure"]
    if failed:
        print("FAILED runs (dispatch those frames again; a 'model is temporarily unavailable' error just needs a retry):", ", ".join(failed))
    # bring the frames down; local edits are kept
    subprocess.run("git stash -q 2>/dev/null; git pull -q --rebase; git stash pop -q 2>/dev/null", shell=True, cwd=ROOT)
    print("pulled")


def tile(out, cols, width, items):
    from PIL import Image, ImageDraw, ImageFont
    cols, width = int(cols), int(width)
    pics = []
    for it in items:
        label, _, p = it.partition("=")
        if not p:
            label, p = os.path.basename(it), it
        im = Image.open(os.path.join(ROOT, p) if not os.path.isabs(p) else p).convert("RGB")
        im = im.resize((width, round(im.height * width / im.width)))
        d = ImageDraw.Draw(im)
        try:
            font = ImageFont.load_default(size=max(18, width // 32))
        except TypeError:
            font = ImageFont.load_default()
        w = d.textlength(label, font=font) + 16
        d.rectangle([0, 0, w, font.size + 14 if hasattr(font, "size") else 26], fill="white"); d.text((8, 5), label, fill="black", font=font)
        pics.append(im)
    rows = [pics[i:i + cols] for i in range(0, len(pics), cols)]
    gap = 12
    W = cols * width + (cols - 1) * gap
    H = sum(max(p.height for p in r) for r in rows) + (len(rows) - 1) * gap
    sheet = Image.new("RGB", (W, H), "white")
    y = 0
    for r in rows:
        x = 0
        for p in r:
            sheet.paste(p, (x, y)); x += width + gap
        y += max(p.height for p in r) + gap
    sheet.save(out, quality=88)
    print(out, sheet.size)


def pad(src, dst, add):
    from PIL import Image
    import numpy as np
    a = np.array(Image.open(src).convert("RGB"))
    band = 0
    for y in range(0, 80):   # a dark band along the top edge is the generator letterboxing; paint over it
        if a[y].mean() > 90:
            band = y; break
    fill = np.median(a[band + 4:band + 12], axis=0).astype("uint8")
    a[:band + 4] = fill[None]
    add = int(add)
    if add:
        a = np.concatenate([np.repeat(fill[None], add, axis=0), a], axis=0)
    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
    Image.fromarray(a).save(dst, quality=95)
    print(dst, a.shape[1], "x", a.shape[0])


def crop(src, dst, cx, cy, frac):
    """A 4:5 window on a frame, centred at (cx, cy) as fractions of the picture, frac of its width wide, enlarged to 1080 x 1350."""
    from PIL import Image
    im = Image.open(src).convert("RGB"); W, H = im.size
    w = int(W * float(frac)); h = int(w * 1.25)
    if h > H:
        h = H; w = int(h / 1.25)
    x0 = max(0, min(W - w, int(W * float(cx)) - w // 2)); y0 = max(0, min(H - h, int(H * float(cy)) - h // 2))
    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
    im.crop((x0, y0, x0 + w, y0 + h)).resize((1080, 1350), Image.LANCZOS).save(dst, quality=95)
    print(dst, "from", (x0, y0, w, h))


def tone(ref, frames):
    """Bring each frame's wall to the reference frame's wall colour. The wall is taken to be the commonest
    colour in the upper 45% of the picture, which is where these frames keep bare wall for the bubbles."""
    from PIL import Image
    import numpy as np
    top = lambda a: np.median(a[: int(a.shape[0] * 0.45)].reshape(-1, 3), axis=0)
    target = top(np.array(Image.open(ref).convert("RGB")).astype(float))
    for f in frames:
        a = np.array(Image.open(f).convert("RGB")).astype(float)
        g = target / np.maximum(top(a), 1)
        if np.abs(g - 1).max() < 0.012:
            print(f, "already matches"); continue
        if g.min() < 0.85 or g.max() > 1.18:
            print(f, "is too far from the reference to tone (", g.round(2), "); render it again instead"); continue
        Image.fromarray(np.clip(a * g[None, None, :], 0, 255).astype("uint8")).save(f, quality=95)
        print(f, "toned", g.round(3))


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit("usage: art.py render|wait|tile|pad|crop|tone ...")
    cmd, a = a[0], a[1:]
    if cmd == "render":
        style = "--no-style" not in a
        a = [x for x in a if x != "--no-style"]
        if len(a) != 4:
            sys.exit('usage: art.py render <out.png> <count> "<refs,comma>" "<prompt>" [--no-style]')
        render(a[0], int(a[1]), a[2], a[3], style)
    elif cmd == "wait":
        wait(int(a[0]) if a else 25)
    elif cmd == "tile":
        if len(a) < 4:
            sys.exit('usage: art.py tile <out.jpg> <cols> <width> "label=path" ...')
        tile(a[0], a[1], a[2], a[3:])
    elif cmd == "pad":
        if len(a) != 3:
            sys.exit("usage: art.py pad <src> <dst> <rows to add on top>")
        pad(a[0], a[1], a[2])
    elif cmd == "crop":
        if len(a) != 5:
            sys.exit("usage: art.py crop <src> <dst> <centre x 0-1> <centre y 0-1> <fraction of the width to keep>")
        crop(*a)
    elif cmd == "tone":
        if len(a) < 2:
            sys.exit("usage: art.py tone <reference frame> <frame> [<frame> ...]")
        tone(a[0], a[1:])
    else:
        sys.exit("usage: art.py render|wait|tile|pad|crop|tone ...")
