from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
BASE = "https://sscoachingcenter2021-stack.github.io/freetools-hub/"

class LocalLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            value = attrs.get(key)
            if value:
                self.links.append(value)

errors = []
html_files = sorted(ROOT.glob("*.html"))
if not html_files:
    errors.append("No HTML pages found.")

for page in html_files:
    parser = LocalLinks()
    parser.feed(page.read_text(encoding="utf-8"))
    for value in parser.links:
        value = value.strip()
        if not value or value.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
            continue
        parsed = urlparse(value)
        if parsed.scheme or parsed.netloc:
            continue
        target = (page.parent / unquote(parsed.path)).resolve()
        if not target.exists():
            errors.append(f"{page.name}: missing local target '{value}'")

sitemap = ROOT / "sitemap.xml"
try:
    tree = ET.parse(sitemap)
    namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    for node in tree.findall(".//sm:loc", namespace):
        url = (node.text or "").strip()
        if not url.startswith(BASE):
            errors.append(f"sitemap.xml: URL is outside the configured site: {url}")
            continue
        relative = url[len(BASE):]
        target = ROOT / relative if relative else ROOT / "index.html"
        if not target.is_file():
            errors.append(f"sitemap.xml: listed page does not exist: {url}")
except (ET.ParseError, OSError) as exc:
    errors.append(f"sitemap.xml: invalid or unreadable XML ({exc})")

if errors:
    print("Site validation failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print(f"Site validation passed: {len(html_files)} HTML pages and sitemap.xml checked.")
