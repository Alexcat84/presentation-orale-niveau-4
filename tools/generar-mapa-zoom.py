# -*- coding: utf-8 -*-
"""Genera las capas del mapa animado del nodo 1 (América -> Centroamérica -> Honduras + El Salvador).

  media/zoom-a.svg    América entera (marco = la página)
  media/zoom-m.svg    México, Centroamérica y el Caribe (marco = 160 % de la página)
  media/zoom-b.svg    Centroamérica en detalle, Honduras y El Salvador neutros (marco = 160 %)
  media/zoom-hn.svg   Honduras en color + nombre (mismo marco que zoom-b)
  media/zoom-sv.svg   El Salvador en color + nombre (mismo marco que zoom-b)
  media/zoom-villes.svg  Comayagua y Sonsonate (mismo marco que zoom-b; estilo de carte-villes.svg)

Todas las capas están centradas en el mismo punto (el centro de Centroamérica), así que el
zoom es una simple escala alrededor del centro de la página. Fondo transparente: el mar es
el fondo de la página. Datos: Natural Earth (dominio público), 50 m para A y M, 10 m para B.

Uso:  python tools/generar-mapa-zoom.py ruta/countries50.geojson ruta/countries10.geojson media
Imprime el bloque "zoom" que va en data.js (escalas y posición de las banderas).
"""
import io
import json
import math
import sys

src50, src10, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
K = math.cos(math.radians(15))
W, H = 1920, 1080                 # la página
CLON, CLAT = -87.5, 15.05          # centro de Centroamérica = centro de la página
S_B = min(W / (10.8 * K), H / 6.1)  # vista final (la misma que carte-pays.svg)
S_A = 7.4                           # América entera
ZOOM = S_B / S_A
SM = math.sqrt(ZOOM)
S_M = S_A * SM
BIG = 1.6                           # capas M y B: 160 % de la página, para fundirse sin bordes
FONT = "Outfit, 'Segoe UI', Arial, sans-serif"
LAND, EDGE = "#2c2752", "#4a437d"
HN_C, SV_C = "#1fb6e0", "#2f6bff"


def proj(scale, fw, fh):
    return lambda lon, lat: ((lon - CLON) * K * scale + fw / 2, (CLAT - lat) * scale + fh / 2)


def ring_d(ring, P, fw, fh, prec):
    pts = [P(c[0], c[1]) for c in ring]
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    if max(xs) < -50 or min(xs) > fw + 50 or max(ys) < -50 or min(ys) > fh + 50:
        return ""
    if max(xs) - min(xs) < 2.5 and max(ys) - min(ys) < 2.5:
        return ""  # islote invisible a esta escala
    out, last = [], None
    for x, y in pts:
        q = (round(x, prec), round(y, prec))
        if q != last:
            out.append(q); last = q
    if len(out) < 3:
        return ""
    fmt = (lambda v: f"{v:.0f}") if prec == 0 else (lambda v: f"{v:.1f}")
    return "M" + "L".join(f"{fmt(x)} {fmt(y)}" for x, y in out) + "Z"


def feat_d(f, P, fw, fh, prec):
    g = f["geometry"]
    if not g:
        return ""
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    ds = []
    for poly in polys:
        for ring in poly:
            if any(c[0] > 0 for c in ring):  # Aleutianas al otro lado de 180°
                continue
            ds.append(ring_d(ring, P, fw, fh, prec))
    return "".join(ds)


def iso(f):
    return f["properties"].get("ADM0_A3") or f["properties"].get("ISO_A3")


def text(x, y, s, size, fill, weight=700, spacing=0.12, italic=False, anchor="middle"):
    st = ' font-style="italic"' if italic else ""
    return (f'<text x="{x:.0f}" y="{y:.0f}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}" letter-spacing="{spacing}em"{st} stroke="#0d0618" stroke-width="{max(4, size // 6)}" '
            f'stroke-opacity=".7" paint-order="stroke">{s}</text>')


def svg(fw, fh, body, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fw:.0f} {fh:.0f}" width="{fw:.0f}" height="{fh:.0f}">'
            f'<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>{defs}</defs>'
            f'{body}</svg>')


g50 = json.load(io.open(src50, encoding="utf-8"))
g10 = json.load(io.open(src10, encoding="utf-8"))
americas = [f for f in g50["features"] if f["properties"].get("CONTINENT") in ("North America", "South America")]

# ---------- A: América entera ----------
PA = proj(S_A, W, H)
body = "".join(f'<path d="{d}" fill="{LAND}" stroke="{EDGE}" stroke-width="1.2" stroke-linejoin="round"/>'
               for d in (feat_d(f, PA, W, H, 0) for f in americas) if d)
for lon, lat, s, size, col, it in ((-102, 47, "AMÉRIQUE DU NORD", 34, "#c9c3ea", False),
                                   (-60, -12, "AMÉRIQUE DU SUD", 34, "#c9c3ea", False),
                                   (-128, 2, "Océan Pacifique", 30, "#7f8fd8", True),
                                   (-45, 28, "Océan Atlantique", 30, "#7f8fd8", True)):
    x, y = PA(lon, lat)
    body += text(x, y, s, size, col, 700 if not it else 500, 0.14 if not it else 0.04, it)
x, y = PA(CLON, CLAT)
body += text(x + 70, y - 34, "Amérique centrale", 34, "#ffd27a", 800, 0.06, anchor="start")
open_a = svg(W, H, body)

# ---------- M: México, Centroamérica, Caribe ----------
FW, FH = W * BIG, H * BIG
PM = proj(S_M, FW, FH)
body = "".join(f'<path d="{d}" fill="{LAND}" stroke="{EDGE}" stroke-width="1.5" stroke-linejoin="round"/>'
               for d in (feat_d(f, PM, FW, FH, 1) for f in americas) if d)
for lon, lat, s, size, col, it in ((-102.5, 24, "MEXIQUE", 40, "#c9c3ea", False),
                                   (-90, 25.3, "Golfe du Mexique", 32, "#7f8fd8", True),
                                   (-75, 15.5, "Mer des Caraïbes", 32, "#7f8fd8", True),
                                   (-101, 10, "Océan Pacifique", 32, "#7f8fd8", True),
                                   (-66, 3, "AMÉRIQUE DU SUD", 36, "#c9c3ea", False)):
    x, y = PM(lon, lat)
    body += text(x, y, s, size, col, 700 if not it else 500, 0.14 if not it else 0.04, it)
x, y = PM(-84.2, 10.4)
body += text(x, y, "AMÉRIQUE CENTRALE", 38, "#ffd27a", 800, 0.12)
open_m = svg(FW, FH, body)

# ---------- B + overlays: Centroamérica en detalle ----------
PB = proj(S_B, FW, FH)
near = []
hn = sv = ""
for f in g10["features"]:
    a = iso(f)
    d = feat_d(f, PB, FW, FH, 1)
    if not d:
        continue
    if a == "HND":
        hn = d
    elif a == "SLV":
        sv = d
    near.append(d)
body = "".join(f'<path d="{d}" fill="{LAND}" stroke="{EDGE}" stroke-width="2" stroke-linejoin="round"/>' for d in near)


def lab_b(lon, lat, s, size, col, weight=600, spacing=0.12, italic=False):
    x, y = PB(lon, lat)
    return text(x, y, s, size, col, weight, spacing, italic)


body += (lab_b(-90.6, 15.6, "Guatemala", 38, "#9d96c8") + lab_b(-88.7, 17.25, "Belize", 32, "#9d96c8") +
         lab_b(-85.2, 12.75, "Nicaragua", 38, "#9d96c8") +
         lab_b(-91.4, 12.95, "Océan Pacifique", 40, "#7f8fd8", 500, 0.06, True) +
         lab_b(-84.6, 16.9, "Mer des Caraïbes", 40, "#7f8fd8", 500, 0.06, True))
open_b = svg(FW, FH, body)


def overlay(d, col, lon, lat, name, size):
    x, y = PB(lon, lat)
    return svg(FW, FH, f'<path d="{d}" fill="{col}" opacity=".6" filter="url(#glow)"/>'
                       f'<path d="{d}" fill="{col}" stroke="#eef6ff" stroke-width="3" stroke-linejoin="round"/>'
                       + text(x, y, name, size, "#ffffff", 800, 0.16))


def city(lon, lat, name, col, dx, dy, anchor):
    # mismo estilo y posiciones que media/carte-villes.svg (tools/generar-mapas.py): misma escala
    x, y = PB(lon, lat)
    return (f'<circle cx="{x:.0f}" cy="{y:.0f}" r="34" fill="{col}" opacity=".28"/>'
            f'<circle cx="{x:.0f}" cy="{y:.0f}" r="15" fill="#fff" stroke="{col}" stroke-width="8"/>'
            f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" font-family="{FONT}" font-size="50" font-weight="800" fill="#fff" '
            f'text-anchor="{anchor}" stroke="#0d0a24" stroke-width="10" paint-order="stroke">{name}</text>')


HN_LAB, SV_LAB = (-86.6, 14.75), (-88.75, 12.72)
files = {"zoom-villes.svg": svg(FW, FH, city(-87.64, 14.46, "Comayagua", "#ffb703", 0, 82, "middle") +
                                        city(-89.72, 13.72, "Sonsonate", "#ffb703", -30, -48, "end")),
         "zoom-a.svg": open_a, "zoom-m.svg": open_m, "zoom-b.svg": open_b,
         "zoom-hn.svg": overlay(hn, HN_C, *HN_LAB, "HONDURAS", 62),
         "zoom-sv.svg": overlay(sv, SV_C, *SV_LAB, "EL SALVADOR", 46)}
for name, s in files.items():
    with io.open(f"{outdir}/{name}", "w", encoding="utf-8", newline="\n") as fh:
        fh.write(s)
    print(f"ok: {name} {len(s) / 1024:.0f} KB")

# posición de las banderas en % de la página (vista final, B a escala 1)
PF = proj(S_B, W, H)
pos = lambda lon, lat: [round(PF(lon, lat)[0] / W * 100, 2), round(PF(lon, lat)[1] / H * 100, 2)]
print("zoom: " + json.dumps({"s": round(ZOOM, 3), "sm": round(SM, 3), "big": BIG,
                             "hn": pos(HN_LAB[0], HN_LAB[1] + 0.62), "sv": pos(SV_LAB[0], SV_LAB[1] + 0.5)}))
