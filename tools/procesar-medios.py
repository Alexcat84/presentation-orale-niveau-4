"""Procesa las fotos y videos crudos de media-crudos/ y genera los archivos finales en media/.

Uso (desde la carpeta del proyecto, o doble clic en tools/procesar-medios.cmd):
    python tools/procesar-medios.py              procesa lo nuevo y actualiza media/disponibles.js
    python tools/procesar-medios.py --preparar   solo crea las carpetas de media-crudos/
    python tools/procesar-medios.py --forzar     vuelve a procesar todo
    python tools/procesar-medios.py --con-audio  conserva el audio de los videos
    python tools/procesar-medios.py --acelerar 8 acelera los videos x8 (si no grabaste en modo timelapse)

Cómo funciona:
  - Cada hueco de tools/medios.json tiene su carpeta: media-crudos/<hueco>/ (por ejemplo media-crudos/torrejas/).
    Pon ahí el archivo crudo, con cualquier nombre (foto del celular, .jpg, .heic, .mov, .mp4...).
    También vale dejarlo directamente en media-crudos/ con el nombre del hueco (torrejas.jpg).
  - Fotos: se corrige la rotación del celular, ancho máximo 1920 px, se guarda en WebP: media/<hueco>.webp
  - Videos: MP4 H.264, lado corto 720 px, sin audio (salvo --con-audio), ffmpeg -preset veryfast,
    objetivo 1 a 5 MB; si pasa de 5 MB se vuelve a comprimir. Póster: media/<hueco>-poster.jpg
  - Al final se reescribe media/disponibles.js (la lista de medios que existen). La presentación
    muestra el placeholder de cada hueco hasta que su archivo aparece en esa lista.
"""
import argparse, hashlib, io, json, os, shutil, subprocess, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CRUDOS = os.path.join(ROOT, "media-crudos")
MEDIA = os.path.join(ROOT, "media")
SLOTS = json.load(io.open(os.path.join(ROOT, "tools", "medios.json"), encoding="utf-8"))["slots"]
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff", ".bmp", ".gif"}
VID_EXT = {".mp4", ".mov", ".m4v", ".avi", ".mkv", ".webm", ".3gp"}
MAX_W = 1920
MAX_MB = 5.0


def find_ffmpeg(name):
    p = shutil.which(name)
    if p:
        return p
    base = os.environ.get("LOCALAPPDATA", "")
    pat = os.path.join(base, "Microsoft", "WinGet", "Packages", "Gyan.FFmpeg*", "ffmpeg-*", "bin", name + ".exe")
    hits = glob.glob(pat)
    return hits[0] if hits else None


def say(*a):
    print(*a, flush=True)


def preparar():
    os.makedirs(CRUDOS, exist_ok=True)
    for s in SLOTS:
        d = os.path.join(CRUDOS, s["slot"])
        os.makedirs(d, exist_ok=True)
        leeme = os.path.join(d, "LEEME.txt")
        if not os.path.exists(leeme):
            with io.open(leeme, "w", encoding="utf-8") as f:
                f.write(f"Hueco: {s['slot']}\nTipo: {s['tipo']}\nNodo: {s['nodo']}\nQué va aquí: {s['que']}\n"
                        f"Origen: {s['origen']}  |  Aporta: {s['aporta']}\n\n"
                        "Pon aquí UN archivo (cualquier nombre) y ejecuta tools/procesar-medios.cmd\n")
    with io.open(os.path.join(CRUDOS, "LEEME.txt"), "w", encoding="utf-8") as f:
        f.write("Carpeta para los archivos CRUDOS (no se sube a GitHub ni a Netlify).\n"
                "Pon cada foto o video en la subcarpeta de su hueco y ejecuta tools/procesar-medios.cmd\n"
                "La lista de huecos está en MEDIOS.md\n")
    say(f"Carpetas listas en {CRUDOS}")


def raw_for(slot):
    exts = VID_EXT if slot["tipo"] == "video" else IMG_EXT
    d = os.path.join(CRUDOS, slot["slot"])
    cands = []
    if os.path.isdir(d):
        cands += [os.path.join(d, f) for f in sorted(os.listdir(d)) if os.path.splitext(f)[1].lower() in exts]
    cands += [p for p in glob.glob(os.path.join(CRUDOS, slot["slot"] + ".*")) if os.path.splitext(p)[1].lower() in exts]
    return cands[0] if cands else None


def outdated(src, *outs):
    return any(not os.path.exists(o) or os.path.getmtime(o) < os.path.getmtime(src) for o in outs)


def do_image(src, out, ffmpeg):
    try:
        from PIL import Image, ImageOps
        im = Image.open(src)
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGB")
        if im.width > MAX_W:
            im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
        im.save(out, "WEBP", quality=82, method=6)
        return True
    except Exception as e:  # HEIC u otros formatos: se intenta con ffmpeg
        if not ffmpeg:
            say(f"   ! no se pudo abrir {src}: {e}")
            return False
        r = subprocess.run([ffmpeg, "-v", "error", "-y", "-i", src, "-vf", f"scale='min({MAX_W},iw)':-2",
                            "-c:v", "libwebp", "-quality", "82", "-frames:v", "1", out])
        return r.returncode == 0


def probe_duration(ffprobe, src):
    try:
        r = subprocess.run([ffprobe, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src],
                           capture_output=True, text=True)
        return float(r.stdout.strip())
    except Exception:
        return 0.0


def do_video(src, out, poster, ffmpeg, ffprobe, audio, speed):
    vf = "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)',fps=30"
    if speed and speed != 1:
        vf = f"setpts=PTS/{speed}," + vf
    for crf in (24, 27, 30, 33):
        cmd = [ffmpeg, "-v", "error", "-y", "-i", src, "-vf", vf, "-c:v", "libx264", "-preset", "veryfast",
               "-crf", str(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart"]
        cmd += (["-c:a", "aac", "-b:a", "96k"] + (["-af", f"atempo={min(2.0, speed)}"] if speed and speed != 1 else [])) if audio else ["-an"]
        r = subprocess.run(cmd + [out])
        if r.returncode != 0:
            return False
        mb = os.path.getsize(out) / 1e6
        say(f"   crf {crf}: {mb:.1f} MB")
        if mb <= MAX_MB:
            break
    dur = probe_duration(ffprobe, out) if ffprobe else 0
    t = max(0.0, dur * 0.85) if dur else 1.0  # timelapse: el póster muestra el tapis casi terminado
    subprocess.run([ffmpeg, "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", out, "-frames:v", "1", "-q:v", "3", poster])
    return os.path.exists(poster)


def write_disponibles():
    files = []
    for dp, _, fs in os.walk(MEDIA):
        for f in fs:
            if f == "disponibles.js":
                continue
            p = os.path.relpath(os.path.join(dp, f), ROOT).replace(os.sep, "/")
            files.append(p)
    files.sort()
    h = hashlib.sha1()
    for p in files:
        st = os.stat(os.path.join(ROOT, p))
        h.update(f"{p}:{st.st_size}:{int(st.st_mtime)}".encode())
    js = ("/* Generado por tools/procesar-medios.py: no editar a mano.\n"
          "   Medios que existen en media/. Los que faltan se muestran como placeholder. */\n"
          f"window.MEDIA_VERSION = \"{h.hexdigest()[:10]}\";\n"
          "window.MEDIA_READY = " + json.dumps(files, indent=2) + ";\n")
    with io.open(os.path.join(MEDIA, "disponibles.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(js)
    say(f"media/disponibles.js: {len(files)} archivos")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preparar", action="store_true")
    ap.add_argument("--forzar", action="store_true")
    ap.add_argument("--con-audio", action="store_true")
    ap.add_argument("--acelerar", type=float, default=1.0)
    a = ap.parse_args()
    preparar()
    if a.preparar:
        return
    ffmpeg, ffprobe = find_ffmpeg("ffmpeg"), find_ffmpeg("ffprobe")
    faltan = []
    for s in SLOTS:
        src = raw_for(s)
        if s["tipo"] == "video":
            out, poster = os.path.join(MEDIA, s["slot"] + ".mp4"), os.path.join(MEDIA, s["slot"] + "-poster.jpg")
            outs = (out, poster)
        else:
            out = os.path.join(MEDIA, s["slot"] + ".webp")
            outs = (out,)
        if not src:
            if not all(os.path.exists(o) for o in outs):
                faltan.append(s)
            continue
        if not a.forzar and not outdated(src, *outs):
            say(f"= {s['slot']}: ya procesado")
            continue
        say(f"> {s['slot']}: {os.path.relpath(src, ROOT)}")
        if s["tipo"] == "video":
            if not ffmpeg:
                say("   ! falta ffmpeg (winget install Gyan.FFmpeg)")
                continue
            ok = do_video(src, out, poster, ffmpeg, ffprobe, a.con_audio, a.acelerar)
        else:
            ok = do_image(src, out, ffmpeg)
        say(f"   {'ok' if ok else 'ERROR'}: " + ", ".join(os.path.relpath(o, ROOT) for o in outs))
    write_disponibles()
    if faltan:
        say("\nTodavía faltan (se ven como placeholder):")
        for s in faltan:
            say(f"  - media-crudos/{s['slot']}/  ->  {s['que']}  ({s['aporta']})")


if __name__ == "__main__":
    main()
