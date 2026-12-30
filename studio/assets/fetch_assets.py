"""Fetch all verified CC0 1.0 Poly Haven and kernelCAD assets listed in manifest.json."""
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def get_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "make3dreels-asset-fetcher/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


def download(url: str, dest: Path):
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 1000:
        print("  [cached]", dest.relative_to(ROOT))
        return
    req = urllib.request.Request(url, headers={"User-Agent": "make3dreels-asset-fetcher/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        dest.write_bytes(r.read())
    print(f"  [ok] {dest.relative_to(ROOT)} ({dest.stat().st_size / 1024:.0f} KB)")


def main():
    manifest = json.loads((ROOT / "manifest.json").read_text())
    for item in manifest:
        aid = item["asset"]
        if item.get("download_url"):
            download(item["download_url"], ROOT / item["file"])
            continue
        files = get_json(f"https://api.polyhaven.com/files/{aid}")
        if item["type"].startswith("HDRI"):
            download(files["hdri"]["2k"]["hdr"]["url"], ROOT / item["file"])
        elif item["type"].startswith("PBR Texture"):
            alias = item["alias"]
            for map_name, fk in [("Diffuse", "diff"), ("nor_gl", "nor"), ("Rough", "rough")]:
                node = files.get(map_name, {}).get("1k", {})
                fmt = "jpg" if "jpg" in node else ("png" if "png" in node else None)
                if fmt:
                    download(node[fmt]["url"], ROOT / "textures" / alias / f"{fk}.{fmt}")
        elif item["type"].startswith("GLTF"):
            gn = files["gltf"]["1k"]["gltf"]
            mdir = (ROOT / item["file"]).parent
            download(gn["url"], mdir / f"{aid}_1k.gltf")
            for rel, info in gn.get("include", {}).items():
                download(info["url"], mdir / rel)


if __name__ == "__main__":
    main()
