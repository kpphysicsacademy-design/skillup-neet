"""Rename public-facing SkillUp branding in the final static site.

Only HTML display text and explicitly allowlisted presentation attributes are
rewritten. Scripts, styles, data attributes, IDs, links, storage keys, Firebase
configuration and the existing domain remain unchanged.
"""
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import sys

WORD = re.compile(r"(?<![\w./@-])skillup(?![\w@/-]|\.[\w])", re.I)
ATTR = re.compile(r"""([\w:-]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)""")
DISPLAY = {"alt", "title", "aria-label", "aria-description", "placeholder"}
META = {"description", "application-name", "apple-mobile-web-app-title", "og:title", "og:description", "og:site_name", "twitter:title", "twitter:description"}
SKIP = {"script", "style", "code", "pre", "textarea"}
RUNTIME = '<script defer src="/assets/praxio-branding.js?v=20270101-2"></script>'
MENTOR = '<script defer src="/assets/praxio-mentor.js?v=20270102-study-hub"></script>'
LOGOS = {
    "skillup-logo-exact.webp": "/assets/praxio-mark.webp",
    "skillup-logo.png": "/assets/praxio-mark-512.png",
    "skillup-logo.svg": "/assets/praxio-mark.svg",
    "skillup-pwa-192.svg": "/assets/praxio-mark.svg",
    "skillup-pwa-512.svg": "/assets/praxio-mark.svg",
    "skillup-pwa-192.png": "/assets/praxio-mark-192.png",
    "skillup-pwa-512.png": "/assets/praxio-mark-512.png",
}
EXCLUDED = {".git", ".github", "tests", "staging-hosting", "staging-server", "node_modules"}

def rename(value):
    # Keep the short, intentional launch announcement, not redundant old branding.
    if value.strip() == "SkillUp is now Praxio!":
        return value
    return WORD.sub("Praxio", value)

def logo_url(value):
    try:
        parts = urlsplit(value)
    except ValueError:
        return value
    if parts.scheme or parts.netloc:
        return value
    return LOGOS.get(parts.path.rsplit("/", 1)[-1], value)

class BrandingParser(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.offsets = [0]
        self.offsets.extend(m.end() for m in re.finditer("\n", source))
        self.edits = []
        self.skip = []
        self.body_end = None
        self.head_end = None

    def source_offset(self):
        line, col = self.getpos()
        return self.offsets[line - 1] + col

    def edit(self, old, new):
        if new != old:
            start = self.source_offset()
            if self.source[start:start + len(old)] != old:
                raise ValueError("Unexpected HTML parser offset")
            self.edits.append((start, start + len(old), new))

    def handle_data(self, data):
        if not self.skip:
            self.edit(data, rename(data))

    def tag(self, tag, attrs, self_closing):
        if self.skip:
            return
        if tag in SKIP:
            if not self_closing:
                self.skip.append(tag)
            return
        original = self.get_starttag_text()
        meta = dict(attrs)
        allow = set(DISPLAY)
        if tag == "meta" and (meta.get("name") or meta.get("property") or "").lower() in META:
            allow.add("content")
        if tag == "input" and (meta.get("type") or "").lower() in {"button", "submit", "reset"}:
            allow.add("value")

        def replace(match):
            attr, equals, value = match.groups()
            name = attr.lower()
            if (tag == "img" and name == "src") or (tag == "link" and name == "href"):
                quote = value[0] if value.startswith(('"', "'")) else ""
                raw = value[1:-1] if quote else value
                return attr + equals + quote + logo_url(raw) + quote
            if name not in allow:
                return match.group(0)
            return attr + equals + rename(value)

        self.edit(original, ATTR.sub(replace, original))

    def handle_starttag(self, tag, attrs):
        self.tag(tag, attrs, False)

    def handle_startendtag(self, tag, attrs):
        self.tag(tag, attrs, True)

    def handle_endtag(self, tag):
        if self.skip:
            if tag == self.skip[-1]:
                self.skip.pop()
            return
        if tag == "body":
            self.body_end = self.source_offset()
        elif tag == "head":
            self.head_end = self.source_offset()

    def result(self):
        self.feed(self.source)
        self.close()
        if "/assets/praxio-branding.js" not in self.source:
            position = self.body_end if self.body_end is not None else self.head_end
            if position is not None:
                self.edits.append((position, position, RUNTIME + "\n"))
        if "/assets/praxio-mentor.js" not in self.source and self.body_end is not None:
            self.edits.append((self.body_end, self.body_end, MENTOR + "\n"))
        output = self.source
        for start, end, value in sorted(self.edits, reverse=True):
            output = output[:start] + value + output[end:]
        return output

def transform(source):
    return BrandingParser(source).result()

def apply(root):
    total = changed = 0
    for path in sorted(root.rglob("*.html")):
        if any(part in EXCLUDED for part in path.relative_to(root).parts):
            continue
        # Byte decode/encode avoids changing original line endings.
        original = path.read_bytes().decode("utf-8")
        output = transform(original)
        total += 1
        if output != original:
            path.write_bytes(output.encode("utf-8"))
            changed += 1
    print(f"Praxio branding: updated {changed} of {total} public HTML pages")
    return total, changed

if __name__ == "__main__":
    apply(Path(sys.argv[1] if len(sys.argv) > 1 else "."))
