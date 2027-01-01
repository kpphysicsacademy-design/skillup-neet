#!/usr/bin/env python3
"""Static regression checks for the SkillUp Test Centre mobile layout."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / "take-a-test.html").read_text(encoding="utf-8")
css = (ROOT / "assets/test-centre.css").read_text(encoding="utf-8")

assert re.search(r'<section\s+id="examPanel"[^>]*\bhidden', html, re.I)
assert "main:has(#examPanel:not([hidden]))" in css
assert "main:has(#examPanel:not([hidden])) > :is(header,h1,p,footer)" in css
assert "#examPanel #clock{top:0" in css
assert "#examPanel #question label{min-height:44px" in css
assert "#subjectStarts .subject-card" in css
assert "@media(max-width:280px)" in css
# The rebuilt page owns its layout rather than inheriting shared legacy rules.
from html.parser import HTMLParser

class TestPageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.scripts = []
        self.exam_values = []
        self.panel_hidden = {}
        self.links = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if tag == "script" and a.get("src"):
            self.scripts.append(a["src"].split("?")[0])
        if tag == "input" and a.get("name") == "exam":
            self.exam_values.append(a.get("value"))
        if a.get("id") in {"examPanel", "results"}:
            self.panel_hidden[a["id"]] = "hidden" in a
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

parser = TestPageParser()
parser.feed(html)
assert len(parser.ids) == len(set(parser.ids)), "Duplicate DOM IDs"
assert {"challengeDate", "duration", "distribution", "subjectStarts", "error",
        "examPanel", "clock", "position", "question", "prev", "next",
        "submit", "nav", "results"}.issubset(parser.ids)
assert parser.exam_values == ["NEET", "JEE"]
assert parser.panel_hidden == {"examPanel": True, "results": True}
assert {"assets/daily-test.js", "assets/daily-benchmark-rank.js", "central-auth.js",
        "/shared-nav.js"}.issubset(parser.scripts)
for link in ("maths-olympiad.html", "daily-progress.html?view=analysis",
             "daily-progress.html?view=mistakes", "daily-progress.html?view=progress"):
    assert parser.links.count(link) == 1, f"Missing or duplicate shortcut: {link}"
style = re.search(r'<style id="skillup-test-centre-v2">([\s\S]*?)</style>', html)
assert style, "Missing page-specific Test Centre styles"
page_css = style.group(1)
for rule in (
    "[hidden]{display:none!important}",
    "main:has(#examPanel:not([hidden]))>:not(#examPanel)",
    "main:has(#results:not([hidden]))>:is(.daily-hero,.test-layout)",
    "@media(max-width:760px)",
    "@media(max-width:420px)",
    "@media(max-width:320px)",
    "prefers-reduced-motion",
):
    assert rule in page_css, f"Missing responsive or state rule: {rule}"
assert 'data-unit-design="test-centre"' in html
assert '<summary>Question navigator</summary>' in html
assert 'new MutationObserver(updateExamSummary)' in html
print("Test Centre mobile and rebuilt page regression passed")
