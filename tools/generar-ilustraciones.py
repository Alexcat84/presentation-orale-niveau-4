# -*- coding: utf-8 -*-
"""Genera las ilustraciones propias (SVG 1920x1080, mismo estilo que los mapas):

  media/semaine-sainte-jours.svg   Vendredi saint, Samedi saint, Rameaux (nodo grands-jours)
  media/semaine-sainte-table.svg   poisson forrado / pas de viande / pas d'alcool (nodo repas)

Uso:  python tools/generar-ilustraciones.py
Después: python tools/procesar-medios.py  (actualiza media/disponibles.js)
"""
import io
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, "media")
FONT = "Outfit, 'Segoe UI', Arial, sans-serif"
NB = " "  # espacio fino antes de : ; ! ? y dentro de « »


def text(x, y, s, size, weight=700, fill="#fff", spacing=0, anchor="middle", opacity=1):
    return (f'<text x="{x:.0f}" y="{y:.0f}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}" letter-spacing="{spacing}em" opacity="{opacity}">{s}</text>')


def frame(body, defs=""):
    # fondo: mismo degradado que los mapas + puntitos tipo aserrín
    dots = []
    for i in range(0, 1920, 60):
        for j in range(0, 1080, 60):
            if (i // 60 + j // 60) % 2 == 0:
                dots.append(f'<circle cx="{i+30}" cy="{j+30}" r="3"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">'
            '<defs><radialGradient id="sea" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2a1650"/>'
            '<stop offset="1" stop-color="#0d0618"/></radialGradient>'
            '<filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22"/></filter>'
            f'{defs}</defs><rect width="1920" height="1080" fill="url(#sea)"/>'
            f'<g fill="#fff" opacity=".045">{"".join(dots)}</g>{body}</svg>')


def disc(cx, cy, r, color):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r+30}" fill="{color}" opacity=".35" filter="url(#glow)"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#120d2c" stroke="{color}" stroke-width="10"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r-26}" fill="none" stroke="{color}" stroke-width="3" '
            f'stroke-dasharray="4 16" stroke-linecap="round" opacity=".7"/>')


# ---------- iconos (dibujados centrados en 0,0, tamaño ~ 300) ----------

def palm():
    # tallo curvo + hojitas a ambos lados
    p0, p1, p2 = (40, 150), (-10, 10), (-60, -150)

    def bez(t):
        x = (1-t)**2*p0[0] + 2*(1-t)*t*p1[0] + t*t*p2[0]
        y = (1-t)**2*p0[1] + 2*(1-t)*t*p1[1] + t*t*p2[1]
        dx = 2*(1-t)*(p1[0]-p0[0]) + 2*t*(p2[0]-p1[0])
        dy = 2*(1-t)*(p1[1]-p0[1]) + 2*t*(p2[1]-p1[1])
        return x, y, math.atan2(dy, dx)

    leaves = []
    n = 13
    for k in range(n):
        t = 0.12 + 0.86 * k / (n - 1)
        x, y, a = bez(t)
        length = 120 * (1 - 0.55 * t) + 25
        for side in (-1, 1):
            ang = a + side * math.radians(55)
            ex, ey = x + math.cos(ang) * length, y + math.sin(ang) * length
            mx, my = (x + ex) / 2, (y + ey) / 2
            nx, ny = -math.sin(ang) * 15, math.cos(ang) * 15
            col = "#3fc47a" if (k + (side > 0)) % 2 else "#2a9d5c"
            leaves.append(f'<path d="M{x:.1f} {y:.1f} Q{mx+nx:.1f} {my+ny:.1f} {ex:.1f} {ey:.1f} '
                          f'Q{mx-nx:.1f} {my-ny:.1f} {x:.1f} {y:.1f}Z" fill="{col}"/>')
    stem = (f'<path d="M{p0[0]} {p0[1]} Q{p1[0]} {p1[1]} {p2[0]} {p2[1]}" fill="none" '
            f'stroke="#c9e86b" stroke-width="9" stroke-linecap="round"/>')
    return "".join(leaves) + stem


def cross_procession():
    rays = "".join(
        f'<line x1="0" y1="-60" x2="{math.cos(math.radians(a))*175:.0f}" y2="{-60+math.sin(math.radians(a))*175:.0f}" '
        f'stroke="#ffd166" stroke-width="6" stroke-linecap="round" opacity=".35"/>'
        for a in range(-170, 10, 20))
    cross = ('<rect x="-17" y="-175" width="34" height="230" rx="6" fill="#ffd166"/>'
             '<rect x="-80" y="-120" width="160" height="34" rx="6" fill="#ffd166"/>')
    people = []
    for i, px in enumerate((-120, -60, 0, 60, 120)):
        h = 0 if i % 2 else 8
        people.append(f'<circle cx="{px}" cy="{95+h}" r="17" fill="#cdb8ff"/>'
                      f'<path d="M{px-25} {160+h} Q{px-25} {118+h} {px} {118+h} Q{px+25} {118+h} {px+25} {160+h}Z" fill="#8e4dff"/>')
    return rays + cross + "".join(people)


def fish():
    # pescado "forrado": dorado, envuelto en huevo y frito (textura de burbujas)
    body = ('<path d="M-150 0 C-90 -95 70 -95 120 0 C70 95 -90 95 -150 0Z" fill="#f2b441"/>'
            '<path d="M115 0 L185 -70 L170 0 L185 70Z" fill="#e39a2a"/>')
    crumbs = []
    for i, (x, y, r) in enumerate([(-90, -20, 9), (-60, 25, 7), (-25, -35, 8), (10, 20, 10), (45, -25, 7),
                                   (75, 18, 8), (-110, 22, 6), (-40, 52, 6), (30, 55, 6), (-5, -60, 6), (60, -50, 5)]):
        crumbs.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffd98a" opacity=".85"/>')
    eye = '<circle cx="-105" cy="-15" r="11" fill="#3a2410"/><circle cx="-102" cy="-18" r="4" fill="#fff"/>'
    return body + "".join(crumbs) + eye


def meat():
    # muslo (pilón): carne + hueso con dos nudos, inclinado
    return ('<g transform="rotate(-40)">'
            '<rect x="40" y="-14" width="110" height="28" rx="12" fill="#f3ead8"/>'
            '<circle cx="155" cy="-20" r="22" fill="#f3ead8"/><circle cx="155" cy="20" r="22" fill="#f3ead8"/>'
            '<path d="M60 -30 C20 -110 -170 -110 -175 0 C-170 110 20 110 60 30Z" fill="#c8662f"/>'
            '<path d="M30 -22 C0 -80 -140 -80 -145 0" fill="none" stroke="#e58a4c" stroke-width="16" stroke-linecap="round"/>'
            '</g>')


def wine():
    return ('<path d="M-80 -150 L80 -150 C85 -60 50 -10 0 -5 C-50 -10 -85 -60 -80 -150Z" fill="none" stroke="#e9e4ff" stroke-width="10"/>'
            '<path d="M-74 -95 L74 -95 C66 -45 40 -18 0 -16 C-40 -18 -66 -45 -74 -95Z" fill="#b5179e"/>'
            '<rect x="-7" y="-8" width="14" height="120" fill="#e9e4ff"/>'
            '<rect x="-70" y="108" width="140" height="16" rx="8" fill="#e9e4ff"/>')


def no_sign(r=205):
    d = r * math.cos(math.radians(45))
    return (f'<circle cx="0" cy="0" r="{r}" fill="none" stroke="#ff4d5e" stroke-width="22"/>'
            f'<line x1="{-d:.0f}" y1="{-d:.0f}" x2="{d:.0f}" y2="{d:.0f}" stroke="#ff4d5e" stroke-width="22" stroke-linecap="round"/>')


def badge(ok):
    if ok:
        return ('<circle cx="0" cy="0" r="52" fill="#2a9d5c" stroke="#0c0a22" stroke-width="8"/>'
                '<path d="M-24 2 L-6 20 L26 -16" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>')
    return ('<circle cx="0" cy="0" r="52" fill="#e63946" stroke="#0c0a22" stroke-width="8"/>'
            '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="13" stroke-linecap="round"/>')


def g(x, y, inner, scale=1.0):
    return f'<g transform="translate({x} {y}) scale({scale})">{inner}</g>'


# ---------- composiciones ----------

def candle():
    # cirio pascual: la veillée del Sábado de Gloria
    return ('<ellipse cx="0" cy="-118" rx="70" ry="90" fill="#ffd166" opacity=".22"/>'
            '<path d="M0 -190 C26 -150 24 -112 0 -98 C-24 -112 -26 -150 0 -190Z" fill="#ffb347"/>'
            '<path d="M0 -160 C12 -138 11 -118 0 -110 C-11 -118 -12 -138 0 -160Z" fill="#fff3c4"/>'
            '<line x1="0" y1="-98" x2="0" y2="-80" stroke="#3a2410" stroke-width="5"/>'
            '<rect x="-46" y="-80" width="92" height="240" rx="10" fill="#f6efe2"/>'
            '<rect x="-46" y="-80" width="22" height="240" rx="10" fill="#fff" opacity=".6"/>'
            '<rect x="-7" y="-50" width="14" height="70" rx="3" fill="#b3122e"/>'
            '<rect x="-24" y="-30" width="48" height="14" rx="3" fill="#b3122e"/>'
            '<rect x="-46" y="60" width="92" height="12" fill="#e9b949"/>'
            '<rect x="-80" y="160" width="160" height="22" rx="11" fill="#e9b949"/>')


def jours():
    body = [text(960, 150, "LA SEMAINE SAINTE", 46, 800, "#ffd166", 0.22)]
    for cx, color, icon, title, sub in (
        (360, "#8e4dff", cross_procession(), "Vendredi saint", "La grande procession"),
        (960, "#e9b949", candle(), "Samedi saint", "Sábado de Gloria : la veillée"),
        (1560, "#2a9d5c", palm(), "Dimanche des Rameaux", "On sort avec des rameaux"),
    ):
        body += [disc(cx, 510, 215, color), g(cx, 510, icon, 0.9),
                 text(cx, 840, title, 52, 800), text(cx, 905, sub, 32, 500, "#c9c3ea")]
    # flechas: viernes -> sábado -> domingo
    for x0 in (618, 1218):
        body.append(f'<path d="M{x0} 510 L{x0 + 70} 510" stroke="#ffd166" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 20"/>'
                    f'<path d="M{x0 + 66} 484 L{x0 + 96} 510 L{x0 + 66} 536" fill="none" stroke="#ffd166" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>')
    return frame("".join(body))


def table():
    body = [text(960, 150, "PENDANT LA SEMAINE SAINTE", 46, 800, "#ffd166", 0.22)]
    items = (
        (400, "#f4a261", fish(), True, f"Poisson «{NB}forrado{NB}»", "Une tradition"),
        (960, "#e63946", meat(), False, "Pas de viande", ""),
        (1520, "#b5179e", wine(), False, "Pas d’alcool", ""),
    )
    for cx, color, icon, ok, title, sub in items:
        body += [disc(cx, 500, 230, color), g(cx, 500, icon, 1.05)]
        if not ok:
            body.append(g(cx, 500, no_sign()))
        body += [g(cx + 165, 500 - 165, badge(ok)), text(cx, 850, title, 58, 800)]
        if sub:
            body.append(text(cx, 915, sub, 36, 500, "#c9c3ea"))
    return frame("".join(body))


def main():
    for name, svg in (("semaine-sainte-jours.svg", jours()), ("semaine-sainte-table.svg", table())):
        path = os.path.join(MEDIA, name)
        with io.open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(svg)
        print("ok:", os.path.relpath(path, ROOT), f"{os.path.getsize(path)/1024:.1f} KB")


if __name__ == "__main__":
    main()
