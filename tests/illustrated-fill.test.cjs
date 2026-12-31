// Exercise the actual static coloring-book assets on every deployment, without
// a browser or external packages. The application still renders them normally.
const assert=require('node:assert/strict'),fs=require('node:fs'),zlib=require('node:zlib');
const {buildColoringRegions,coloringRegionAt}=new Function(fs.readFileSync('line-quality.js','utf8')+'\nreturn {buildColoringRegions,coloringRegionAt}')();
function paeth(a,b,c){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c}
function outlineAlpha(png){
 const w=png.readUInt32BE(16),h=png.readUInt32BE(20),type=png[25],channels={0:1,2:3,3:1,4:2,6:4}[type];
 assert.ok(channels&&png[24]===8&&png[26]===0&&png[27]===0&&png[28]===0,'expected an 8-bit noninterlaced PNG');
 let palette,transparency,idat=[];
 for(let i=8;i+12<=png.length;){const size=png.readUInt32BE(i),kind=png.toString('ascii',i+4,i+8),payload=png.subarray(i+8,i+8+size);if(kind==='PLTE')palette=payload;if(kind==='tRNS')transparency=payload;if(kind==='IDAT')idat.push(payload);i+=size+12}
 const bytes=zlib.inflateSync(Buffer.concat(idat)),stride=w*channels,alpha=new Uint8Array(w*h);assert.equal(bytes.length,(stride+1)*h);
 let previous=new Uint8Array(stride),row=new Uint8Array(stride);
 for(let y=0;y<h;y++){
  const off=y*(stride+1),filter=bytes[off];assert.ok(filter<=4);
  for(let j=0;j<stride;j++){
   const a=j>=channels?row[j-channels]:0,b=previous[j],c=j>=channels?previous[j-channels]:0;
   row[j]=(bytes[off+1+j]+(filter===0?0:filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):paeth(a,b,c)))&255;
  }
  for(let x=0;x<w;x++){
   const j=x*channels,index=row[j];let darkest=index,opacity=255;
   if(type===2||type===6)darkest=Math.min(index,row[j+1],row[j+2]);
   if(type===3){assert.ok(palette&&index*3+2<palette.length);darkest=Math.min(palette[index*3],palette[index*3+1],palette[index*3+2]);opacity=transparency?.[index]??255}
   else if(type===4)opacity=row[j+1];
   else if(type===6)opacity=row[j+3];
   else if(type===0&&transparency?.length===2&&transparency.readUInt16BE(0)===index)opacity=0;
   else if(type===2&&transparency?.length===6&&transparency.readUInt16BE(0)===index&&transparency.readUInt16BE(2)===row[j+1]&&transparency.readUInt16BE(4)===row[j+2])opacity=0;
   alpha[y*w+x]=Math.round(255*Math.min(1,(1-darkest/255)*(opacity/255)/.85));
  }
  [previous,row]=[row,previous];
 }
 return {alpha,w,h};
}
const files=Array.from(fs.readFileSync('illustrated-art.js','utf8').matchAll(/"asset":"([^"]+)"/g),m=>m[1]);
assert.ok(files.length);let regions=0,small=0;
for(const file of files){
 const {alpha,w,h}=outlineAlpha(fs.readFileSync(file));
 const map=buildColoringRegions(alpha,w,h);assert.ok(map.sizes.length>1,file);
 for(let i=0;i<alpha.length;i++){
  if(alpha[i]<=96&&!map.labels[i])throw Error(file+': unreachable light pixel');
  if(map.labels[i]&&map.paintLabels[i]!==map.labels[i])throw Error(file+': inconsistent paint owner');
 }
 for(let id=1;id<map.sizes.length;id++){
  const seed=map.seeds[id];
  assert.equal(coloringRegionAt(map,seed%w,Math.floor(seed/w)),id,file+': region cannot be selected');
  if(map.sizes[id]<=20)small++;
 }
 regions+=map.sizes.length-1;
}
console.log('Fill audit: '+files.length+' illustrated pages; '+regions+' reachable regions, including '+small+' tiny areas; zero unreachable light pixels.');
