const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const c=vm.createContext({pages:[{id:'old-page'}],drawArt(){}});
vm.runInContext(fs.readFileSync('illustrated-art.js','utf8'),c);
const pages=c.pages.slice(1),cache=fs.readFileSync('sw.js','utf8');
assert.equal(c.pages[0].id,'old-page');
assert.equal(pages.length,1000);
assert.equal(new Set(pages.map(p=>p.id)).size,1000);
const hashes=new Set();
for(const p of pages){
 assert.ok(p.illustrated&&p.name&&p.cat&&p.level);
 const b=fs.readFileSync(p.asset);
 assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');
 assert.equal(b.readUInt32BE(16),720);assert.equal(b.readUInt32BE(20),720);
 assert.ok(b.length>10000);assert.ok(cache.includes('"./'+p.asset+'"'));
 hashes.add(crypto.createHash('sha256').update(b).digest('hex'));
}
assert.equal(hashes.size,1000);
console.log('All 1000 unique illustrations validated and included in the offline cache.');
