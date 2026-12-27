"""Join the source files into index.html (public page) and dist/text-back.html (for the games folder)."""
import base64
import json
from pathlib import Path

r = Path(__file__).parent
art = {}
for folder, keys, limit in [('portraits', ('xiaolin', 'friend', 'customer'), 6000),
                            ('vignettes', ('starters', 'food', 'life', 'traps'), 12000)]:
    for key in keys:
        path = r/'assets'/folder/(key + '.webp')
        data = path.read_bytes()
        assert len(data) <= limit, f'{path} exceeds {limit} bytes'
        art[key] = 'data:image/webp;base64,' + base64.b64encode(data).decode('ascii')

def page(back):
    s = (r/'app.html').read_text()
    for mark, text in (('SITE', f"const SITE = {{ back: '{back}' }};"),
                       ('ART', 'const ART=' + json.dumps(art, separators=(',', ':')) + ';'),
                       ('SHARED', (r/'shared.js').read_text()),
                       ('CONTENT', (r/'content.js').read_text()),
                       ('PACK_TH', (r/'packs/th-TH.js').read_text()),
                       ('PACK_EL', (r/'packs/el-GR.js').read_text()),
                       ('MAIN', (r/'main.js').read_text())):
        assert s.count(f'/*{mark}*/') == 1
        s = s.replace(f'/*{mark}*/', text)
    return s
head = '''<meta name="description" content="Practise short text chats in beginner Mandarin, then send one message to a real friend.">
<meta property="og:title" content="Text Back">
<meta property="og:description" content="Practise short text chats in beginner Mandarin, then send one message to a real friend.">
<meta property="og:image" content="https://0xroshii.github.io/text-back/icon.png">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
'''
(r/'index.html').write_text(page('').replace('<title>', head + '<title>', 1))
(r/'dist').mkdir(exist_ok=True)
offline = page('./index.html').replace('<title>', '<link rel="icon" href="data:,">\n<title>', 1)
manifest_probe = "if (player && location.protocol !== 'file:') fetch(P.manifest).then(r => r.json()).then(j => { if (j && obj(j.clips) === j.clips) clips = j.clips; }).catch(() => {});"
assert offline.count(manifest_probe) == 1
offline = offline.replace(manifest_probe, '')
assert len(offline.encode()) <= 200000, 'Offline page exceeds 200 KB'
(r/'dist/text-back.html').write_text(offline)
