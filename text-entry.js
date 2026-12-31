'use strict';
// iPadOS can start Scribble in editable HTML text fields, even just outside
// their bounds. Keep fields read-only until a deliberate finger/mouse or
// keyboard action; the canvas and all drawing-tool events remain untouched.
function installPencilTextGuard(doc,nav){
 const fields=new Set(doc.querySelectorAll('[data-keyboard-entry]'));
 const iPad=/iPad/i.test(nav.userAgent||'')||
  (nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
 for(const field of fields)field.readOnly=iPad;
 if(!iPad)return;
 function lockFields(except=null){
  for(const field of fields){
   if(field===except)continue;
   field.readOnly=true;
   if(doc.activeElement===field)field.blur();
  }
 }
 doc.addEventListener('pointerdown',event=>{
  const field=fields.has(event.target)?event.target:null;
  if(event.pointerType==='pen'){
   lockFields();
   if(field)event.preventDefault();
   return;
  }
  if(event.pointerType==='touch'||event.pointerType==='mouse'){
   lockFields(field);
   if(field)field.readOnly=false;
  }
 },true);
 // Keep physical keyboards functional when a field is reached by Tab.
 doc.addEventListener('keydown',event=>{
  if(!fields.has(event.target)||event.key==='Tab'||event.key==='Escape')return;
  lockFields(event.target);
  event.target.readOnly=false;
 },true);
 // VoiceOver / keyboard-generated activation may not emit pointerdown.
 doc.addEventListener('click',event=>{
  if(!fields.has(event.target)||event.pointerType||event.detail!==0||!event.isTrusted)return;
  lockFields(event.target);
  event.target.readOnly=false;
  event.target.focus();
 },true);
 doc.addEventListener('focusout',event=>{
  if(fields.has(event.target))event.target.readOnly=true;
 },true);
 doc.addEventListener('visibilitychange',()=>{
  if(doc.hidden)lockFields();
 });
}
installPencilTextGuard(document,navigator);
