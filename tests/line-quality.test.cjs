const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const runtime={};vm.createContext(runtime);
vm.runInContext(fs.readFileSync('line-quality.js','utf8'),runtime);
const w=100,h=100,mask=new Uint8Array(w*h);
for(let x=25;x<=75;x++){if(x<48||x>49)mask[25*w+x]=1;mask[75*w+x]=1}
for(let y=25;y<=75;y++){mask[y*w+25]=mask[y*w+75]=1}
const sealed=runtime.sealContourGaps(mask,w,h,2);assert(sealed[25*w+48]&&sealed[25*w+49]);assert(!mask[25*w+48]);
const open=new Uint8Array(w*h);for(let x=20;x<80;x++)open[50*w+x]=1;
assert.deepEqual([...runtime.sealContourGaps(open,w,h,2)],[...open]);
// Fill and Stay in lines use the same region ownership. Exercise narrow
// pockets, antialiased edges, small gaps, and adjacent fills without a browser.
const aw=64,ah=64,alpha=new Uint8Array(aw*ah);
const point=(x,y)=>y*aw+x;
for(let x=12;x<=40;x++){
 if(x<25||x>28)alpha[point(x,12)]=255;
 alpha[point(x,40)]=255;
}
for(let y=12;y<=40;y++)alpha[point(12,y)]=alpha[point(40,y)]=255;
// A soft ink fringe shouldn't make otherwise light pixels unreachable.
for(let x=14;x<=38;x++)alpha[point(x,13)]=70;
// One-pixel white pocket in a thick printed feature.
for(let y=19;y<=25;y++)for(let x=19;x<=25;x++)alpha[point(x,y)]=255;
alpha[point(22,22)]=0;
const map=runtime.buildColoringRegions(alpha,aw,ah);
const inside=runtime.coloringRegionAt(map,30,30),outside=runtime.coloringRegionAt(map,3,3),tiny=runtime.coloringRegionAt(map,22,22);
assert.ok(inside&&outside&&tiny);
assert.notEqual(inside,outside,'a small gap must be sealed');
assert.notEqual(inside,tiny,'a tiny closed pocket must not disappear');
assert.equal(runtime.coloringRegionAt(map,22,21),tiny,'a near miss should reach the tiny space');
assert.equal(runtime.coloringRegionAt(map,30,13),inside,'soft antialias pixels remain directly tappable');
const pixels=new Uint8ClampedArray(aw*ah*4);
runtime.colorRegionPixels(pixels,map,inside,255,0,0);
assert.equal(pixels[point(30,30)*4],255);
assert.equal(pixels[point(3,3)*4+3],0,'fill must not spill to the outside');
assert.equal(pixels[point(22,22)*4+3],0,'adjacent tiny region must not be recolored');
runtime.colorRegionPixels(pixels,map,tiny,0,0,255);
assert.equal(pixels[point(22,22)*4+2],255);
assert.equal(pixels[point(30,30)*4],255,'second fill leaves adjacent color intact');
for(let j=0;j<alpha.length;j++)if(alpha[j]<=96){
 assert.ok(map.labels[j],'all light pixels, including repaired gaps, remain tappable');
 assert.equal(map.paintLabels[j],map.labels[j],'every open pixel has one consistent paint owner');
}
assert.equal(runtime.coloringRegionAt(map,-1,0),0);
const block=new Uint8Array(aw*ah);for(let y=10;y<50;y++)for(let x=10;x<50;x++)block[y*aw+x]=255;
const thick=runtime.buildColoringRegions(block,aw,ah);
assert.equal(runtime.coloringRegionAt(thick,30,30),0,'solid black printed details are not fill targets');
console.log('Fill tests passed: small-gap containment, tiny islands, assisted taps, antialiased edges and no adjacent-region spill.');
for(const file of ['art.js','more-art.js','mega-art.js','wonder-art.js','storybook-art.js'])vm.runInContext(fs.readFileSync(file,'utf8'),runtime);
assert.equal(vm.runInContext('pages.length',runtime),2000);
assert.equal(vm.runInContext('new Set(pages.map(p=>p.id)).size',runtime),2000);
assert.equal(vm.runInContext("closeFilledContours('M0 0 L20 0 L20 20')",runtime),'M0 0 L20 0 L20 20Z');
assert.equal(vm.runInContext("refinedArtMode=false;closeFilledContours('M0 0 L20 0 L20 20')",runtime),'M0 0 L20 0 L20 20');
console.log('Line-quality tests passed: 2,000 stable IDs, contour closure, legacy mode, and selective gap sealing.');

// Retiring the photo converter must not orphan personal pages saved by older versions.
const personal=vm.createContext({drawArt(){},pages:[],pageIndex:new Map(),localStorage:{length:1,key(){return 'sprout-personal-test'},getItem(){return JSON.stringify({id:'personal-saved-test-123',name:'Existing picture',outline:'data:image/png;base64,AAAA',level:'Medium',created:123})}}});
vm.runInContext(fs.readFileSync('personal-pages.js','utf8'),personal);
(async()=>{
 await vm.runInContext('loadPersonalPages(null)',personal);
 assert.equal(vm.runInContext('personalPages.size',personal),1);
 assert.equal(vm.runInContext("pageIndex.get('personal-saved-test-123').name",personal),'Existing picture');
 assert.equal(vm.runInContext("pageIndex.get('personal-saved-test-123').personal",personal),true);
 assert.ok(!fs.readFileSync('index.html','utf8').includes('id="photoOpen"'));
 assert.ok(!fs.readFileSync('index.html','utf8').includes('id="photoDialog"'));
 console.log('Personal page compatibility and retired photo converter tests passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
