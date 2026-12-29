# Buduje instalator Windows (.msi) samymi narzędziami systemu: msi.dll i makecab. Bez kompilowania kodu.
# Instalacja tylko dla bieżącego użytkownika, bez uprawnień administratora. Folder dane/ zostaje przy aktualizacji i odinstalowaniu.
import ctypes, shutil, subprocess, tempfile, uuid
from datetime import datetime
from pathlib import Path

NS = uuid.UUID('6f0f3f0e-6d0b-5c4e-9b57-2a1f5d0c7a11')
U = ctypes.c_uint
W = ctypes.c_wchar_p

def guid(s=None): return '{' + str(uuid.uuid5(NS, s) if s else uuid.uuid4()).upper() + '}'

def zbuduj(wy, tresc, binarne, ikona, nazwa='Astra Hub', baza='Centrum dowodzenia Star Citizen'):
    """tresc: {ścieżka: bajty}, binarne: {ścieżka: plik na dysku}; ścieżki z '/' względem folderu programu.
    baza: pierwsza nazwa programu. Zostaje w folderze instalacji i identyfikatorach, żeby aktualizacja zastąpiła starszą wersję i zachowała dane."""
    m = ctypes.WinDLL('msi')
    def ok(r, co):
        if r: raise RuntimeError(f'msi.dll: błąd {r} ({co})')
    teraz = datetime.now()
    wersja = f'{teraz.year % 100}.{teraz.month}.{teraz.day * 1440 + teraz.hour * 60 + teraz.minute}'
    produkt = guid()
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        pliki = []  # (klucz, ścieżka, plik)
        for i, sc in enumerate(sorted({**tresc, **binarne}), 1):
            p = tmp / f'F{i:03}'
            if sc in tresc: p.write_bytes(tresc[sc])
            else: shutil.copyfile(binarne[sc], p)
            pliki.append((p.name, sc, p))
        ddf = tmp / 'p.ddf'
        ddf.write_text('\n'.join(['.OPTION EXPLICIT', '.Set CabinetNameTemplate=p.cab', f'.Set DiskDirectoryTemplate="{tmp}"', '.Set MaxDiskSize=0',
            '.Set Cabinet=on', '.Set Compress=on', '.Set CompressionType=LZX', '.Set CompressionMemory=21', '.Set RptFileName=nul', '.Set InfFileName=nul',
            *(f'"{p}" {k}' for k, _, p in pliki)]), encoding='mbcs')
        subprocess.run(['makecab', '/F', str(ddf)], check=True, stdout=subprocess.DEVNULL, creationflags=subprocess.IDLE_PRIORITY_CLASS)  # pakowanie trwa kilka minut, nie może zabierać mocy grze
        wy.unlink(missing_ok=True)
        db = U()
        ok(m.MsiOpenDatabaseW(W(str(wy)), ctypes.c_void_p(3), ctypes.byref(db)), 'nowa baza')
        def sql(q, *wart):
            v, r = U(), U(0)
            ok(m.MsiDatabaseOpenViewW(db, W(q), ctypes.byref(v)), q)
            if wart:
                r = U(m.MsiCreateRecord(len(wart)))
                for i, x in enumerate(wart, 1):
                    if x is None: continue
                    if isinstance(x, int): e = m.MsiRecordSetInteger(r, i, x)
                    elif isinstance(x, Path): e = m.MsiRecordSetStreamW(r, i, W(str(x)))
                    else: assert x.isascii(), x; e = m.MsiRecordSetStringW(r, i, W(x))
                    ok(e, x)
            ok(m.MsiViewExecute(v, r), q); m.MsiViewClose(v); m.MsiCloseHandle(v)
            if wart: m.MsiCloseHandle(r)
        def tabela(n, kol, klucz, wiersze):
            sql(f'CREATE TABLE `{n}` (' + ', '.join(f'`{a}` {b}' for a, b in kol) + ' PRIMARY KEY ' + ', '.join(f'`{k}`' for k in klucz) + ')')
            for w in wiersze: sql(f'INSERT INTO `{n}` (' + ', '.join(f'`{a}`' for a, _ in kol) + ') VALUES (' + ', '.join('?' * len(kol)) + ')', *w)
        k72, s255, i2, i4 = 'CHAR(72) NOT NULL', 'CHAR(255)', 'SHORT', 'LONG'
        tabela('Property', [('Property', k72), ('Value', 'LONGCHAR NOT NULL')], ['Property'], [
            ('ProductCode', produkt), ('UpgradeCode', guid('produkt ' + baza)), ('ProductVersion', wersja), ('ProductName', nazwa),
            ('Manufacturer', 'AstraSoft (projekt fanowski)'), ('ProductLanguage', '1033'), ('ARPPRODUCTICON', 'astra-hub.ico'), ('ARPNOMODIFY', '1'),
            ('ARPURLINFOABOUT', 'https://github.com/AstraSoftLabs/AstraHub'), ('SecureCustomProperties', 'POPRZEDNIA'),
            ('REINSTALLMODE', 'amus')])  # amus: bez tego przy aktualizacji Windows pomija programy, gdy na dysku jest ta sama lub nowsza wersja, a potem stary plik znika
        tabela('Directory', [('Directory', k72), ('Directory_Parent', 'CHAR(72)'), ('DefaultDir', 'CHAR(255) NOT NULL')], ['Directory'], [
            ('TARGETDIR', None, 'SourceDir'), ('LocalAppDataFolder', 'TARGETDIR', '.'), ('PROGRAMY', 'LocalAppDataFolder', 'Programs'),
            ('INSTALLDIR', 'PROGRAMY', 'CENTRU~1|' + baza), ('KOD', 'INSTALLDIR', 'CENTRU~1|centrum-lokalne'),
            ('OKNO', 'INSTALLDIR', 'okno'), ('JEZYKI', 'OKNO', 'locales'), ('ZASOBY', 'OKNO', 'RESOUR~1|resources'), ('APKA', 'ZASOBY', 'app'),
            ('DesktopFolder', 'TARGETDIR', '.'), ('ProgramMenuFolder', 'TARGETDIR', '.'), ('System64Folder', 'TARGETDIR', '.')])
        kat = {'': 'INSTALLDIR', 'centrum-lokalne': 'KOD', 'okno': 'OKNO', 'okno/locales': 'JEZYKI', 'okno/resources': 'ZASOBY', 'okno/resources/app': 'APKA'}
        gdzie = lambda sc: kat[sc.rpartition('/')[0]]
        tabela('Component', [('Component', k72), ('ComponentId', 'CHAR(38)'), ('Directory_', k72), ('Attributes', i2 + ' NOT NULL'), ('Condition', s255), ('KeyPath', 'CHAR(72)')], ['Component'],
            [('C' + k, guid(baza + '/' + sc), gdzie(sc), 256, None, k) for k, sc, _ in pliki])
        tabela('Feature', [('Feature', 'CHAR(38) NOT NULL'), ('Feature_Parent', 'CHAR(38)'), ('Title', 'CHAR(64)'), ('Description', s255), ('Display', i2), ('Level', i2 + ' NOT NULL'), ('Directory_', 'CHAR(72)'), ('Attributes', i2 + ' NOT NULL')], ['Feature'],
            [('Panel', None, nazwa, None, 1, 1, 'INSTALLDIR', 0)])
        tabela('FeatureComponents', [('Feature_', 'CHAR(38) NOT NULL'), ('Component_', k72)], ['Feature_', 'Component_'], [('Panel', 'C' + k) for k, _, _ in pliki])
        def wers(p):
            b, j, n, l = ctypes.create_unicode_buffer(64), ctypes.create_unicode_buffer(64), U(64), U(64)
            return (b.value, j.value or None) if m.MsiGetFileVersionW(W(str(p)), b, ctypes.byref(n), j, ctypes.byref(l)) == 0 else (None, None)
        def krotka(k, sc):
            n = sc.rpartition('/')[2]; return f'{k}.{n.rpartition(".")[2][:3].upper()}|{n}'
        tabela('File', [('File', k72), ('Component_', k72), ('FileName', 'CHAR(255) NOT NULL'), ('FileSize', i4 + ' NOT NULL'), ('Version', 'CHAR(72)'), ('Language', 'CHAR(20)'), ('Attributes', i2), ('Sequence', i4 + ' NOT NULL')], ['File'],
            [(k, 'C' + k, krotka(k, sc), p.stat().st_size, *wers(p), 512, i) for i, (k, sc, p) in enumerate(pliki, 1)])
        tabela('Media', [('DiskId', i2 + ' NOT NULL'), ('LastSequence', i4 + ' NOT NULL'), ('DiskPrompt', 'CHAR(64)'), ('Cabinet', s255), ('VolumeLabel', 'CHAR(32)'), ('Source', 'CHAR(72)')], ['DiskId'], [(1, len(pliki), None, '#p.cab', None, None)])
        tabela('Icon', [('Name', k72), ('Data', 'OBJECT NOT NULL')], ['Name'], [('astra-hub.ico', Path(ikona))])
        start = next(k for k, sc, _ in pliki if sc == 'okno/Astra Hub.exe')
        kol = [('Shortcut', k72), ('Directory_', k72), ('Name', 'CHAR(128) NOT NULL'), ('Component_', k72), ('Target', k72), ('Arguments', s255), ('Description', s255), ('Hotkey', i2), ('Icon_', 'CHAR(72)'), ('IconIndex', i2), ('ShowCmd', i2), ('WkDir', 'CHAR(72)')]
        tabela('Shortcut', kol, ['Shortcut'], [(s, d, 'ASTRAHUB|' + nazwa, 'C' + start, f'[#{start}]', None, 'Panel handlu do Star Citizen', None, 'astra-hub.ico', 0, 1, 'OKNO') for s, d in (('Pulpit', 'DesktopFolder'), ('Menu', 'ProgramMenuFolder'))])
        tabela('Upgrade', [('UpgradeCode', 'CHAR(38) NOT NULL'), ('VersionMin', 'CHAR(20)'), ('VersionMax', 'CHAR(20)'), ('Language', s255), ('Attributes', i4 + ' NOT NULL'), ('Remove', s255), ('ActionProperty', k72)], ['UpgradeCode', 'VersionMin', 'VersionMax', 'Language', 'Attributes'],
            [(guid('produkt ' + baza), '0.0.0', None, None, 256, None, 'POPRZEDNIA')])
        # Zatrzymaj zamyka tylko programy uruchomione z folderu tej instalacji; Start otwiera panel po instalacji (nie w trybie cichym).
        tabela('CustomAction', [('Action', k72), ('Type', i2 + ' NOT NULL'), ('Source', 'CHAR(72)'), ('Target', s255)], ['Action'], [
            ('Zatrzymaj', 34 + 64, 'System64Folder', '"[System64Folder]WindowsPowerShell\\v1.0\\powershell.exe" -NoProfile -Command "Get-Process | Where-Object Path -like \'[INSTALLDIR]*\' | Stop-Process -Force -ErrorAction SilentlyContinue"'),
            ('Start', 34 + 192, 'OKNO', '"[OKNO]Astra Hub.exe"')])
        kosz = [('CostInitialize', None, 800), ('FileCost', None, 900), ('CostFinalize', None, 1000)]
        sek = lambda n, w: tabela(n, [('Action', k72), ('Condition', s255), ('Sequence', i2)], ['Action'], w)
        sek('InstallExecuteSequence', [('FindRelatedProducts', None, 25), *kosz, ('Zatrzymaj', 'Installed OR POPRZEDNIA', 1390), ('InstallValidate', None, 1400), ('RemoveExistingProducts', None, 1450), ('InstallInitialize', None, 1500),
            ('ProcessComponents', None, 1600), ('UnpublishFeatures', None, 1800), ('RemoveShortcuts', None, 3200), ('RemoveFiles', None, 3500), ('RemoveFolders', None, 3600), ('CreateFolders', None, 3700),
            ('InstallFiles', None, 4000), ('CreateShortcuts', None, 4500), ('RegisterUser', None, 6000), ('RegisterProduct', None, 6100), ('PublishFeatures', None, 6300), ('PublishProduct', None, 6400),
            ('InstallFinalize', None, 6600), ('Start', 'UILevel > 2 AND NOT REMOVE', 6700)])
        sek('InstallUISequence', [('FindRelatedProducts', None, 25), *kosz, ('ExecuteAction', None, 1300)])
        sek('AdminExecuteSequence', [*kosz, ('InstallValidate', None, 1400), ('InstallInitialize', None, 1500), ('InstallAdminPackage', None, 3900), ('InstallFiles', None, 4000), ('InstallFinalize', None, 6600)])
        sql('INSERT INTO `_Streams` (`Name`, `Data`) VALUES (?, ?)', 'p.cab', tmp / 'p.cab')
        si = U(); ok(m.MsiGetSummaryInformationW(db, None, 20, ctypes.byref(si)), 'opis')
        for pid, x in ((2, 'Installation Database'), (3, nazwa), (4, 'AstraSoft'), (7, 'x64;1033'), (9, guid()), (18, 'zrob-paczke.py')):
            ok(m.MsiSummaryInfoSetPropertyW(si, pid, 30, 0, None, W(x)), pid)
        for pid, x in ((14, 500), (15, 10), (19, 2)): ok(m.MsiSummaryInfoSetPropertyW(si, pid, 3, x, None, None), pid)  # 15: 2 = spakowane, 8 = bez uprawnień administratora
        ok(m.MsiSummaryInfoPersist(si), 'opis'); m.MsiCloseHandle(si)
        ok(m.MsiDatabaseCommit(db), 'zapis'); m.MsiCloseHandle(db)
    return wersja
