// Each page in this collection is an independently rendered full illustration.
const illustratedCatalog=[
 {"id":"illustrated-magic-1","name":"The Fox and the Moonlit Library","cat":"Magic","level":"Detailed","asset":"illustrated/magic-0.png"},
 {"id":"illustrated-magic-2","name":"A Fairy’s Floating Flower Shop","cat":"Magic","level":"Medium","asset":"illustrated/magic-1.png"},
 {"id":"illustrated-magic-3","name":"The Little Dragon’s Treasure Map","cat":"Magic","level":"Detailed","asset":"illustrated/magic-2.png"},
 {"id":"illustrated-magic-4","name":"Mermaid’s Coral Palace","cat":"Magic","level":"Detailed","asset":"illustrated/magic-3.png"},
 {"id":"illustrated-animals-1","name":"Otter’s River Picnic","cat":"Animals","level":"Detailed","asset":"illustrated/animals-0.png"},
 {"id":"illustrated-animals-2","name":"The Penguin’s Snowy Sled","cat":"Animals","level":"Medium","asset":"illustrated/animals-1.png"},
 {"id":"illustrated-animals-3","name":"Rabbit’s Garden Train","cat":"Animals","level":"Detailed","asset":"illustrated/animals-2.png"},
 {"id":"illustrated-animals-4","name":"The Koala’s Rainy Day","cat":"Animals","level":"Medium","asset":"illustrated/animals-3.png"},
 {"id":"illustrated-adventure-1","name":"A Castle in the Clouds","cat":"Magic","level":"Medium","asset":"illustrated/adventure-0.png"},
 {"id":"illustrated-adventure-2","name":"The Underwater Explorer","cat":"Things","level":"Detailed","asset":"illustrated/adventure-1.png"},
 {"id":"illustrated-adventure-3","name":"Camping Beneath the Stars","cat":"Nature","level":"Medium","asset":"illustrated/adventure-2.png"},
 {"id":"illustrated-adventure-4","name":"The Moon’s Little Greenhouse","cat":"Space","level":"Detailed","asset":"illustrated/adventure-3.png"},
 {"id":"illustrated-whimsy-1","name":"The Puppy’s Bakery","cat":"Treats","level":"Detailed","asset":"illustrated/whimsy-0.png"},
 {"id":"illustrated-whimsy-2","name":"The Bumblebee’s Flower House","cat":"Nature","level":"Detailed","asset":"illustrated/whimsy-1.png"},
 {"id":"illustrated-whimsy-3","name":"The Royal Tea Garden","cat":"Magic","level":"Detailed","asset":"illustrated/whimsy-2.png"},
 {"id":"illustrated-whimsy-4","name":"The Woodland Music Parade","cat":"Animals","level":"Detailed","asset":"illustrated/whimsy-3.png"}
];
const illustratedImages=new Map();
for(const p of illustratedCatalog)pages.push({...p,illustrated:true,bg:'#f0e8ff'});
async function ensureIllustratedImage(p){
 if(!p.illustrated||illustratedImages.has(p.id))return;
 const img=await new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Illustration could not load.'));i.src=p.asset});
 if(illustratedImages.size>=8)illustratedImages.delete(illustratedImages.keys().next().value);
 illustratedImages.set(p.id,img);
}
const beforeIllustratedDraw=drawArt;
drawArt=function(canvas,id,hero=false){
 const p=illustratedCatalog.find(p=>p.id===id);if(!p)return beforeIllustratedDraw(canvas,id,hero);
 const img=illustratedImages.get(id);if(!img)throw Error('Illustration not loaded.');
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
};
