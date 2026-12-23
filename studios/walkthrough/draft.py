"""Guess how long the voice will take, so a script can be rehearsed before it is spoken. draft.py <workdir>"""
import json, sys
from pathlib import Path
w = Path(sys.argv[1]); s = json.loads((w / "script.json").read_text()); t, out = 0, []
for sc in s["scenes"]:
    x, L = .5, []
    for l in sc["lines"]:
        text = l if isinstance(l, str) else l[0]
        d = .4 + len(text) / 15.5; L.append([round(x, 3), round(x + d, 3)]); x += d + .35
    out.append(dict(start=round(t, 3), length=round(x + .4, 3), lines=L)); t += x + .4
(w / "voice.json").write_text(json.dumps(dict(length=round(t, 3), scenes=out)))
