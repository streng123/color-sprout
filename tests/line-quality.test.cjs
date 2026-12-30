const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const runtime={};vm.createContext(runtime);
vm.runInContext(fs.readFileSync('line-quality.js','utf8'),runtime);
const w=100,h=100,mask=new Uint8Array(w*h);
for(let x=25;x<=75;x++){if(x<48||x>49)mask[25*w+x]=1;mask[75*w+x]=1}
for(let y=25;y<=75;y++){mask[y*w+25]=mask[y*w+75]=1}
const sealed=runtime.sealContourGaps(mask,w,h,2);assert(sealed[25*w+48]&&sealed[25*w+49]);assert(!mask[25*w+48]);
const open=new Uint8Array(w*h);for(let x=20;x<80;x++)open[50*w+x]=1;
assert.deepEqual([...runtime.sealContourGaps(open,w,h,2)],[...open]);
for(const file of ['art.js','more-art.js','mega-art.js','wonder-art.js','storybook-art.js'])vm.runInContext(fs.readFileSync(file,'utf8'),runtime);
assert.equal(vm.runInContext('pages.length',runtime),2000);
assert.equal(vm.runInContext('new Set(pages.map(p=>p.id)).size',runtime),2000);
assert.equal(vm.runInContext("closeFilledContours('M0 0 L20 0 L20 20')",runtime),'M0 0 L20 0 L20 20Z');
assert.equal(vm.runInContext("refinedArtMode=false;closeFilledContours('M0 0 L20 0 L20 20')",runtime),'M0 0 L20 0 L20 20');
console.log('Line-quality tests passed: 2,000 stable IDs, contour closure, legacy mode, and selective gap sealing.');
