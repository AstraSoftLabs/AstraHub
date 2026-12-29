# Buduje instalator Astra-Hub.msi wyłącznie z plików repozytorium i oficjalnego wydania Electrona. Działa na Windows z Pythonem 3.10+, bez dodatkowych pakietów.
# Użycie: python budowa/zrob-msi.py Astra-Hub.msi
# Electron: electron-v<wersja>-win32-x64.zip z github.com/electron/electron, sprawdzany sumą SHA-256 z electron.json (ta sama co w SHASUMS256.txt wydania).
# Program jest niezmieniony, dostaje tylko nazwę „Astra Hub.exe”. Nowa wersja Electrona = zmiana electron.json.
# ELECTRON_ZIP=ścieżka używa pobranego wcześniej pliku. PROBA=1 robi osobną wersję do testów: inna nazwa i port 8790.
import hashlib, json, os, sys, tempfile, urllib.request, zipfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from msi import zbuduj
sys.stdout.reconfigure(encoding='utf-8')
B = Path(__file__).resolve().parent
R = B.parent
K = 'centrum-lokalne/'
proba = os.environ.get('PROBA')

el = json.loads((B / 'electron.json').read_text(encoding='utf-8'))
main = (B / 'okno-app/main.cjs').read_bytes()
# „okno” w wersja.json mówi hubowi, czy wystarczy ZIP, czy trzeba instalatora, więc musi zgadzać się z tym, co tu pakujemy
okno = el['wersja'] + '-' + hashlib.sha256(main.replace(b'\r\n', b'\n')).hexdigest()[:8]
wersja = json.loads((R / K / 'wersja.json').read_text(encoding='utf-8'))
assert wersja['okno'] == okno, f"wersja.json ma okno {wersja['okno']}, a budowa daje {okno}"

tresc = {n: (R / n).read_bytes() for n in ('centrum-dowodzenia.html', 'panel-narzedzi.html', 'INSTRUKCJA.txt', 'INSTRUCTIONS.txt', 'LICENSE.txt') if (R / n).exists()}
for p in sorted((R / K).iterdir()):
    assert p.is_file(), f'Niespodziewany folder: {p.name}'  # np. dane/ nigdy nie może wejść do instalatora
    if p.suffix != '.cmd': tresc[K + p.name] = p.read_bytes()  # .cmd jest tylko dla ZIP-a, instalator uruchamia okno aplikacji
if proba:
    for f in ('serwer.mjs', 'okno.cjs'):
        assert tresc[K + f].count(b'CENTRUM_PORT||8787') == 1, f
        tresc[K + f] = tresc[K + f].replace(b'CENTRUM_PORT||8787', b'CENTRUM_PORT||8790')
tresc['okno/resources/app/main.cjs'] = main
tresc['okno/resources/app/package.json'] = (B / 'okno-app/package.json').read_bytes()

with tempfile.TemporaryDirectory() as tmp:
    tmp = Path(tmp)
    z = os.environ.get('ELECTRON_ZIP')
    if not z:
        z = tmp / 'electron.zip'
        adres = f"https://github.com/electron/electron/releases/download/v{el['wersja']}/electron-v{el['wersja']}-win32-x64.zip"
        print('Pobieram', adres, flush=True)
        urllib.request.urlretrieve(adres, z)
    with open(z, 'rb') as f: suma = hashlib.file_digest(f, 'sha256').hexdigest() if hasattr(hashlib, 'file_digest') else hashlib.sha256(f.read()).hexdigest()
    assert suma == el['sha256'], f'Zła suma Electrona: {suma}'
    binarne = {}
    with zipfile.ZipFile(z) as a:
        for n in a.namelist():
            if n.endswith('/') or n == 'resources/default_app.asar' or n.startswith('locales/') and n not in ('locales/en-GB.pak', 'locales/en-US.pak', 'locales/pl.pak'): continue
            binarne['okno/' + ('Astra Hub.exe' if n == 'electron.exe' else n)] = Path(a.extract(n, tmp / 'electron'))
    wy = Path(sys.argv[1]).resolve()
    print('Pakuję', len(tresc) + len(binarne), 'plików, to trwa kilka minut', flush=True)
    w = zbuduj(wy, tresc, binarne, R / K / 'astra-hub.ico', *(['Astra Hub TEST'] * 2 if proba else []))
print(wy.name, wy.stat().st_size // 1024 // 1024, 'MB, wersja', wersja['w'], 'instalator', w, 'Electron', el['wersja'])
print('sha256', hashlib.sha256(wy.read_bytes()).hexdigest())
