# -*- coding: utf-8 -*-
"""Genera las portadas de capítulo: media/portada-<id>.svg (1600x900).

Cada portada es una alfombra de aserrín vista desde arriba, del color del capítulo,
con un motivo grande propio que no se repite en ninguna otra diapositiva:
  pays          siluetas de Honduras y El Salvador (de media/zoom-hn.svg y zoom-sv.svg)
  origine       el cordero (el primer tapis de Comayagua, 1963, era un cordero)
  quand-ou      una calle con tapis y un marcador de lugar
  fabrication   un molde de madera y cuencos de aserrín
  grands-jours  el monograma IHS con rayos
  participants  la imagen en andas, cargada por cucuruchos
  repas         peces y panes
  valeurs       una paloma sobre un corazón
  sources       un libro abierto
El texto (título, palabras clave) lo pone app.js encima, en la parte izquierda.

Uso:  python tools/generar-portadas.py      (lee los colores de data.js)
"""
import io
import math
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, "media")
W, H = 1600, 900
GOLD, VIOLET, CRIMSON, INCENSE, PALM = "#e9b949", "#5a1f8e", "#b3122e", "#f6efe2", "#5fb46f"
NIGHT, WOOD, DARK = "#12061f", "#8a5a2b", "#2a1810"
MX, MY, MR = 1170, 450, 318          # medallón del motivo
# el medallón se dibuja en (MX, MY) con radio MR y luego se coloca, más pequeño, en MPOS
# para dejar sitio a la columna de texto (título y viñetas) a la izquierda
MPOS, MS = (1215, 450), 0.8


def mix(a, b, t):
    """t = parte de a."""
    a = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x * t + y * (1 - t)):02x}" for x, y in zip(a, b))


def colors():
    s = io.open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
    return dict(re.findall(r'id: "([\w-]+)",\s*(?:appendix: true,\s*)?emoji:[\s\S]*?color: "(#[0-9a-fA-F]{6})"', s))


def diamond(x, y, r, fill):
    return f'<polygon points="{x},{y - r} {x + r},{y} {x},{y + r} {x - r},{y}" fill="{fill}"/>'


def rosette(cx, cy, r, c):
    o = "".join(f'<ellipse cx="{cx}" cy="{cy - r * .55:.1f}" rx="{r * .22:.1f}" ry="{r * .5:.1f}" fill="{GOLD if k % 2 else c}" '
                f'transform="rotate({k * 45} {cx} {cy})"/>' for k in range(8))
    return o + f'<circle cx="{cx}" cy="{cy}" r="{r * .27:.1f}" fill="{CRIMSON}"/><circle cx="{cx}" cy="{cy}" r="{r * .11:.1f}" fill="{INCENSE}"/>'


def carpet(c, motif):
    field0, field1 = mix(c, NIGHT, .5), mix(c, NIGHT, .22)
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>'
         f'<radialGradient id="f" cx="72%" cy="50%" r="80%"><stop offset="0" stop-color="{field0}"/><stop offset="1" stop-color="{field1}"/></radialGradient>'
         f'<radialGradient id="l" cx="0" cy="50%" r="60%"><stop offset="0" stop-color="{NIGHT}" stop-opacity=".55"/><stop offset="1" stop-color="{NIGHT}" stop-opacity="0"/></radialGradient>'
         f'<pattern id="g" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1.4" fill="#fff" opacity=".08"/>'
         f'<circle cx="11" cy="10" r="1.1" fill="#000" opacity=".3"/><circle cx="7" cy="14" r="1" fill="#fff" opacity=".05"/></pattern>'
         f'<pattern id="t" width="80" height="80" patternUnits="userSpaceOnUse">{diamond(40, 40, 7, mix(c, "#ffffff", .5))}</pattern>'
         f'</defs><rect width="{W}" height="{H}" fill="url(#f)"/><rect width="{W}" height="{H}" fill="url(#t)" opacity=".18"/>'
         f'<rect width="{W}" height="{H}" fill="url(#l)"/>']
    # bordes de la alfombra (como la portada principal)
    e = 34
    o.append(f'<rect x="{e}" y="{e}" width="{W - 2 * e}" height="{H - 2 * e}" rx="18" fill="none" stroke="{GOLD}" stroke-width="40"/>')
    for x in range(e + 60, W - e - 40, 72):
        for y in (e, H - e):
            o.append(diamond(x, y, 13, VIOLET) + f'<circle cx="{x + 36}" cy="{y}" r="5.5" fill="{CRIMSON}"/>')
    for y in range(e + 60, H - e - 40, 72):
        for x in (e, W - e):
            o.append(diamond(x, y, 13, VIOLET) + f'<circle cx="{x}" cy="{y + 36}" r="5.5" fill="{CRIMSON}"/>')
    o.append(f'<rect x="{e + 34}" y="{e + 34}" width="{W - 2 * e - 68}" height="{H - 2 * e - 68}" rx="10" fill="none" stroke="{CRIMSON}" stroke-width="9"/>')
    o.append(f'<rect x="{e + 52}" y="{e + 52}" width="{W - 2 * e - 104}" height="{H - 2 * e - 104}" rx="8" fill="none" stroke="{INCENSE}" '
             f'stroke-width="7" stroke-dasharray="0 28" stroke-linecap="round" opacity=".65"/>')
    for x, y in ((1520 - 40, 130), (1520 - 40, 770)):
        o.append(rosette(x, y, 46, c))
    # medallón: corona de pétalos y disco oscuro con el motivo
    o.append(f'<g transform="translate({MPOS[0]} {MPOS[1]}) scale({MS}) translate({-MX} {-MY})">')
    for k in range(32):
        o.append(f'<ellipse cx="{MX}" cy="{MY - MR - 6}" rx="22" ry="40" fill="{GOLD if k % 2 else c}" transform="rotate({k * 360 / 32} {MX} {MY})"/>')
    for k in range(64):
        a = k * math.pi * 2 / 64
        o.append(f'<circle cx="{MX + (MR - 26) * math.cos(a):.1f}" cy="{MY + (MR - 26) * math.sin(a):.1f}" r="4.5" fill="{INCENSE}" opacity=".8"/>')
    o.append(f'<circle cx="{MX}" cy="{MY}" r="{MR - 44}" fill="{mix(c, NIGHT, .18)}" stroke="{GOLD}" stroke-width="6"/>')
    o.append(f'<circle cx="{MX}" cy="{MY}" r="{MR - 44}" fill="url(#g)"/>')
    o.append(f'<g transform="translate({MX} {MY})">{motif}</g></g>')
    o.append(f'<rect width="{W}" height="{H}" fill="url(#g)"/>')
    return "".join(o) + "</svg>"


# ---------------- motivos (caja de unos 440 x 440 centrada en 0,0) ----------------
def countries():
    def path(f):
        s = io.open(os.path.join(MEDIA, f), encoding="utf-8").read()
        return re.findall(r'<path d="([^"]+)"', s)[0]
    hn, sv = path("zoom-hn.svg"), path("zoom-sv.svg")
    nums = [float(v) for v in re.findall(r"-?\d+\.?\d*", hn + " " + sv)]
    xs, ys = nums[0::2], nums[1::2]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    k = 420 / max(x1 - x0, y1 - y0)
    tf = f'transform="scale({k:.4f}) translate({-(x0 + x1) / 2:.1f} {-(y0 + y1) / 2:.1f})"'
    return (f'<g {tf}><path d="{hn}" fill="#1fb6e0" stroke="{INCENSE}" stroke-width="{4 / k:.1f}" stroke-linejoin="round"/>'
            f'<path d="{sv}" fill="#2f6bff" stroke="{INCENSE}" stroke-width="{4 / k:.1f}" stroke-linejoin="round"/></g>')


def lamb():
    wool = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INCENSE}"/>' for x, y, r in
                   ((-30, 10, 62), (30, 0, 66), (85, 18, 56), (-5, 55, 58), (60, 60, 58), (110, 60, 44), (-55, 50, 46)))
    return (f'<line x1="120" y1="20" x2="120" y2="-190" stroke="{GOLD}" stroke-width="10" stroke-linecap="round"/>'
            f'<rect x="110" y="-210" width="20" height="44" rx="4" fill="{GOLD}"/><rect x="98" y="-198" width="44" height="14" rx="4" fill="{GOLD}"/>'
            f'<path d="M124 -170 L230 -150 L200 -122 L232 -96 L124 -110 Z" fill="#ffffff" stroke="#d8cdbd" stroke-width="3"/>'
            f'<path d="M170 -146 h16 v10 h12 v14 h-12 v14 h-16 v-14 h-12 v-14 h12 z" fill="{CRIMSON}"/>'
            + "".join(f'<rect x="{x}" y="80" width="20" height="96" rx="9" fill="{DARK}"/>' for x in (-60, -20, 50, 90))
            + wool +
            f'<circle cx="-118" cy="-52" r="64" fill="none" stroke="{GOLD}" stroke-width="9"/>'
            f'<ellipse cx="-118" cy="-40" rx="46" ry="38" fill="{INCENSE}"/>'
            f'<ellipse cx="-160" cy="-52" rx="22" ry="12" fill="#d8cdbd" transform="rotate(-25 -160 -52)"/>'
            f'<circle cx="-130" cy="-46" r="6" fill="{DARK}"/><path d="M-150 -18 q14 10 28 0" stroke="{DARK}" stroke-width="4" fill="none"/>')


def street():
    road = f'<path d="M-60 -170 L60 -170 L210 200 L-210 200 Z" fill="#3a2b45"/>'
    tiles = ""
    for i, col in enumerate((CRIMSON, GOLD, PALM, VIOLET, "#f2922b", CRIMSON, GOLD)):
        t0, t1 = i / 7, (i + 1) / 7
        def at(t, side):
            y = -150 + t * 330
            hw = 40 + t * 120
            return f"{side * hw:.0f},{y:.0f}"
        tiles += (f'<polygon points="{at(t0, -1)} {at(t0, 1)} {at(t1, 1)} {at(t1, -1)}" fill="{col}"/>'
                  f'<circle cx="0" cy="{-150 + (t0 + t1) / 2 * 330:.0f}" r="{6 + 9 * t0:.0f}" fill="{INCENSE}" opacity=".85"/>')
    pin = (f'<path d="M0 -40 C-78 -120 -78 -230 0 -230 C78 -230 78 -120 0 -40 Z" fill="{CRIMSON}" stroke="{INCENSE}" stroke-width="7"/>'
           f'<rect x="-9" y="-205" width="18" height="74" rx="4" fill="{INCENSE}"/><rect x="-28" y="-186" width="56" height="18" rx="4" fill="{INCENSE}"/>')
    return f'<g transform="translate(0 30)">{road}{tiles}<ellipse cx="0" cy="-40" rx="42" ry="12" fill="#000" opacity=".35"/>{pin}</g>'


def stencil():
    hole = "".join(f'<ellipse cx="0" cy="-58" rx="24" ry="50" fill="{NIGHT}" transform="rotate({k * 45})"/>' for k in range(8))
    frame = (f'<g transform="translate(-20 -60) rotate(-8)"><rect x="-150" y="-150" width="300" height="300" rx="14" fill="{WOOD}"/>'
             f'<rect x="-150" y="-150" width="300" height="300" rx="14" fill="none" stroke="#5b3a1a" stroke-width="10"/>'
             f'{hole}<circle r="26" fill="{NIGHT}"/>'
             + "".join(f'<circle cx="{x}" cy="{y}" r="7" fill="#5b3a1a"/>' for x in (-125, 125) for y in (-125, 125)) + "</g>")
    bowls = ""
    for x, col in ((-150, "#f2922b"), (0, VIOLET), (150, PALM)):
        bowls += (f'<ellipse cx="{x}" cy="150" rx="66" ry="34" fill="{col}"/>'
                  f'<path d="M{x - 78} 160 Q{x} 250 {x + 78} 160 Z" fill="#c9a06a" stroke="#7a5230" stroke-width="5"/>'
                  + "".join(f'<circle cx="{x + dx}" cy="{150 + dy}" r="3" fill="#fff" opacity=".35"/>' for dx, dy in ((-30, -6), (8, -14), (26, 2), (-6, 6))))
    return frame + bowls


def ihs():
    rays = ""
    for k in range(36):
        r1 = 210 if k % 2 == 0 else 170
        a = k * 10
        rays += f'<polygon points="-11,-120 11,-120 0,{-r1}" fill="{GOLD}" transform="rotate({a})"/>'
    return (rays + f'<circle r="122" fill="{CRIMSON}" stroke="{GOLD}" stroke-width="8"/>'
            f'<rect x="-6" y="-104" width="12" height="40" rx="3" fill="{GOLD}"/><rect x="-18" y="-94" width="36" height="11" rx="3" fill="{GOLD}"/>'
            f'<text x="0" y="40" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="112" font-weight="700" '
            f'fill="{INCENSE}" letter-spacing="4">IHS</text>')


def anda():
    figs = ""
    for i, x in enumerate((-150, -75, 0, 75, 150)):
        figs += (f'<path d="M{x - 30} 210 L{x - 20} 70 L{x + 20} 70 L{x + 30} 210 Z" fill="{VIOLET}"/>'
                 f'<path d="M{x - 24} 74 Q{x} 10 {x + 24} 74 Z" fill="{mix(VIOLET, "#ffffff", .75)}"/>'
                 f'<circle cx="{x}" cy="52" r="20" fill="#c99b7a"/><path d="M{x - 24} 50 Q{x} 6 {x + 24} 50 L{x + 20} 40 Q{x} 18 {x - 20} 40 Z" fill="{mix(VIOLET, "#ffffff", .75)}"/>')
    platform = (f'<rect x="-200" y="0" width="400" height="30" rx="6" fill="{WOOD}"/>'
                f'<rect x="-210" y="-8" width="420" height="14" rx="6" fill="{GOLD}"/>'
                f'<path d="M-170 -8 L-170 -150 Q0 -260 170 -150 L170 -8" fill="none" stroke="{GOLD}" stroke-width="12"/>'
                + "".join(f'<circle cx="{x}" cy="-20" r="16" fill="{c}"/>' for x, c in ((-130, CRIMSON), (-90, INCENSE), (90, INCENSE), (130, CRIMSON)))
                + f'<rect x="-12" y="-200" width="24" height="190" rx="5" fill="{INCENSE}"/><rect x="-62" y="-160" width="124" height="24" rx="5" fill="{INCENSE}"/>')
    return f'<g transform="translate(0 -20)">{platform}{figs}</g>'


def fish_bread():
    def fish(tf, col):
        return (f'<g transform="{tf}"><path d="M-110 0 Q-30 -70 70 0 Q-30 70 -110 0 Z" fill="{col}"/>'
                f'<path d="M60 0 L120 -46 L110 0 L120 46 Z" fill="{col}"/>'
                f'<circle cx="-70" cy="-8" r="8" fill="{NIGHT}"/><path d="M-30 -30 Q-10 0 -30 30" stroke="{NIGHT}" stroke-width="5" fill="none" opacity=".5"/></g>')
    loaves = "".join(f'<ellipse cx="{x}" cy="{y}" rx="62" ry="40" fill="#c98a3c"/><ellipse cx="{x}" cy="{y - 6}" rx="52" ry="30" fill="#e0a85a"/>'
                     f'<path d="M{x - 28} {y - 18} l18 24 M{x - 4} {y - 22} l18 24 M{x + 20} {y - 18} l14 20" stroke="#9c6526" stroke-width="5" stroke-linecap="round"/>'
                     for x, y in ((-120, 130), (0, 150), (120, 130)))
    return fish("translate(0 -120)", GOLD) + fish("translate(10 0) scale(-1 1)", "#cfd8e6") + loaves


def dove_heart():
    heart = f'<path d="M0 190 C-210 60 -200 -120 -80 -120 C-30 -120 0 -80 0 -60 C0 -80 30 -120 80 -120 C200 -120 210 60 0 190 Z" fill="{CRIMSON}" opacity=".9"/>'
    dove = (f'<g transform="translate(-10 -10)">'
            f'<path d="M-150 30 C-90 10 -40 0 10 10 C70 20 110 0 140 -30 C130 20 90 60 30 70 C-20 78 -90 60 -150 30 Z" fill="{INCENSE}"/>'
            f'<path d="M-40 10 C-60 -90 -10 -180 90 -200 C60 -140 60 -60 30 10 Z" fill="#ffffff"/>'
            f'<path d="M-10 0 C-10 -60 20 -120 70 -150" stroke="#d8cdbd" stroke-width="5" fill="none"/>'
            f'<circle cx="128" cy="-38" r="30" fill="{INCENSE}"/><circle cx="136" cy="-44" r="5.5" fill="{NIGHT}"/>'
            f'<path d="M156 -40 L188 -32 L156 -24 Z" fill="#f2922b"/>'
            f'<path d="M-150 30 L-210 10 L-196 44 L-220 70 Z" fill="{INCENSE}"/>'
            f'<path d="M175 -30 Q200 10 190 50" stroke="#3f7f3a" stroke-width="6" fill="none"/>'
            + "".join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="7" fill="{PALM}" transform="rotate({r} {x} {y})"/>' for x, y, r in ((200, -6, 60), (182, 14, -40), (198, 30, 70), (184, 44, -30)))
            + "</g>")
    return heart + dove


def book():
    lines = "".join(f'<path d="M{s * 40} {y} Q{s * 110} {y - 14} {s * 180} {y}" stroke="#b8ab95" stroke-width="7" fill="none" stroke-linecap="round"/>'
                    for s in (-1, 1) for y in (-80, -40, 0, 40, 80))
    return (f'<path d="M0 -130 Q-110 -170 -220 -130 L-220 150 Q-110 110 0 150 Z" fill="{INCENSE}"/>'
            f'<path d="M0 -130 Q110 -170 220 -130 L220 150 Q110 110 0 150 Z" fill="#ffffff"/>'
            f'<path d="M-230 160 Q-110 120 0 162 Q110 120 230 160 L230 176 Q110 140 0 178 Q-110 140 -230 176 Z" fill="{WOOD}"/>'
            f'<line x1="0" y1="-130" x2="0" y2="160" stroke="#b8ab95" stroke-width="4"/>{lines}'
            f'<path d="M150 -150 L150 -40 L170 -60 L190 -40 L190 -150 Z" fill="{CRIMSON}"/>')


MOTIFS = {"pays": countries, "origine": lamb, "quand-ou": street, "fabrication": stencil, "grands-jours": ihs,
          "participants": anda, "repas": fish_bread, "valeurs": dove_heart, "sources": book}

if __name__ == "__main__":
    cols = colors()
    for key, fn in MOTIFS.items():
        s = carpet(cols[key], fn())
        out = os.path.join(MEDIA, f"portada-{key}.svg")
        with io.open(out, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(s)
        print(f"ok: media/portada-{key}.svg {len(s) / 1024:.0f} KB")
