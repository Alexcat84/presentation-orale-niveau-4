"""Genera media/carte-pays.svg y media/carte-villes.svg a partir de Natural Earth (dominio público).
Uso: descarga ne_10m_admin_0_countries.geojson de
  https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
y ejecuta: python tools/generar-mapas.py ruta/al/geojson media
Después: python tools/procesar-medios.py (para actualizar media/disponibles.js).
"""
import json, math, sys, io
src, outdir = sys.argv[1], sys.argv[2]
gj = json.load(io.open(src, encoding="utf-8"))
LON0, LON1, LAT0, LAT1 = -92.9, -82.1, 12.0, 18.1
W, H = 1920, 1080
k = math.cos(math.radians(15))
sx = W / ((LON1 - LON0) * k); sy = H / (LAT1 - LAT0); s = min(sx, sy)
ox = (W - (LON1 - LON0) * k * s) / 2; oy = (H - (LAT1 - LAT0) * s) / 2
def P(lon, lat): return ((lon - LON0) * k * s + ox, (LAT1 - lat) * s + oy)
def ring_d(ring):
    pts = [P(*c[:2]) for c in ring]
    out = []; last = None
    for x, y in pts:
        q = (round(x, 1), round(y, 1))
        if q != last: out.append(q); last = q
    return "M" + "L".join(f"{x} {y}" for x, y in out) + "Z"
def feat_d(f):
    g = f["geometry"]; polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    ds = []
    for poly in polys:
        for ring in poly:
            xs = [c[0] for c in ring]; ys = [c[1] for c in ring]
            if max(xs) < LON0 - 2 or min(xs) > LON1 + 2 or max(ys) < LAT0 - 2 or min(ys) > LAT1 + 2: continue
            ds.append(ring_d(ring))
    return "".join(ds)
iso = lambda f: f["properties"].get("ADM0_A3") or f["properties"].get("ISO_A3")
others, hn, sv = [], "", ""
for f in gj["features"]:
    a = iso(f)
    if a in ("HND",): hn = feat_d(f)
    elif a in ("SLV",): sv = feat_d(f)
    elif a in ("GTM", "BLZ", "MEX", "NIC", "CRI"): others.append((a, feat_d(f)))
HN_C, SV_C = "#1fb6e0", "#2f6bff"
FONT = "Outfit, 'Segoe UI', Arial, sans-serif"
def lab(lon, lat, text, size, fill, weight=600, spacing=0.12, anchor="middle", italic=False):
    x, y = P(lon, lat)
    st = ' font-style="italic"' if italic else ""
    return f'<text x="{x:.0f}" y="{y:.0f}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" letter-spacing="{spacing}em"{st}>{text}</text>'
def city(lon, lat, name, col, dx, dy, anchor):
    x, y = P(lon, lat)
    return (f'<circle cx="{x:.0f}" cy="{y:.0f}" r="34" fill="{col}" opacity=".28"/>'
            f'<circle cx="{x:.0f}" cy="{y:.0f}" r="15" fill="#fff" stroke="{col}" stroke-width="8"/>'
            f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" font-family="{FONT}" font-size="50" font-weight="800" fill="#fff" text-anchor="{anchor}" stroke="#0d0a24" stroke-width="10" paint-order="stroke">{name}</text>')
def svg(with_cities):
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
         '<defs><radialGradient id="sea" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2a1650"/><stop offset="1" stop-color="#0d0618"/></radialGradient>',
         '<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter></defs>',
         f'<rect width="{W}" height="{H}" fill="url(#sea)"/>']
    for a, d in others: o.append(f'<path d="{d}" fill="#2c2752" stroke="#4a437d" stroke-width="2" stroke-linejoin="round"/>')
    o.append(f'<path d="{hn}" fill="{HN_C}" opacity=".55" filter="url(#glow)"/><path d="{sv}" fill="{SV_C}" opacity=".55" filter="url(#glow)"/>')
    o.append(f'<path d="{hn}" fill="{HN_C}" stroke="#e9fbff" stroke-width="3" stroke-linejoin="round"/>')
    o.append(f'<path d="{sv}" fill="{SV_C}" stroke="#e9f0ff" stroke-width="3" stroke-linejoin="round"/>')
    o.append(lab(-85.75 if with_cities else -86.6, 15.05 if with_cities else 14.75, "HONDURAS", 62, "#ffffff", 800, 0.16))
    o.append(lab(-88.75, 12.72, "EL SALVADOR", 46, "#ffffff", 800, 0.12))
    o.append(lab(-90.6, 15.6, "Guatemala", 38, "#9d96c8"))
    o.append(lab(-88.7, 17.25, "Belize", 32, "#9d96c8"))
    o.append(lab(-85.2, 12.75, "Nicaragua", 38, "#9d96c8"))
    o.append(lab(-91.3, 12.45, "Océan Pacifique", 40, "#6f8fd8", 500, 0.06, italic=True))
    o.append(lab(-84.6, 16.9, "Mer des Caraïbes", 40, "#6f8fd8", 500, 0.06, italic=True))
    if with_cities:
        o.append(city(-87.64, 14.46, "Comayagua", "#ffb703", 0, 82, "middle"))
        o.append(city(-89.72, 13.72, "Sonsonate", "#ffb703", -30, -48, "end"))
    o.append("</svg>")
    return "".join(o)
io.open(outdir + "/carte-pays.svg", "w", encoding="utf-8").write(svg(False))
io.open(outdir + "/carte-villes.svg", "w", encoding="utf-8").write(svg(True))
print("ok", len(hn), len(sv), [a for a, _ in others])
