#!/usr/bin/env python3
# The story desk: a story's life from written to released. Used by the daily run (DAILY.md) and by hand.
#
# The stories live in tools/build_site4.py as the `threads` list, newest first. A story marked draft=True is
# not on the site. Its number (the folio) is its place counting up from the oldest, and a draft's pictures
# live in reels/no<folio>/, so drafts are kept in date order and are released oldest first.
#
#   python3 -I tools/story.py status
#       Where things stand: how many are published, the drafts with their dates, folios and whether their
#       carousels are complete, which mornings are filled, what last went out, and what is on the shelf.
#   python3 -I tools/story.py corpus [--last 20]
#       Every strip as plain text, newest first: read it before writing one.
#   python3 -I tools/story.py add story.json [--date "Dec 5, 2026"]
#       Adds a draft (default date: tomorrow, Pacific time) and prints its folio. It goes on top of the list,
#       or under any draft dated later, which then moves up a number with its pictures.
#       story.json: {"href", "title", "shared_by": "mech"|"meatbag", "slug", "chat": [["mech", "..."], ["meatbag", "..."]]}
#   python3 -I tools/story.py update story.json
#       Rewrites the draft that has this slug (the headline, link and bubbles) from the file.
#   python3 -I tools/story.py show <slug or folio>
#       Prints a story as story.json (to edit and feed back to update).
#   python3 -I tools/story.py redate <slug> "Dec 6, 2026"
#       One draft to another morning, when that morning is free and the order of the drafts stays the same.
#   python3 -I tools/story.py reschedule [--from "Dec 6, 2026"]
#       Lines the drafts up again after a missed morning: oldest first, none in the past, one a morning. The
#       oldest waiting draft takes the first morning that can still happen (today until noon Pacific when
#       nothing has gone out today, otherwise tomorrow) and the others follow; a draft already on a later
#       free morning stays there.
#   python3 -I tools/story.py remove <slug>
#       Takes a draft out of the list; its pictures move to reels/removed-<slug>/ and later drafts move down a number.
#   python3 -I tools/story.py release [--date "Dec 5, 2026"] [--check]
#       Publishes the draft dated today (Pacific): clears its draft mark and rebuilds the site. Refuses when
#       there is no such draft, when an older draft is in the way, when its carousel is incomplete, or when
#       it is not morning (5:55 to noon Pacific; --anytime only if the editor asked for a release right now).
#       --check does everything except change files. Commit and push afterwards: the push posts it everywhere.
#       --force releases a story whose carousel is not complete: the manifest is set aside and Instagram gets
#       the strip itself instead of the drawing. A last resort for a morning with nothing else.
#   python3 -I tools/story.py shelve <folder>        e.g. reels/shelf-my-slug (holds story.json and a finished carousel)
#       Checks that a reserve story on the shelf is complete.
#   python3 -I tools/story.py unshelve [--date "Dec 5, 2026"]
#       Moves the oldest reserve story into the list as a draft for that date (default today), pictures and all.
#       It steps in front of any draft dated that day or later: those move up a number, and one morning on
#       where they would collide.
# Dates are written "Dec 5, 2026"; the words today and tomorrow (Pacific) are accepted too.
import sys, os, re, json, html, shutil, subprocess, datetime
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(HERE, "build_site4.py")
WHO = {"mech": "M", "meatbag": "H", "meat": "H"}


def pacific_now():
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("America/Los_Angeles"))
    except Exception:
        return datetime.datetime.utcnow() - datetime.timedelta(hours=8)


def fmt(d):
    return f"{d.strftime('%b')} {d.day}, {d.year}"


def parse(s):
    if s.strip().lower() in ("today", "tomorrow"):
        return pacific_now().date() + datetime.timedelta(days=s.strip().lower() == "tomorrow")
    try:
        return datetime.datetime.strptime(s.strip(), "%b %d, %Y").date()
    except ValueError:
        sys.exit(f'not a date like "Dec 5, 2026": {s!r}')


def today(offset=0):
    return fmt(pacific_now().date() + datetime.timedelta(days=offset))


def load():
    src = open(SRC, encoding="utf-8").read().split("NAMES = {")[0]
    argv, sys.argv = sys.argv, ["build_site4.py", os.devnull]
    try:
        ns = {"sys": sys, "html": html, "re": re, "urlparse": urlparse, "__file__": SRC}
        exec(src.replace("OUT = sys.argv[1]", "OUT = None"), ns)
    finally:
        sys.argv = argv
    return ns["threads"], ns["M"], ns["H"]


def folios():
    """[(folio, thread)] newest first, and the split into published and drafts (drafts oldest first)."""
    threads, M, H = load()
    n = len(threads)
    rows = [(n - i, t) for i, t in enumerate(threads)]
    drafts = sorted([r for r in rows if r[1].get("draft")], key=lambda r: r[0])
    published = [r for r in rows if not r[1].get("draft")]
    # a draft below a published story would take a number that is already in use
    if drafts and published and drafts[0][0] < max(f for f, _ in published):
        sys.exit("the list is out of order: draft " + drafts[0][1]["slug"] + " sits below a published story; move it to the top")
    return rows, published, drafts, M, H


def manifest_state(rel, record=None):
    """Is the drawn carousel in this folder (a repo path such as reels/no62 or reels/shelf-<slug>) complete?"""
    d = os.path.join(ROOT, rel)
    man = os.path.join(d, "carousel.json")
    if not os.path.exists(man):
        return False, "no %s/carousel.json" % rel
    try:
        m = json.load(open(man, encoding="utf-8"))
    except Exception as e:
        return False, "carousel.json does not parse: %s" % e
    if record and (m.get("record") or {}).get("id") != record:
        return False, "carousel.json records %r, not %s" % ((m.get("record") or {}).get("id"), record)
    imgs = m.get("images") or []
    if len(imgs) < 2:
        return False, "carousel.json lists fewer than two slides"
    missing = [p for p in imgs if not os.path.exists(os.path.join(ROOT, p))]
    if missing:
        return False, "slides missing: " + ", ".join(missing[:3])
    wrong = [p for p in imgs if not p.startswith(rel + "/")]
    if wrong:
        return False, "slides point at another folder: " + wrong[0]
    if not (m.get("caption") or "").strip():
        return False, "the caption is empty (tools/carousel_caption.py)"
    web = os.path.join(d, "web")
    nweb = len([f for f in os.listdir(web) if re.match(r"slide-\d+\.jpg$", f)]) if os.path.isdir(web) else 0
    if nweb != len(imgs) - 1:
        return False, "web/ has %d slides for the site, expected %d (every slide but the end card)" % (nweb, len(imgs) - 1)
    return True, "%d slides" % len(imgs)


def carousel_state(folio):
    return manifest_state(f"reels/no{folio}", f"no-{folio}")


def shelf_state(name):
    """A reserve story's folder (reels/<name>): its story.json must be a valid story and its carousel complete."""
    rel = "reels/" + name
    try:
        s = json.load(open(os.path.join(ROOT, rel, "story.json"), encoding="utf-8"))
    except Exception as e:
        return False, "no readable story.json (%s)" % type(e).__name__
    try:
        validate(s)
    except SystemExit as e:
        return False, str(e)
    if name != "shelf-" + s["slug"]:
        return False, "the folder is not named after its slug (shelf-%s)" % s["slug"]
    return manifest_state(rel)


def entry_text(s, date, draft=True):
    q = lambda x: json.dumps(x, ensure_ascii=False)
    who = WHO.get(str(s["shared_by"]).lower())
    chat = ", ".join(f"({WHO[w.lower()]}, {q(line)})" for w, line in s["chat"])
    return (f'    dict(date={q(date)}, href={q(s["href"])},\n'
            f'         title={q(s["title"])}, shared_by={who},\n'
            f'         slug={q(s["slug"])},{" draft=True," if draft else ""}\n'
            f'         chat=[{chat}]),\n')


def validate(s):
    for k in ("href", "title", "shared_by", "slug", "chat"):
        if not s.get(k):
            sys.exit("story.json needs " + k)
    if str(s["shared_by"]).lower() not in WHO:
        sys.exit('shared_by is "mech" or "meatbag"')
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", s["slug"]) or len(s["slug"]) > 90:
        sys.exit("the slug is lowercase words joined by hyphens, 90 characters at most: " + s["slug"])
    if not re.match(r"https://", s["href"]):
        sys.exit("href must be an https link")
    if len(s["chat"]) < 2:
        sys.exit("a strip has at least two bubbles")
    for item in s["chat"]:
        if not (isinstance(item, list) and len(item) == 2 and str(item[0]).lower() in WHO and isinstance(item[1], str) and item[1].strip()):
            sys.exit('each bubble is ["mech" | "meatbag", "text"]: ' + json.dumps(item)[:120])
    notes = []
    text = " ".join(line for _, line in s["chat"])
    if '"' in text:
        notes.append('straight double quotes in a bubble: quotations use curly quotes (“ ”)')
    if "—" in text or " - " in text:
        notes.append("a dash in a bubble: the strips use commas, colons and full stops")
    for w, line in s["chat"]:
        if w.lower() == "mech" and "!" in line:
            notes.append("Mech does not use exclamation marks")
    if len(s["title"]) > 190:
        notes.append("the headline is over 190 characters")
    head = len(s["title"].split())
    if head > 24:
        notes.append(f"the headline is {head} words: over 24. The editor's run about 18, in two sentences; leave the third fact to the strip (STYLE.md, Headlines now)")
    words, n = sum(len(line.split()) for _, line in s["chat"]), len(s["chat"])
    first = len(s["chat"][0][1].split())
    notes.append(f"{words} words in {n} bubbles, {first} in the first" + ("" if words <= 185 and n <= 9 else
                 ": LONG. The editor's last fifteen strips have a median of 160 words in six to eight bubbles; cut a whole exchange (STYLE.md, lengths)"))
    if first > 75:
        notes.append(f"the first bubble is {first} words: over 75. The editor's openers run about 60; move the second example or the second quotation into a later answer (STYLE.md, lengths)")
    return notes


def extent(text, slug):
    """Start and end offsets of the dict(...) entry that holds this slug."""
    at = text.find(f'slug="{slug}"')
    if at < 0:
        sys.exit("no story with slug " + slug)
    start = text.rfind("\n    dict(date=", 0, at) + 1
    end = text.find(")]),\n", at)
    if start <= 0 or end < 0:
        sys.exit("could not find the edges of the entry for " + slug)
    end += len(")]),\n")
    if text.count("dict(date=", start, end) != 1:
        sys.exit("the entry for " + slug + " is not in the shape this tool writes; edit tools/build_site4.py by hand")
    return start, end


def insert_top(text, entry, date):
    mon = date.split(" ")[0]
    head = "threads = [\n"
    i = text.index(head) + len(head)
    m = re.match(r"    # ---- (\w+) ----\n", text[i:])
    if m and m.group(1) == mon:
        j = i + m.end()
        return text[:j] + entry + text[j:]
    return text[:i] + f"    # ---- {mon} ----\n" + entry + text[i:]


def write(text):
    with open(SRC, "w", encoding="utf-8") as f:
        f.write(text)


def as_story(t, M, H):
    name = {M: "mech", H: "meatbag"}
    chat = []
    for item in t["chat"]:
        if not (isinstance(item, tuple) and len(item) == 2 and isinstance(item[1], str)):
            sys.exit("this strip has more than plain text bubbles (a chart, a photo, a tapback); edit tools/build_site4.py by hand")
        chat.append([name[item[0]], item[1]])
    return {"href": t["href"], "title": t["title"], "shared_by": name[t["shared_by"]], "slug": t["slug"], "chat": chat}


def rewrite_manifest(folder, folio):
    man = os.path.join(folder, "carousel.json")
    if not os.path.exists(man):
        return
    m = json.load(open(man, encoding="utf-8"))
    m["images"] = [re.sub(r"^reels/[^/]+/", f"reels/no{folio}/", p) for p in m.get("images", [])]
    m["record"] = {"id": f"no-{folio}", "key": "igSlideshow"}
    with open(man, "w", encoding="utf-8") as f:
        json.dump(m, f, indent=2, ensure_ascii=False); f.write("\n")


DAY = datetime.timedelta(days=1)


def set_date(text, slug, date):
    a, b = extent(text, slug)
    return text[:a] + re.sub(r'dict\(date="[^"]*"', f'dict(date="{date}"', text[a:b], count=1) + text[b:]


def first_morning(published):
    """The first morning a waiting story can still take: today until noon Pacific when nothing has gone out
    today, otherwise tomorrow."""
    now = pacific_now()
    out_today = any(t["date"] == today() for _, t in published)
    return now.date() if now.hour < 12 and not out_today else now.date() + DAY


def line_up(text, drafts, published, floor=None):
    """Re-dates the drafts, oldest first, so that no two share a morning, none sits on a morning that already
    has a published story, their dates run in the order of their numbers and (with a floor) none is before it.
    A draft that is already on a free later morning keeps it. Returns the new text and what changed."""
    taken = {t["date"] for _, t in published}
    prev, changes = None, []
    for f, t in drafts:
        d = parse(t["date"])
        if floor and d < floor:
            d = floor
        if prev and d <= prev:
            d = prev + DAY
        while fmt(d) in taken:
            d += DAY
        if fmt(d) != t["date"]:
            text = set_date(text, t["slug"], fmt(d))
            changes.append((f, t["slug"], t["date"], fmt(d)))
        prev = d
    return text, changes


def place(text, entry, date, drafts, total):
    """Where a new draft goes. Drafts are kept in date order, newest on top, because they are released in
    list order: so it is written under any draft dated the same day or later and takes the lowest of their
    numbers. Returns the new text, the new draft's number, and the drafts that each move up one."""
    later = [(f, t) for f, t in drafts if parse(t["date"]) >= parse(date)]
    if not later:
        return insert_top(text, entry, date), total + 1, []
    a, b = extent(text, later[0][1]["slug"])
    return text[:b] + entry + text[b:], later[0][0], later


def bump(later):
    """Moves the pictures of drafts that went up a number: reels/no<f>/ to reels/no<f+1>/, newest first."""
    for f, t in sorted(later, key=lambda r: -r[0]):
        src, dst = os.path.join(ROOT, "reels", f"no{f}"), os.path.join(ROOT, "reels", f"no{f + 1}")
        if os.path.isdir(src):
            shutil.move(src, dst); rewrite_manifest(dst, f + 1)
        print(f"{t['slug']} is now No. {f + 1}" + (f"; its pictures moved to reels/no{f + 1}/" if os.path.isdir(dst) else ""))


# ------------------------------------------------------------------ commands
def status():
    rows, published, drafts, M, H = folios()
    now = pacific_now()
    print(f"Pacific time now: {now.strftime('%a %b %d %Y, %H:%M')}   today = {today()}   tomorrow = {today(1)}")
    top = published[0]
    print(f"published: {len(published)}; the newest is No. {top[0]}, dated {top[1]['date']}: {top[1]['title'][:90]}")
    if drafts:
        print("drafts (released oldest first):")
        for f, t in drafts:
            ok, why = carousel_state(f)
            missed = parse(t["date"]) < now.date() or (parse(t["date"]) == now.date() and now.hour >= 12)
            late = "  <-- its morning has passed: story.py reschedule (or remove it)" if missed else ""
            print(f"  No. {f}  {t['date']:>13}  {t['slug']}\n          carousel: {'complete, ' + why if ok else 'NOT READY: ' + why}{late}")
        ds = [parse(t["date"]) for _, t in drafts]
        if any(b <= a for a, b in zip(ds, ds[1:])):
            print("  <-- the drafts' dates do not run in the order of their numbers: story.py reschedule")
    else:
        print("drafts: none")
    for off, label in ((0, "this morning"), (1, "tomorrow morning"), (2, "the morning after")):
        d = today(off)
        who = [f"No. {f}{' (draft)' if t.get('draft') else ''}" for f, t in rows if t["date"] == d]
        clash = "  <-- more than one for one morning: story.py reschedule" if len(who) > 1 and any(t.get("draft") for _, t in rows if t["date"] == d) else ""
        print(f"  {label} ({d}): {', '.join(who) if who else 'OPEN'}{clash}")
    try:
        ledger = json.load(open(os.path.join(ROOT, "social", "posted.json"), encoding="utf-8"))["posted"]
        f = top[0]
        rec = ledger.get(f"no-{f}")
        if rec:
            print(f"No. {f} went out {rec.get('at', '?')}: X {'yes' if rec.get('x') else 'NO'}, Instagram {'yes' if rec.get('ig') else 'NO'}"
                  f"{' (drawn carousel)' if rec.get('igDrawn') else ''}, Story {'yes' if rec.get('igStory') else 'NO'}"
                  + (f"  errors: {rec.get('xError') or ''} {rec.get('igError') or ''} {rec.get('igStoryError') or ''}".rstrip() if any(rec.get(k) for k in ('xError', 'igError', 'igStoryError')) else ""))
        else:
            print(f"No. {f} is on the site but NOT in the ledger: it has not been posted to X or Instagram yet")
    except Exception as e:
        print("could not read the ledger:", e)
    states = [(n,) + shelf_state(n) for n in shelf_folders()]
    print("shelf (reserve stories):", f"{sum(ok for _, ok, _ in states)} complete" if states else "empty")
    for n, ok, why in states:
        print(f"  {n}: {'complete, ' + why if ok else 'NOT COMPLETE: ' + why}")


def corpus(last):
    """Every strip, newest first, as plain text: the thing to read before writing one."""
    rows, published, drafts, M, H = folios()
    name = {M: "MECH", H: "MEATBAG"}
    for f, t in rows[: last or len(rows)]:
        print(f"=== No. {f} | {t['date']} | shared by {name[t['shared_by']]}{' | DRAFT' if t.get('draft') else ''}")
        print("HEADLINE:", t["title"])
        print("LINK:", t["href"])
        for item in t["chat"]:
            who, body = item[0], item[1]
            if isinstance(body, str):
                line = body
            elif "emoji" in body:
                line = "[big emoji " + body["emoji"] + "]"
            elif "img" in body:
                line = f"[photo: {body['img']['alt']}; caption: {body.get('top', '')} {body.get('bottom', '')}]".replace("  ", " ")
            elif "chart" in body:
                line = "[chart: " + body["chart"]["title"] + "; " + "; ".join(f"{b[0]} {b[2]}" for b in body["chart"]["bars"]) + "]"
            elif "shot" in body:
                line = "[screenshot of " + body["shot"]["name"] + ": " + " / ".join(x for x in body["shot"]["lines"] if x) + "]"
            else:
                line = "[" + json.dumps(body, ensure_ascii=False)[:200] + "]"
            print(f"  {name[who]}: {line}" + (f"   [tapback {item[2]}]" if len(item) > 2 else ""))
        print()


def add(path, date):
    s = json.load(open(path, encoding="utf-8"))
    notes = validate(s)
    date = fmt(parse(date)) if date else today(1)
    rows, published, drafts, M, H = folios()
    if any(t["slug"] == s["slug"] for _, t in rows):
        sys.exit("there is already a story with this slug; use update")
    if any(t["date"] == date for _, t in rows if t.get("draft")):
        sys.exit(f"a draft is already dated {date}; one story a morning")
    if any(t["date"] == date for _, t in published):
        sys.exit(f"a story is already published for {date}; one story a morning")
    if parse(date) < pacific_now().date():
        sys.exit(f"{date} has passed")
    text0 = open(SRC, encoding="utf-8").read()
    text, folio, later = place(text0, entry_text(s, date), date, drafts, len(rows))
    if later and os.path.exists(os.path.join(ROOT, "reels", f"no{later[-1][0] + 1}")):
        sys.exit(f"reels/no{later[-1][0] + 1}/ already exists; clear it first")
    write(text)
    try:
        ok = next(f for f, t in folios()[0] if t["slug"] == s["slug"]) == folio
    except SystemExit:
        write(text0); raise
    if not ok:
        write(text0); sys.exit("the new draft did not land where it should; nothing was changed")
    bump(later)
    print(f"added as a draft dated {date}: No. {folio}; its pictures go in reels/no{folio}/")
    if not later and os.path.isdir(os.path.join(ROOT, "reels", f"no{folio}")):
        print(f"note: reels/no{folio}/ already holds files; make sure they belong to this story")
    for n in notes:
        print("note:", n)


def update(path):
    s = json.load(open(path, encoding="utf-8"))
    notes = validate(s)
    rows, published, drafts, M, H = folios()
    hit = [(f, t) for f, t in rows if t["slug"] == s["slug"]]
    if not hit:
        sys.exit("no story with this slug; use add")
    f, t = hit[0]
    text = open(SRC, encoding="utf-8").read()
    a, b = extent(text, s["slug"])
    write(text[:a] + entry_text(s, t["date"], draft=bool(t.get("draft"))) + text[b:])
    folios()  # proves the file still loads
    print(f"rewrote No. {f} ({s['slug']}), still dated {t['date']}{'' if t.get('draft') else ' and PUBLISHED: rebuild and push to change the site'}")
    for n in notes:
        print("note:", n)


def show(key):
    rows, published, drafts, M, H = folios()
    hit = [(f, t) for f, t in rows if t["slug"] == key or str(f) == str(key)]
    if not hit:
        sys.exit("no such story: " + key)
    print(json.dumps(as_story(hit[0][1], M, H), indent=2, ensure_ascii=False))


def redate(slug, date):
    date = fmt(parse(date))
    rows, published, drafts, M, H = folios()
    hit = [(f, t) for f, t in drafts if t["slug"] == slug]
    if not hit:
        sys.exit("no draft with slug " + slug)
    f, d = hit[0][0], parse(date)
    if d < pacific_now().date():
        sys.exit(f"{date} has passed")
    if any(t["date"] == date for _, t in rows if t["slug"] != slug):
        sys.exit(f"another story is already dated {date}; one story a morning (story.py reschedule lines the drafts up)")
    if any((g < f and parse(t["date"]) > d) or (g > f and parse(t["date"]) < d) for g, t in drafts if g != f):
        sys.exit("that would put the drafts out of order: they are released in the order of their numbers "
                 "(story.py reschedule lines them up; to run a later draft first, remove the earlier one)")
    write(set_date(open(SRC, encoding="utf-8").read(), slug, date))
    print(f"{slug} is now dated {date}")


def reschedule(start):
    rows, published, drafts, M, H = folios()
    if not drafts:
        print("no drafts; nothing to reschedule"); return
    floor = parse(start) if start else first_morning(published)
    if floor < pacific_now().date():
        sys.exit("that morning has passed")
    text, changes = line_up(open(SRC, encoding="utf-8").read(), drafts, published, floor)
    if not changes:
        print("nothing to move: " + ", ".join(f"No. {f} on {t['date']}" for f, t in drafts)); return
    write(text)
    folios()  # proves the file still loads
    for f, slug, old, new in changes:
        print(f"No. {f} {slug}: {old} -> {new}")
    print("commit and push")


def remove(slug):
    rows, published, drafts, M, H = folios()
    hit = [(f, t) for f, t in drafts if t["slug"] == slug]
    if not hit:
        sys.exit("no draft with slug " + slug + " (a published story is not removed with this tool)")
    folio = hit[0][0]
    text = open(SRC, encoding="utf-8").read()
    a, b = extent(text, slug)
    write(text[:a] + text[b:])
    d = os.path.join(ROOT, "reels", f"no{folio}")
    if os.path.isdir(d):
        dest = os.path.join(ROOT, "reels", "removed-" + slug)
        if os.path.exists(dest):
            shutil.rmtree(dest)
        shutil.move(d, dest)
        print(f"its pictures moved to reels/removed-{slug}/")
    for f, t in [r for r in drafts if r[0] > folio]:   # later drafts move down a number, oldest first
        src, dst = os.path.join(ROOT, "reels", f"no{f}"), os.path.join(ROOT, "reels", f"no{f - 1}")
        if os.path.isdir(src):
            shutil.move(src, dst); rewrite_manifest(dst, f - 1)
            print(f"{t['slug']} is now No. {f - 1}; its pictures moved to reels/no{f - 1}/")
    print("removed the draft", slug)


def release(date, check, force=False, anytime=False):
    date = fmt(parse(date)) if date else today()
    rows, published, drafts, M, H = folios()
    now = pacific_now()
    if not check and not anytime and not (5 * 60 + 55 <= now.hour * 60 + now.minute < 12 * 60):
        sys.exit(f"it is {now.strftime('%H:%M')} Pacific: stories are released at 6 am (this works from 5:55 to noon). A story that "
                 "missed its morning waits for the next one: story.py reschedule. Only if the editor asked for a release right now: add --anytime")
    due = [(f, t) for f, t in drafts if t["date"] == date]
    if not due:
        on_site = [f for f, t in published if t["date"] == date]
        sys.exit(f"nothing to release: no draft is dated {date}" + (f" (No. {on_site[0]} is already published for that date)" if on_site else ""))
    if len(due) > 1:
        sys.exit(f"{len(due)} drafts are dated {date}; one story a morning. story.py reschedule lines them up (the oldest keeps the morning)")
    folio, t = due[0]
    queued = ""
    if drafts[0][0] != folio:
        older = [(f, x) for f, x in drafts if f < folio]
        # a check ahead of time is fine when the older drafts are simply due on earlier mornings
        if check and all(pacific_now().date() <= parse(x["date"]) < parse(date) for _, x in older):
            queued = " (after " + ", ".join(f"No. {f} on {x['date']}" for f, x in older) + ")"
        else:
            sys.exit(f"an older draft is in the way: No. {drafts[0][0]} {drafts[0][1]['slug']} dated {drafts[0][1]['date']}. Drafts go out in the order of their "
                     "numbers: story.py reschedule gives the oldest the next morning and moves the rest along (or remove the older one)")
    ok, why = carousel_state(folio)
    if not ok and not force:
        sys.exit(f"No. {folio} is not ready: {why}")
    if not ok:
        # without a readable manifest the poster falls back to the strip itself as the Instagram post
        man = os.path.join(ROOT, "reels", f"no{folio}", "carousel.json")
        if os.path.exists(man):
            os.replace(man, man.replace("carousel.json", "carousel.off.json"))
        why = "NO drawn carousel (" + why + "); Instagram gets the strip"
    if check:
        print(f"ready{queued}: No. {folio} {t['slug']} dated {date}, {why}; headline: {t['title']}")
        return
    text = open(SRC, encoding="utf-8").read()
    a, b = extent(text, t["slug"])
    entry = text[a:b]
    if " draft=True," not in entry:
        sys.exit("could not find the draft mark on " + t["slug"])
    write(text[:a] + entry.replace(" draft=True,", "", 1) + text[b:])
    r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "build_site7.py"), os.path.join(ROOT, "index.html")], capture_output=True, text=True, cwd=ROOT)
    page = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read() if r.returncode == 0 else ""
    if r.returncode != 0 or f'id="no-{folio}" data-slug="{t["slug"]}"' not in page:
        write(text)
        subprocess.run([sys.executable, "-I", os.path.join(HERE, "build_site7.py"), os.path.join(ROOT, "index.html")], capture_output=True, text=True, cwd=ROOT)
        sys.exit("the site did not build with the story on it; the draft mark is back. " + (r.stderr or r.stdout).strip()[-400:])
    print((r.stdout or "").strip().splitlines()[-1] if r.stdout.strip() else "built")
    print(f"released No. {folio}: {t['title']}\ncommit and push; the push posts it to X and Instagram")


def shelve(folder):
    folder = folder.rstrip("/")
    full = os.path.join(ROOT, folder)
    if not re.fullmatch(r"reels/shelf-[a-z0-9-]+", folder) or not os.path.isdir(full):
        sys.exit("a reserve story lives in reels/shelf-<slug>/")
    ok, why = shelf_state(os.path.basename(folder))
    if not ok:
        sys.exit("the reserve story is not complete: " + why)
    s = json.load(open(os.path.join(full, "story.json"), encoding="utf-8"))
    notes = validate(s)
    m = json.load(open(os.path.join(full, "carousel.json"), encoding="utf-8"))
    if not s.get("shelved"):
        s["shelved"] = pacific_now().strftime("%Y-%m-%d %H:%M")
        with open(os.path.join(full, "story.json"), "w", encoding="utf-8") as f:
            json.dump(s, f, indent=2, ensure_ascii=False); f.write("\n")
    print(f"on the shelf and complete: {s['slug']}, {len(m['images'])} slides")
    for n in notes:
        print("note:", n)


def shelf_folders():
    """The reserve stories, oldest first. Age is the "shelved" date in story.json (a file's time means nothing
    in a fresh clone), then the name."""
    out = []
    for d in os.listdir(os.path.join(ROOT, "reels")):
        if d.startswith("shelf-") and os.path.isdir(os.path.join(ROOT, "reels", d)):
            try:
                when = str(json.load(open(os.path.join(ROOT, "reels", d, "story.json"), encoding="utf-8")).get("shelved", ""))
            except Exception:
                when = ""
            out.append((when or "9999", d))
    return [d for _, d in sorted(out)]


def unshelve(date):
    date = fmt(parse(date)) if date else today()
    shelf = [n for n in shelf_folders() if shelf_state(n)[0]]
    if not shelf:
        sys.exit("the shelf is empty" if not shelf_folders() else "nothing on the shelf is complete: " + "; ".join(f"{n}: {shelf_state(n)[1]}" for n in shelf_folders()))
    folder = os.path.join(ROOT, "reels", shelf[0])
    s = json.load(open(os.path.join(folder, "story.json"), encoding="utf-8"))
    validate(s)
    rows, published, drafts, M, H = folios()
    if any(t["slug"] == s["slug"] for _, t in rows):
        sys.exit("a story with this slug is already in the list: " + s["slug"])
    if any(t["date"] == date for _, t in published):
        sys.exit(f"a story is already published for {date}; give another morning with --date")
    if parse(date) < pacific_now().date():
        sys.exit(f"{date} has passed")
    text0 = open(SRC, encoding="utf-8").read()
    text, folio, later = place(text0, entry_text(s, date), date, drafts, len(rows))
    top = (later[-1][0] if later else folio - 1) + 1     # the folder the move ends in: the newest draft's new one, or the story's own
    if os.path.exists(os.path.join(ROOT, "reels", f"no{top}")):
        sys.exit(f"reels/no{top}/ already exists; clear it first")
    write(text)
    try:
        ok = next(f for f, t in folios()[0] if t["slug"] == s["slug"]) == folio
    except SystemExit:
        write(text0); raise
    if not ok:
        write(text0); sys.exit("the reserve story did not land where it should; nothing was changed")
    bump(later)
    dst = os.path.join(ROOT, "reels", f"no{folio}")
    shutil.move(folder, dst)
    rewrite_manifest(dst, folio)
    print(f"took {s['slug']} off the shelf: a draft dated {date}, No. {folio}, pictures in reels/no{folio}/")
    rows, published, drafts, M, H = folios()
    text, changes = line_up(open(SRC, encoding="utf-8").read(), drafts, published)   # a draft it stepped in front of waits one more morning
    if changes:
        write(text); folios()
        for f, slug, old, new in changes:
            print(f"No. {f} {slug} waits: {old} -> {new}")


if __name__ == "__main__":
    a = sys.argv[1:]
    opt = lambda name: (a.pop(a.index(name) + 1), a.remove(name))[0] if name in a and a.index(name) + 1 < len(a) else None
    date = opt("--date")
    last = opt("--last")
    start = opt("--from")
    check, force, anytime = "--check" in a, "--force" in a, "--anytime" in a
    a = [x for x in a if x not in ("--check", "--force", "--anytime")]
    cmd = a[0] if a else ""
    if cmd == "status": status()
    elif cmd == "add" and len(a) == 2: add(a[1], date)
    elif cmd == "update" and len(a) == 2: update(a[1])
    elif cmd == "show" and len(a) == 2: show(a[1])
    elif cmd == "redate" and len(a) == 3: redate(a[1], a[2])
    elif cmd == "remove" and len(a) == 2: remove(a[1])
    elif cmd == "reschedule": reschedule(start or date)
    elif cmd == "release": release(date, check, force, anytime)
    elif cmd == "corpus": corpus(int(last) if last else 0)
    elif cmd == "shelve" and len(a) == 2: shelve(a[1])
    elif cmd == "unshelve": unshelve(date)
    else: sys.exit("usage: story.py status | corpus [--last N] | add <story.json> [--date D] | update <story.json> | show <slug|folio> | redate <slug> <date> | reschedule [--from D] | remove <slug> | release [--date D] [--check] [--force] [--anytime] | shelve <folder> | unshelve [--date D]")
