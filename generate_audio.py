"""Record every chat line with Microsoft neural voices (edge-tts) into audio/ and write audio/manifest.json.

Your friend's messages use one voice and your replies another, so a chat sounds like two people.
Each line gets a normal clip and a slow clip. Existing clips are kept unless --force is given, and
clips no longer used by content.js are deleted.

    <python with edge_tts> generate_audio.py [--force]
"""
import asyncio, hashlib, json, subprocess, sys
from pathlib import Path
import edge_tts

ROOT = Path(__file__).parent
OUT = ROOT / 'audio'
VOICES = {'f': 'zh-CN-XiaoxiaoNeural', 'm': 'zh-CN-YunxiNeural'}  # f = friend, m = me
RATES = {'': '+0%', '-slow': '-25%'}
JS = """const c=require('./content.js');const out=[];
for(const x of c.CHATS){for(const l of x.lines)out.push([l.f?'f':'m',c.hanzi(l.f||l.m)]);out.push(['m',c.hanzi(x.send.l)]);}
for(const s of c.STUCK)out.push(['m',c.hanzi(s.l)]);console.log(JSON.stringify(out));"""


def lines():
    rows = json.loads(subprocess.check_output(['node', '-e', JS], cwd=ROOT))
    seen, out = set(), []
    for who, text in rows:
        if (who, text) not in seen:
            seen.add((who, text)); out.append((who, text))
    return out


async def record(text, voice, rate, path, gate):
    async with gate:
        for attempt in range(4):
            try:
                tmp = path.with_suffix('.part')
                await edge_tts.Communicate(text, voice, rate=rate).save(str(tmp))
                if tmp.stat().st_size < 1000: raise RuntimeError('clip too small')
                tmp.replace(path); return
            except Exception as e:
                if attempt == 3: raise RuntimeError(f'{path.name}: {e}')
                await asyncio.sleep(1 + attempt * 2)


async def main(force):
    OUT.mkdir(exist_ok=True)
    clips, jobs, gate = {}, [], asyncio.Semaphore(8)
    for who, text in lines():
        name = f"{who}-{hashlib.sha1(text.encode()).hexdigest()[:10]}"
        clips[f'{who}|{text}'] = [f'audio/{name}{s}.mp3' for s in RATES]
        for suffix, rate in RATES.items():
            path = OUT / f'{name}{suffix}.mp3'
            if force or not path.exists(): jobs.append(record(text, VOICES[who], rate, path, gate))
    print(f'{len(clips)} lines, {len(jobs)} clips to record')
    await asyncio.gather(*jobs)
    keep = {Path(p).name for pair in clips.values() for p in pair}
    for old in OUT.glob('*.mp3'):
        if old.name not in keep: old.unlink()
    manifest = {'version': 1, 'voices': VOICES, 'rates': {'normal': RATES[''], 'slow': RATES['-slow']}, 'clips': clips}
    (OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    size = sum(p.stat().st_size for p in OUT.glob('*.mp3'))
    print(f'{len(keep)} clips, {size / 1e6:.1f} MB in {OUT}')


if __name__ == '__main__':
    asyncio.run(main('--force' in sys.argv))
