'use strict';
const $=id=>document.getElementById(id), paint=$('paint'), outline=$('outline'), ctx=paint.getContext('2d',{willReadFrequently:true}), ox=outline.getContext('2d',{willReadFrequently:true}), W=720;
const markerLayer=$('markerLayer'),markerCtx=markerLayer.getContext('2d');let markerActive=false,markerClip=false;const MARKER_ALPHA=.58,WATERCOLOR_ALPHA=.33;let strokeLayerAlpha=MARKER_ALPHA;const usesLayer=()=>tool==="marker"||tool==="watercolor";
const palette=['#f34d65','#ff86ae','#e844a0','#a246c9','#7756d9','#4e7bea','#3db5e6','#2ab8ae','#55ba64','#a6d84d','#ffe15c','#ffb746','#f58142','#a86b49','#714d40','#a6a7b1','#454459','#14131e','#ffffff'];
const palettes={classic:palette,pastel:['#ffb9cf','#f8d3e2','#ffc8b1','#ffde9d','#fff1b0','#d3ebae','#a9e3c8','#a2e7ef','#b2d9f9','#bfcafa','#d9c6ff','#eac3ef','#e4e0ec','#b7b9cc','#ffffff'],bright:['#fa174e','#ff5d00','#ffd600','#a2ee00','#2dd448','#00d4a6','#00c7fa','#0068ff','#673cff','#f100b7','#ff4d95','#d732ff','#000000','#ffffff'],earth:['#9e493c','#ba7654','#d7a87b','#edcf9f','#f7e3c3','#d3d08b','#a1b86a','#578e55','#2f664f','#4c827c','#9bb9aa','#6c7a75','#4c3e38','#ffffff'],candy:['#f92f88','#f76cba','#ffadcf','#bc5be0','#e2a4fb','#ff9284','#ffc969','#fff49c','#9ce9bf','#54d9ca','#95c3ff','#7d8df0','#ffffff'],ocean:['#164d9b','#266ec9','#4197e3','#62cbfa','#a3e2ff','#c8effb','#21c4d1','#1faaa7','#207d84','#446f91','#866bca','#c4b3ed','#fddca6','#ffffff']};let paletteName=localStorage.getItem('sprout-palette')||'classic';if(!palettes[paletteName])paletteName='classic';
const stickerPacks={magic:['⭐','💖','👑','🦄','🧚','🔮','✨','🎀'],animals:['🐱','🐶','🐰','🐻','🦊','🐼','🦋','🐾'],nature:['🌸','🌻','🌿','🍀','🌈','☀️','🍄','🐝'],treats:['🍓','🍦','🧁','🍩','🍒','🍬','🍉','🍪'],party:['🎈','🎁','🎉','🎂','🪅','🎀','💝','🎵'],space:['🌙','⭐','🪐','🚀','☄️','🌍','🛸','✨']};
let stickerPack='magic',sticker=stickerPacks.magic[0],stampShape='heart',stayLines=localStorage.getItem('sprout-stay-lines')==='true',clipActive=false,hue=0;
let activeOutlineRev=ART_OUTLINE_REV;
let libraryReady,artId=null,loading=false,page=null, category='All', artOnly=false, color=palette[0], tool='brush', size=14, pencilOnly=localStorage.getItem('sprout-pencil')==='true', pointer=null, last=null, lastPen=0, undo=[],redo=[], stencil=null, dirty=false, timer, toastTimer, loadToken=0;
const artworks=new Map(), thumbs=new Map();let favorites=new Set();try{favorites=new Set(JSON.parse(localStorage.getItem('sprout-favorites')||'[]'))}catch(e){}
const pageIndex=new Map(pages.map(p=>[p.id,p]));let bookQuery='',visibleLimit=96,difficulty='All',galleryQuery='',albumFilter='',gallerySort='new',filteredArt=[];
const PAPER_WHITE='#ffffff',paperColors=['#ffffff','#fff5e3','#ffebef','#f5eaff','#e8edff','#e1f6ff','#e6f8ea','#fff3c9','#fce5d8','#e8f0e6','#f3ecdf','#f1f0f4'];
const normalizePaper=value=>typeof value==='string'&&/^#[0-9a-fA-F]{6}$/.test(value)?value.toLowerCase():PAPER_WHITE;
const cleanMeta=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
let paperColor=PAPER_WHITE,draftPaper=PAPER_WHITE,organizingId=null,zoom=1,panX=0,panY=0,panMode=false,panPointer=null,panStart=null,slideItems=[],slideIndex=0,slideTimer=null;
const artTitle=a=>cleanMeta(a?.title,80)||pageOf(a)?.name||'Artwork';
const albumNames=()=>[...new Set([...artworks.values()].map(a=>cleanMeta(a.album,50)).filter(Boolean))].sort((a,b)=>a.localeCompare(b));

function pageOf(a){return pageIndex.get(a.pageId||a.id)}
function copiesOf(p){return [...artworks.values()].filter(a=>pageOf(a)?.id===p.id).sort((a,b)=>b.updated-a.updated)}
function newId(p){return p.id+'~'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)}
function toggleFavorite(p){favorites.has(p.id)?favorites.delete(p.id):favorites.add(p.id);localStorage.setItem('sprout-favorites',JSON.stringify([...favorites]));renderLibrary()}
const dbPromise=new Promise(resolve=>{try{let req=indexedDB.open('color-sprout',2);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('art'))db.createObjectStore('art',{keyPath:'id'});if(!db.objectStoreNames.contains('personalPages'))db.createObjectStore('personalPages',{keyPath:'id'})};req.onblocked=()=>notify('Close any other Color Sprout tabs to finish updating.');req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>db.close();resolve(db)};req.onerror=()=>resolve(null)}catch(e){resolve(null)}});
async function loadSaved(){let db=await dbPromise;await loadPersonalPages(db);if(db){await new Promise(resolve=>{const req=db.transaction('art').objectStore('art').getAll();req.onsuccess=()=>{for(const a of req.result)artworks.set(a.id,a);resolve()};req.onerror=resolve})}else{for(let i=0;i<localStorage.length;i++){try{let key=localStorage.key(i);if(key.startsWith('sprout-art-')){let a=JSON.parse(localStorage.getItem(key));if(a&&a.id)artworks.set(a.id,a)}}catch(e){}}}if(!page)renderLibrary()}
function saveCurrent(){if(markerActive&&pointer!==null)finish();clearTimeout(timer);if(!page||!dirty)return;const prior=artworks.get(artId);const a={id:artId,pageId:page.id,outlineRev:activeOutlineRev,title:cleanMeta(prior?.title,80),album:cleanMeta(prior?.album,50),paperColor,paint:paint.toDataURL('image/png'),preview:compose().toDataURL('image/png'),updated:Date.now()};artworks.set(a.id,a);dirty=false;$('status').textContent='Saving…';return (async()=>{try{let db=await dbPromise;if(db){await new Promise((resolve,reject)=>{let tx=db.transaction('art','readwrite');tx.objectStore('art').put(a);tx.oncomplete=resolve;tx.onerror=reject;tx.onabort=reject})}else localStorage.setItem('sprout-art-'+a.id,JSON.stringify(a));if(artId===a.id&&!dirty)$('status').textContent='Saved on this device';return true}catch(e){notify('Could not save on this device. Save image to keep it.');if(artId===a.id)$('status').textContent='Not saved to device';return false}})()}
function changed(){dirty=true;$('status').textContent='Coloring…';clearTimeout(timer);timer=setTimeout(saveCurrent,450);updateHistory()}
function notify(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function thumb(p){if(!thumbs.has(p.id)){let c=document.createElement('canvas');c.width=c.height=300;drawArt(c,p.id);if(thumbs.size>=240)thumbs.delete(thumbs.keys().next().value);thumbs.set(p.id,c.toDataURL())}return thumbs.get(p.id)}
let thumbObserver=null;function queueThumb(img,p){if(p.personal){img.src=p.outline;return}if(p.illustrated){img.src=p.asset;return}if(thumbs.has(p.id)){img.src=thumbs.get(p.id);return}if(!('IntersectionObserver'in window)){img.src=thumb(p);return}if(!thumbObserver)thumbObserver=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;let img=e.target;thumbObserver.unobserve(img);const p=pageIndex.get(img.dataset.thumb);if(p)img.src=thumb(p)}},{rootMargin:'350px'});img.dataset.thumb=p.id;thumbObserver.observe(img)}
function renderLibrary(){
 if(thumbObserver)thumbObserver.disconnect();
 const byPage=new Map(),saved=[...artworks.values()].filter(a=>pageOf(a)).sort((a,b)=>b.updated-a.updated);
 for(const a of saved){const id=pageOf(a).id;if(!byPage.has(id))byPage.set(id,[]);byPage.get(id).push(a)}
 const recent=saved[0];$('resumeArt').hidden=!recent;$('resumeArt').onclick=()=>{if(recent)openPage(pageOf(recent),recent.id)};
 let available;
 if(artOnly){
  const names=albumNames(),select=$('albumFilter');select.replaceChildren(new Option('All albums',''),new Option('Unfiled','__unfiled__'));
  for(const name of names)select.append(new Option(name,'album:'+name));
  if(![...select.options].some(o=>o.value===albumFilter))albumFilter='';
  select.value=albumFilter;
  let list=saved.filter(a=>albumFilter==='__unfiled__'?!cleanMeta(a.album,50):albumFilter.startsWith('album:')?cleanMeta(a.album,50)===albumFilter.slice(6):true);
  if(galleryQuery.trim()){const q=galleryQuery.toLowerCase().trim();list=list.filter(a=>(artTitle(a)+' '+(a.album||'')+' '+pageOf(a).name).toLowerCase().includes(q))}
  if(gallerySort==='old')list.sort((a,b)=>a.updated-b.updated);else if(gallerySort==='name')list.sort((a,b)=>artTitle(a).localeCompare(artTitle(b)));
  filteredArt=list;available=list.map(a=>({p:pageOf(a),a}));
 }else{
  const choices=category==='My pictures'?pages.filter(p=>p.personal).slice().reverse():category==='Recent'?[...new Set(saved.map(a=>pageOf(a)))]:pages.filter(p=>category==='All'||(category==='Favorites'?favorites.has(p.id):category==='New'?p.illustrated:p.cat===category));
  available=choices.filter(p=>difficulty==='All'||p.level===difficulty).filter(p=>!bookQuery.trim()||(p.name+' '+p.cat+' '+p.level).toLowerCase().includes(bookQuery.toLowerCase().trim())).map(p=>({p,a:byPage.get(p.id)?.[0]}));
 }
 $('searchBar').hidden=artOnly;$('galleryControls').hidden=!artOnly;$('morePages').hidden=true;$('slideshowOpen').disabled=!filteredArt.length;
 $('heading').textContent=artOnly?'My art gallery':'Choose your picture';$('count').textContent=available.length+(available.length===1?' picture':' pictures');$('heroCanvas').parentElement.parentElement.parentElement.hidden=artOnly;$('filters').hidden=artOnly;$('backupOpen').hidden=!artOnly;
 $('filters').innerHTML='';for(const cat of ['All','My pictures','New','Favorites','Recent','Animals','Magic','Space','Nature','Things','Treats','Free draw']){
  const b=document.createElement('button');b.className='filter'+(cat===category?' active':'');b.textContent=({All:'✦','My pictures':'📷',New:'✧',Favorites:'♡',Recent:'↻',Animals:'🐾',Magic:'✧',Space:'✶',Nature:'✿',Things:'▣',Treats:'🍦','Free draw':'✎'})[cat]+' '+(cat==='New'?'New art':cat);b.onclick=()=>{category=cat;visibleLimit=96;renderLibrary()};$('filters').append(b)
 }
 $('grid').innerHTML='';
 if(!available.length){
  let message=artOnly?(saved.length?'No artwork matches these filters.':'Color a picture and it will appear here automatically.'):category==='My pictures'?'Use My own picture to make a coloring page from a photo.':category==='Recent'?'Your recently colored pictures will appear here.':category==='Favorites'?'Tap the heart on a coloring picture to save it here.':'Try another search or difficulty.';
  let card=document.createElement('div');card.className='favorite-empty';let h=document.createElement('h2');h.textContent=artOnly?'No artwork to show':'No pictures to show';let desc=document.createElement('p');desc.textContent=message;let button=document.createElement('button');button.className='primary';button.textContent=!artOnly&&category==='My pictures'?'Make a coloring page':artOnly&&saved.length?'Clear filters':'See all pictures';button.onclick=()=>{if(!artOnly&&category==='My pictures'){ $('photoOpen').click();return }visibleLimit=96;if(artOnly&&saved.length){albumFilter='';galleryQuery='';$('gallerySearch').value='';renderLibrary()}else{category='All';difficulty='All';$('difficulty').value='All';bookQuery='';$('bookSearch').value='';showLibrary(false)}};card.append(h,desc,button);$('grid').append(card);return;
 }
 $('morePages').hidden=available.length<=visibleLimit;
 for(const {p,a} of available.slice(0,visibleLimit)){
  const card=document.createElement('article');card.className='tile';
  const button=document.createElement('button');button.className='tile-open';
  const th=document.createElement('div');th.className='thumb';th.style.background=p.bg;
  const img=document.createElement('img');img.alt='';img.loading='lazy';if(a?.preview)img.src=a.preview;th.append(img);
  if(p.id==='blank'&&!a){let blank=document.createElement('span');blank.textContent='✎';blank.style.cssText='position:absolute;color:#9bb7a8;font-size:60px';th.append(blank)}
  const copies=byPage.get(p.id)||[],count=copies.length;
  if(a&&!artOnly){let badge=document.createElement('span');badge.className='saved';badge.textContent='♡ '+count+' saved';th.append(badge)}
  const info=document.createElement('div');info.className='tile-info';const labels=document.createElement('div');const title=document.createElement('strong');title.textContent=artOnly?artTitle(a):p.name;
  const sub=document.createElement('small');sub.textContent=artOnly?(a.album?cleanMeta(a.album,50)+' · ':'')+(count>1?'Copy '+(count-copies.findIndex(x=>x.id===a.id)):p.cat):p.cat+' · '+p.level;
  labels.append(title,sub);const arrow=document.createElement('span');arrow.className='play';arrow.textContent='›';info.append(labels,arrow);button.append(th,info);button.onclick=()=>artOnly?openPage(p,a.id):openBook(p);card.append(button);
  if(!artOnly){
   const f=document.createElement('button');f.className='favorite'+(favorites.has(p.id)?' on':'');f.textContent=favorites.has(p.id)?'♥':'♡';f.setAttribute('aria-label',favorites.has(p.id)?'Remove from favorites':'Add to favorites');f.setAttribute('aria-pressed',String(favorites.has(p.id)));f.onclick=()=>toggleFavorite(p);card.append(f);if(p.personal){const controls=document.createElement('div');controls.className='personal-manage';const m=document.createElement('button');m.textContent='Manage picture';m.onclick=()=>openPersonalManager(p);controls.append(m);card.append(controls)}
  }else{
   const actions=document.createElement('div');actions.className='gallery-actions';
   const organize=document.createElement('button');organize.textContent='✎ Organize';organize.onclick=()=>openOrganize(a);
   const fresh=document.createElement('button');fresh.textContent='＋ New copy';fresh.onclick=()=>openPage(p,newId(p));
   const del=document.createElement('button');del.className='delete';del.textContent='Delete';del.onclick=()=>deleteArt(a);
   actions.append(organize,fresh,del);card.append(actions)
  }
  $('grid').append(card);if(!a?.preview)queueThumb(img,p);
 }
}
$('morePages').onclick=()=>{const y=window.scrollY;visibleLimit+=96;renderLibrary();window.scrollTo(0,y)};
let searchTimer;function delayedSearch(){visibleLimit=96;clearTimeout(searchTimer);searchTimer=setTimeout(renderLibrary,120)}
$('bookSearch').addEventListener('input',e=>{bookQuery=e.target.value;delayedSearch()});$('gallerySearch').addEventListener('input',e=>{galleryQuery=e.target.value;delayedSearch()});
$('difficulty').onchange=e=>{difficulty=e.target.value;visibleLimit=96;renderLibrary()};$('albumFilter').onchange=e=>{albumFilter=e.target.value;visibleLimit=96;renderLibrary()};$('gallerySort').onchange=e=>{gallerySort=e.target.value;visibleLimit=96;renderLibrary()};
function openOrganize(a){organizingId=a.id;$('artTitle').value=cleanMeta(a.title,80);$('artTitle').placeholder=pageOf(a).name;$('artAlbum').value=cleanMeta(a.album,50);$('albumNames').replaceChildren(...albumNames().map(n=>new Option(n,n)));$('organizeDialog').showModal()}
$('organizeCancel').onclick=()=>$('organizeDialog').close();
$('organizeSave').onclick=async()=>{
 const existing=artworks.get(organizingId);if(!existing)return;
 const a={...existing,title:cleanMeta($('artTitle').value,80),album:cleanMeta($('artAlbum').value,50)};$('organizeSave').disabled=true;
 try{const db=await dbPromise;if(db)await new Promise((resolve,reject)=>{let tx=db.transaction('art','readwrite');tx.objectStore('art').put(a);tx.oncomplete=resolve;tx.onerror=reject;tx.onabort=reject});else localStorage.setItem('sprout-art-'+a.id,JSON.stringify(a));artworks.set(a.id,a);$('organizeDialog').close();renderLibrary();notify('Artwork organized!')}catch(e){notify('Could not update the artwork')}finally{$('organizeSave').disabled=false}
};
function updateSlide(){if(!slideItems.length)return;const a=slideItems[slideIndex];$('slideTitle').textContent=artTitle(a);$('slideImage').src=a.preview;$('slideImage').alt=artTitle(a);$('slideCount').textContent=(slideIndex+1)+' / '+slideItems.length;$('slidePrev').disabled=$('slideNext').disabled=$('slidePlay').disabled=slideItems.length<2}
function moveSlide(n){if(slideItems.length){slideIndex=(slideIndex+n+slideItems.length)%slideItems.length;updateSlide()}}
function stopSlide(){clearInterval(slideTimer);slideTimer=null;$('slidePlay').textContent='▶ Play'}
$('slideshowOpen').onclick=()=>{if(!filteredArt.length)return;slideItems=filteredArt.slice();slideIndex=0;stopSlide();updateSlide();$('slideshowDialog').showModal()};
$('slidePrev').onclick=()=>moveSlide(-1);$('slideNext').onclick=()=>moveSlide(1);$('slidePlay').onclick=()=>{if(slideTimer){stopSlide();return}$('slidePlay').textContent='Ⅱ Pause';slideTimer=setInterval(()=>moveSlide(1),3500)};$('slideClose').onclick=()=>$('slideshowDialog').close();$('slideshowDialog').addEventListener('close',stopSlide);
async function deleteArt(a){if(!confirm('Delete this artwork? Other copies will stay saved.'))return;try{const db=await dbPromise;if(db)await new Promise((resolve,reject)=>{let tx=db.transaction('art','readwrite');tx.objectStore('art').delete(a.id);tx.oncomplete=resolve;tx.onerror=reject;tx.onabort=reject});else localStorage.removeItem('sprout-art-'+a.id);artworks.delete(a.id);renderLibrary();notify('Artwork deleted')}catch(e){notify('Could not delete artwork')}}
async function openBook(p){await libraryReady;let latest=copiesOf(p)[0];if(!latest)return openPage(p,newId(p));$('choiceTitle').textContent=p.name;$('choiceText').textContent='Continue your saved artwork or start a fresh picture. Your previous artwork stays in My art.';$('continueArt').onclick=()=>{$('choiceDialog').close();openPage(p,latest.id)};$('freshArt').onclick=()=>{$('choiceDialog').close();openPage(p,newId(p))};$('choiceDialog').showModal()}
$('cancelChoice').onclick=()=>$('choiceDialog').close();
function showLibrary(my=false){endPan();if(pointer!==null)finish();saveCurrent();loadToken++;page=null;artId=null;artOnly=my;visibleLimit=96;document.body.classList.remove('editing');$('editor').hidden=true;$('library').hidden=false;$('books').classList.toggle('active',!my);$('art').classList.toggle('active',my);renderLibrary();window.scrollTo(0,0)}
function makeOutline(id,legacy=false){if(legacy)drawLegacyArt(outline,id);else drawArt(outline,id);const data=ox.getImageData(0,0,W,W),d=data.data;stencil=new Uint8Array(W*W);for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;let darkness=1-Math.min(d[i],d[i+1],d[i+2])/255;let a=d[i+3]*Math.min(1,darkness/.85);d[i]=41;d[i+1]=38;d[i+2]=59;d[i+3]=a;stencil[i/4]=a>48?1:0}ox.putImageData(data,0,0);if(id!=='blank')stencil=sealContourGaps(stencil,W,W,2)}
async function openPage(p,id){await libraryReady;try{await ensurePersonalImage(p);await ensureIllustratedImage(p)}catch(e){notify('Could not open this picture. Try again when connected.');return}endPan();if(pointer!==null)finish();if(page)saveCurrent();const token=++loadToken;page=p;artId=id||newId(p);loading=false;dirty=false;pointer=null;undo=[];redo=[];ctx.clearRect(0,0,W,W);const a=artworks.get(artId);activeOutlineRev=a?(a.outlineRev===ART_OUTLINE_REV?ART_OUTLINE_REV:0):ART_OUTLINE_REV;makeOutline(p.id,activeOutlineRev===0);$('library').hidden=true;$('editor').hidden=false;document.body.classList.add('editing');$('pageName').textContent=p.name;$('status').textContent='Ready to color!';updateHistory();resizeBoard();applyPaper(normalizePaper(a?.paperColor));resetZoom();if(a?.title)$('pageName').textContent=artTitle(a);if(a){loading=true;let img=new Image();img.onload=()=>{if(token===loadToken){loading=false;if(!dirty){ctx.drawImage(img,0,0);$('status').textContent='Saved on this device'}}};img.onerror=()=>{if(token===loadToken){loading=false;notify('Could not load saved picture')}};img.src=a.paint}window.scrollTo(0,0)}
function resizeBoard(){if($('editor').hidden)return;let b=$('board'),r=b.parentElement.getBoundingClientRect(),padding=parseFloat(getComputedStyle(b.parentElement).paddingTop)||0;b.style.setProperty('--board-size',Math.max(80,Math.floor(Math.min(r.width-padding*2,r.height-padding*2)))+'px');updateZoom()}
new ResizeObserver(resizeBoard).observe(document.querySelector('.drawing'));window.addEventListener('resize',resizeBoard);
function captureState(){return {pixels:ctx.getImageData(0,0,W,W),paperColor}}
function snapshot(){undo.push(captureState());if(undo.length>14)undo.shift();redo=[];updateHistory()}
function updateHistory(){$('undo').disabled=!undo.length;$('redo').disabled=!redo.length}
function historyStep(from,to){if(pointer!==null)finish();if(!from.length)return;to.push(captureState());const state=from.pop();ctx.putImageData(state.pixels,0,0);applyPaper(state.paperColor);changed()}
function compose(){let c=document.createElement('canvas');c.width=c.height=W;let x=c.getContext('2d');x.fillStyle=paperColor;x.fillRect(0,0,W,W);x.drawImage(paint,0,0);if(markerActive){x.save();x.globalAlpha=strokeLayerAlpha;x.drawImage(markerLayer,0,0);x.restore()}x.drawImage(outline,0,0);return c}
function chooseTool(value){endPan();panMode=false;updateZoom();if(pointer!==null)finish();tool=value;document.querySelectorAll('[data-tool]').forEach(b=>{b.classList.toggle('selected',b.dataset.tool===tool);b.setAttribute('aria-pressed',String(b.dataset.tool===tool))});$('toolHint').textContent=tool==='fill'?'Tap an area to fill it':tool==='eraser'?'Erase your color':tool==='rainbow'?'Draw a rainbow trail':tool==='glitter'?'Sparkling glitter ink':tool==='pencil'?'Fine color with paper grain':tool==='watercolor'?'Soft washes; layer to deepen the color':tool==='crayon'?'Textured wax color':tool==='marker'?'Wide chisel-tip ink':tool==='sticker'?'Tap to place a sticker':tool==='stamp'?'Choose a shape and tap to stamp':'Draw with your pencil or finger';$('colorOptions').hidden=tool==='sticker';$('decorOptions').hidden=tool!=='sticker';$('stampShape').hidden=tool!=='stamp';$('customLabel').hidden=tool==='sticker';$('paletteLabel').textContent=tool==='sticker'?'Pick a sticker':'Pick a color';$('currentColor').style.background=tool==='rainbow'?'conic-gradient(#f34d65,#ffb746,#ffe15c,#55ba64,#3db5e6,#7756d9,#f34d65)':color}
function chooseColor(value){color=value;$('currentColor').style.background=value;$('customColor').value=value;document.querySelectorAll('.swatch').forEach(b=>b.classList.toggle('selected',b.dataset.color===color));if(tool==='eraser'||tool==='rainbow'||tool==='sticker')chooseTool('brush')}
function coords(e){let r=paint.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*W/r.height,p:e.pointerType==='pen'?Math.max(.08,e.pressure||.35):.55,pen:e.pointerType==='pen'}}
// A fixed-angle rectangular nib is swept along the stroke. The convex hull
// joins both tip impressions without gaps and retains the flat chisel edges.
function markerTip(p){const w=Math.max(4,size*2.7*(p.pen?(.85+p.p*.3):1)),h=w*.30,angle=-Math.PI/4,ux=Math.cos(angle),uy=Math.sin(angle),vx=-uy,vy=ux;return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>({x:p.x+a*w*.5*ux+b*h*.5*vx,y:p.y+a*w*.5*uy+b*h*.5*vy}))}
function markerHull(points){const sorted=points.slice().sort((a,b)=>a.x-b.x||a.y-b.y),cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x),lower=[],upper=[];for(const p of sorted){while(lower.length>=2&&cross(lower[lower.length-2],lower[lower.length-1],p)<=0)lower.pop();lower.push(p)}for(const p of sorted.slice().reverse()){while(upper.length>=2&&cross(upper[upper.length-2],upper[upper.length-1],p)<=0)upper.pop();upper.push(p)}lower.pop();upper.pop();return lower.concat(upper)}
function markerStroke(a,b){const hull=markerHull([...markerTip(a),...markerTip(b)]);if(hull.length<3)return;markerCtx.fillStyle=color;markerCtx.beginPath();markerCtx.moveTo(hull[0].x,hull[0].y);for(let i=1;i<hull.length;i++)markerCtx.lineTo(hull[i].x,hull[i].y);markerCtx.closePath();markerCtx.fill()}
function commitMarker(){if(!markerActive)return;ctx.save();ctx.globalAlpha=strokeLayerAlpha;ctx.globalCompositeOperation='source-over';ctx.drawImage(markerLayer,0,0);ctx.restore();if(markerClip){markerCtx.restore();markerClip=false}markerCtx.clearRect(0,0,W,W);markerActive=false}
// Use the same clipped stroke layer for watercolor so coverage does not
// darken uncontrollably as pointer events overlap within a single wash.
function watercolorStroke(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),r=Math.max(3,size*1.15*(b.pen?(.68+b.p*.8):1)),n=Math.max(1,Math.ceil(dist/Math.max(2,r*.28)));
 for(let i=0;i<=n;i++){const t=i/n,x=a.x+dx*t,y=a.y+dy*t,g=markerCtx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'bc');g.addColorStop(.62,color+'a5');g.addColorStop(.84,color+'77');g.addColorStop(.94,color+'48');g.addColorStop(1,color+'00');markerCtx.fillStyle=g;markerCtx.fillRect(x-r,y-r,r*2,r*2)}
}
function pencilStroke(a,b,width){
 const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),r=Math.max(.9,width*.28),n=Math.max(1,Math.ceil(dist/1.5));
 ctx.globalAlpha=.38;ctx.lineWidth=Math.max(.7,r*.65);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x+.01,b.y+.01);ctx.stroke();
 for(let i=0;i<=n;i++){const t=i/n,x=a.x+dx*t,y=a.y+dy*t;for(let j=0;j<5;j++){const theta=Math.random()*6.283,k=Math.sqrt(Math.random())*r;ctx.globalAlpha=.24+Math.random()*.46;ctx.fillRect(x+Math.cos(theta)*k,y+Math.sin(theta)*k,.65+Math.random()*1.1,.65+Math.random()*.8)}}
}
function stroke(a,b){if(tool==='marker'){markerStroke(a,b);return}if(tool==='watercolor'){watercolorStroke(a,b);return}let width=size*(b.pen?(.4+b.p*1.35):1);ctx.save();ctx.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';hue=(hue+Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)*1.9))%360;ctx.strokeStyle=tool==='eraser'?'#000':tool==='rainbow'?'hsl('+hue+',90%,60%)':color;ctx.fillStyle=ctx.strokeStyle;ctx.lineCap='round';ctx.lineJoin='round';
 if(tool==='glitter'){let dx=b.x-a.x,dy=b.y-a.y,steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/Math.max(2,width*.22)));ctx.globalAlpha=.68;ctx.lineWidth=width*.63;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x+.001,b.y+.001);ctx.stroke();for(let i=0;i<=steps;i++){let x=a.x+dx*i/steps+(Math.random()-.5)*width,y=a.y+dy*i/steps+(Math.random()-.5)*width,r=Math.max(1.3,width*(.08+Math.random()*.18));ctx.globalAlpha=.65+Math.random()*.3;ctx.fillStyle=Math.random()>.38?'#fff9cf':Math.random()>.55?'#fff':color;ctx.beginPath();ctx.moveTo(x,y-r*1.9);ctx.lineTo(x+r*.45,y-r*.45);ctx.lineTo(x+r*1.9,y);ctx.lineTo(x+r*.45,y+r*.45);ctx.lineTo(x,y+r*1.9);ctx.lineTo(x-r*.45,y+r*.45);ctx.lineTo(x-r*1.9,y);ctx.lineTo(x-r*.45,y-r*.45);ctx.closePath();ctx.fill()}}
 else if(tool==='pencil'){pencilStroke(a,b,width)}
 else if(tool==='crayon'){let dx=b.x-a.x,dy=b.y-a.y,steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/Math.max(1.25,width*.09)));for(let i=0;i<=steps;i++){let x=a.x+dx*i/steps,y=a.y+dy*i/steps;for(let j=0;j<Math.min(38,Math.max(12,width*.85));j++){let r=Math.sqrt(Math.random())*width*.56,angle=Math.random()*Math.PI*2,grain=Math.max(.7,width*(.04+Math.random()*.045));ctx.globalAlpha=.25+Math.random()*.5;ctx.fillRect(x+Math.cos(angle)*r,y+Math.sin(angle)*r,grain*1.45,grain)}}}
 else{ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x+.001,b.y+.001);ctx.stroke()}ctx.restore()}
function region(x,y){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=W||stencil[y*W+x])return null;
 const visited=new Uint8Array(W*W),q=new Int32Array(W*W);let head=0,tail=0;const seed=y*W+x;q[tail++]=seed;visited[seed]=1;
 const add=i=>{if(!visited[i]&&!stencil[i]){visited[i]=1;q[tail++]=i}};while(head<tail){let i=q[head++];if(i%W>0)add(i-1);if(i%W<W-1)add(i+1);if(i>=W)add(i-W);if(i<W*(W-1))add(i+W)}
 return {visited,q,tail}}
function fill(x,y){let area=region(x,y);if(!area)return false;let data=ctx.getImageData(0,0,W,W),d=data.data,r=parseInt(color.slice(1,3),16),g=parseInt(color.slice(3,5),16),b=parseInt(color.slice(5,7),16);for(let j=0;j<area.tail;j++){let p=4*area.q[j];d[p]=r;d[p+1]=g;d[p+2]=b;d[p+3]=255}ctx.putImageData(data,0,0);return true}
function clipRegion(p){if(!stayLines||page.id==='blank'||tool==='eraser')return true;let a=region(p.x,p.y);if(!a)return false;let path=new Path2D();for(let y=0;y<W;y++){let x=0;while(x<W){while(x<W&&!a.visited[y*W+x])x++;let start=x;while(x<W&&a.visited[y*W+x])x++;if(x>start)path.rect(start,y,x-start,1)}}ctx.save();ctx.clip(path);clipActive=true;if(usesLayer()){markerCtx.save();markerCtx.clip(path);markerClip=true}return true}
function endClip(){if(clipActive){ctx.restore();clipActive=false}}
function stamp(p){ctx.save();ctx.globalCompositeOperation='source-over';ctx.font=Math.max(32,32+size*1.65)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sticker,p.x,p.y);ctx.restore()}
function down(e){if(!page||loading||e.button>0)return;if(startPan(e))return;if(e.pointerType==='pen')lastPen=Date.now();if(e.pointerType==='touch'&&(pencilOnly||Date.now()-lastPen<950))return;if(pointer!==null){if(e.pointerType!=='pen')return;finish()}e.preventDefault();const p=coords(e);if(tool==='fill'){let x=Math.floor(p.x),y=Math.floor(p.y);if(x<0||y<0||x>=W||y>=W||stencil[y*W+x])return;snapshot();if(fill(p.x,p.y))changed();return}if(tool==='sticker'){snapshot();stamp(p);changed();return}if(tool==='stamp'){if(!clipRegion(p))return;snapshot();drawColorStamp(p);endClip();changed();return}if(usesLayer()){markerCtx.clearRect(0,0,W,W);strokeLayerAlpha=tool==='watercolor'?WATERCOLOR_ALPHA:MARKER_ALPHA;markerLayer.style.opacity=String(strokeLayerAlpha)}if(!clipRegion(p))return;clearTimeout(timer);snapshot();if(usesLayer())markerActive=true;pointer=e.pointerId;try{paint.setPointerCapture(pointer)}catch(_){}last=p;stroke(p,p);dirty=true}
function move(e){if(e.pointerId===panPointer){movePan(e);return}if(e.pointerType==='pen')lastPen=Date.now();if(e.pointerId!==pointer)return;e.preventDefault();let events=e.getCoalescedEvents?.()||[];if(!events.length)events=[e];for(let event of events){let p=coords(event);stroke(last,p);last=p}dirty=true}
function finish(e){if(e&&e.pointerId===panPointer){endPan();return}if(pointer===null||(e&&e.pointerId!==pointer))return;try{paint.releasePointerCapture(pointer)}catch(_){}pointer=null;last=null;commitMarker();endClip();lastPen=e?.pointerType==='pen'?Date.now():lastPen;changed()}
paint.addEventListener('pointerdown',down);paint.addEventListener('pointermove',move);paint.addEventListener('pointerup',finish);paint.addEventListener('pointercancel',finish);paint.addEventListener('lostpointercapture',finish);paint.addEventListener('contextmenu',e=>e.preventDefault());
// Page color is independent from the paint layer; undo, export and backup retain it.
function applyPaper(value){
 paperColor=normalizePaper(value);
 $('board').style.backgroundColor=paperColor;
 // Opaque pixels are independent of the browser's page color scheme.
 const paperCtx=$('paperLayer').getContext('2d',{alpha:false});
 paperCtx.fillStyle=paperColor;
 paperCtx.fillRect(0,0,W,W);
}
function renderPaperSwatches(){
 const names=['White','Cream','Pink','Lavender','Periwinkle','Sky','Mint','Butter','Peach','Sage','Parchment','Pearl'];
 $('paperSwatches').replaceChildren(...paperColors.map((value,i)=>{const b=document.createElement('button');b.className='paper-swatch'+(value===draftPaper?' selected':'');b.style.setProperty('--paper',value);b.setAttribute('aria-label',names[i]+' paper');b.setAttribute('aria-pressed',String(value===draftPaper));b.onclick=()=>{draftPaper=value;$('paperCustom').value=value;renderPaperSwatches()};return b}));
}
$('paperOpen').onclick=()=>{if(!page||loading)return;endPan();if(pointer!==null)finish();draftPaper=paperColor;$('paperCustom').value=draftPaper;renderPaperSwatches();$('paperDialog').showModal()};
$('paperCustom').oninput=e=>{draftPaper=normalizePaper(e.target.value);renderPaperSwatches()};
$('paperApply').onclick=()=>{if(page&&paperColor!==draftPaper){snapshot();applyPaper(draftPaper);changed()}$('paperDialog').close()};$('paperCancel').onclick=()=>$('paperDialog').close();
// A transform changes only the on-screen viewing scale, never saved pixels.
function updateZoom(){
 const b=$('board'),view=b.parentElement,padding=parseFloat(getComputedStyle(view).paddingTop)||0;
 const maxX=Math.max(0,(b.offsetWidth*zoom-Math.max(0,view.clientWidth-2*padding))/2),maxY=Math.max(0,(b.offsetHeight*zoom-Math.max(0,view.clientHeight-2*padding))/2);
 panX=Math.max(-maxX,Math.min(maxX,panX));panY=Math.max(-maxY,Math.min(maxY,panY));
 if(zoom<=1){panX=panY=0;panMode=false}
 b.style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')';view.classList.toggle('pan-mode',panMode);
 $('zoomReset').textContent=Math.round(zoom*100)+'%';$('zoomIn').disabled=zoom>=3;$('zoomOut').disabled=zoom<=1;$('panMode').hidden=zoom<=1;$('panMode').setAttribute('aria-pressed',String(panMode));
}
function resetZoom(){endPan();zoom=1;panX=panY=0;panMode=false;updateZoom()}
function changeZoom(delta){endPan();if(pointer!==null)finish();const old=zoom;zoom=Math.max(1,Math.min(3,Math.round((zoom+delta)*100)/100));panX*=zoom/old;panY*=zoom/old;updateZoom()}
$('zoomIn').onclick=()=>changeZoom(.5);$('zoomOut').onclick=()=>changeZoom(-.5);$('zoomReset').onclick=()=>{if(pointer!==null)finish();resetZoom()};$('panMode').onclick=()=>{if(pointer!==null)finish();endPan();panMode=!panMode;updateZoom();notify(panMode?'Drag the page to move it':'Ready to color!')};
function startPan(e){
 if(zoom<=1||pointer!==null||panPointer!==null)return false;
 const touchPan=e.pointerType==='touch'&&(pencilOnly||Date.now()-lastPen<950);
 if(!panMode&&!touchPan)return false;
 e.preventDefault();panPointer=e.pointerId;panStart={x:e.clientX,y:e.clientY,px:panX,py:panY};try{paint.setPointerCapture(panPointer)}catch(_){}return true;
}
function movePan(e){if(!panStart)return;e.preventDefault();panX=panStart.px+e.clientX-panStart.x;panY=panStart.py+e.clientY-panStart.y;updateZoom()}
function endPan(){if(panPointer===null)return;const id=panPointer;panPointer=null;panStart=null;try{paint.releasePointerCapture(id)}catch(_){}}
function renderStickers(){
 $('stickers').replaceChildren(...stickerPacks[stickerPack].map(item=>{let b=document.createElement('button');b.className='sticker-option'+(item===sticker?' selected':'');b.textContent=item;b.setAttribute('aria-label','Sticker '+item);b.setAttribute('aria-pressed',String(item===sticker));b.onclick=()=>{sticker=item;renderStickers()};return b}));
}
function drawColorStamp(p){
 const r=Math.max(12,12+size*.9);ctx.save();ctx.translate(p.x,p.y);ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=Math.max(2,r*.12);ctx.lineJoin='round';ctx.lineCap='round';
 const ellipse=(x,y,rx,ry)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()};
 const poly=points=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 if(stampShape==='heart'){
  ctx.beginPath();ctx.moveTo(0,r*.86);ctx.bezierCurveTo(-r*1.8,-r*.14,-r*.78,-r*1.22,0,-r*.35);ctx.bezierCurveTo(r*.78,-r*1.22,r*1.8,-r*.14,0,r*.86);ctx.fill()
 }else if(stampShape==='star'||stampShape==='sparkle'){
  const n=stampShape==='star'?5:4;poly(Array.from({length:n*2},(_,i)=>{let a=-Math.PI/2+i*Math.PI/n,d=i%2?r*(n===4?.26:.44):r;return [Math.cos(a)*d,Math.sin(a)*d]}))
 }else if(stampShape==='flower'){
  for(let i=0;i<6;i++){let a=i*Math.PI/3;ellipse(Math.cos(a)*r*.58,Math.sin(a)*r*.58,r*.43,r*.43)}ellipse(0,0,r*.31,r*.31)
 }else if(stampShape==='paw'){
  ellipse(0,r*.30,r*.60,r*.43);for(let [x,y] of [[-.72,-.22],[-.28,-.66],[.28,-.66],[.72,-.22]])ellipse(x*r,y*r,r*.22,r*.27)
 }else if(stampShape==='moon'){
  ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,Math.PI*.7,true);ctx.quadraticCurveTo(-r*.28,r*.2,0,-r);ctx.closePath();ctx.fill()
 }else if(stampShape==='diamond')poly([[0,-r],[r*.72,0],[0,r],[-r*.72,0]]);
 else if(stampShape==='snowflake'){for(let i=0;i<6;i++){let a=i*Math.PI/3;ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-r);ctx.moveTo(0,-r*.58);ctx.lineTo(-r*.25,-r*.79);ctx.moveTo(0,-r*.58);ctx.lineTo(r*.25,-r*.79);ctx.stroke();ctx.restore()}ellipse(0,0,r*.16,r*.16)}
 else ellipse(0,0,r,r);
 ctx.restore();
}
function renderColors(){ $('colors').innerHTML='';for(const c of palettes[paletteName]){let b=document.createElement('button');b.className='swatch'+(c===color?' selected':'');b.style.setProperty('--color',c);b.dataset.color=c;b.setAttribute('aria-label','Color '+c);b.onclick=()=>chooseColor(c);$('colors').append(b)}}
$('paletteSelect').value=paletteName;$('paletteSelect').onchange=e=>{paletteName=e.target.value;localStorage.setItem('sprout-palette',paletteName);renderColors();chooseColor(palettes[paletteName][0])};renderColors();chooseColor(palettes[paletteName][0]);renderStickers();$('stickerCategory').onchange=e=>{stickerPack=e.target.value;sticker=stickerPacks[stickerPack][0];renderStickers()};$('stampShape').onchange=e=>stampShape=e.target.value;document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>chooseTool(b.dataset.tool));document.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{size=+b.dataset.size;document.querySelectorAll('[data-size]').forEach(x=>x.classList.toggle('selected',x===b))});$('customColor').oninput=e=>chooseColor(e.target.value);$('undo').onclick=()=>historyStep(undo,redo);$('redo').onclick=()=>historyStep(redo,undo);$('clear').onclick=()=>{if(pointer!==null)finish();if(confirm('Erase all the colors on this picture?')){snapshot();ctx.clearRect(0,0,W,W);changed()}};function toggleMode(){$('pencilMode').setAttribute('aria-pressed',String(pencilOnly));localStorage.setItem('sprout-pencil',pencilOnly?'true':'false')}$('pencilMode').onclick=()=>{pencilOnly=!pencilOnly;toggleMode();notify(pencilOnly?'Pencil-only mode on':'Finger drawing on')};toggleMode();function setStay(){$('stayLines').setAttribute('aria-pressed',String(stayLines));localStorage.setItem('sprout-stay-lines',String(stayLines))}$('stayLines').onclick=()=>{if(pointer!==null)finish();stayLines=!stayLines;setStay();notify(stayLines?'Stay in lines is on':'Free drawing is on')};setStay();
$('download').onclick=()=>{if(!page||loading)return;let c=compose(),name=page.name,id=artId;c.toBlob(async blob=>{if(!blob)return;let file=new File([blob],id+'-color-sprout.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(err){if(err.name==='AbortError')return}}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)})};$('print').onclick=()=>{let img=document.createElement('img');img.className='print-image';img.src=compose().toDataURL();document.body.append(img);img.onload=()=>window.print();window.addEventListener('afterprint',()=>img.remove(),{once:true})};
$('back').onclick=()=>showLibrary(artOnly);$('save').onclick=async()=>{if(loading)return;if(pointer!==null)finish();dirty=true;const ok=await saveCurrent();if(ok){notify('Your artwork is saved!');showLibrary(true)}};$('books').onclick=()=>showLibrary(false);$('art').onclick=()=>showLibrary(true);$('home').onclick=()=>showLibrary(false);$('start').onclick=async()=>{await libraryReady;openBook(pages.find(p=>p.id!=='blank'&&!copiesOf(p).length)||pages[0])};$('surprise').onclick=async()=>{await libraryReady;let choices=pages.filter(p=>p.id!=='blank'&&!copiesOf(p).length);if(!choices.length)choices=pages.filter(p=>p.id!=='blank');openBook(choices[Math.floor(Math.random()*choices.length)])};$('help').onclick=()=>{$('dialogContent').innerHTML='<h2>Let’s color!</h2><p>Pick a picture and use the brush, wide chisel-tip marker, textured crayon, colored pencil, watercolor or fill bucket. Try rainbow and sparkling glitter pens, stamps, stickers, and different paper colors, too! The eraser removes colors without changing the outlines.</p><p><strong>Apple Pencil:</strong> Turn on Pencil only to ignore fingers and palms on the page. Brush size responds to your Pencil pressure when supported by your browser.</p><p>Use + and − to zoom and the hand button to move around the page. Turn on Stay in lines to keep your brush and color stamps in the area where you start drawing. Personal photo outlines may have open edges. Use My own picture to turn a photo or drawing into your own coloring page. Your art saves on this device. Start a new copy any time without losing the original. Use Save image to share or keep a copy in Photos.</p>';$('dialog').showModal()};$('closeDialog').onclick=()=>$('dialog').close();window.addEventListener('pagehide',saveCurrent);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveCurrent()});window.addEventListener('keydown',e=>{if(page&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?historyStep(redo,undo):historyStep(undo,redo)}});
initPersonalUI();drawArt($('heroCanvas'),'unicorn',true);renderLibrary();libraryReady=loadSaved();
