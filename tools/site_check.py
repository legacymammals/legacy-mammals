#!/usr/bin/env python3
# Is legacymammals.com serving what the repository holds?
#
#   gh workflow run site-check.yml          the "Check the live site" workflow runs this on GitHub
#   python3 -I tools/site_check.py          the same, from any machine that can reach the site
#
# Walks the repository the way GitHub Pages does: everything, except what _config.yml leaves out and
# names that start with a dot or an underscore. It asks the site for each of those files and compares:
# pages and other text byte for byte, pictures and videos by length. Then it asks for a few of the
# files that are left out, which must be missing. One line per problem, a count at the end, and exit
# status 1 if anything is wrong. It reads the site and the repository and changes neither.
import sys, os, re, time, fnmatch, hashlib, urllib.request, urllib.error
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor

SITE = "https://legacymammals.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT = {".html", ".xml", ".js", ".json", ".txt", ".css", ".py", ".yml", ".svg", ".md"}
STAMP = str(int(time.time()))


def left_out_patterns():
    """The exclude list of _config.yml. With .nojekyll in place GitHub Pages uploads everything."""
    if os.path.exists(os.path.join(ROOT, ".nojekyll")):
        return []
    path = os.path.join(ROOT, "_config.yml")
    if not os.path.exists(path):
        return []
    pats, inside = [], False
    for line in open(path, encoding="utf-8"):
        if re.match(r"^exclude:\s*$", line):
            inside = True
        elif inside:
            m = re.match(r"^\s+-\s+[\"']?(.+?)[\"']?\s*$", line)
            if m:
                pats.append(m.group(1))
            elif line.strip() and not line.lstrip().startswith("#"):
                inside = False
    return pats


def left_out(rel, pats):
    # Jekyll's rule: the pattern matches the whole path (a * crosses slashes), or the path begins with it
    return any(fnmatch.fnmatchcase(rel, p) or rel.startswith(p) for p in pats)


def walk(pats):
    served, dropped = [], []
    for here, dirs, files in os.walk(ROOT):
        base = os.path.relpath(here, ROOT)
        base = "" if base == "." else base.replace(os.sep, "/")
        keep = []
        for d in sorted(dirs):
            rel = f"{base}/{d}" if base else d
            if d.startswith((".", "_")):
                continue
            if left_out(rel, pats):
                inner = sorted(os.listdir(os.path.join(here, d)))
                if inner:
                    dropped.append(f"{rel}/{inner[0]}")
                continue
            keep.append(d)
        dirs[:] = keep
        for f in sorted(files):
            rel = f"{base}/{f}" if base else f
            if f.startswith((".", "_")) or f.endswith("~") or rel == "CNAME":
                continue
            if left_out(rel, pats):
                dropped.append(rel)
                continue
            served.append(rel)
    return served, dropped


def ask(rel, method):
    """(status, length, body) for one file on the site; three tries for anything that is not an answer."""
    url = f"{SITE}/{quote(rel)}?v={STAMP}"
    last = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, method=method, headers={"User-Agent": "legacymammals-site-check", "Cache-Control": "no-cache"})
            with urllib.request.urlopen(req, timeout=40) as r:
                body = r.read() if method == "GET" else b""
                length = r.headers.get("Content-Length")
                return r.status, (int(length) if length and length.isdigit() else None), body
        except urllib.error.HTTPError as e:
            if e.code < 500:
                return e.code, None, b""
            last = f"HTTP {e.code}"
        except Exception as e:  # a timeout, a reset connection
            last = type(e).__name__
        time.sleep(2 + 3 * attempt)
    return last, None, b""


def check(rel):
    path = os.path.join(ROOT, rel)
    size = os.path.getsize(path)
    if os.path.splitext(rel)[1].lower() in TEXT and size < 3_000_000:
        status, _, body = ask(rel, "GET")
        if status != 200:
            return f"{rel}: the site answered {status}"
        if hashlib.sha256(body).digest() != hashlib.sha256(open(path, "rb").read()).digest():
            return f"{rel}: the site has a different version ({len(body)} bytes there, {size} here)"
        return None
    status, length, _ = ask(rel, "HEAD")
    if status != 200:
        return f"{rel}: the site answered {status}"
    if length is None:
        status, _, body = ask(rel, "GET")
        length = len(body) if status == 200 else None
    if length != size:
        return f"{rel}: the site has a different version ({length} bytes there, {size} here)"
    return None


def main():
    pats = left_out_patterns()
    served, dropped = walk(pats)
    print(f"the repository holds {len(served)} files the site should serve"
          + (f" and leaves out {len(dropped)} entries ({', '.join(pats)})" if pats else " (nothing is left out)"))
    with ThreadPoolExecutor(max_workers=8) as pool:
        problems = [p for p in pool.map(check, served) if p]
    # a spread of the left-out files: each must be missing from the site
    step = max(1, len(dropped) // 8)
    for rel in dropped[::step][:8]:
        if os.path.isdir(os.path.join(ROOT, rel)):
            continue
        status, _, _ = ask(rel, "HEAD")
        if status == 200:
            problems.append(f"{rel}: left out by _config.yml but the site still serves it")
        elif status != 404:
            problems.append(f"{rel}: expected it to be missing, the site answered {status}")
        else:
            print(f"left out, and missing from the site as it should be: {rel}")
    for p in problems[:60]:
        print("::error::" + p)
    if len(problems) > 60:
        print(f"... and {len(problems) - 60} more")
    if problems:
        print(f"::error::site check: {len(problems)} of {len(served)} files are wrong on {SITE}")
        sys.exit(1)
    print(f"::notice::site check: all {len(served)} files on {SITE} match the repository")


if __name__ == "__main__":
    main()
