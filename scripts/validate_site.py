"""Static integrity checks for the portfolio. Standard library only."""
from html.parser import HTMLParser
from pathlib import Path
import struct
import zlib
from urllib.parse import urlsplit, unquote

root = Path('docs')
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.anchors = []
        self.local_assets = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        for key in ('href', 'src'):
            value = attrs.get(key, '')
            if value.startswith('#') and len(value) > 1:
                self.anchors.append(value[1:])
            elif value.startswith('assets/'):
                self.local_assets.append(urlsplit(value).path)
page = Page()
page.feed((root / 'index.html').read_text())
assert len(page.ids) == len(set(page.ids)), 'Duplicate anchors'
assert set(page.anchors) <= set(page.ids), 'Broken anchor'
for path in page.local_assets:
    assert (root / unquote(path)).is_file(), path
for name in ('career','education','skills','research','software','ai-data','systems','cybersecurity','emerging','music','travel','writing'):
    assert name in page.ids, name
png = (root / 'assets/logos/profile-organizations-transparent.png').read_bytes()
assert png.startswith(b'\x89PNG\r\n\x1a\n')
i = 8
alpha = None
while i < len(png):
    n = struct.unpack('>I', png[i:i+4])[0]
    kind = png[i+4:i+8]
    data = png[i+8:i+8+n]
    crc = struct.unpack('>I', png[i+8+n:i+12+n])[0]
    assert zlib.crc32(kind + data) == crc, kind
    if kind == b'IHDR':
        assert struct.unpack('>II', data[:8]) == (96,252)
    if kind == b'tRNS':
        alpha = data
    i += n + 12
assert alpha is not None and 0 in alpha, 'Logo sprite lacks fully transparent pixels'
css = (root / 'assets/site.css').read_text()
assert 'profile-organizations-transparent.png' in css
assert 'profile-organizations.webp' not in css
print('Validated anchors, local assets, content sections, and PNG transparency.')
