import os, sys, shutil, zipfile, subprocess, time
from pathlib import Path

ROOT = Path(r'C:\Users\SA\Desktop\CLASH CARDS')
INST = ROOT / 'installer'
STAGE = INST / '_payload_build'
ZIP = INST / 'payload.zip'
VERSION = '1.0.50'
OUT_EXE = ROOT / ('CrownClash_Setup_' + VERSION + '.exe')
CSC = r'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
NODE_EXE = Path(r'C:\Program Files\nodejs\node.exe')

def log(*a): print(*a, flush=True)

if STAGE.exists(): shutil.rmtree(STAGE)
STAGE.mkdir(parents=True)

# ---- top-level game files ----
for name in ['index.html', 'engine.js', 'server.js', 'package.json', 'README.md', 'Launch Crown Clash.bat']:
    shutil.copyfile(ROOT / name, STAGE / name)

# ---- assets (only runtime folders + i18n.js) ----
(STAGE / 'assets').mkdir()
shutil.copyfile(ROOT / 'assets' / 'i18n.js', STAGE / 'assets' / 'i18n.js')
shutil.copyfile(ROOT / 'assets' / 'manifest.webmanifest', STAGE / 'assets' / 'manifest.webmanifest')
for folder in ['arenas', 'cards', 'isometric', 'leagues', 'portraits', 'ui', 'units', 'fonts', 'vendor']:
    src = ROOT / 'assets' / folder
    dst = STAGE / 'assets' / folder
    shutil.copytree(src, dst)
    # drop any stray preview files
    for p in dst.glob('*_prev.jpg'): p.unlink()

# ---- node_modules ----
shutil.copytree(ROOT / 'node_modules', STAGE / 'node_modules')

# ---- bundled runtime ----
(STAGE / 'runtime').mkdir()
shutil.copyfile(NODE_EXE, STAGE / 'runtime' / 'node.exe')
license_txt = """Node.js runtime (node.exe)
This product includes Node.js (https://nodejs.org), licensed under the MIT License.

Copyright Node.js contributors. All rights reserved.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
"""
(STAGE / 'runtime' / 'LICENSE.txt').write_text(license_txt, encoding='utf-8')

# ---- icon & uninstaller ----
shutil.copyfile(INST / 'app.ico', STAGE / 'app.ico')
uninstall_bat = """@echo off
title Crown Clash - Uninstall
echo Uninstalling Crown Clash...
powershell -NoProfile -Command "$prog=[Environment]::GetFolderPath('Programs'); $desk=[Environment]::GetFolderPath('DesktopDirectory'); foreach($p in @((Join-Path $prog 'Crown Clash.lnk'),(Join-Path $prog 'Uninstall Crown Clash.lnk'),(Join-Path $desk 'Crown Clash.lnk'))){ if(Test-Path -LiteralPath $p){ Remove-Item -LiteralPath $p -Force -ErrorAction SilentlyContinue } }"
set "TARGET=%~dp0"
if "%TARGET:~-1%"=="\\" set "TARGET=%TARGET:~0,-1%"
echo Removing installed files...
start "" /min powershell -NoProfile -Command "Start-Sleep -Seconds 2; Get-Process node -ErrorAction SilentlyContinue | Where-Object { $_.Path -like '%TARGET%\\*' } | Stop-Process -Force -ErrorAction SilentlyContinue; Set-Location $env:TEMP; Remove-Item -LiteralPath '%TARGET%' -Recurse -Force -ErrorAction SilentlyContinue"
exit /b 0
"""
(STAGE / 'Uninstall Crown Clash.bat').write_text(uninstall_bat, encoding='utf-8', newline='\r\n')
# launcher bat -> CRLF UTF-8 (ASCII only content)
(STAGE / 'Launch Crown Clash.bat').write_bytes((STAGE / 'Launch Crown Clash.bat').read_bytes().replace(b'\r\n', b'\n').replace(b'\n', b'\r\n'))

# ---- zip payload ----
if ZIP.exists(): ZIP.unlink()
t0 = time.time()
count = 0
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED, compresslevel=9, allowZip64=True) as z:
    for dirpath, dirnames, filenames in os.walk(STAGE):
        rel_dir = os.path.relpath(dirpath, STAGE)
        if rel_dir != '.':
            z.writestr(rel_dir.replace('\\', '/') + '/', '')
            count += 1
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            arc = os.path.relpath(full, STAGE).replace('\\', '/')
            z.write(full, arc)
            count += 1
log('payload files:', count, 'zip MB:', round(ZIP.stat().st_size / 1048576, 2), 'time', round(time.time() - t0, 1))

# ---- compile installer ----
if OUT_EXE.exists(): OUT_EXE.unlink()
cmd = [
    CSC, '/nologo', '/target:winexe', '/optimize+',
    '/out:' + str(OUT_EXE),
    '/win32icon:' + str(INST / 'app.ico'),
    '/r:System.dll', '/r:System.Core.dll', '/r:System.Drawing.dll', '/r:System.Windows.Forms.dll',
    '/r:System.IO.Compression.dll', '/r:System.IO.Compression.FileSystem.dll',
    '/resource:' + str(ZIP) + ',payload.zip',
    '/resource:' + str(INST / 'game_logo.png') + ',game_logo.png',
    str(INST / 'Setup.cs'),
]
r = subprocess.run(cmd, capture_output=True, text=True)
log('csc exit:', r.returncode)
if r.stdout.strip(): log(r.stdout[:2000])
if r.stderr.strip(): log(r.stderr[:2000])
if r.returncode == 0 and OUT_EXE.exists():
    log('OUTPUT:', OUT_EXE, 'MB:', round(OUT_EXE.stat().st_size / 1048576, 2))
else:
    sys.exit(1)
