#!/usr/bin/env python3
"""Release gate for the Physical Quantities three-page learning experience."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    "learn": ROOT / "physics-physical-quantities.html",
    "simulator": ROOT / "physics-physical-quantities-simulator.html",
    "practice": ROOT / "physics-physical-quantities-practice.html",
}
THEME = ROOT / "physics-physical-quantities-theme.css"
SW = ROOT / "service-worker.js"
EXPECTED_THEME = "physics-physical-quantities-theme.css?v=20261224-topic-release-v1"
REQUIRED_LINKS = (
    "physics-physical-quantities.html",
    "physics-physical-quantities-simulator.html",
    "physics-physical-quantities-practice.html",
)

def fail(message):
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)

contents = {}
for name, path in PAGES.items():
    if not path.exists():
        fail(f"{name} page missing: {path.name}")
    html = path.read_text(encoding="utf-8")
    contents[name] = html
    if 'body class="pq-bright"' not in html:
        fail(f"{name}: expected shared topic body class")
    if EXPECTED_THEME not in html:
        fail(f"{name}: expected cache-busted shared stylesheet {EXPECTED_THEME}")
    if 'class="hero page-hero"' not in html:
        fail(f"{name}: topic hero missing")
    for target in REQUIRED_LINKS:
        if target not in html:
            fail(f"{name}: navigation missing {target}")
    if re.search(r":is\((?:main,header)\)\s*\*\s*\{\s*color:\s*#000", html):
        fail(f"{name}: broad global black-text override found")

css = THEME.read_text(encoding="utf-8")
neutral = r"\.option:not\(\.selected\):not\(\.correct\):not\(\.wrong\)"
if not re.search(neutral, css):
    fail("theme: explicit neutral default answer state missing")
for state in ("selected", "correct", "wrong"):
    if f".option.{state}" not in css:
        fail(f"theme: explicit {state} answer state missing")
if "background:#fff!important" not in css[css.find("/* Neutral is the mandatory default."):]:
    fail("theme: neutral answer background must be white")
if re.search(r":is\([^}]*\.option[^}]*\)\s*\{[^}]*background:\s*#(?:d5f5bd|dce7d7)", css, re.I):
    fail("theme: broad green answer background override found")

practice = contents["practice"]
bank_match = re.search(r"const bank=\[(.*?)\n\];", practice, re.S)
if not bank_match:
    fail("practice: MCQ bank not found")
question_count = len(re.findall(r'^\s*\["', bank_match.group(1), re.M))
if question_count != 30:
    fail(f"practice: expected 30 MCQs, found {question_count}")
for marker in ('id="question"', 'id="options"', 'id="check"', 'id="continue"', 'id="syncStatus"'):
    if marker not in practice:
        fail(f"practice: required quiz control missing: {marker}")

sim = contents["simulator"]
for unit in ("length:", "mass:", "time:", "area:", "volume:", "speed:", "force:", "energy:", "pressure:"):
    if unit not in sim:
        fail(f"simulator: conversion family missing {unit}")

sw = SW.read_text(encoding="utf-8")
cache_match = re.search(r"""const CACHE_NAME = ['"]skillup-offline-v(\d+)-[^'"]+['"];""", sw)
if not cache_match or int(cache_match.group(1)) < 17:
    fail("service worker cache version missing or not advanced (expected v17 or newer)")
if r"physics-physical-quantities-theme\.css" not in sw:
    fail("service worker does not fetch the topic stylesheet network-first")

print("PASS: Physical Quantities release gate")
print("PASS: 3 pages share the versioned stylesheet, topic hero and complete 3-way navigation")
print("PASS: neutral/selected/correct/incorrect answer states are explicit")
print("PASS: all 30 MCQs, quiz controls and 9 converter families are present")
print("PASS: service-worker cache version and fresh-theme policy are updated")

# Unit 1 universal-design regression gate. Keep every existing entry route working;
# Dimensions has a combined Learn/Simulator/Practice page rather than split routes.
from html.parser import HTMLParser
from urllib.parse import urlsplit

UNIT_ONE = """physical-quantities units-of-measurement si-base-units derived-units unit-systems
si-prefixes unit-conversion dimensions dimensional-formulae dimensional-constants dimensional-equations
principle-of-homogeneity significant-figures rounding-off errors-in-measurement least-count
accuracy-and-precision absolute-uncertainty relative-uncertainty percentage-uncertainty""".split()
UNIT_THEME = "assets/skillup-physics-topic.css?v=20261224-unit1-v2"

class TopicMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.mode = None
        self.theme = False
        self.title = False
        self.ids = set()
        self.nav_depth = 0
        self.nav = False
        self.nav_links = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "body":
            self.mode = a.get("data-unit-design")
        if tag == "link" and a.get("href") == UNIT_THEME:
            self.theme = True
        if tag == "h1" and "data-unit-heading" in a:
            self.title = True
        if tag in ("nav", "div") and "data-unit-nav" in a:
            self.nav = True
            self.nav_depth = 1
        if self.nav_depth and tag == "a" and "data-unit-mode" in a:
            self.nav_links.append((a["data-unit-mode"], a.get("href"), "hidden" in a))
    def handle_endtag(self, tag):
        if self.nav_depth and tag == "nav":
            self.nav_depth = 0

checked = 0
for slug in UNIT_ONE:
    suffixes = ("",) if slug == "dimensions" else ("", "-learn", "-practice", "-simulator")
    for suffix in suffixes:
        path = ROOT / f"physics-{slug}{suffix}.html"
        if not path.is_file():
            fail(f"Unit 1: missing {path.name}")
        parser = TopicMarkup()
        html = path.read_text(encoding="utf-8")
        if re.search(r"Step\s*[123]\s*/\s*3\s*·\s*(?:Practice|Learn|Simulator)", html, re.I):
            fail(f"Unit 1: redundant step banner on {path.name}")
        if "Complete the 30-question practice set and review your result." in html:
            fail(f"Unit 1: redundant practice introduction on {path.name}")
        if "Practice:'1/3',Learn:'2/3',Simulator:'3/3'" in html:
            fail(f"Unit 1: generated step label on {path.name}")
        parser.feed(html)
        if not (parser.mode and parser.theme and parser.title and parser.nav):
            fail(f"Unit 1: missing design contract on {path.name}")
        if parser.mode != "combined":
            others = {"learn", "simulator", "practice"} - {parser.mode}
            visible = [(mode, href) for mode, href, hidden in parser.nav_links if not hidden]
            if len(visible) != 2 or {mode for mode, _ in visible} != others:
                fail(f"Unit 1: expected two other learning modes on {path.name}")
            for mode, href in visible:
                if not href or not (ROOT / urlsplit(href).path.lstrip("/")).is_file():
                    fail(f"Unit 1: invalid {mode} target on {path.name}: {href}")
        if suffix == "-practice" or slug == "dimensions":
            if not {"question", "options", "check", "feedback"}.issubset(parser.ids):
                fail(f"Unit 1: quiz controls missing on {path.name}")
        checked += 1

unit_css = (ROOT / UNIT_THEME.split("?")[0]).read_text(encoding="utf-8")
for case in ('[data-state="selected"]', '[data-state="correct"]', '[data-state="wrong"]', '#question', '#options', ':focus-visible', '[hidden]'):
    if case not in unit_css:
        fail(f"Unit 1: shared stylesheet lacks {case}")
if "/assets/skillup-physics-topic.css" not in sw:
    fail("Unit 1: service worker does not refresh shared design network-first")
if checked != 77:
    fail(f"Unit 1: expected 77 existing routes, checked {checked}")
print(f"PASS: {len(UNIT_ONE)} Unit 1 concepts, {checked} routes share the versioned design")
print("PASS: split routes have two valid alternative modes; combined modes and quiz controls retained")

# Compact practice status row preserves both independent live status messages.
status_row = re.search(r'<div class="unit-status-row"[^>]*>\s*<div id="syncStatus"[^>]*role="status"[^>]*>[^<]*</div>\s*<div class="page-progress" id="pageProgress"[^>]*role="status"[^>]*>[^<]*</div>\s*</div>', practice)
if not status_row:
    fail("practice: compact status row must preserve cloud and page completion status")
if "Compact topic shell" not in unit_css or "min-height:48px!important;padding:8px 10px!important" not in unit_css:
    fail("Unit 1: compact mobile controls must retain comfortable 48px answers")
if int(cache_match.group(1)) < 36:
    fail("Unit 1: compact design cache revision missing")
print("PASS: compact status presentation and mobile touch targets retained")
