@echo off
rem Doble clic: procesa media-crudos\ y actualiza media\ (ver MEDIOS.md)
cd /d "%~dp0.."
python tools\procesar-medios.py %*
pause
