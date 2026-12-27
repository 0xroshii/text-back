"""Join the source files into index.html (public page) and dist/text-back.html (for the games folder)."""
from pathlib import Path
r = Path(__file__).parent
def page(back):
    s = (r/'app.html').read_text()
    for mark, text in (('SITE', f"const SITE = {{ back: '{back}' }};"), ('SHARED', (r/'shared.js').read_text()), ('CONTENT', (r/'content.js').read_text()), ('MAIN', (r/'main.js').read_text())):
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
offline = page('./index.html')
manifest_probe = "if (player && location.protocol !== 'file:') fetch('audio/manifest.json').then(r => r.json()).then(j => { if (j && obj(j.clips) === j.clips) clips = j.clips; }).catch(() => {});"
assert offline.count(manifest_probe) == 1
(r/'dist/text-back.html').write_text(offline.replace(manifest_probe, ''))
