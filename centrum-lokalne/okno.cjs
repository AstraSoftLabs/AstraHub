// Okno aplikacji (Electron). Uruchamia serwer panelu (serwer.mjs) w tle, pokazuje panel we własnym oknie i zamyka serwer razem z oknem.
// Electron leży w ../okno; tam resources/app/main.cjs tylko wczytuje ten plik.
const {app,BrowserWindow,Menu,shell,screen,session}=require('electron');
const {fork}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');

const PORT=+process.env.CENTRUM_PORT||8787,URL0=`http://127.0.0.1:${PORT}/`,DANE=process.env.CENTRUM_DANE||path.join(__dirname,'dane'),PROFIL=path.join(DANE,'okno'),F_OKNO=path.join(PROFIL,'okno.json');
const IKONA=path.join(__dirname,'astra-hub.ico'),ID='AstraSoft.AstraHub'+(PORT===8787?'':'.'+PORT),czekaj=t=>new Promise(r=>setTimeout(r,t));
// ustawienia z przeglądarki przenosimy raz: gdy panel był już używany, a okno rusza pierwszy raz
const pierwszy=!fs.existsSync(F_OKNO),przenies=pierwszy&&fs.existsSync(path.join(DANE,'dziennik.json'));
fs.mkdirSync(PROFIL,{recursive:true});
app.setPath('userData',PROFIL);app.setPath('sessionData',PROFIL);app.setAppUserModelId(ID);
app.commandLine.appendSwitch('disk-cache-size',String(60*1024*1024));
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');

let okno=null,serwer=null,koniec=false,log='',padl=0,en=false;
const T=(pl,an)=>en?an:pl;
const ekran=(tyt,opis='')=>okno?.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(`<!doctype html><meta charset="utf-8"><title>Astra Hub</title><style>body{margin:0;height:100vh;display:grid;place-content:center;justify-items:center;background:#070c1c;color:#dfe8ff;font:18px "Segoe UI",sans-serif;text-align:center}h1{font-size:24px;margin:0 0 10px}pre{max-width:80vw;white-space:pre-wrap;color:#9fb0d8;font:14px Consolas,monospace}</style><h1>${tyt}</h1><pre>${opis.replace(/[&<]/g,z=>z==='&'?'&amp;':'&lt;')}</pre>`)).catch(()=>{});
const api=(s,ms=2000)=>fetch(URL0+s,{signal:AbortSignal.timeout(ms)}).then(r=>r.ok?r.json():null).catch(()=>null);

// Serwer działa na Node.js wbudowanym w Electrona. Gdy okno zniknie, serwer kończy się sam (zdarzenie disconnect).
function start(){
  log='';
  const p=serwer=fork(path.join(__dirname,'serwer.mjs'),[],{execPath:process.execPath,env:{...process.env,ELECTRON_RUN_AS_NODE:'1',CENTRUM_CICHO:'1'},stdio:['ignore','pipe','pipe','ipc'],windowsHide:true});
  p.on('message',m=>{if(m?.akt)odNowa()}); // pliki są już podmienione
  for(const s of [p.stdout,p.stderr])s.on('data',d=>{log=(log+d).slice(-4000)});
  p.once('exit',async()=>{
    if(serwer!==p)return;serwer=null;if(koniec||nieudana())return;
    await czekaj(3000);if(koniec||serwer)return;
    if(await api('api/live')){if(okno)okno.loadURL(URL0).catch(()=>{});return} // panel uruchomiono osobno: pokazujemy tamten
    if(Date.now()-padl>6e4){padl=Date.now();uruchom()}else ekran(T('Panel się nie uruchomił','The panel did not start'),log.trim());
  });
  return p;
}
async function gotowy(p){for(let i=0;i<160&&serwer===p;i++){if(log.includes(URL0)&&await api('api/live'))return true;await czekaj(250)}return false}
// ---------- aktualizacja: nowa wersja jest dobra dopiero wtedy, gdy panel się wyświetli; inaczej main.cjs przywraca poprzednią
const F_AKT=path.join(DANE,'aktualizacja','stan.json'),akt=()=>{try{const s=JSON.parse(fs.readFileSync(F_AKT,'utf8'));return s.st==='nowa'?s:null}catch{return null}},zapAkt=s=>{try{fs.writeFileSync(F_AKT,JSON.stringify(s))}catch{}};
async function odNowa(){if(koniec)return;koniec=true;zapamietaj();await zatrzymaj();app.relaunch();app.exit(0)}
function nieudana(){const s=akt();if(!s)return false;zapAkt({...s,zle:true});odNowa();return true}
async function potwierdz(){
  if(!akt())return;
  for(let i=0;i<60;i++){if(koniec||!okno)return;if(await okno.webContents.executeJavaScript('!!(document.body.dataset.tab&&window.centrumLokal?.H)').catch(()=>false)){const s=akt();if(s)zapAkt({...s,st:'ok'});return}await czekaj(500)}
  nieudana();
}
async function uruchom(){
  const p=start();if(!await gotowy(p))return false;
  if(okno)await okno.loadURL(URL0).catch(()=>{});return true;
}
async function zatrzymaj(){const p=serwer;serwer=null;if(!p)return;const k=new Promise(r=>p.once('exit',r));if(p.connected)p.disconnect();await Promise.race([k,czekaj(3000).then(()=>p.kill())])}

// Raz otwieramy w przeglądarce stronę, która odda zapisane tam ustawienia panelu (język, dźwięki, filtry).
async function przeniesUstawienia(){
  if(!process.env.CENTRUM_UKRYTE)await shell.openExternal(URL0+'przenies');
  for(let i=0;i<40;i++){
    const u=await api('api/ustawienia');
    if(u?.dane){
      if(u.en)await session.defaultSession.cookies.set({url:URL0,name:'centrum-jezyk',value:'en',path:'/',sameSite:'strict',expirationDate:Date.now()/1000+31536000});
      await okno.loadURL(URL0);
      await okno.webContents.executeJavaScript(`for(const [k,v] of Object.entries(${JSON.stringify(u.dane)}))localStorage.setItem(k,v)`);
      await okno.loadURL(URL0);return true;
    }
    await czekaj(300);
  }
  return false;
}

function rozmiar(){
  let z=null;try{z=JSON.parse(fs.readFileSync(F_OKNO,'utf8'))}catch{}
  const widac=z&&screen.getAllDisplays().some(({workArea:a})=>z.x<a.x+a.width-100&&z.x+z.width>a.x+100&&z.y>=a.y-20&&z.y<a.y+a.height-60);
  const a=screen.getPrimaryDisplay().workAreaSize;
  return widac?z:{width:Math.min(1600,a.width),height:Math.min(1000,a.height),max:!z&&a.width<=1920};
}
function zapamietaj(){if(okno&&!okno.isMinimized()&&!okno.isFullScreen())try{fs.writeFileSync(F_OKNO,JSON.stringify({...okno.getNormalBounds(),max:okno.isMaximized()}))}catch{}}

function zrobOkno(){
  const {max,...r}=rozmiar();
  okno=new BrowserWindow({...r,minWidth:420,minHeight:480,show:false,backgroundColor:'#070c1c',icon:IKONA,title:'Astra Hub',autoHideMenuBar:true,
    webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:false,autoplayPolicy:'no-user-gesture-required',spellcheck:false}});
  okno.setAppDetails({appId:ID,appIconPath:IKONA,appIconIndex:0,relaunchCommand:`"${process.execPath}"`,relaunchDisplayName:'Astra Hub'}); // ikona i nazwa po przypięciu do paska zadań
  okno.once('ready-to-show',()=>{if(process.env.CENTRUM_UKRYTE)return;if(max)okno.maximize();okno.show()});
  let t=0;for(const z of ['resize','move','maximize','unmaximize'])okno.on(z,()=>{clearTimeout(t);t=setTimeout(zapamietaj,500)});
  okno.on('close',()=>{clearTimeout(t);zapamietaj()});okno.on('closed',()=>{okno=null});
  const w=okno.webContents,nasz=u=>{try{return new URL(u).origin===new URL(URL0).origin}catch{return false}},www=u=>{if(/^https?:\/\//.test(u))process.env.CENTRUM_UKRYTE?console.log('www',u):shell.openExternal(u)};
  // linki do innych stron otwiera zwykła przeglądarka, w oknie jest tylko panel
  w.setWindowOpenHandler(({url})=>{www(url);return {action:'deny'}});
  w.on('will-navigate',e=>{if(!nasz(e.url)){e.preventDefault();www(e.url)}});
  w.on('before-input-event',(e,i)=>{
    if(i.type!=='keyDown')return;const c=i.control&&!i.alt,zoom=z=>w.setZoomLevel(Math.max(-4,Math.min(5,z)));
    if(i.key==='F5'||c&&i.key.toLowerCase()==='r')w.reload();
    else if(i.key==='F11')okno.setFullScreen(!okno.isFullScreen());
    else if(c&&(i.key==='+'||i.key==='='))zoom(w.getZoomLevel()+.5);
    else if(c&&i.key==='-')zoom(w.getZoomLevel()-.5);
    else if(c&&i.key==='0')zoom(0);
    else return;e.preventDefault();
  });
  w.on('zoom-changed',(e,k)=>w.setZoomLevel(Math.max(-4,Math.min(5,w.getZoomLevel()+(k==='in'?.5:-.5)))));
  w.on('context-menu',(e,p)=>{
    const m=[p.isEditable&&{role:'cut',label:T('Wytnij','Cut'),enabled:p.editFlags.canCut},(p.isEditable||p.selectionText)&&{role:'copy',label:T('Kopiuj','Copy'),enabled:p.editFlags.canCopy},p.isEditable&&{role:'paste',label:T('Wklej','Paste'),enabled:p.editFlags.canPaste}].filter(Boolean);
    if(m.length)Menu.buildFromTemplate(m).popup({window:okno});
  });
  w.on('did-finish-load',jezyk);
}
async function jezyk(){try{en=(await session.defaultSession.cookies.get({url:URL0,name:'centrum-jezyk'})).some(c=>c.value==='en')}catch{}}

if(!app.requestSingleInstanceLock())app.quit();
else{
  // drugie kliknięcie ikony: pokaż okno, a po aktualizacji plików uruchom serwer od nowa
  app.on('second-instance',async()=>{
    if(!okno)return;if(okno.isMinimized())okno.restore();okno.show();okno.focus();
    if((await api('api/live'))?.stara){await zatrzymaj();await uruchom()}
  });
  app.whenReady().then(async()=>{
    Menu.setApplicationMenu(null);await jezyk();
    session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(p==='clipboard-sanitized-write'));
    zrobOkno();ekran(T('Uruchamiam Astra Hub…','Starting Astra Hub…'));
    const p=start();if(!await gotowy(p)){if(!koniec)nieudana();return}
    if(przenies&&await przeniesUstawienia())return;
    await okno?.loadURL(URL0).catch(()=>{});potwierdz();
  });
  app.on('window-all-closed',()=>app.quit());
  app.on('before-quit',e=>{if(koniec)return;koniec=true;if(serwer){e.preventDefault();zatrzymaj().then(()=>app.quit())}});
}
