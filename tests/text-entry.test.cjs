const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('text-entry.js','utf8');
function harness(navigator){
 const listeners=new Map();
 const doc={hidden:false,activeElement:null,
  addEventListener(name,fn){if(!listeners.has(name))listeners.set(name,[]);listeners.get(name).push(fn)},
  querySelectorAll(){return fields}
 };
 function emit(type,target,extra={}){
  const event={target,pointerType:'',detail:1,isTrusted:true,defaultPrevented:false,preventDefault(){this.defaultPrevented=true},...extra};
  for(const fn of listeners.get(type)||[])fn(event);
  return event;
 }
 const fields=['bookSearch','gallerySearch','artTitle','artAlbum','personalName'].map(id=>({
  id,readOnly:true,value:'existing value',
  blur(){doc.activeElement=null;emit('focusout',this)},
  focus(){doc.activeElement=this}
 }));
 vm.runInNewContext(src,{document:doc,navigator});
 return {doc,emit,fields};
}
for(const navigator of [{userAgent:'iPad',platform:'iPad',maxTouchPoints:5},{userAgent:'Macintosh',platform:'MacIntel',maxTouchPoints:5}]){
 const {doc,emit,fields}=harness(navigator);
 const [search,gallery,title]=fields;
 const canvas={id:'paint'};
 assert.ok(fields.every(f=>f.readOnly),'iPad text fields start locked');
 // Pen never activates a field, and a pen stroke on the canvas stays allowed.
 assert.equal(emit('pointerdown',search,{pointerType:'pen'}).defaultPrevented,true);
 assert.equal(search.readOnly,true);
 assert.equal(emit('pointerdown',canvas,{pointerType:'pen'}).defaultPrevented,false);
 // Finger and mouse can intentionally type normally.
 assert.equal(emit('pointerdown',search,{pointerType:'touch'}).defaultPrevented,false);
 assert.equal(search.readOnly,false);
 search.focus();
 assert.equal(emit('pointerdown',canvas,{pointerType:'pen'}).defaultPrevented,false);
 assert.equal(search.readOnly,true);assert.equal(doc.activeElement,null);
 emit('pointerdown',gallery,{pointerType:'mouse'});
 assert.equal(gallery.readOnly,false);
 gallery.focus();gallery.blur();assert.equal(gallery.readOnly,true);
 // Existing text fields and physical keyboard / accessibility remain functional.
 title.focus();emit('keydown',title,{key:'A'});assert.equal(title.readOnly,false);
 title.blur();assert.equal(title.readOnly,true);
 emit('click',title,{detail:0});assert.equal(title.readOnly,false);
 doc.hidden=true;emit('visibilitychange',doc);assert.equal(title.readOnly,true);
 assert.ok(fields.every(f=>f.value==='existing value'));
}
const desktop=harness({userAgent:'Macintosh',platform:'MacIntel',maxTouchPoints:0});
assert.ok(desktop.fields.every(f=>!f.readOnly),'Desktop text entry remains unchanged');
const phone=harness({userAgent:'iPhone',platform:'iPhone',maxTouchPoints:5});
assert.ok(phone.fields.every(f=>!f.readOnly),'Phone text entry remains unchanged');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
for(const id of ['bookSearch','gallerySearch','artTitle','artAlbum','personalName'])assert.ok(html.includes('id="'+id+'" data-keyboard-entry readonly'));
assert.ok(html.includes('<script src="text-entry.js"></script><script src="app.js">'));
assert.ok(sw.includes("'./text-entry.js'"));
console.log('Pencil text guard tests passed: iPad fields locked, pen ignored, finger/mouse/keyboard allowed, drawing unaffected.');
