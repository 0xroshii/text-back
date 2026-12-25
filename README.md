# Text Back

**Play Live:** https://0xroshii.github.io/text-back/

Practise short text chats in beginner Mandarin, then send one message to a real friend.

- **24 chats in four groups:** Starters, Everyday & Food, Roshi Life (pets, trading, delivery, Hawaii, tech) and Grammar Traps. Together they cover all 18 chapters of *Conversational Chinese Grammar* (each chat lists its chapters in `ch`).
- **Trap tiles:** every reply hides one wrong tile for a classic English-speaker mistake (有点儿 vs 一点儿, 不 vs 没, 的/地/得, 了, 把, 就 vs 才, word order, 两 vs 二, 很可爱 vs 很多, 这只 vs 那只). A wrong try shows a short tip.
- **Two real voices:** neural clips (Xiaoxiao for your friend, Yunxi for you) at normal and slow speed, with a **Slow** replay button. Falls back to the device voice when a clip is missing or offline.
- **Shared missed words:** missed words go into the same list as the other Mandarin games (`shared.js`), and [Daily Mandarin](https://0xroshii.github.io/daily-mandarin/) lists Text Back as an optional extra.
- **Build each reply** from word tiles, hear it, then say it aloud. Missed replies come back the next day.
- **Send it for real:** copy or share a message. The app never sends anything itself.
- **Private:** progress stays in your browser.

## Develop
Edit the chats in `content.js`, re-record the audio, then run `python3 build.py`. `shared.js` is a copy of the one in daily-mandarin. Keep them identical.

```bash
python generate_audio.py   # needs the edge-tts package; records only new lines, deletes unused clips
uv run --no-project --with pypinyin python tests/pinyin.py
mkdir -p /tmp/shots; for part in chats edge audio; do uv run --no-project --with playwright python tests/play.py /tmp/shots $part; done
```

## License
[MIT License](LICENSE)
