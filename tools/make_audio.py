"""Generate the dictation recordings (audio/<id>.mp3) from the JSON block in data.js.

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
    """Extract the AUDIO_DATA JSON block from data.js."""
    src = (ROOT / "data.js").read_text(encoding="utf-8")
    block = re.search(r"/\*JSON-START\*/(.*?)/\*JSON-END\*/", src, re.S).group(1)
    data = json.loads(block)
    return data["dictee"] + data["extra"]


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
