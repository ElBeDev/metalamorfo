"""Build web assets: catalog JSON + optimized WebP images.
Usage (from repo root): python3 -I research/build_assets.py research .
"""
import glob, json, os, sys, subprocess
from PIL import Image, ImageOps

R, W = sys.argv[1], sys.argv[2]
IG = f"{R}/ig"
subprocess.run([sys.executable, "-I", f"{R}/build_catalog.py", IG, f"{R}/catalog.raw.json"], check=True)
cat = json.load(open(f"{R}/catalog.raw.json"))
posts = json.load(open(f"{IG}/posts.json"))["posts"]

OUTP = f"{W}/public/piezas"; OUTI = f"{W}/public/img"
os.makedirs(OUTP, exist_ok=True); os.makedirs(OUTI, exist_ok=True)

def save(src, dst, maxw=1400, square=False):
    im = Image.open(src); im = ImageOps.exif_transpose(im).convert("RGB")
    if square:
        s = min(im.size); l = (im.width - s) // 2; t = (im.height - s) // 2
        im = im.crop((l, t, l + s, t + s))
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(dst, "WEBP", quality=82, method=5)
    return im.width, im.height

def hi_files(idx):
    d = f"{IG}/hi"
    return sorted(f for f in os.listdir(d) if f.startswith(f"{idx:03d}_")) if os.path.isdir(d) else []

COVER = {1: 2}  # product id -> index of the best cover photo
for p in cat:
    files = [f"{IG}/hi/{f}" for f in hi_files(p["id"])] or [f"{IG}/img/{p['thumb']}"]
    if p.get("waIndex") is not None:  # WhatsApp catalog photos: uncropped, up to 1600px
        wa = sorted(glob.glob(f"{R}/wa/img/wa_{p['waIndex']}_*.jpg"))
        if wa: files = wa
    if p["id"] in COVER and COVER[p["id"]] < len(files):
        files.insert(0, files.pop(COVER[p["id"]]))
    imgs = []
    for j, f in enumerate(files[:6]):
        name = f"{p['slug']}-{j}.webp"
        w, h = save(f, f"{OUTP}/{name}")
        imgs.append({"src": f"/piezas/{name}", "w": w, "h": h})
    p["images"] = imgs
    for k in ("hiImages", "thumb", "code", "waIndex"): p.pop(k, None)

# lifestyle / editorial images: key -> post idx (+ optional carousel index)
LIFE = {
  "hero-1": 102, "hero-2": 10, "hero-3": 115, "hero-4": 103,
  "turquesas": 95, "boceto": 163, "opalos-mano": 138, "taller-mesa": 62, "fundicion": 177,
  "mandi-piedras": 76, "mandi": 144, "mandi-taller": 2, "stand-medieval": 22, "feria": 21,
  "taller": 3, "sueno": 51, "piedras-disponibles": 164, "labradoritas-ambar": 127,
  "piedras-mano": 168, "amatistas": 141, "jade-piedras": 154, "ambar-piedras": 117,
  "lapis-mano": 174, "musgo-piedras": 109, "turmalina": 158, "opalos-disp": 160,
  "trapiche": 116, "turquesa-lote": 150, "prehnitas": 14, "malaquita": 175, "crisocola": 164,
}
life = {}
for key, idx in LIFE.items():
    hf = hi_files(idx)
    src = f"{IG}/hi/{hf[0]}" if hf else f"{IG}/img/{idx:03d}_{posts[idx]['code']}.jpg"
    w, h = save(src, f"{OUTI}/{key}.webp", maxw=1800)
    life[key] = {"src": f"/img/{key}.webp", "w": w, "h": h, "hi": bool(hf)}

os.makedirs(f"{W}/src/data", exist_ok=True)
json.dump(cat, open(f"{W}/src/data/products.json", "w"), ensure_ascii=False, indent=1)
json.dump(life, open(f"{W}/src/data/media.json", "w"), ensure_ascii=False, indent=1)
print(len(cat), "products,", sum(1 for p in cat if len(p["images"]) > 1), "multi-image;", len(life), "media;",
      sum(1 for v in life.values() if v["hi"]), "media hi-res")
