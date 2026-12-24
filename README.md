# Text Back

**Play Live:** https://0xroshii.github.io/text-back/

Practise short text chats in beginner Mandarin, then send one message to a real friend.

- **Eight chats:** hello, learning Chinese, being lost, food, planning a call, Hawaii, your day, goodnight.
- **Build each reply** from word tiles, hear it, then say it aloud. Missed replies come back the next day.
- **Send it for real:** copy or share a message. The app never sends anything itself.
- **Private:** progress stays in your browser.

## Develop
Edit the chats in `content.js`, then run `python3 build.py`.

```bash
uv run --no-project --with pypinyin python tests/pinyin.py
mkdir -p /tmp/shots; for part in chats edge; do uv run --no-project --with playwright python tests/play.py /tmp/shots $part; done
```

## License
[MIT License](LICENSE)
