'use strict';
const pngPattern=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
let backupBusy=false;
function validBackupItem(a){
 return a&&typeof a==='object'&&typeof a.id==='string'&&a.id.length<=200&&typeof a.paint==='string'&&a.paint.length<=16000000&&pngPattern.test(a.paint)&&typeof a.preview==='string'&&a.preview.length<=16000000&&pngPattern.test(a.preview);
}
function checkBackup(payload){if(!payload||payload.format!=='color-sprout-backup'||payload.version!==1||!Array.isArray(payload.artworks)||payload.artworks.length>5000)throw Error('This is not a Color Sprout backup.');if(payload.personalPages!==undefined&&(!Array.isArray(payload.personalPages)||payload.personalPages.length>PERSONAL_LIMIT))throw Error('Invalid personal coloring pages in this backup.')}
async function preparePersonalBackup(payload){
 checkBackup(payload);const records=[],remap=new Map(),seen=new Set(),used=new Set(pageIndex.keys());let invalid=0;
 for(const item of payload.personalPages||[]){
  if(!item||typeof item.id!=='string'||seen.has(item.id)){invalid++;continue}seen.add(item.id);
  if(!validPersonalPage(item)){remap.set(item.id,null);invalid++;continue}
  const p=cleanPersonalPage(item),old=personalPages.get(p.id);
  if(old&&old.outline===p.outline){remap.set(item.id,p.id);continue}
  if(personalPages.size+records.length>=PERSONAL_LIMIT){remap.set(item.id,null);invalid++;continue}
  try{await decodePersonal(p)}catch(e){remap.set(item.id,null);invalid++;continue}
  if(used.has(p.id))do{p.id=personalID()}while(used.has(p.id));used.add(p.id);records.push(p);remap.set(item.id,p.id);
 }
 return {records,remap,invalid};
}
function prepareBackupImport(payload,personal={records:[],remap:new Map(),invalid:0}){
 checkBackup(payload);const known=new Map(pageIndex),incoming=[],used=new Set(artworks.keys());let skipped=0,invalid=personal.invalid;
 for(const p of personal.records)known.set(p.id,p);
 const mapped=id=>personal.remap.has(id)?personal.remap.get(id):id;
 for(const a of payload.artworks){if(!validBackupItem(a)){invalid++;continue}const p=known.get(mapped(a.pageId||a.id)),old=artworks.get(a.id);if(!p){invalid++;continue}
  if(old&&old.paint===a.paint&&(old.pageId||old.id)===p.id&&(old.outlineRev||0)===(a.outlineRev||0)&&normalizePaper(old.paperColor)===normalizePaper(a.paperColor)&&cleanMeta(old.title,80)===cleanMeta(a.title,80)&&cleanMeta(old.album,50)===cleanMeta(a.album,50)){skipped++;continue}
  let id=a.id;if(used.has(id))do{id=newId(p)}while(used.has(id));used.add(id);incoming.push({id,pageId:p.id,outlineRev:a.outlineRev===ART_OUTLINE_REV?ART_OUTLINE_REV:0,paint:a.paint,preview:a.preview,paperColor:normalizePaper(a.paperColor),title:cleanMeta(a.title,80),album:cleanMeta(a.album,50),updated:Number.isFinite(a.updated)?a.updated:Date.now()});
 }
 const favs=Array.isArray(payload.favorites)?payload.favorites.map(mapped).filter(id=>known.has(id)):[];
 return {incoming,records:personal.records,favs,skipped,invalid};
}
function backupWorking(value){backupBusy=value;for(const id of ['exportArt','importArt','closeBackup'])$(id).disabled=value}
$('backupOpen').onclick=()=>{$('backupStatus').textContent='';$('backupDialog').showModal()};
$('closeBackup').onclick=()=>$('backupDialog').close();
$('backupDialog').addEventListener('cancel',e=>{if(backupBusy)e.preventDefault()});
$('exportArt').onclick=async()=>{
 backupWorking(true);try{await libraryReady;if(pointer!==null)finish();await saveCurrent();let payload={format:'color-sprout-backup',version:1,createdAt:new Date().toISOString(),artworks:[...artworks.values()],favorites:[...favorites],personalPages:[...personalPages.values()]};
 const file=new File([JSON.stringify(payload)],'color-sprout-backup-'+new Date().toISOString().slice(0,10)+'.json',{type:'application/json'});
 const url=URL.createObjectURL(file);const a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 $('backupStatus').textContent='Backup prepared with '+payload.artworks.length+' artwork'+(payload.artworks.length===1?'':'s')+'. Check Downloads or Files.';
 }catch(e){$('backupStatus').textContent='Could not export artwork: '+e.message}finally{backupWorking(false)}
};
$('importArt').onclick=()=>$('backupFile').click();
$('backupFile').onchange=async e=>{
 let file=e.target.files?.[0];e.target.value='';if(!file)return;backupWorking(true);$('backupStatus').textContent='Reading backup…';
 try{await libraryReady;if(file.size>250*1024*1024)throw Error('Backup is too large for this device.');const payload=JSON.parse(await file.text());const personal=await preparePersonalBackup(payload);const data=prepareBackupImport(payload,personal);const db=await dbPromise;
 if(db){await new Promise((resolve,reject)=>{const tx=db.transaction(['art','personalPages'],'readwrite');const store=tx.objectStore('art'),ps=tx.objectStore('personalPages');for(const p of data.records)ps.add(p);for(const a of data.incoming)store.add(a);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||Error('Could not import artwork'));tx.onabort=()=>reject(tx.error||Error('Import cancelled'))})}
 else{let stored=[];try{for(const p of data.records){const key='sprout-personal-'+p.id;localStorage.setItem(key,JSON.stringify(p));stored.push(key)}for(const a of data.incoming){const key='sprout-art-'+a.id;localStorage.setItem(key,JSON.stringify(a));stored.push(key)}}catch(e){for(let key of stored)localStorage.removeItem(key);throw Error('Not enough device storage. Nothing was overwritten.')}}for(const p of data.records)registerPersonal(p);for(const a of data.incoming)artworks.set(a.id,a);for(const id of data.favs)favorites.add(id);try{localStorage.setItem('sprout-favorites',JSON.stringify([...favorites]))}catch(_){}
 renderLibrary();$('backupStatus').textContent='Imported '+data.incoming.length+' artwork'+(data.incoming.length===1?'':'s')+' and '+data.records.length+' personal coloring page'+(data.records.length===1?'':'s')+'. '+data.skipped+' already present; '+data.invalid+' invalid entries skipped. Existing artwork was kept.';
 }catch(e){$('backupStatus').textContent='Import could not finish: '+e.message}finally{backupWorking(false)}
};
let updatePending=false,hadController=Boolean(navigator.serviceWorker?.controller),updateRegistration=null;
function maybeReloadForUpdate(){if(updatePending&&!page&&!backupBusy&&!document.querySelector('dialog[open]')){updatePending=false;location.reload()}}
if('serviceWorker'in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController){updatePending=true;maybeReloadForUpdate()}hadController=true});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{updateRegistration=r;r.update().catch(()=>{})}).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')updateRegistration?.update().catch(()=>{})});
 setInterval(()=>{if(document.visibilityState==='visible'){updateRegistration?.update().catch(()=>{});maybeReloadForUpdate()}},60000);
 for(const id of ['home','books','art','back','closeBackup'])$(id)?.addEventListener('click',()=>setTimeout(maybeReloadForUpdate,500));
}
