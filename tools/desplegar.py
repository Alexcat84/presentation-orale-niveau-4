"""Despliega la presentación en Netlify (sitio tapis-semaine-sainte, equipo alexcat84).

Mismo método que el parcours (subida manual, sin build): `netlify deploy --prod`.
Solo se publican los archivos de la web tal como están en el último commit (git HEAD):
nunca media-crudos/, tools/ ni los .md.

Uso: python tools/desplegar.py "mensaje"      (requiere `netlify login` hecho una vez)
"""
import os, shutil, subprocess, sys, tempfile, io, tarfile

SITE_ID = "89f196c9-6aa1-48de-998b-0cfb1ea173a3"
SITE_FILES = ["index.html", "presenter.html", "styles.css", "data.js", "app.js", "sw.js", "fonts", "media"]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    msg = sys.argv[1] if len(sys.argv) > 1 else "Despliegue"
    dirty = subprocess.run(["git", "status", "--porcelain", "--", *SITE_FILES], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    if dirty:
        print("Hay cambios sin commit en los archivos de la web: haz commit antes de desplegar.\n" + dirty)
        sys.exit(1)
    tmp = tempfile.mkdtemp(prefix="tapis-deploy-")
    try:
        tar = subprocess.run(["git", "archive", "--format=tar", "HEAD", *SITE_FILES], cwd=ROOT, capture_output=True, check=True).stdout
        tarfile.open(fileobj=io.BytesIO(tar)).extractall(tmp)
        netlify = shutil.which("netlify") or shutil.which("netlify.cmd")
        cmd = [netlify, "deploy", "--prod", "--dir", tmp, "--site", SITE_ID, "--message", msg]
        print(" ".join(cmd))
        sys.exit(subprocess.run(cmd, cwd=ROOT).returncode)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
