#!/usr/bin/env python3
"""Check internal links/assets in generated HTML pages.
Usage: python3 tests/check_links.py [base_url]   (default http://localhost:8000)
Also verifies all locally-referenced files exist on disk.
"""
import os, re, sys, urllib.request, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000"

pages = []
for dirpath, _, files in os.walk(ROOT):
    if ".git" in dirpath or "tools" in dirpath:
        continue
    for f in files:
        if f.endswith(".html"):
            pages.append(os.path.join(dirpath, f))

errors = []
checked = set()

def fetch(url):
    try:
        req = urllib.request.Request(url, method="HEAD")
        with urllib.request.urlopen(req, timeout=10) as r:
            return r.status
    except Exception:
        try:
            with urllib.request.urlopen(url, timeout=10) as r:
                return r.status
        except Exception as e:
            return str(e)

link_re = re.compile(r'(?:href|src)="([^"#]+)"')
for page in pages:
    html = open(page, encoding="utf-8").read()
    rel = os.path.relpath(page, ROOT)
    for m in link_re.finditer(html):
        url = m.group(1).strip()
        if not url or url.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
            continue
        # resolve relative to page dir
        target = os.path.normpath(os.path.join(os.path.dirname(page), urllib.parse.unquote(url.split("?")[0].split("#")[0])))
        target_rel = os.path.relpath(target, ROOT) if os.path.exists(target) or True else url
        key = (rel, url)
        if key in checked:
            continue
        checked.add(key)
        # file existence check (ignore query strings)
        path_part = urllib.parse.unquote(url.split("?")[0].split("#")[0])
        if not path_part:
            continue
        fs_path = os.path.normpath(os.path.join(os.path.dirname(page), path_part))
        if not os.path.exists(fs_path):
            errors.append(f"{rel}: missing local file -> {url}")
        else:
            # HTTP check
            http_url = BASE + "/" + os.path.relpath(fs_path, ROOT).replace(os.sep, "/")
            status = fetch(http_url)
            if status != 200:
                errors.append(f"{rel}: HTTP {status} -> {http_url}")

# Also validate that every data file parses (done via node --check separately)
print(f"Checked {len(checked)} links across {len(pages)} pages.")
if errors:
    print("\nERRORS:")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("All internal links and assets OK.")
