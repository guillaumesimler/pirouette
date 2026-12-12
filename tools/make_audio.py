"""Generate the recordings (audio/<id>.mp3) from the JSON blocks in data.js and data2.js.

Every item with an "id" and a "say" gets a recording; existing files are kept.

Usage: python tools/make_audio.py [--force]
Requires: pip install edge-tts
"""

import asyncio
import json
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICE = "fr-FR-DeniseNeural"
RATE = "-15%"


def load_items() -> list[dict]:
    """Extract every {id, say} item from the JSON blocks of data.js and data2.js."""
    items = []
    for name in ("data.js", "data2.js"):
        src = (ROOT / name).read_text(encoding="utf-8")
        block = re.search(r"/\*JSON-START\*/(.*?)/\*JSON-END\*/", src, re.S).group(1)
        for group in json.loads(block).values():
            items += [x for x in group if "id" in x and "say" in x]
    return items


async def main(force: bool) -> None:
    out = ROOT / "audio"
    out.mkdir(exist_ok=True)
    items = load_items()
    for item in items:
        target = out / f"{item['id']}.mp3"
        if target.exists() and not force:
            continue
        await edge_tts.Communicate(item["say"], VOICE, rate=RATE).save(str(target))
        print(f"ok  {item['id']:<15} {item['say']}")
    print(f"{len(items)} recordings in {out}")


if __name__ == "__main__":
    asyncio.run(main("--force" in sys.argv))
