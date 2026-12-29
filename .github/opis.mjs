// Opis wydania: patchnotes wersji (EN, rozwijane PL) nad instrukcją instalacji. Użycie: node .github/opis.mjs v2026.12.28.3 obecny-opis.md
import fs from 'node:fs';
const v=process.argv[2].replace(/^v/,''),baza=fs.readFileSync(process.argv[3],'utf8').replace(/\r/g,'').split('\n---\n').pop().trim();
const cz=f=>{const s=fs.readFileSync(f,'utf8').split(/^## /m).slice(1).find(s=>s.split('\n')[0].trim()===v);return s?s.slice(s.indexOf('\n')).trim():''};
const pl=cz('PATCHNOTES.md'),en=cz('PATCHNOTES.en.md');
process.stdout.write((en?en+'\n\n':'')+(pl?`<details><summary><b>Polska wersja</b></summary>\n\n${pl}\n\n</details>\n\n`:'')+(pl||en?'---\n\n':'')+baza+'\n');
