'use strict';
// All photos are processed locally; only a 720px coloring outline is retained.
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
// Sobel edge detection with smoothing, nonmaximum suppression, hysteresis,
// and a small contour expansion for child-friendly ink thickness.
function photoOutline(source,style='normal',strength=50){
 const w=source.width,h=source.height,n=w*h,inData=source.data,gray=new Float32Array(n),tmp=new Float32Array(n),blur=new Float32Array(n);
 const detail=style==='detail',simple=style==='simple',lineArt=style==='drawing',passes=simple?4:detail?1:2;
 for(let i=0;i<n;i++){let k=i*4,a=inData[k+3]/255;gray[i]=(inData[k]*.299+inData[k+1]*.587+inData[k+2]*.114)*a+255*(1-a)}
 let ink=new Uint8Array(n);
 if(lineArt){const threshold=100+strength*1.35;for(let i=0;i<n;i++)ink[i]=gray[i]<threshold?1:0}
 else{
  let src=gray;
  for(let p=0;p<passes;p++){
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;tmp[i]=(src[i]*2+src[y*w+Math.max(0,x-1)]+src[y*w+Math.min(w-1,x+1)])/4}
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;blur[i]=(tmp[i]*2+tmp[Math.max(0,y-1)*w+x]+tmp[Math.min(h-1,y+1)*w+x])/4}src=blur;
  }
  const mag=new Float32Array(n),dir=new Uint8Array(n),thin=new Float32Array(n),queue=new Int32Array(n);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){let i=y*w+x,A=blur[i-w-1],B=blur[i-w],C=blur[i-w+1],D=blur[i-1],F=blur[i+1],G=blur[i+w-1],H=blur[i+w],I=blur[i+w+1];
   const gx=C+2*F+I-A-2*D-G,gy=G+2*H+I-A-2*B-C;mag[i]=Math.hypot(gx,gy)/4;let angle=(Math.atan2(gy,gx)*180/Math.PI+180)%180;dir[i]=Math.round(angle/45)%4;
  }
  const offsets=[1,w+1,w,w-1],hi=(simple?32:detail?20:27)*(1.65-strength*.012),lo=hi*(simple?.30:.39);
  let tail=0;
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){let i=y*w+x,v=mag[i],off=offsets[dir[i]];if(v>=mag[i-off]&&v>=mag[i+off]&&v>=lo){thin[i]=v;if(v>=hi){ink[i]=1;queue[tail++]=i}}}
  for(let head=0;head<tail;head++){let i=queue[head];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let j=i+dy*w+dx;if(!ink[j]&&thin[j]>=lo){ink[j]=1;queue[tail++]=j}}}
 }
 if(!lineArt)ink=sealContourGaps(ink,w,h,2);
 // Expand contours by ~1-2 pixels without altering the original image.
 const radius=lineArt?0:simple?2:1,data=new Uint8ClampedArray(n*4);data.fill(255);let count=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,on=false;for(let dy=-radius;dy<=radius&&!on;dy++)for(let dx=-radius;dx<=radius;dx++){let xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h&&dx*dx+dy*dy<=radius*radius&&ink[yy*w+xx]){on=true;break}}if(on){let k=i*4;data[k]=41;data[k+1]=38;data[k+2]=59;count++}}
 return {data,width:w,height:h,inkFraction:count/n};
}
let photoImage=null,photoSource=null,photoCanvas=null,photoCompare=false,photoBusy=false,photoToken=0,photoTimer=null,photoCoverage=0,personalManageId=null;
function showPhotoPreview(){
 if(!photoSource||!photoCanvas)return;const p=$('photoPreview').getContext('2d');p.clearRect(0,0,720,720);p.drawImage(photoCompare?photoSource:photoCanvas,0,0);
 $('photoCompare').textContent=photoCompare?'Show outline':'Show original';$('photoCompare').setAttribute('aria-pressed',String(photoCompare));
}
function renderPhoto(){
 if(!photoImage)return;
 if(!photoSource){photoSource=document.createElement('canvas');photoSource.width=photoSource.height=720;photoCanvas=document.createElement('canvas');photoCanvas.width=photoCanvas.height=720}
 const c=photoSource.getContext('2d',{willReadFrequently:true}),iw=photoImage.naturalWidth,ih=photoImage.naturalHeight,fit=$('photoCrop').value==='cover'?Math.max:Math.min,scale=fit(700/iw,700/ih),dw=iw*scale,dh=ih*scale;
 c.fillStyle='#fff';c.fillRect(0,0,720,720);c.drawImage(photoImage,(720-dw)/2,(720-dh)/2,dw,dh);
 const o=photoOutline(c.getImageData(0,0,720,720),$('photoStyle').value,+$('photoStrength').value),x=photoCanvas.getContext('2d'),pixels=x.createImageData(720,720);pixels.data.set(o.data);x.putImageData(pixels,0,0);photoCoverage=o.inkFraction;showPhotoPreview();
 const empty=photoCoverage<.0005,tooDark=photoCoverage>.65;$('photoSave').disabled=$('photoColor').disabled=empty||tooDark||photoBusy;$('photoStatus').textContent=empty?'Very few lines found. Try increasing line strength or using a clearer photo.':tooDark?'Too much of the picture is dark. Try lowering line strength or using a different style.':'Preview ready. Adjust the style or line strength if you like.';
}
function resetPhoto(){clearTimeout(photoTimer);photoToken++;photoImage=photoSource=photoCanvas=null;photoCoverage=0;photoCompare=false;$('photoOptions').hidden=true;$('photoName').value='';$('photoStatus').textContent='';$('photoStyle').value='normal';$('photoCrop').value='fit';$('photoStrength').value='50';$('photoFile').value='';}
function photoWorking(b){photoBusy=b;for(let id of ['photoPick','photoClose','photoSave','photoColor','photoStyle','photoCrop','photoStrength','photoName','photoCompare'])$(id).disabled=b;if(!b){$('photoSave').disabled=$('photoColor').disabled=!photoCanvas||photoCoverage<.0005||photoCoverage>.65}}
async function savePhoto(open){
 if(photoBusy||!photoCanvas)return;
 clearTimeout(photoTimer);renderPhoto();if(photoCoverage<.0005||photoCoverage>.65)return;
 if(personalPages.size>=PERSONAL_LIMIT){$('photoStatus').textContent='You can save up to '+PERSONAL_LIMIT+' personal pictures. Remove one to make room.';return}
 photoWorking(true);$('photoStatus').textContent='Saving your coloring page…';
 try{
  let p={id:personalID(),name:$('photoName').value.trim().slice(0,80)||'My special picture',outline:photoCanvas.toDataURL('image/png'),level:$('photoStyle').value==='simple'?'Easy':$('photoStyle').value==='detail'?'Detailed':'Medium',created:Date.now()};
  if(!validPersonalPage(p))throw Error('Picture is too large. Try a simpler outline.');
  await persistPersonal(p);const record=registerPersonal(p);$('photoDialog').close();category='My pictures';difficulty='All';$('difficulty').value='All';bookQuery='';$('bookSearch').value='';visibleLimit=96;renderLibrary();notify('Coloring page saved!');if(open)await openPage(record,newId(record));
 }catch(e){$('photoStatus').textContent=e.message||'Could not save picture.'}finally{photoWorking(false)}
}
function openPersonalManager(p){personalManageId=p.id;$('personalName').value=p.name;$('personalStatus').textContent=copiesOf(p).length?'This picture has saved artwork. Remove those copies first if you want to remove the coloring page.':'';$('personalDelete').disabled=copiesOf(p).length>0;$('personalDialog').showModal()}
function initPersonalUI(){
 $('photoOpen').onclick=async()=>{await libraryReady;resetPhoto();$('photoDialog').showModal()};$('photoPick').onclick=()=>$('photoFile').click();$('photoClose').onclick=()=>$('photoDialog').close();
 $('photoDialog').addEventListener('cancel',e=>{if(photoBusy)e.preventDefault()});$('photoDialog').addEventListener('close',resetPhoto);
 $('photoFile').onchange=async e=>{let file=e.target.files?.[0];e.target.value='';if(!file)return;const token=++photoToken;clearTimeout(photoTimer);photoImage=photoCanvas=photoSource=null;$('photoOptions').hidden=true;$('photoStatus').textContent='Opening photo…';photoWorking(true);let url;
  try{if(file.size>35*1024*1024)throw Error('Choose a picture smaller than 35 MB.');url=URL.createObjectURL(file);let image=await loadPicture(url);if(token!==photoToken)return;photoImage=image;photoCompare=false;$('photoName').value=file.name.replace(/\.[^.]+$/,'').replace(/[_-]/g,' ').slice(0,80);$('photoOptions').hidden=false;photoWorking(false);renderPhoto()}catch(err){if(token===photoToken)$('photoStatus').textContent=err.message||'Could not open that photo.'}finally{if(url)URL.revokeObjectURL(url);if(token===photoToken)photoWorking(false)}
 };
 for(const id of ['photoStyle','photoCrop','photoStrength'])$(id).oninput=()=>{clearTimeout(photoTimer);photoCompare=false;photoTimer=setTimeout(renderPhoto,100)};
 $('photoCompare').onclick=()=>{photoCompare=!photoCompare;showPhotoPreview()};$('photoSave').onclick=()=>savePhoto(false);$('photoColor').onclick=()=>savePhoto(true);
 $('personalClose').onclick=()=>$('personalDialog').close();
 $('personalRename').onclick=async()=>{const p=personalPages.get(personalManageId);if(!p)return;const name=$('personalName').value.trim().slice(0,80);if(!name){$('personalStatus').textContent='Enter a picture name.';return}$('personalRename').disabled=true;try{const next={...p,name};await persistPersonal(next);registerPersonal(next);$('personalDialog').close();renderLibrary();notify('Picture renamed!')}catch(e){$('personalStatus').textContent='Could not save the name.'}finally{$('personalRename').disabled=false}};
 $('personalDelete').onclick=async()=>{const p=personalPages.get(personalManageId);if(!p||copiesOf(p).length||!confirm('Remove this personal coloring page?'))return;$('personalDelete').disabled=true;try{await persistPersonal(p,true);personalPages.delete(p.id);personalImages.delete(p.id);pageIndex.delete(p.id);thumbs.delete(p.id);const n=pages.findIndex(q=>q.id===p.id);if(n>=0)pages.splice(n,1);favorites.delete(p.id);try{localStorage.setItem('sprout-favorites',JSON.stringify([...favorites]))}catch(e){}$('personalDialog').close();renderLibrary();notify('Picture removed')}catch(e){$('personalStatus').textContent='Could not remove the picture.'}finally{$('personalDelete').disabled=false}};
}
