"""Build the curated product catalog from Instagram posts.
Usage: python3 -I build_catalog.py <research/ig dir> <out json>
"""
import json, re, sys, os, unicodedata

BASE, OUT = sys.argv[1], sys.argv[2]
posts = json.load(open(f"{BASE}/posts.json"))["posts"]

# idx: (name, type, [stones], featured)
P = {
  0:  ("Solitario de Moissanita", "anillo", ["Moissanita"], True),
  1:  ("Expansores de Jade", "otros", ["Jade"], True),
  4:  ("Abrazo del Bosque", "anillo", ["Peridoto"], True),
  5:  ("Dije Obsidiana y Granate", "dije", ["Obsidiana", "Granate"], True),
  6:  ("Dije Musgo y Peridoto", "dije", ["Ágata musgosa", "Peridoto"], False),
  9:  ("Anillo Turquesa Gota", "anillo", ["Turquesa"], True),
  10: ("Anillo Amonite", "anillo", ["Amonite"], True),
  11: ("Colgante Jade Ancestral", "dije", ["Jade"], True),
  12: ("Colgante Amatista Protectora", "dije", ["Amatista"], False),
  13: ("Trío de Turquesas", "anillo", ["Turquesa"], False),
  14: ("Anillos de Prehnita", "anillo", ["Prehnita"], False),
  17: ("Anillo de Ámbar", "anillo", ["Ámbar"], False),
  20: ("Anillo Labradorita Azul", "anillo", ["Labradorita"], True),
  23: ("Brazalete Ópalo Mexicano", "brazalete", ["Ópalo"], True),
  24: ("Anillo Prehnita Pálida", "anillo", ["Prehnita"], False),
  25: ("Brazalete Cuarzo Rosa", "brazalete", ["Cuarzo rosa"], False),
  28: ("Dije Amatista y Ágata", "dije", ["Amatista", "Ágata musgosa"], False),
  30: ("Amuleto Tres Piedras", "dije", ["Peridoto", "Ágata musgosa", "Moldavita"], True),
  33: ("Anillo Piedra Luna Gota", "anillo", ["Labradorita blanca"], False),
  35: ("Dije Prehnita", "dije", ["Prehnita"], False),
  37: ("Anillo Ópalo con Cantera", "anillo", ["Ópalo"], False),
  41: ("Anillo Doble con Cadenita", "anillo", ["Granate"], False),
  42: ("Anillo Canasta Aguamarina", "anillo", ["Aguamarina"], False),
  43: ("Anillo Ópalo Paisaje AAA", "anillo", ["Ópalo"], True),
  44: ("Dije Moldavita", "dije", ["Moldavita"], True),
  45: ("Anillo Ópalo Rosa", "anillo", ["Ópalo"], False),
  46: ("Brazalete Tres Piedras", "brazalete", ["Amatista", "Peridoto", "Ópalo"], True),
  49: ("Anillo Prehnita y Turmalina", "anillo", ["Prehnita"], False),
  53: ("Dije Musgo y Ópalo Lechoso", "dije", ["Ágata musgosa", "Ópalo"], False),
  54: ("Dije Apatito", "dije", ["Apatito"], False),
  56: ("Dije Andalucita", "dije", ["Andalucita", "Ópalo"], False),
  57: ("Anillo Turquesa Pavonado", "anillo", ["Turquesa"], True),
  58: ("Dije Tanzanita y Musgo", "dije", ["Tanzanita", "Ágata musgosa"], False),
  59: ("Anillo Jade de Guatemala", "anillo", ["Jade"], False),
  61: ("Anillo Ópalo Etíope", "anillo", ["Ópalo"], False),
  65: ("Anillo Obsidiana Araña", "anillo", ["Obsidiana"], False),
  66: ("Anillo Labradorita Blanca", "anillo", ["Labradorita blanca"], False),
  67: ("Anillo Ópalo Negro Trenzado", "anillo", ["Ópalo"], False),
  68: ("Anillo Crisocola", "anillo", ["Crisocola"], False),
  70: ("Dije Ópalo y Musgo", "dije", ["Ópalo", "Ágata musgosa"], True),
  71: ("Dije Ópalo Rosa y Prehnita", "dije", ["Ópalo", "Prehnita"], False),
  72: ("Anillo Ancho Turquesa", "anillo", ["Turquesa"], True),
  73: ("Anillo Amonite Negro", "anillo", ["Amonite"], False),
  74: ("Anillo Ágata Dendrítica", "anillo", ["Ágata dendrítica"], False),
  75: ("Anillo Malaquita Hojas", "anillo", ["Malaquita"], False),
  77: ("Anillo Turquesa Amorfa", "anillo", ["Turquesa"], True),
  80: ("Anillo Ancho Piedra Luna", "anillo", ["Labradorita blanca"], False),
  81: ("Anillo Geoda de Ágata", "anillo", ["Ágata musgosa"], False),
  82: ("Anillo Granate Facetado", "anillo", ["Granate"], False),
  85: ("Anillo Gota de Luna", "anillo", ["Labradorita blanca"], False),
  87: ("Dije Ágata Musgosa", "dije", ["Ágata musgosa"], False),
  90: ("Anillo Rubí Estrella", "anillo", ["Rubí"], False),
  89: ("Anillos Sencillos de Turquesa", "anillo", ["Turquesa"], True),
  91: ("Anillo Labradorita Aro Abierto", "anillo", ["Labradorita"], True),
  92: ("Anillo Crisoprasa", "anillo", ["Crisoprasa"], False),
  97: ("Anillo Ópalo Cantera", "anillo", ["Ópalo"], False),
  98: ("Anillo Gota de Cantera", "anillo", ["Ópalo"], False),
  99: ("Anillo Gotita de Ópalo", "anillo", ["Ópalo"], False),
  100: ("Anillo Ágata Negra", "anillo", ["Ágata negra"], False),
  101: ("Anillo Turquesa y Bolitas", "anillo", ["Turquesa"], False),
  102: ("Anillo Ancho Ópalo Paisaje", "anillo", ["Ópalo"], True),
  103: ("Anillo Peridoto Hojitas", "anillo", ["Peridoto"], True),
  104: ("Anillo Ópalo Cherry", "anillo", ["Ópalo"], False),
  105: ("Anillo Jade Sencillo", "anillo", ["Jade"], False),
  106: ("Anillo Lapislázuli", "anillo", ["Lapislázuli"], False),
  108: ("Anillo Peridoto Pavonado", "anillo", ["Peridoto"], False),
  110: ("Anillo Galaxia", "anillo", ["Ópalo"], True),
  111: ("Anillo Ópalo de Fuego", "anillo", ["Ópalo"], True),
  113: ("Anillo Jade Doble Bisel", "anillo", ["Jade"], False),
  115: ("Anillo Turquesa Entorchado", "anillo", ["Turquesa"], True),
  118: ("Anillo Peridoto Trenzado", "anillo", ["Peridoto"], False),
  119: ("Anillo Malaquita", "anillo", ["Malaquita"], False),
  120: ("Anillo Rubí Zoisita", "anillo", ["Rubí zoisita"], False),
  121: ("Anillo Sencillo de Ámbar", "anillo", ["Ámbar"], True),
  122: ("Anillo Lapislázuli Oval", "anillo", ["Lapislázuli"], False),
  123: ("Anillo Labradorita", "anillo", ["Labradorita"], False),
  124: ("Anillo Turquesa Sutil", "anillo", ["Turquesa"], False),
  125: ("Anillo Ópalo Negro", "anillo", ["Ópalo"], False),
  126: ("Anillo Fuego Mexicano", "anillo", ["Ópalo"], False),
  128: ("Anillo Ópalo y Bolitas", "anillo", ["Ópalo"], False),
  129: ("Anillo Ópalo Delicado", "anillo", ["Ópalo"], False),
  133: ("Anillo Labradorita Mística", "anillo", ["Labradorita"], False),
  135: ("Anillos Piedra Luna", "anillo", ["Labradorita blanca"], False),
  137: ("Anillo Crisocola Entorchado", "anillo", ["Crisocola"], False),
  142: ("Anillo Amatista", "anillo", ["Amatista"], False),
  143: ("Anillo Luna Liso", "anillo", ["Labradorita blanca"], False),
  145: ("Anillo Ópalo de Cantera", "anillo", ["Ópalo"], False),
  148: ("Anillo Cuarzo Rosa", "anillo", ["Cuarzo rosa"], False),
  149: ("Anillo Granate Gota", "anillo", ["Granate"], False),
  153: ("Anillo Granate Marquise", "anillo", ["Granate"], False),
  155: ("Anillo Amatista Liso", "anillo", ["Amatista"], False),
}

# Real data from the WhatsApp Business catalog (wa.me/c/5214271677381), 2026-11-26.
# idx -> (price MXN, catalog item index, catalog title)
WA = {
  115: (1700, 0, "Anillo Artesanal con turquesa"),
  90:  (1600, 1, "Anillo Artesanal"),
  118: (1500, 2, "Anillo Artesanal"),
  91:  (950,  3, "Anillo con aro abierto"),
  89:  (600,  4, "Anillos sencillos"),
  121: (600,  5, "Anillo sencillo"),
}

TECH = [
  ("entorchad", "Alambre entorchado"), ("trenzad", "Alambre trenzado"),
  ("polvo de plata", "Polvo de plata"), ("pavonad", "Efecto pavonado"),
  ("oxidad", "Oxidado"), ("bolitas", "Granulado (bolitas)"), ("hojitas", "Hojas a mano"),
  ("hojas", "Hojas a mano"), ("martillad", "Martillado"), ("fundición", "Soldadura por fundición"),
  ("calado", "Calado"), ("canasta", "Engaste canasta"), ("bisel", "Bisel"),
  ("aro abierto", "Aro abierto"), ("doble aro", "Doble aro"), ("ajustable", "Ajustable"),
  ("alambre", "Detalles de alambre"), ("lámina", "Lámina texturizada"), ("textura", "Texturas"),
]

# Stone groups -> collections
GROUP = {
  "Ópalo": "opalos", "Turquesa": "turquesas",
  "Peridoto": "verdes", "Prehnita": "verdes", "Jade": "verdes", "Ágata musgosa": "verdes",
  "Malaquita": "verdes", "Crisocola": "verdes", "Crisoprasa": "verdes", "Moldavita": "verdes",
  "Labradorita": "lunares", "Labradorita blanca": "lunares", "Aguamarina": "lunares", "Apatito": "lunares",
  "Ágata dendrítica": "lunares", "Moissanita": "lunares",
  "Granate": "fuego", "Rubí": "fuego", "Rubí zoisita": "fuego", "Ámbar": "fuego", "Cuarzo rosa": "fuego",
  "Amatista": "violetas", "Tanzanita": "violetas", "Lapislázuli": "violetas",
  "Amonite": "fosiles", "Obsidiana": "fosiles", "Ágata negra": "fosiles", "Andalucita": "fosiles",
}

# Estimated MXN prices, calibrated on the real WhatsApp catalog:
#   anillo sencillo $600 · anillo con piedra $950 · con detalle $1,500 · ancho/entorchado $1,600-1,700
PREMIUM = ("Ópalo", "Moldavita", "Rubí", "Tanzanita", "Moissanita", "Amonite", "Rubí zoisita")
def price(t, stones, text, featured):
    detail = sum(k in text for k in ["alambre", "pavonad", "polvo de plata", "bolitas", "hojitas", "fundición", "entorchad", "trenzad"])
    wide = any(k in text for k in ["ancho", "lámina", "doble", "entorchad", "trenzad"])
    if t == "anillo":
        base = 600 if ("sencillo" in text and detail == 0) else 950 if detail == 0 else 1500
        if wide and detail: base = 1700
    elif t == "dije":
        base = 950 if detail == 0 else 1400
        if len(stones) == 2: base = max(base, 1600)
        if len(stones) >= 3: base = 1800
    elif t == "brazalete":
        base = 2200 if len(stones) < 2 else 2600
    else:
        base = 1500
    if any(x in PREMIUM for x in stones) and base >= 950: base += 200
    return base

def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def clean(c):
    c = re.sub(r"#\S+", "", c)
    lines = [l.strip() for l in c.split("\n")]
    out, prev = [], ""
    for l in lines:
        if not l and not prev: continue
        out.append(l); prev = l
    return "\n".join(out).strip()

hi_dir = f"{BASE}/hi"
hi = sorted(os.listdir(hi_dir)) if os.path.isdir(hi_dir) else []

products = []
for idx, (name, t, stones, feat) in P.items():
    p = posts[idx]
    cap = clean(p.get("caption", ""))
    low = cap.lower()
    paras = [x for x in re.split(r"\n\s*\n", cap) if x.strip()]
    lead = paras[0] if paras else ""
    lore = "\n\n".join(paras[1:])
    techs = []
    for k, v in TECH:
        if k in low and v not in techs: techs.append(v)
    ley = "950" if "950" in low else ("925" if "925" in low else "950")
    m = re.search(r"(?:talla|número|numero|medida|ajustable(?: para mujer)?(?: talla| en medida| en número)?)\s*(\d+(?:\.\d)?(?:\s*(?:-|a la)\s*\d+(?:\.\d)?)?)", low)
    size = m.group(1).replace(" a la ", "-").replace(" ", "") if m else None
    imgs = [f for f in hi if f.startswith(f"{idx:03d}_")]
    date = p.get("date", "")
    year = int(re.search(r"(\d{4})", date).group(1)) if re.search(r"(\d{4})", date) else 2024
    products.append({
        "id": idx, "slug": slugify(name), "name": name, "type": t,
        "stones": stones, "collections": sorted({GROUP.get(s, "otros") for s in stones}),
        "silver": ley, "size": size, "adjustable": "ajustable" in low,
        "techniques": techs, "lead": lead, "lore": lore,
        "price": WA[idx][0] if idx in WA else price(t, stones, low, feat),
        "priceConfirmed": idx in WA,
        "inWhatsappCatalog": idx in WA,
        "waIndex": WA[idx][1] if idx in WA else None,
        "status": "disponible" if (idx in WA or year >= 2025) else "vendido",
        "featured": feat, "date": date, "likes": p.get("likes"),
        "ig": f"https://www.instagram.com/p/{p['code']}/", "code": p["code"],
        "hiImages": imgs, "thumb": f"{idx:03d}_{p['code']}.jpg",
    })

products.sort(key=lambda x: x["id"])
json.dump(products, open(OUT, "w"), ensure_ascii=False, indent=1)
print(len(products), "products;", sum(1 for x in products if x["hiImages"]), "with hi-res;",
      sum(1 for x in products if x["status"] == "disponible"), "disponibles")
