'use strict';
// Compatibility for existing personal coloring pages and artwork backups.
const personalPages=new Map(),personalImages=new Map(),PERSONAL_LIMIT=500;
const PERSONAL_PNG=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function personalID(){return 'personal-'+Date.now().toString(36)+'-'+(globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2))}
function validPersonalPage(p){return p&&typeof p.id==='string'&&/^personal-[a-z0-9-]{8,90}$/i.test(p.id)&&typeof p.name==='string'&&p.name.trim().length>0&&typeof p.outline==='string'&&p.outline.length<=4000000&&PERSONAL_PNG.test(p.outline)}
function cleanPersonalPage(p){return {id:p.id,name:p.name.trim().slice(0,80),outline:p.outline,level:['Easy','Medium','Detailed'].includes(p.level)?p.level:'Medium',created:Number.isFinite(p.created)?p.created:Date.now()}}
function loadPicture(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('This image could not be opened. Try a JPG or PNG.'));i.src=src})}
async function decodePersonal(p){let img=await loadPicture(p.outline);if(img.naturalWidth!==720||img.naturalHeight!==720)throw Error('Invalid coloring page size.');return img}
function registerPersonal(p){
 const record=cleanPersonalPage(p);personalPages.set(record.id,record);
 let page=pageIndex.get(record.id);if(page){Object.assign(page,{name:record.name,level:record.level,outline:record.outline})}else{page={id:record.id,name:record.name,cat:'My pictures',bg:'#f0e8ff',level:record.level,personal:true,outline:record.outline};pages.push(page);pageIndex.set(page.id,page)}
 return page;
}
async function ensurePersonalImage(p){if(!p.personal)return;let image=personalImages.get(p.id);if(!image){image=await decodePersonal(p);if(personalImages.size>=8)personalImages.delete(personalImages.keys().next().value);personalImages.set(p.id,image)}}
const beforePersonalDraw=drawArt;
drawArt=function(canvas,id,hero=false){
 if(!personalPages.has(id))return beforePersonalDraw(canvas,id,hero);
 const im=personalImages.get(id);if(!im)throw Error('Personal coloring page not loaded.');
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height);
};
async function loadPersonalPages(db){
 let records=[];
 if(db){records=await new Promise(resolve=>{try{const r=db.transaction('personalPages').objectStore('personalPages').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve([])}catch(e){resolve([])}})}
 else{for(let i=0;i<localStorage.length;i++){let key=localStorage.key(i);if(key?.startsWith('sprout-personal-'))try{records.push(JSON.parse(localStorage.getItem(key)))}catch(e){}}}
 for(const p of records)if(validPersonalPage(p))registerPersonal(p);
}
async function persistPersonal(p,remove=false){
 const db=await dbPromise;
 if(db)await new Promise((resolve,reject)=>{let tx=db.transaction('personalPages','readwrite'),st=tx.objectStore('personalPages');if(remove)st.delete(p.id);else st.put(cleanPersonalPage(p));tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||Error('Could not save picture'));tx.onabort=()=>reject(tx.error||Error('Could not save picture'))});
 else if(remove)localStorage.removeItem('sprout-personal-'+p.id);else localStorage.setItem('sprout-personal-'+p.id,JSON.stringify(cleanPersonalPage(p)));
}
let personalManageId=null;
function openPersonalManager(p){personalManageId=p.id;$('personalName').value=p.name;$('personalStatus').textContent=copiesOf(p).length?'This picture has saved artwork. Remove those copies first if you want to remove the coloring page.':'';$('personalDelete').disabled=copiesOf(p).length>0;$('personalDialog').showModal()}
function initPersonalUI(){
 $('personalClose').onclick=()=>$('personalDialog').close();
 $('personalRename').onclick=async()=>{const p=personalPages.get(personalManageId);if(!p)return;const name=$('personalName').value.trim().slice(0,80);if(!name){$('personalStatus').textContent='Enter a picture name.';return}$('personalRename').disabled=true;try{const next={...p,name};await persistPersonal(next);registerPersonal(next);$('personalDialog').close();renderLibrary();notify('Picture renamed!')}catch(e){$('personalStatus').textContent='Could not save the name.'}finally{$('personalRename').disabled=false}};
 $('personalDelete').onclick=async()=>{const p=personalPages.get(personalManageId);if(!p||copiesOf(p).length||!confirm('Remove this personal coloring page?'))return;$('personalDelete').disabled=true;try{await persistPersonal(p,true);personalPages.delete(p.id);personalImages.delete(p.id);pageIndex.delete(p.id);thumbs.delete(p.id);const n=pages.findIndex(q=>q.id===p.id);if(n>=0)pages.splice(n,1);favorites.delete(p.id);try{localStorage.setItem('sprout-favorites',JSON.stringify([...favorites]))}catch(e){}$('personalDialog').close();renderLibrary();notify('Picture removed')}catch(e){$('personalStatus').textContent='Could not remove the picture.'}finally{$('personalDelete').disabled=false}};
}
