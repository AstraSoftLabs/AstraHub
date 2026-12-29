// Angielska wersja panelu: teksty w kodzie zostają po polsku, a serwer podmienia je na angielskie przy wysyłaniu plików.
// Podmieniane są tylko całe fragmenty tekstu ze słownika (en.json), nigdy nazwy w kodzie, wyrażenia regularne ani komentarze.
const przedRegex=/(^|[=(,:;!&|?{}\[+\-*%<>~^]|\b(?:return|typeof|case|in|of|delete|void|throw|new|else|do|await))\s*$/;
// Zwraca [początek, koniec] każdego napisu i każdej stałej części szablonu
export function napisy(k){
  const w=[],n=k.length;let i=0,dane=false; // napis po /*pl*/ to dane, nie tekst na ekran: zostaje bez zmian
  const dopisz=(a,b)=>{if(!dane)w.push([a,b])};
  const kod=wSzab=>{let gl=0;
    while(i<n){const c=k[i],d=k[i+1];
      if(c==='/'&&d==='/'){while(i<n&&k[i]!=='\n')i++;continue}
      if(c==='/'&&d==='*'){const pl=k.startsWith('/*pl*/',i);i=k.indexOf('*/',i)+2;if(pl&&!dane){dane=true;if(k[i]==='`'){i++;szablon()}else{const q=k[i++];while(k[i]!==q){if(k[i]==='\\')i++;i++}i++}dane=false}continue}
      if(c==="'"||c==='"'){const a=++i;while(k[i]!==c){if(k[i]==='\\')i++;i++}dopisz(a,i);i++;continue}
      if(c==='`'){i++;szablon();continue}
      if(c==='/'&&przedRegex.test(k.slice(Math.max(0,i-40),i))){i++;let kl=false;while(k[i]!=='/'||kl){if(k[i]==='\\')i++;else if(k[i]==='[')kl=true;else if(k[i]===']')kl=false;i++}i++;continue}
      if(c==='{')gl++;
      if(c==='}'){if(wSzab&&!gl){i++;return}gl--}
      i++}
  };
  const szablon=()=>{let a=i;
    while(i<n){if(k[i]==='\\'){i+=2;continue}
      if(k[i]==='`'){dopisz(a,i);i++;return}
      if(k[i]==='$'&&k[i+1]==='{'){dopisz(a,i);i+=2;kod(true);a=i;continue}
      i++}
  };
  kod(false);return w;
}
// Fragmenty między znacznikami i cudzysłowami, bez spacji na brzegach. Wartości, klasy i identyfikatory zostają.
const czesci=(t,f)=>t.replace(/[^<>"]+/g,(s,i)=>{if(t[i-1]==='"'&&/\b(?:value|class|id|for|name|data-(?!dym=)[\w-]+)="$/.test(t.slice(Math.max(0,i-40),i)))return s;if(/^ [a-z] $/.test(s))return f(s);const m=s.match(/^(\s*)([^]*?)(\s*)$/);return m[2]?m[1]+f(m[2])+m[3]:s});
// Napis porównywany w kodzie albo wskazujący element to klucz, nie tekst
const klucz=/(?:[=!]==?\s*|\$\(|\bset\(|\bcase\s+|startsWith\(|includes\()$/;
export function tlumaczKod(k,f){let o='',p=0;for(const [a,b] of napisy(k)){if(k[a-1]!=='`'&&klucz.test(k.slice(Math.max(0,a-14),a-1)))continue;o+=k.slice(p,a)+czesci(k.slice(a,b),f);p=b}return o+k.slice(p)}
export const tlumaczHtml=(h,f)=>h.split(/(<script\b[^>]*>[^]*?<\/script>|<style\b[^>]*>[^]*?<\/style>|<!--[^]*?-->)/).map(c=>{
  if(/^<(style|!--)/.test(c))return c;const m=c.match(/^(<script\b[^>]*>)([^]*)(<\/script>)$/);return m?m[1]+tlumaczKod(m[2],f)+m[3]:czesci(c,f)}).join('');

import fs from 'node:fs';
let en=null,enT=0;
const slownik=()=>{const f=new URL('./en.json',import.meta.url),t=fs.statSync(f).mtimeMs;if(t!==enT){en=JSON.parse(fs.readFileSync(f,'utf8'));enT=t}return en};
const ma=(o,k)=>o&&Object.hasOwn(o,k);
// Zwraca plik po angielsku; nazwa wybiera znaczenia słów, które w innych plikach są nazwami klas
export function poAngielsku(tresc,nazwa){const s=slownik(),f=x=>ma(s.plik[nazwa],x)?s.plik[nazwa][x]:ma(s.ui,x)?s.ui[x]:x.replace("content:'tu jesteś'","content:'you are here'");return nazwa==='html'?tlumaczHtml(tresc,f):tlumaczKod(tresc,f)}
// Słownik wpisów i komunikatów z serwera, używany w przeglądarce
export const daneEn=()=>{const {dane,wzory}=slownik();return {dane,wzory}};
export const czyEn=c=>/(?:^|;\s*)centrum-jezyk=en(?:;|$)/.test(c||'');
