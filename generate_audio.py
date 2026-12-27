"""Record every chat line with Microsoft neural voices (edge-tts) into audio/ and write manifest*.json.

Your friend's messages use one voice and your replies another, so a chat sounds like two people.
Each line gets a normal clip and a slow clip. Existing clips are kept unless --force is given, and
clips no longer used by that language's content file are deleted (without touching other languages).

    <python with edge_tts> generate_audio.py [--lang zh-CN|th-TH|el-GR] [--force]
"""
import argparse, asyncio, hashlib, json, shutil, subprocess
from pathlib import Path
import edge_tts

ROOT = Path(__file__).parent
RATES = {'': '+0%', '-slow': '-25%'}
FFMPEG = shutil.which('ffmpeg')
LANGS = {
    'zh-CN': {
        'out': ROOT / 'audio',
        'prefix': 'audio/',
        'manifest': ROOT / 'audio' / 'manifest.json',
        'voices': {'f': 'zh-CN-XiaoxiaoNeural', 'm': 'zh-CN-YunxiNeural'},
        'js': """const c=require('./content.js');const out=[];
for(const x of c.CHATS){for(const l of x.lines)out.push([l.f?'f':'m',c.hanzi(l.f||l.m)]);out.push(['m',c.hanzi(x.send.l)]);}
for(const s of c.STUCK)out.push(['m',c.hanzi(s.l)]);console.log(JSON.stringify(out));"""
    },
    'th-TH': {
        'out': ROOT / 'audio' / 'th',
        'prefix': 'audio/th/',
        'manifest': ROOT / 'audio' / 'manifest-th.json',
        'voices': {'f': 'th-TH-PremwadeeNeural', 'm': 'th-TH-NiwatNeural'},
        'js': """const c=require('./packs/th-TH.js');const out=[];
for(const x of c.CHATS){for(const l of x.lines)out.push([l.f?'f':'m',c.text(l.f||l.m)]);out.push(['m',c.text(x.send.l)]);}
for(const s of c.STUCK)out.push(['m',c.text(s.l)]);console.log(JSON.stringify(out));"""
    },
    'el-GR': {
        'out': ROOT / 'audio' / 'el',
        'prefix': 'audio/el/',
        'manifest': ROOT / 'audio' / 'manifest-el.json',
        'voices': {'f': 'el-GR-AthinaNeural', 'm': 'el-GR-NestorasNeural'},
        'js': """const c=require('./packs/el-GR.js');const out=[];
for(const x of c.CHATS){for(const l of x.lines)out.push([l.f?'f':'m',c.text(l.f||l.m)]);out.push(['m',c.text(x.send.l)]);}
for(const s of c.STUCK)out.push(['m',c.text(s.l)]);console.log(JSON.stringify(out));"""
    },
}


def lines(js):
    rows = json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))
    seen, out = set(), []
    for who, text in rows:
        if (who, text) not in seen:
            seen.add((who, text)); out.append((who, text))
    return out


async def record_line(text, primary_voice, alt_voice, rate, path, gate, stats):
    async with gate:
        last_err = None
        for voice, tries, tag in ((primary_voice, 5, 'primary'), (alt_voice, 5, 'alt')):
            for att in range(tries):
                tmp = path.with_suffix('.part')
                try:
                    await asyncio.wait_for(edge_tts.Communicate(text, voice, rate=rate).save(str(tmp)), timeout=6.0 + att * 2.0)
                    if tmp.stat().st_size < 1000:
                        raise RuntimeError('clip too small')
                    tmp.replace(path)
                    stats[tag] += 1
                    done = stats['primary'] + stats['alt']
                    if done % 20 == 0:
                        print(f"  recorded {done} (primary={stats['primary']}, alt={stats['alt']})", flush=True)
                    return
                except Exception as e:
                    last_err = e
                    if tmp.exists():
                        tmp.unlink(missing_ok=True)
                    await asyncio.sleep(0.4 * (att + 1))
        stats['failed'].append(f'{path.name}: {last_err}')


def make_slow(src, dst):
    tmp = dst.with_suffix('.part.mp3')
    subprocess.run(
        [FFMPEG, '-hide_banner', '-loglevel', 'error', '-y', '-i', str(src),
         '-af', 'atempo=0.75', '-c:a', 'libmp3lame', '-b:a', '48k', '-ar', '24000', '-ac', '1', str(tmp)],
        check=True,
    )
    if tmp.stat().st_size < 1000:
        raise RuntimeError(f'slow clip too small: {dst.name}')
    tmp.replace(dst)


async def main(lang, force):
    cfg = LANGS[lang]
    out, voices = cfg['out'], cfg['voices']
    out.mkdir(parents=True, exist_ok=True)
    for part in out.glob('*.part*'):
        part.unlink(missing_ok=True)

    clips, pending, slow_pairs = {}, [], []
    for who, text in lines(cfg['js']):
        name = f"{who}-{hashlib.sha1(text.encode()).hexdigest()[:10]}"
        clips[f'{who}|{text}'] = [f"{cfg['prefix']}{name}{s}.mp3" for s in RATES]
        norm_path = out / f'{name}.mp3'
        slow_path = out / f'{name}-slow.mp3'
        alt = voices['m' if who == 'f' else 'f']
        if force or not norm_path.exists() or norm_path.stat().st_size < 1000:
            pending.append((text, voices[who], alt, RATES[''], norm_path))
        if FFMPEG:
            if force or not slow_path.exists() or slow_path.stat().st_size < 1000:
                slow_pairs.append((norm_path, slow_path))
        else:
            if force or not slow_path.exists() or slow_path.stat().st_size < 1000:
                pending.append((text, voices[who], alt, RATES['-slow'], slow_path))

    print(f'[{lang}] {len(clips)} lines, {len(pending)} edge-tts clips, {len(slow_pairs)} slow derivatives', flush=True)
    stats = {'primary': 0, 'alt': 0, 'failed': []}
    if pending:
        gate = asyncio.Semaphore(8)
        await asyncio.gather(*(record_line(t, v, a, r, p, gate, stats) for t, v, a, r, p in pending))
        if stats['failed']:
            raise RuntimeError(f"[{lang}] {len(stats['failed'])} clips failed: " + '; '.join(stats['failed'][:5]))

    for src, dst in slow_pairs:
        make_slow(src, dst)

    keep = {Path(p).name for pair in clips.values() for p in pair}
    for old in out.glob('*.mp3'):
        if old.name not in keep:
            old.unlink()
    manifest = {'version': 1, 'lang': lang, 'voices': voices, 'rates': {'normal': RATES[''], 'slow': RATES['-slow']}, 'clips': clips}
    cfg['manifest'].write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    size = sum(p.stat().st_size for p in out.glob('*.mp3'))
    print(f"[{lang}] DONE: {len(keep)} clips (new primary={stats['primary']}, alt={stats['alt']}, slow={len(slow_pairs)}), {size / 1e6:.1f} MB in {out}", flush=True)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--lang', default='zh-CN', choices=sorted(LANGS))
    ap.add_argument('--force', action='store_true')
    args = ap.parse_args()
    asyncio.run(main(args.lang, args.force))
