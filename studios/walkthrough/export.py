"""Put finished walkthroughs on the site: export.py <work folder> [slug ...]"""
import json, shutil, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; W = Path(sys.argv[1]); out = R / "src/data/walkthroughs.json"
data = json.loads(out.read_text()) if out.exists() else {}
for s in sys.argv[2:] or sorted(p.stem for p in (Path(__file__).parent / "scripts").glob("*.txt") if not p.stem.endswith("-film")):
    w = W / s; m = R / "public/media/projects" / s
    if not (w / "tour.mp4").exists(): print("not filmed yet:", s); continue
    v, sc, pl = (json.loads((w / f).read_text()) for f in ("voice.json", "script.json", "plan.json"))
    shutil.copy(w / "tour.mp4", m / "demo-tour.mp4"); shutil.copy(w / "captions.vtt", m / "demo-tour.vtt")
    a = v["scenes"][1]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a["start"] + min(3, a["length"] * .5)), "-i", w / "tour.mp4", "-frames:v", "1", "-vf", "scale=1600:-1", "-quality", "82", m / "demo-tour.webp"], check=True)
    rows = []
    for i, (x, y) in enumerate(zip(v["scenes"], sc["scenes"])):
        text = " ".join(l if isinstance(l, str) else l[0] for l in y["lines"])
        rows.append(dict(t=round(x["start"], 2), title="In one line" if i == 0 else "What you get" if i == len(v["scenes"]) - 1 else pl["scenes"][i]["title"], text=text))
    data[s] = dict(length=round(v["length"]), scenes=rows)
out.write_text(json.dumps(dict(sorted(data.items())), ensure_ascii=False, indent=1) + "\n"); print(len(data), "walkthroughs on the site")
