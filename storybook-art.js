// Color Sprout 2.0: 200 new subject designs and 800 original themed
// compositions. Stable identifiers ensure previous saved artwork is unchanged.
const storybookGroups=[
['Magic','Royal portrait','royal','palace','tiara','Rosebud Princess','Star Princess','Sunflower Princess','Moon Princess','Princess of the Garden'],
['Magic','Fairy hollow','fairy','garden','flowercrown','Dewdrop Fairy','Buttercup Fairy','Ember Fairy','Snow Fairy','Twilight Fairy'],
['Magic','Enchanted ponies','pony','meadow','crystal','Rainbow Pony','Petal Unicorn','Moonlight Pony','Starlight Unicorn','Cloud Pony'],
['Magic','Dragon valley','dragon','mountain','dragonegg','Forest Hatchling','Cloud Dragon','Ruby Dragon','Frost Dragon','Sleepy Dragon'],
['Magic','Mermaid lagoon','mermaid','ocean','seahorse','Pearl Shell Mermaid','Coral Reef Mermaid','Princess of the Deep','Bubble Mermaid','Starfish Mermaid'],
['Magic','Tiny woodland kingdom','sprite','woods','mushrooms','Acorn Elf','Toadstool Gnome','Woodland Pixie','Moss Keeper','Berry Sprite'],
['Magic','Castle adventures','castle','palace','shield','Round Tower Castle','Mountain Citadel','Garden Palace','Moon Castle','Charming Drawbridge'],
['Magic','Fairy village','house','woods','door','Teapot Cottage','Pumpkin Cottage','Flower Cottage','Acorn Cottage','Fairy Mushroom House'],
['Magic','Royal parade','carriage','palace','ballgown','Pumpkin Coach','Royal Sleigh','Flower Carriage','Moon Coach','Heart Carriage'],
['Magic','Dress-up wardrobe','shoes','shop','tutu','Ballet Slippers','Flower Sandals','Royal Boots','Sparkle Shoes','Rain Boots with Hearts'],
['Magic','Royal jewel box','jewels','palace','treasure','Pearl Necklace','Gem Bracelet','Heart Pendant','Royal Earrings','Butterfly Brooch'],
['Magic','Wing workshop','wings','meadow','wand','Fairy Wings','Dragon Wings','Angel Wings','Butterfly Wings','Star Wings'],
['Nature','Fantasy garden','fantasyplant','garden','seedpacket','Bellflower Tree','Heart Vine','Star Blossom Tree','Crystal Flower','Rainbow Fern'],
['Animals','Woodland wildlife','woodanimal','woods','acorn','Red Squirrel','Badger Cub','Little Porcupine','Pine Marten','Woodland Hare'],
['Animals','Safari trail','safari','savanna','giraffe','Baby Tapir','Little Warthog','Okapi Calf','Meerkat Lookout','Baby Wildebeest'],
['Animals','Bird sanctuary','bird','meadow','birdhouse','Little Puffin','Blue Jay','Hummingbird','Pelican','Sleeping Owl'],
['Animals','Reef expedition','reef','ocean','sea-turtle','Lobster Family','Sea Cucumber','Angelfish','Hermit Crab','Jellyfish Bloom'],
['Nature','Insect hotel','insect','garden','daisy','Ladybird','Stag Beetle','Cicada','Lacewing','Little Grasshopper'],
['Animals','Cozy pets','pet','room','teddybear','Floppy-Eared Puppy','Fluffy Kitten','Lop Bunny','Fancy Guinea Pig','Spotted Puppy'],
['Animals','Farm nursery','farm','farm','barn','Little Alpaca','Baby Duckling','Newborn Foal','Baby Goat Kid','Calf in the Clover'],
['Animals','Dinosaur discovery','dino','mountain','fern','Baby Ankylosaur','Little Parasaurolophus','Triceratops Calf','Pterodactyl Chick','Stegosaurus Hatchling'],
['Animals','Reptile retreat','reptile','savanna','cactus','Frilled Lizard','Box Turtle','Komodo Hatchling','Little Iguana','Chubby Tortoise'],
['Nature','Blooming bouquets','flower','garden','wateringcan','Hydrangea Posy','Peony Bouquet','Iris Stem','Lavender Bunch','Poppy Trio'],
['Nature','Four-season forest','tree','woods','pine','Willow by the Water','Birch Grove','Cherry Blossom Tree','Orange Grove','Maple in Autumn'],
['Nature','Vegetable patch','vegetable','farm','wheelbarrow','Carrot Bunch','Broccoli Crown','Sweet Peppers','Pea Pod','Radish Basket'],
['Treats','Frosted bakery','dessert','shop','cakepop','Layered Cheesecake','Éclair Trio','Fruit Tart','Cupcake Tower','Cinnamon Roll'],
['Treats','Fruit orchard','fruit','garden','strawberry','Peach Pair','Pineapple Crown','Grapevine Cluster','Kiwi Halves','Cherry Bunch'],
['Treats','Picnic snacks','snack','meadow','sandwich','Cheese and Crackers','Soft Pretzel Bites','Onigiri Lunch','Waffle Sandwich','Happy Bagel'],
['Treats','Sweet drinks','drink','shop','teacup','Bubble Tea','Hot Cocoa','Fruit Smoothie','Orange Juice','Strawberry Soda'],
['Things','Music recital','instrument','room','violin','Trumpet','Harp','Tambourine','Flute','Accordion'],
['Things','Airfield','aircraft','sky','plane','Biplane','Hot Air Balloon','Glider','Rescue Chopper','Airship'],
['Things','Train journey','train','town','bus','Steam Locomotive','Passenger Coach','Freight Wagon','High-Speed Train','Caboose'],
['Things','Little neighborhood','building','town','bakery','Cozy Bookshop','Fire Station','Toy Store','Post Office','Flower Shop'],
['Things','School art day','school','room','crayonbox','Paint Palette','Scissors and Paper','Glue and Shapes','Lunchbox','Art Easel'],
['Things','Construction crew','machine','town','bulldozer','Dump Truck','Cement Mixer','Crane Truck','Road Roller','Forklift'],
['Space','Robot workshop','robot','room','satellite','Explorer Bot','Round Helper','Wheeled Robot','Little Repair Bot','Friendly Space Droid'],
['Space','Planet explorer','planet','space','telescope','Ringed Planet','Crater Moon','Ocean Planet','Crystal Comet','Swirling Nebula'],
['Space','Future astronauts','spacer','space','shuttle','Moon Explorer','Rocket Pilot','Mars Scientist','Space Gardener','Star Cartographer'],
['Nature','Camping trip','camp','woods','camper','Tent and Lantern','Campfire','Trail Backpack','Canoe at Camp','Hiking Boots'],
['Nature','Snow day','winter','snow','sled','Snowy Cabin','Snow Globe Village','Snowman Family','Winter Mittens','Ski Lodge']
];
const storybookSubjects=new Map(),storybookScenes=new Map();
for(const [g,group] of storybookGroups.entries()){
 const [cat,title,type,bg,extra,...names]=group;
 for(const [v,name] of names.entries()){
  const id='storybook-subject-'+g+'-'+v,m={id,name,cat,type,bg,v};storybookSubjects.set(id,m);
  pages.push({id,name,cat,bg:sproutColors[cat],level:[0,1,2,3,4].includes(g)?'Medium':v%3===0?'Easy':'Medium'});
 }
 const keys=names.map((_,v)=>'storybook-subject-'+g+'-'+v).concat(extra);
 const nameOf=k=>storybookSubjects.get(k)?.name||wonderMap.get(k)?.name||megaName(k);
 for(let a=0;a<4;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<6;c++){
  const subjects=[keys[a],keys[b],keys[c]],id='storybook-scene-'+g+'-'+a+b+c;
  storybookScenes.set(id,{subjects,cat,bg,g,variant:(a*7+b*3+c)%5});
  pages.push({id,name:title+': '+subjects.map(nameOf).join(' / '),cat,bg:sproutColors[cat],level:'Detailed'});
 }
}
function storybookSubject(ctx,key,x,y,s=1,flip=false){
 const m=storybookSubjects.get(key);if(!m){wonderSubject(ctx,key,x,y,s,flip);return}
 ctx.save();ctx.translate(x,y);ctx.scale(flip?-s:s,s);ctx.translate(-200,-200);ctx.lineWidth=4.8/Math.pow(s,.24);
 const {P,L,E,C,D,R,S,H,eyes,smile,flower,cloud,grass,sun,leaf,tree}=sproutArtist(ctx),v=m.v;
 const diamond=(x,y,r)=>P('M'+x+' '+(y-r)+' L'+(x+r*.65)+' '+y+' L'+x+' '+(y+r)+' L'+(x-r*.65)+' '+y+'Z');
 const petal=(x,y,r)=>{for(let i=0;i<5;i++){let a=i*6.283/5;E(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.51,r*.29,a)}C(x,y,r*.27)};
 const bow=(x,y,r)=>{P('M'+x+' '+y+' Q'+(x-r)+' '+(y-r)+' '+(x-r)+' '+y+' Q'+(x-r)+' '+(y+r)+' '+x+' '+y+' Q'+(x+r)+' '+(y+r)+' '+(x+r)+' '+y+' Q'+(x+r)+' '+(y-r)+' '+x+' '+y+'Z');C(x,y,r*.18)};
 const badge=(x,y,r)=>{if(v===0)flower(x,y,r);else if(v===1)S(x,y,r);else if(v===2)H(x,y,r);else if(v===3)diamond(x,y,r);else C(x,y,r)};
 const leg=(x,y)=>{R(x-20,y,40,55,13);E(x,y+47,26,13)};
 const face=(x,y,rx,ry)=>{E(x,y,rx,ry);eyes(x,y-7,rx*.9,Math.max(4,rx*.105));smile(x,y+ry*.34,rx*.4)};
 const wings=(x,y,r)=>{for(let f of [-1,1]){ctx.save();ctx.translate(x,y);ctx.scale(f,1);P('M0 0 Q30 '+(-r)+' '+r+' '+(-r*.9)+' Q'+(r*1.17)+' '+(-r*.2)+' 12 30 Q'+(r*.9)+' 26 '+(r*.72)+' '+(r*.85)+' Q30 '+(r*.7)+' 0 15Z');L('M12 0 Q'+(r*.5)+' '+(-r*.42)+' '+(r*.82)+' '+(-r*.72)+' M12 25 Q'+(r*.45)+' '+(r*.4)+' '+(r*.58)+' '+(r*.68));ctx.restore()}};
 const hoof=(x,y)=>{R(x-20,y,40,66,8);L('M'+(x-20)+' '+(y+48)+' H'+(x+20))};
 switch(m.type){
 case 'royal':case 'fairy':case 'mermaid':{
  const fairy=m.type==='fairy',mer=m.type==='mermaid';
  if(fairy)wings(200,206,126);
  P('M118 134 Q101 43 200 40 Q299 43 282 134 L291 213 Q200 244 109 213Z');
  if(v===1||v===4){E(116,102,29,43,-.3);E(284,102,29,43,.3)}else if(v===3){C(200,45,35)}
  E(200,125,70,71);P('M130 111 Q118 48 200 48 Q270 49 270 111 Q215 105 200 75 Q170 116 130 111Z');eyes(200,127,63,7);smile(200,152,29);
  if(v===0||v===2){P('M154 47 L146 21 L181 39 L200 10 L219 39 L254 21 L246 47Z');badge(200,34,12)}else if(v===1){petal(252,76,24)}else if(v===3){S(246,52,23)}else{flower(150,67,19);flower(250,67,19)}
  P('M174 182 Q150 184 139 218 L105 261 Q112 275 132 268 L176 231 H224 L268 268 Q288 275 295 261 L261 218 Q250 184 226 182Z');
  if(mer){P('M174 229 H226 Q276 261 247 299 Q224 329 277 332 Q313 297 352 315 L310 356 L257 350 Q161 348 164 288Z');for(let yy=249;yy<=302;yy+=18)L('M175 '+yy+' q14 15 28 0 q14 15 28 0');L('M275 337 Q308 323 333 324');badge(200,208,15)}
  else{P('M174 231 H226 Q253 267 314 348 Q200 380 86 348 Q147 267 174 231Z');if(fairy){for(let i=0;i<5;i++){let xx=118+i*33;P('M'+xx+' 307 Q'+(xx+15)+' 263 '+(xx+32)+' 307 Q'+(xx+15)+' 348 '+xx+' 307Z')}}else{L('M174 239 Q160 304 136 358 M226 239 Q240 304 264 358');for(let xx of [135,200,265])badge(xx,328,16)}badge(200,206,15);R(175,224,50,14,5)}
  break;}
 case 'pony':{
  E(230,251,115,71);for(let xx of [152,195,256,298])hoof(xx,276);
  P('M321 222 Q388 197 375 277 Q365 305 335 286 Q361 245 321 250Z');L('M347 238 Q376 238 360 278');
  P('M112 215 Q76 176 98 109 Q154 64 221 130 L209 259Z');
  P('M116 126 L98 69 Q121 70 145 110Z');P('M185 111 L209 67 Q225 88 212 136Z');
  E(139,181,72,65);E(109,205,46,27);C(98,203,6);D(148,169,10);smile(109,219,19);
  P('M151 113 Q193 88 205 142 Q244 166 213 215 Q186 204 175 160 Q130 153 151 113Z');L('M175 120 Q205 149 201 181');
  if(v===1||v===3){P('M140 114 L132 45 L165 106Z');L('M135 69 L153 83 M141 91 L160 100')}
  if(v===4||v===0)wings(260,229,57);
  badge(260,258,23);if(v===2)S(201,80,16);break;}
 case 'dragon':{
  P('M284 260 Q359 246 357 192 Q393 256 354 300 Q317 323 279 291Z');for(let i=0;i<4;i++)P('M'+(295+i*17)+' '+(244-i*8)+' l6 -22 l15 18Z');
  if(v!==4)wings(204,205,94);E(208,266,94,87);E(207,272,46,58);for(let yy of [245,266,288])L('M174 '+yy+' Q207 '+(yy+12)+' 240 '+yy);E(153,336,43,23);E(263,336,43,23);
  P('M119 115 L99 60 Q141 67 153 112 M247 115 L280 60 Q285 100 267 126');
  E(195,146,94,77);E(195,176,66,35);eyes(195,133,69,9);C(170,167,5);C(220,167,5);smile(194,181,35);
  for(let i=0;i<3;i++)P('M'+(160+i*31)+' 80 l15 -31 l14 31Z');if(v===2)diamond(196,108,17);if(v===3){S(152,280,15);S(261,282,15)}if(v===4)L('M156 132 q12 14 24 0 M211 132 q12 14 24 0');else badge(208,310,13);break;}
 case 'sprite':{
  leg(154,302);leg(246,302);P('M131 208 Q200 184 269 208 L294 310 Q200 338 106 310Z');R(145,271,110,17,5);badge(200,279,14);
  P('M128 143 L81 119 L113 192 L139 177 M272 143 L319 119 L287 192 L261 177');face(200,174,74,67);
  if(v===0){P('M109 132 Q110 44 200 45 Q290 44 291 132Z');for(let i=0;i<5;i++)L('M'+(126+i*32)+' 101 l16 15')}
  else if(v===1){P('M67 131 Q70 57 200 27 Q330 57 333 131 Q200 159 67 131Z');for(let xx of [125,200,275])C(xx,100,16)}
  else if(v===2){wings(200,205,86);S(200,65,35)}
  else if(v===3){P('M96 135 Q123 47 211 48 L298 135Z');for(let xx of [140,190,240])leaf(xx,110,23,.7)}
  else{for(let [xx,yy] of [[148,83],[200,61],[252,83]])C(xx,yy,31);leaf(200,35,26,.8)}
  break;}
 case 'castle':{
  const tall=v===1||v===3;R(80,160,240,190,4);
  for(let xx of [69,256]){R(xx,107,75,242,4);if(v===0||v===3){P('M'+(xx-10)+' 107 L'+(xx+37)+' '+(tall?23:48)+' L'+(xx+85)+' 107Z');C(xx+37,127,12)}else{P('M'+xx+' 107 V80 H'+(xx+18)+' V96 H'+(xx+36)+' V80 H'+(xx+55)+' V96 H'+(xx+75)+' V107Z')}R(xx+23,164,29,69,9);L('M'+(xx+37)+' 165 V233')}
  R(148,113,104,120,6);P('M138 113 L200 '+(tall?24:66)+' L262 113Z');C(200,157,20);L('M200 137 V177 M180 157 H220');
  P('M160 350 V274 Q200 222 240 274 V350Z');L('M200 253 V350');if(v===4){P('M160 350 L126 378 H274 L240 350Z')}else if(v===2){flower(105,311,19);flower(293,311,19)}else badge(200,81,18);
  for(let yy of [246,279,315]){L('M81 '+yy+' H143 M257 '+yy+' H320')}break;}
 case 'house':{
  R(97,177,206,172,28);P('M170 350 V266 Q200 228 230 266 V350Z');C(215,305,5);R(114,219,43,46,8);R(243,219,43,46,8);L('M135 220 V264 M114 242 H157 M264 220 V264 M243 242 H286');
  if(v===0){P('M77 170 Q58 126 43 140 Q70 80 123 133 Q200 73 264 137 Q334 91 355 152 L303 180 H97Z');R(177,72,46,35,10);C(200,65,12)}
  else if(v===1){E(200,150,145,79);E(200,150,101,79);E(200,150,43,79);R(188,47,24,38,4)}
  else if(v===2){for(let i=0;i<6;i++)E(200+Math.cos(i*Math.PI/3)*64,131+Math.sin(i*Math.PI/3)*39,69,39,i*Math.PI/3);C(200,131,34)}
  else if(v===3){P('M64 179 Q69 52 200 53 Q331 52 336 179Z');for(let yy of [105,132,159])L('M83 '+yy+' Q200 '+(yy+20)+' 317 '+yy)}
  else{P('M44 179 Q65 91 200 43 Q335 91 356 179 Q200 207 44 179Z');for(let [xx,yy] of [[132,126],[200,90],[268,126]])C(xx,yy,20)}
  flower(77,335,22);flower(323,335,22);break;}
 case 'carriage':{
  for(let xx of [111,289]){C(xx,302,52);C(xx,302,34);C(xx,302,9);for(let i=0;i<6;i++){let a=i*Math.PI/3;L('M'+(xx+Math.cos(a)*12)+' '+(302+Math.sin(a)*12)+' L'+(xx+Math.cos(a)*33)+' '+(302+Math.sin(a)*33))}}
  if(v===0)E(200,198,123,94);else if(v===1)P('M65 167 H335 L309 263 Q200 285 91 263Z');else if(v===2){P('M72 232 Q200 40 328 232 L296 270 H104Z');for(let xx of [112,200,288])flower(xx,230,24)}
  else if(v===3)P('M61 245 Q131 113 236 91 Q185 209 334 220 L300 269 H98Z');else H(200,180,136);
  R(167,160,66,100,15);L('M200 161 V260 M167 209 H233');P('M163 128 L200 84 L237 128Z');badge(200,127,12);L('M59 273 H341');break;}
 case 'shoes':{
  for(let i=0;i<2;i++){ctx.save();ctx.translate(117+i*167,202);ctx.rotate(i?.16:-.16);
  if(v===2||v===4){P('M-52 -119 H52 L48 45 Q89 81 49 117 H-65 Q-82 87 -50 55Z');R(-51,-120,103,28,5);L('M-48 48 H47');badge(0,-38,24)}
  else{P('M-51 -70 Q-69 6 -71 56 Q-77 103 0 112 Q77 103 71 56 Q69 6 51 -70Z');E(0,-28,34,49);P('M-61 35 Q0 53 61 35 L68 72 Q0 88 -68 72Z');if(v===0)bow(0,65,25);else badge(0,64,24);if(v===1||v===3)L('M-36 -15 L36 15 M36 -15 L-36 15')}
  ctx.restore()}break;}
 case 'jewels':{
  if(v===0||v===1){const rx=v===0?122:107,ry=v===0?132:63;for(let i=0;i<15;i++){let a=i*Math.PI*2/15;C(200+rx*Math.cos(a),185+ry*Math.sin(a),20)}if(v===0)H(200,337,39);else diamond(200,185,45)}
  else if(v===2){E(200,149,123,109,0,false);C(200,263,14);H(200,304,65);H(200,304,37)}
  else if(v===3){for(let xx of [120,280]){C(xx,80,25);P('M'+xx+' 105 Q'+(xx-78)+' 204 '+xx+' 263 Q'+(xx+78)+' 204 '+xx+' 105Z');diamond(xx,198,35);C(xx,290,16)}}
  else{wings(200,190,125);E(200,190,19,81);diamond(200,190,30);C(200,95,14)}break;}
 case 'wings':{wings(200,191,143);E(200,195,19,87);for(let f of [-1,1]){ctx.save();ctx.translate(200,190);ctx.scale(f,1);for(let i=0;i<3;i++)badge(56+i*22,-32-i*23,12+i*3);badge(67,62,20);ctx.restore()}if(v===1){L('M200 95 V304')}if(v===2){for(let y of [152,190,228])E(200,y,20,13)}break;}
 case 'fantasyplant':{
  P('M132 303 H268 L245 357 H155Z');P('M122 286 H278 V307 H122Z');L('M200 285 Q181 170 200 77');
  for(let f of [-1,1])for(let j=0;j<3;j++){let yy=245-j*55,xx=200+f*(45+j*7);L('M200 '+(yy+16)+' Q'+(200+f*21)+' '+yy+' '+xx+' '+(yy-25));if(v===1)H(xx,yy-30,30);else if(v===2)S(xx,yy-30,32);else if(v===3)diamond(xx,yy-30,32);else leaf(xx,yy-30,31,f*.7)}
  if(v===0){for(let xx of [155,200,245])E(xx,85,26,41);L('M128 109 H272')}else if(v===1)H(200,67,38);else if(v===2)S(200,67,42);else if(v===3)diamond(200,65,43);else{for(let i=0;i<5;i++)leaf(200+(i-2)*20,78+Math.abs(i-2)*12,36,(i-2)*.35)}break;}
 case 'woodanimal':case 'safari':case 'pet':case 'farm':{
  const kind=m.type, long=kind==='farm'&&(v===0||v===2||v===3||v===4)||kind==='safari'&&v===2;
  if(kind==='woodanimal'){
   if(v===0)P('M270 281 Q354 262 345 161 Q404 188 367 268 Q342 302 270 303Z');
   if(v===2){P('M87 270 L48 233 L79 218 L54 187 L93 185 L75 151 L118 164 L126 129 L160 161 L201 130 L224 162 L257 137 L270 179 L313 159 L301 199 L348 192 L326 232 L352 252 L312 277Z')}
   if(v===3)P('M277 280 Q365 253 365 300 Q324 336 277 312Z');
  }
  if(kind==='safari'&&v===3){E(200,246,56,101);E(200,250,31,69);E(148,338,35,15);E(252,338,35,15);E(147,245,16,38,.42);E(253,245,16,38,-.42)}
  else if(long){E(231,253,110,67);for(let xx of [154,199,265,306])leg(xx,282);R(101,144,68,123,25);P('M329 234 Q362 227 355 196 L370 203 Q389 257 330 264Z');if(kind==='safari'&&v===2){for(let xx of [154,199,265,306])L('M'+(xx-20)+' 293 H'+(xx+20)+' M'+(xx-20)+' 311 H'+(xx+20))}}
  else {E(200,248,113,97);E(200,269,57,59);E(140,329,45,22);E(260,329,45,22);if(kind==='pet'&&v===4){C(135,255,24);C(269,283,17)}}
  const hx=long?135:200,hy=long?122:158,rx=long?64:89;
  let ear=(f)=>{let ex=hx+f*rx*.75;
   if((kind==='pet'&&v===2)||(kind==='woodanimal'&&v===4)){E(ex,hy-78,24,62,f*.17);E(ex,hy-78,10,44,f*.17)}
   else if(kind==='pet'&&(v===0||v===4)){E(ex+f*16,hy+15,30,68,f*-.23)}
   else if(kind==='pet'&&v===1||kind==='woodanimal'&&v===3){P('M'+(ex-27)+' '+(hy-35)+' L'+ex+' '+(hy-96)+' L'+(ex+23)+' '+(hy-35)+'Z')}
   else if(kind==='farm'&&(v===0||v===2)){E(ex,hy-51,v===0?15:18,v===0?45:35,f*.26)}else if(kind==='farm'&&v===1){E(ex,hy-43,24,33,f*.3)}
   else C(ex,hy-46,28);
  };ear(-1);ear(1);
  if(kind==='farm'&&v===3||kind==='safari'&&v===4){P('M'+(hx-53)+' '+(hy-51)+' Q'+(hx-91)+' '+(hy-105)+' '+(hx-45)+' '+(hy-101)+' L'+(hx-22)+' '+(hy-55)+'Z');P('M'+(hx+53)+' '+(hy-51)+' Q'+(hx+91)+' '+(hy-105)+' '+(hx+45)+' '+(hy-101)+' L'+(hx+22)+' '+(hy-55)+'Z')}
  E(hx,hy,rx,rx*.84);
  if(kind==='woodanimal'&&v===1){E(hx-34,hy,25,60,-.34);E(hx+34,hy,25,60,.34)}if(kind==='pet'&&v===1){for(let f of [-1,1])for(let j=0;j<3;j++)L('M'+(hx+f*45)+' '+(hy+18+j*9)+' l'+(f*51)+' '+(j*7-7))}
  if(kind==='farm'&&v===1){P('M'+(hx-32)+' '+(hy+20)+' Q'+hx+' '+(hy+5)+' '+(hx+32)+' '+(hy+20)+' Q'+hx+' '+(hy+49)+' '+(hx-32)+' '+(hy+20)+'Z')}
  else if(kind==='safari'&&(v===0||v===1)){E(hx,hy+36,45,29);if(v===1){for(let f of [-1,1])P('M'+(hx+f*33)+' '+(hy+42)+' q'+(f*36)+' -3 '+(f*34)+' -28 q'+(f*6)+' 36 '+(-f*35)+' 47Z')}C(hx-13,hy+34,5);C(hx+13,hy+34,5)}
  else{E(hx,hy+25,rx*.48,rx*.33);E(hx,hy+14,rx*.16,rx*.10);smile(hx,hy+35,rx*.35)}
  eyes(hx,hy-5,rx*.81,8);if(kind==='farm'&&v===0){for(let xx of [180,221,262])for(let yy of [228,266])L('M'+xx+' '+yy+' q9 -13 18 0');for(let xx of [112,135,158])E(xx,hy-54,15,13)}if(kind==='farm'&&v===2){P('M167 82 Q211 93 191 154 L172 175 Q180 127 167 82Z');L('M185 105 Q196 126 178 153')}if(kind==='pet')bow(200,231,34);if(kind==='farm'&&v===4){C(250,228,27);C(283,258,19)}if(kind==='woodanimal'&&v===4)flower(270,285,22);break;}
 case 'bird':{
  if(v===2){P('M233 169 Q319 79 353 70 Q363 136 265 202Z');P('M258 260 L335 317 L281 329 L246 287Z')}
  else if(v===3){P('M247 266 L320 316 L274 320 L235 285Z')}
  E(204,236,v===2?75:101,94);
  E(236,240,61,38,-.55);L('M222 225 Q247 247 269 244');
  E(165,141,66,64);E(151,150,39,43);D(154,133,9);
  if(v===0){P('M111 133 L49 154 L111 177Z');L('M54 154 H111 M84 144 V166')}
  else if(v===2)P('M105 136 L19 112 L102 155Z');
  else if(v===3){P('M107 131 L27 138 L29 171 Q85 215 115 159Z');L('M29 155 Q71 167 109 151')}
  else if(v===4){E(135,138,29,33);E(194,138,29,33);D(135,138,11);D(194,138,11);P('M152 160 H177 L165 179Z');P('M112 101 L106 71 L148 91 M183 91 L223 71 L217 104')}
  else {P('M110 135 L71 149 L110 163Z');P('M144 82 L176 44 L204 90Z')}
  if(v!==2){for(let xx of [163,235]){R(xx-7,316,14,36,4);E(xx,352,25,8)}}
  if(v===1)for(let yy of [214,242,266])L('M220 '+yy+' q23 10 42 0');break;}
 case 'reef':{
  if(v===0){E(200,226,57,94);for(let yy of [183,209,235,261])L('M148 '+yy+' Q200 '+(yy+20)+' 252 '+yy);for(let f of [-1,1]){E(200+f*108,135,46,62,f*.5);P('M'+(200+f*70)+' 143 l'+(f*46)+' -43 l'+(f*13)+' 47Z');for(let yy of [215,247,279])L('M'+(200+f*50)+' '+yy+' Q'+(200+f*114)+' '+(yy-22)+' '+(200+f*133)+' '+(yy+15))}eyes(200,134,52,7);P('M156 309 L125 351 H275 L244 309Z')}
  if(v===1){P('M61 221 Q50 124 146 106 Q281 75 335 163 Q378 255 286 299 Q168 335 86 277Z');for(let yy of [148,190,232,274])for(let xx of [126,171,216,261])C(xx,yy,8);eyes(89,219,33,6);smile(89,238,21)}
  if(v===2){P('M80 197 L37 114 L37 287 L85 241 M164 142 L201 38 L242 156 M175 253 L222 353 L257 241');E(206,200,119,72);for(let xx of [136,183,230])L('M'+xx+' 135 Q'+(xx+32)+' 200 '+xx+' 265');D(277,186,11);smile(296,214,19)}
  if(v===3){P('M112 272 Q39 209 117 149 Q186 72 268 124 Q322 161 283 228 Q246 290 188 251 Q148 212 187 181 Q221 159 241 195',false);E(241,270,57,46);for(let f of [-1,1]){E(241+f*98,261,42,33,-f*.5);for(let yy of [278,301,324])L('M'+(241+f*39)+' '+yy+' l'+(f*63)+' 25');R(241+f*20-5,212,10,26,3);C(241+f*20,209,12);D(241+f*20,209,4)}smile(241,283,26)}
  if(v===4){P('M69 195 Q58 72 200 63 Q342 72 331 195 Q311 229 289 195 Q268 229 246 195 Q224 229 200 195 Q176 229 154 195 Q132 229 111 195 Q89 229 69 195Z');for(let xx of [104,152,200,248,296])L('M'+xx+' 205 q-30 30 0 60 q30 30 0 73');eyes(200,145,72,9);smile(200,172,42);for(let xx of [123,200,277])C(xx,100,11)}break;}
 case 'insect':{
  for(let f of [-1,1])for(let yy of [150,220,280])L('M200 '+yy+' L'+(200+f*112)+' '+(yy-21)+' L'+(200+f*148)+' '+(yy+11));
  if(v===2||v===3)wings(200,222,118);
  E(200,221, v===0?92:49,112);E(200,120,50,42);eyes(200,115,38,6);smile(200,137,18);
  L('M179 85 Q154 55 131 41 M221 85 Q246 55 269 41');C(131,41,8);C(269,41,8);
  if(v===0){L('M200 153 V333');for(let [xx,yy] of [[152,184],[246,184],[141,235],[259,235],[176,289],[224,289]])C(xx,yy,19)}
  else if(v===1){P('M165 104 Q97 73 116 27 L152 53 L178 27 L166 84 M235 104 Q303 73 284 27 L248 53 L222 27 L234 84');L('M200 163 V327')}
  else if(v===2||v===3){for(let yy of [181,222,264])L('M157 '+yy+' H243');if(v===3){for(let f of [-1,1]){E(200+f*90,199,22,55,f*.5, false);L('M'+(200+f*28)+' 187 L'+(200+f*119)+' 143 M'+(200+f*28)+' 215 L'+(200+f*106)+' 270')}}else{P('M161 118 Q200 83 239 118 L225 148 H175Z');eyes(200,112,34,6)}}
  else {P('M166 224 L73 286 L99 344 L191 286 M234 224 L327 286 L301 344 L209 286');L('M95 306 L160 253 M305 306 L240 253')}break;}
 case 'dino':case 'reptile':{
  let d=m.type==='dino';
  if(v===3&&d){wings(200,203,138);E(200,235,46,92);P('M155 135 L93 159 L156 172Z');C(194,135,48);P('M213 97 L197 47 L166 94Z');D(177,130,8);break}
  P('M269 244 Q343 243 371 172 Q395 277 289 300Z');E(200,252,114,82);for(let xx of [127,175,245,294])hoof(xx,282);
  if(!d&&(v===1||v===4)){E(201, v===4?221:237,117,v===4?113:97);E(201, v===4?221:237,87,v===4?88:76);if(v===1){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;L('M200 237 L'+(200+Math.cos(a)*83)+' '+(237+Math.sin(a)*72))}C(200,237,27)}else{for(let [xx,yy] of [[161,181],[239,181],[200,230],[161,273],[239,273]])diamond(xx,yy,29)}}
  else if(d&&(v===0||v===4)){for(let i=0;i<5;i++){let xx=124+i*43;P('M'+(xx-20)+' 189 L'+xx+' '+(121+Math.abs(i-2)*13)+' L'+(xx+21)+' 189Z')}if(v===0)C(368,180,24)}
  else if(!d&&(v===0||v===3)){for(let i=0;i<6;i++)P('M'+(110+i*33)+' 188 l17 -28 l12 30Z')}
  if(d&&v===2||!d&&v===0){C(101,145,84);for(let i=0;i<6;i++){let a=(i+1)*Math.PI/4;C(101+Math.cos(a)*66,145+Math.sin(a)*66,11)}}
  if(d&&v===1)P('M130 111 Q174 43 213 81 Q182 115 142 147Z');
  E(112,171,77,65);E(80,199,45,27);D(123,160,10);C(66,194,5);smile(80,211,25);
  if(d&&v===2){P('M67 132 L34 86 L94 121Z');P('M129 115 L142 58 L155 131Z')}for(let xx of [179,232,278])if(!(m.type==='reptile'&&(v===1||v===4)))badge(xx,253,13);break;}
 case 'flower':{
  for(let i=0;i<3;i++){let xx=[105,200,295][i],yy=[140,83,142][i];L('M200 343 Q'+xx+' 230 '+xx+' '+yy);leaf((xx+200)/2-23,238+i*11,35,-.75);leaf((xx+200)/2+22,278-i*10,28,.75);
   if(v===0){if(refinedArtMode){for(let j=0;j<5;j++){let a=j*6.283/5;petal(xx+Math.cos(a)*36,yy+Math.sin(a)*36,16)}petal(xx,yy,16)}else{for(let j=0;j<5;j++){let a=j*6.283/5;petal(xx+Math.cos(a)*31,yy+Math.sin(a)*31,23)}petal(xx,yy,24)}}
   else if(v===1){for(let r of [57,40,24]){for(let j=0;j<7;j++){let a=j*6.283/7;E(xx+Math.cos(a)*r*.6,yy+Math.sin(a)*r*.6,r*.52,r*.35,a)} }C(xx,yy,13)}
   else if(v===2){for(let a of [-1,0,1])E(xx+a*29,yy,24,57,a*.7);P('M'+(xx-47)+' '+(yy+8)+' Q'+xx+' '+(yy+70)+' '+(xx+47)+' '+(yy+8)+' Q'+xx+' '+(yy-18)+' '+(xx-47)+' '+(yy+8)+'Z')}
   else if(v===3){for(let j=0;j<5;j++){E(xx-12,yy+j*21-49,13,18,-.4);E(xx+12,yy+j*21-49,13,18,.4)}}
   else{for(let j=0;j<4;j++){let a=j*Math.PI/2;E(xx+Math.cos(a)*27,yy+Math.sin(a)*27,38,28,a)}C(xx,yy,22);C(xx,yy,11)}
  }bow(200,320,42);break;}
 case 'tree':{
  P('M162 350 Q187 259 178 172 L128 110 L168 86 L200 152 L241 84 L276 110 L222 185 Q214 280 238 350Z');L('M192 188 L186 317 M211 178 L219 332');
  if(v===0){for(let i=0;i<7;i++){let xx=57+i*48;E(xx,150+Math.abs(i-3)*10,33,89,(i-3)*.13);L('M'+xx+' 170 v62')}}
  else if(v===1){for(let xx of [111,200,289]){R(xx-19,100,38,250,10);for(let yy of [149,211,274,329])L('M'+(xx-19)+' '+yy+' h17');E(xx,105,52,58)}}
  else{for(let [xx,yy] of [[100,148],[138,88],[201,58],[262,88],[300,148],[238,184],[162,184]]){E(xx,yy,60,52);if(v===2)flower(xx,yy,23);else if(v===3){C(xx,yy,21);leaf(xx+9,yy-22,14,.9)}else leaf(xx,yy,31,.5)}}
  break;}
 case 'vegetable':{
  if(v===0){for(let i=0;i<3;i++){let xx=101+i*99;ctx.save();ctx.translate(xx,190);ctx.rotate((i-1)*.15);for(let a of [-.6,0,.6])leaf(Math.sin(a)*35,-102,42,a);P('M-40 -65 Q0 -82 40 -65 Q30 42 0 124 Q-30 42 -40 -65Z');for(let yy of [-27,12,51])L('M-25 '+yy+' h28');ctx.restore()}}
  else if(v===1){P('M157 350 L171 190 L106 147 L126 123 L200 178 L274 123 L294 147 L229 190 L243 350Z');for(let [xx,yy] of [[96,142],[120,81],[199,57],[280,81],[304,142],[200,130]]){C(xx,yy,55);for(let a of [-.8,0,.8])C(xx+Math.sin(a)*24,yy+Math.cos(a)*15,15)}}
  else if(v===2){for(let xx of [122,278]){P('M'+(xx-68)+' 148 Q'+(xx-80)+' 269 '+(xx-38)+' 328 Q'+xx+' 358 '+(xx+38)+' 328 Q'+(xx+80)+' 269 '+(xx+68)+' 148 Q'+xx+' 94 '+(xx-68)+' 148Z');E(xx,224,35,99);R(xx-10,91,20,53,5)}}
  else if(v===3){P('M50 145 Q205 87 350 258 Q289 367 145 279 Q74 232 50 145Z');L('M61 153 Q212 139 339 255');for(let i=0;i<5;i++)C(106+i*44,185+i*25,25);leaf(69,109,33,-.7)}
  else{for(let xx of [121,200,279]){for(let a of [-.6,0,.6])leaf(xx+Math.sin(a)*30,109,39,a);C(xx,211,57);P('M'+(xx-16)+' 260 Q'+xx+' 299 '+(xx+17)+' 315 L'+(xx+9)+' 266Z')}P('M78 268 H322 L293 355 H107Z');for(let xx of [125,175,225,275])L('M'+xx+' 279 L'+(xx+7)+' 346')};break;}
 case 'dessert':{
  if(v===0){P('M65 210 L278 124 L348 214 L348 312 L65 312Z');L('M65 210 L348 214 M65 253 H348 M65 277 H348');for(let xx of [119,183,247,311])flower(xx,232,14);E(248,147,31,17)}
  else if(v===1){for(let i=0;i<3;i++){let yy=96+i*103;R(65,yy,270,69,34);P('M87 '+yy+' H313 Q343 '+(yy+25)+' 302 '+(yy+29)+' H99 Q57 '+(yy+25)+' 87 '+yy+'Z');for(let xx of [126,179,232,285])L('M'+xx+' '+(yy+7)+' l10 13')}}
  else if(v===2){E(200,238,146,100);E(200,221,132,79);for(let i=0;i<10;i++){let a=i*Math.PI/5;C(200+Math.cos(a)*94,221+Math.sin(a)*51,19)}flower(200,221,35);L('M65 265 Q200 330 335 265')}
  else if(v===3){for(let [xx,yy] of [[200,118],[113,253],[287,253]]){P('M'+(xx-57)+' '+yy+' H'+(xx+57)+' L'+(xx+41)+' '+(yy+86)+' H'+(xx-41)+'Z');P('M'+(xx-64)+' '+yy+' Q'+(xx-70)+' '+(yy-25)+' '+(xx-35)+' '+(yy-39)+' Q'+(xx-46)+' '+(yy-65)+' '+xx+' '+(yy-81)+' Q'+(xx+47)+' '+(yy-65)+' '+(xx+35)+' '+(yy-39)+' Q'+(xx+70)+' '+(yy-25)+' '+(xx+64)+' '+yy+'Z');for(let dx of [-23,0,23])L('M'+(xx+dx)+' '+(yy+8)+' v67');C(xx,yy-88,12)}}
  else{E(200,214,142,112);E(200,189,128,94);L('M200 189 C155 133 276 109 291 185 C302 258 123 285 98 186 C76 78 319 53 333 193');for(let xx of [110,155,247,292])L('M'+xx+' 245 l18 29')}
  break;}
 case 'fruit':{
  if(v===0){for(let xx of [125,275]){E(xx,217,refinedArtMode?68:76,101);L('M'+xx+' '+(refinedArtMode?116:124)+' Q'+(xx+24)+' 215 '+xx+' '+(refinedArtMode?318:309));leaf(xx+19,107,37,.9)}}
  if(v===1){for(let i=0;i<5;i++)leaf(200+(i-2)*26,89-Math.abs(i-2)*9,63,(i-2)*.41);E(200,243,105,128);for(let yy of [153,198,243,288,333])for(let xx of [146,200,254])if(yy>175&&yy<315||xx===200)diamond(xx,yy,23)}
  if(v===2){L('M205 88 Q200 55 252 43');leaf(247,84,39,.8);for(let row=0;row<5;row++){let n=5-row;for(let j=0;j<n;j++)C(200+(j-(n-1)/2)*49,125+row*49,29)}}
  if(v===3){for(let [xx,yy] of [[128,166],[272,249]]){E(xx,yy,76,103,-.3);E(xx,yy,62,87,-.3);E(xx,yy,21,32,-.3);for(let i=0;i<11;i++){let a=i*6.283/11;E(xx+Math.cos(a)*40,yy+Math.sin(a)*56,5,9,a)}}}
  if(v===4){L('M99 265 Q104 105 200 57 Q303 105 301 265');leaf(222,82,47,1);C(104,267,78);C(296,267,78);C(79,221,14);C(272,223,14)}break;}
 case 'snack':{
  if(v===0){for(let [xx,yy] of [[120,120],[270,120],[120,275],[270,275]]){R(xx-61,yy-54,122,108,12);for(let dx of [-32,0,32])for(let dy of [-25,25])C(xx+dx,yy+dy,5);P('M'+(xx-43)+' '+(yy+15)+' L'+(xx+45)+' '+(yy-37)+' L'+(xx+43)+' '+(yy+44)+'Z');C(xx+10,yy+14,9)}}
  else if(v===1){for(let [xx,yy] of [[114,135],[286,135],[200,286]]){R(xx-69,yy-40,138,80,28);for(let dx of [-34,0,34])L('M'+(xx+dx)+' '+(yy-20)+' l18 25')}}
  else if(v===2){for(let xx of [120,280]){P('M'+(xx-75)+' 267 Q'+(xx-98)+' 248 '+(xx-64)+' 203 L'+(xx-22)+' 121 Q'+xx+' 87 '+(xx+22)+' 121 L'+(xx+64)+' 203 Q'+(xx+98)+' 248 '+(xx+75)+' 267Z');R(xx-35,202,70,65,5);eyes(xx,183,33,5)}}
  else if(v===3){R(58,94,284,208,24);R(58,163,284,71,18);for(let xx of [92,145,200,255,308])for(let yy of [126,270])R(xx-16,yy-15,32,30,4)}
  else{E(200,225,145,107);E(200,179,145,107);E(200,179,58,39);for(let i=0;i<10;i++){let a=i*6.283/10;E(200+Math.cos(a)*104,179+Math.sin(a)*76,8,4,a)}}break;}
 case 'drink':{
  P('M83 108 H317 L284 349 H116Z');E(200,108,117,26);L('M99 179 Q200 202 301 179');R(234,35,16,139,4);L('M234 71 H250');if(v===0){for(let xx of [145,183,220,257])for(let yy of [268,306])C(xx,yy,13)}
  else if(v===1){for(let xx of [132,200,268]){R(xx-23,88,46,38,12);L('M'+xx+' 53 q-23 -15 0 -28')}H(200,262,43)}
  else if(v===2){E(200,240,54,74);for(let xx of [180,200,220])C(xx,233,5);leaf(209,184,23,.8)}
  else if(v===3){C(200,259,58);for(let i=0;i<8;i++){let a=i*Math.PI/4;L('M200 259 L'+(200+Math.cos(a)*54)+' '+(259+Math.sin(a)*54))}}
  else{for(let [xx,yy,r] of [[145,220,15],[245,230,20],[198,281,22],[260,311,12],[154,313,13]])C(xx,yy,r)}break;}
 case 'instrument':{
  if(v===0){P('M62 133 H241 Q299 133 350 80 V250 Q299 197 241 197 H62Z');E(351,165,16,86);R(43,146,36,37,4);R(132,199,115,57,25);for(let xx of [145,180,215]){R(xx-6,102,12,81,3);R(xx-15,93,30,10,3)}}
  if(v===1){P('M90 52 Q151 78 296 133 L316 339 H89Z');P('M86 51 L120 68 L112 316 H284 L289 152 L323 169 L340 350 H66Z');for(let xx of [137,160,183,206,229,252,275])L('M'+xx+' '+(70+(xx-120)*.46)+' V311');flower(96,332,19)}
  if(v===2){C(200,200,140);C(200,200,108);for(let i=0;i<10;i++){let a=i*6.283/10;E(200+Math.cos(a)*124,200+Math.sin(a)*124,16,10,a)}H(200,200,63)}
  if(v===3){ctx.save();ctx.translate(200,200);ctx.rotate(-.35);R(-28,-166,56,332,16);C(0,-133,13);for(let y=-76;y<136;y+=35){C(0,y,10);L('M-28 '+(y+15)+' H28')}ctx.restore();S(115,98,25);S(285,305,25)}
  if(v===4){R(55,97,290,206,12);R(55,97,72,206,10);R(273,97,72,206,10);for(let xx=137;xx<=263;xx+=21)L('M'+xx+' 101 V299');for(let yy of [127,160,193,226,259]){R(69,yy,44,24,3);C(309,yy+11,8)}}break;}
 case 'aircraft':{
  if(v===0){E(204,211,133,39);P('M93 182 L50 118 L92 118 L135 182Z');R(106,137,181,21,7);R(85,235,213,22,7);L('M123 159 V236 M260 159 V236');C(146,276,24);C(254,276,24);E(342,212,12,64);C(322,211,20)}
  else if(v===1){P('M200 31 Q53 31 62 162 Q74 239 160 279 H240 Q326 239 338 162 Q347 31 200 31Z');for(let xx of [89,143,257,311])L('M200 31 Q'+xx+' 145 '+(200+(xx-200)*.34)+' 279');L('M161 279 L177 313 M239 279 L223 313');R(169,311,62,49,6);L('M185 315 V355 M215 315 V355')}
  else if(v===2){P('M39 182 L186 166 L184 63 L225 64 L247 165 L363 182 L357 209 L246 200 L225 314 H194 L187 203 L42 209Z');E(212,165,16,39);L('M196 253 H233')}
  else if(v===3){E(225,217,117,70);P('M120 210 L45 174 L36 196 L118 246Z');R(186,121,18,35,4);R(78,105,240,15,6);R(214,174,79,51,10);R(154,181,43,44,10);L('M171 280 L160 311 M280 280 L289 311 M134 311 Q154 329 317 311');C(38,184,17)}
  else{E(200,176,161,76);for(let yy of [140,176,212])L('M60 '+yy+' Q200 '+(yy+18)+' 340 '+yy);P('M79 135 L42 82 L107 105Z');P('M79 216 L42 272 L107 242Z');R(150,246,111,38,8);for(let xx of [171,200,239])R(xx-10,256,20,17,3)}break;}
 case 'train':case 'machine':{
  const tr=m.type==='train';
  for(let xx of [105,200,295]){C(xx,299,35);C(xx,299,17)}
  if(tr){
   if(v===0){R(66,167,273,105,10);R(224,92,94,119,8);R(244,111,51,47,6);R(102,116,35,51,4);P('M88 114 H151 L143 93 H97Z');C(80,158,18);P('M51 273 H112 L76 316 H35Z');for(let xx of [125,165,205])L('M'+xx+' 178 V267')}
   else if(v===3){P('M40 249 Q101 145 190 145 H342 V273 H40Z');P('M76 221 Q111 170 173 167 L185 221Z');for(let xx of [205,248,291])R(xx,171,35,44,6);L('M40 249 H342')}
   else{R(55,135,290,138,9);R(45,116,310,23,8);if(v===1){for(let xx of [90,160,230,300])R(xx-22,161,44,65,7)}if(v===2){for(let xx of [93,153,213,273]){R(xx,152,51,99,4);L('M'+xx+' 152 l51 99 M'+(xx+51)+' 152 l-51 99')}}if(v===4){R(147,103,106,51,9);R(164,113,73,31,4);R(107,166,55,70,6);R(238,166,55,70,6);R(178,173,44,100,4)}}L('M35 348 H365');for(let xx=50;xx<=350;xx+=45)L('M'+xx+' 337 V357');
  }else{
   R(51,222,298,49,8);
   if(v===0){R(61,154,95,115,8);R(75,169,61,45,5);P('M157 110 H351 L315 220 H167Z');for(let xx of [195,242,289])L('M'+xx+' 132 l-21 68')}
   else if(v===1){R(63,148,91,122,8);R(77,163,61,44,5);E(249,174,96,64,.32);L('M191 119 L253 234 M239 115 L301 220');P('M313 211 L350 261 H323 L280 223Z')}
   else if(v===2){R(58,160,91,110,8);R(75,176,58,43,5);R(181,182,122,51,6);P('M227 182 L126 64 L148 48 L273 182Z');L('M140 60 H301 V172');C(301,174,16);L('M301 190 v33 q-26 30 -40 0')}
   else if(v===3){R(60,127,128,145,8);R(77,146,91,58,6);R(209,220,126,50,7);C(300,295,52);C(300,295,34)}
   else{R(62,149,145,122,8);R(78,165,104,52,5);R(231,80,26,205,4);R(269,80,18,205,4);P('M252 264 H350 V282 H236 V244Z');R(293,204,56,59,4)}}
  break;}
 case 'building':{
  R(65,108,270,239,6);P('M50 108 L200 48 L350 108Z');R(110,128,180,40,6);
  if(v===0){for(let xx of [129,157,190,226,260])R(xx-11,137,22,23,2);for(let xx of [91,110,129,148])R(xx,225,15,61,2)}
  if(v===1){P('M185 137 Q178 163 201 164 Q224 162 214 134 L203 144 L200 120Z');R(93,204,137,143,8);for(let yy of [231,258,285,312])L('M93 '+yy+' H230')}
  if(v===2){H(200,148,20);S(120,244,28);C(277,238,28)}
  if(v===3){R(176,138,48,23,3);L('M176 138 L200 153 L224 138');R(97,226,75,65,4);L('M97 226 L134 253 L172 226')}
  if(v===4){flower(200,148,17);for(let xx of [107,145,260,298]){R(xx-13,258,26,38,3);petal(xx,242,19)}}
  if(v!==1)R(176,232,48,115,5);R(85,184,76,112,5);R(239,184,76,112,5);L('M123 184 V226 M85 224 H161 M277 184 V226 M239 224 H315');P('M57 173 H343 L331 194 Q315 207 299 194 Q283 207 267 194 Q251 207 235 194 Q219 207 203 194 Q187 207 171 194 Q155 207 139 194 Q123 207 107 194 Q91 207 75 194Z');break;}
 case 'school':{
  if(v===0){P('M99 73 Q267 11 342 151 Q380 289 241 333 Q86 367 56 249 Q31 142 99 73Z');E(283,144,30,22,-.4);for(let [xx,yy] of [[126,113],[107,186],[140,267],[222,283],[299,244]])C(xx,yy,30);P('M103 311 L241 94 L253 102 L145 340Z');P('M99 312 L145 340 L91 365Z')}
  else if(v===1){R(70,60,260,280,7);P('M87 81 L313 319 M313 81 L87 319',false);C(122,260,40);C(278,260,40);P('M149 233 L282 76 L298 88 L175 261Z');P('M251 233 L118 76 L102 88 L225 261Z')}
  else if(v===2){R(65,138,108,202,15);R(85,91,68,48,3);P('M101 91 L119 47 L137 91Z');H(119,225,30);S(271,122,58);C(274,245,45);diamond(235,330,39)}
  else if(v===3){R(57,111,286,233,26);R(148,62,104,49,12);R(69,124,262,80,20);R(171,186,58,33,7);H(200,268,59)}
  else{P('M110 344 L151 66 H176 L135 344Z');P('M290 344 L249 66 H224 L265 344Z');R(91,91,218,210,8);R(108,109,184,168,5);sun(243,151,19);P('M113 251 L169 185 L207 233 L254 208 L286 251Z');R(77,295,247,19,5)}break;}
 case 'robot':{
  if(v===2){R(102,270,196,61,18);C(141,309,28);C(259,309,28)}else{leg(150,277);leg(250,277)}
  if(v===1)E(200,238,79,81);else R(123,170,154,133,20);
  if(v===3){for(let f of [-1,1]){R(200+f*107-15,194,30,73,9);C(200+f*107,278,22);L('M'+(200+f*107-9)+' 278 h18')}}
  else{for(let f of [-1,1]){E(200+f*112,226,26,47,f*.2);C(200+f*119,273,22)}}
  R(124,56,152,113,v===1?52:20);R(141,81,118,67,16);eyes(200,106,57,12);smile(200,131,28);R(195,35,10,21,2);C(200,28,12);
  if(v===0){R(151,198,98,59,7);for(let xx of [174,200,226])C(xx,224,9)}else if(v===1)H(200,234,40);else if(v===2)S(200,230,30);else if(v===3){R(156,197,88,66,7);L('M168 224 H232 M168 242 H232')}else diamond(200,231,46);break;}
 case 'planet':{
  if(v===0){if(refinedArtMode){E(200,200,182,42,-.3);E(200,200,162,26,-.3);C(200,200,125);L('M115 124 Q171 163 261 103 M108 280 Q200 307 291 255');ctx.save();ctx.translate(200,200);ctx.rotate(-.3);P('M182 0 A182 42 0 0 1 -182 0 L-162 0 A162 26 0 0 0 162 0Z');ctx.restore()}else{C(200,200,125);E(200,200,182,42,-.3,false);E(200,200,162,26,-.3,false);L('M115 124 Q171 163 261 103 M108 280 Q200 307 291 255')}}
  else if(v===1){C(200,200,140);for(let [xx,yy,r] of [[135,122,35],[256,119,23],[226,218,45],[119,269,26],[288,282,19]]){C(xx,yy,r);E(xx,yy,r*.6,r*.4,-.2,false)}}
  else if(v===2){C(200,200,139);P('M108 110 Q142 89 176 109 L204 146 L174 173 L146 165 L130 218 L85 204 Q64 146 108 110Z');P('M242 98 Q322 124 334 196 L277 188 L242 229 L211 206 L235 168 L218 128Z');P('M131 278 L188 238 L229 278 L275 295 L242 329 L179 333Z')}
  else if(v===3){P('M262 77 L327 146 L295 221 L227 249 L160 184 L184 109Z');L('M184 109 L262 77 L245 169 L160 184 M245 169 L295 221 M245 169 L227 249 M245 169 L327 146');P('M166 171 Q71 232 38 346 Q128 296 227 249Z');L('M185 192 Q122 257 67 322 M210 226 Q131 273 92 302')}
  else{E(200,200,151,128,-.27);for(let i=0;i<5;i++){let r=29+i*19;E(200,200,r*1.4,r*.66,-.27,false)}S(200,200,22);for(let [xx,yy] of [[88,119],[285,119],[110,276],[278,268]])S(xx,yy,11)}break;}
 case 'spacer':{
  R(112,158,177,159,27);for(let xx of [148,252]){R(xx-29,282,58,75,12);R(xx-36,336,72,30,6)}
  R(82,190,53,90,23);R(265,190,53,90,23);C(108,282,23);C(292,282,23);
  R(121,47,158,130,41);R(136,62,128,89,28);face(200,109,48,36);R(153,190,94,67,11);
  if(v===0)S(200,221,25);else if(v===1)P('M200 195 L223 232 H177Z');else if(v===2){C(183,216,12);C(218,216,12);L('M174 241 H227')}else if(v===3)leaf(200,221,27,.5);else{C(200,221,24);L('M200 197 V245 M176 221 H224')}
  R(107,165,185,18,5);L('M125 308 H180 M221 308 H277');if(v===1)R(162,174,76,9,2);break;}
 case 'camp':{
  if(v===0){P('M39 304 L200 79 L361 304Z');P('M110 304 L200 79 L290 304Z');P('M166 304 L200 183 L234 304Z');L('M39 304 H361');R(293,245,44,58,6);R(300,225,30,20,5);C(315,274,12)}
  else if(v===1){P('M91 328 L293 281 L312 311 L109 358Z');P('M98 282 L305 330 L296 356 L90 309Z');P('M200 48 Q247 130 231 178 Q288 145 305 217 Q322 300 200 313 Q78 300 95 217 Q109 160 153 183 Q138 123 200 48Z');P('M200 166 Q259 246 200 288 Q141 246 200 166Z')}
  else if(v===2){R(92,84,216,263,39);R(154,47,92,43,13);R(113,111,174,116,20);R(127,249,146,72,16);R(166,225,68,21,6);L('M113 164 H287');badge(200,164,30)}
  else if(v===3){P('M39 211 Q200 106 361 211 Q325 284 200 290 Q75 284 39 211Z');P('M39 211 Q200 249 361 211 Q200 133 39 211Z');L('M88 211 Q200 179 312 211 M151 196 V230 M259 196 V230');P('M84 105 L293 327 L306 310 L97 90Z');E(82,87,23,43,-.75)}
  else{for(let xx of [115,285]){P('M'+(xx-49)+' 98 H'+(xx+49)+' L'+(xx+44)+' 235 Q'+(xx+85)+' 259 '+(xx+68)+' 308 H'+(xx-67)+' Q'+(xx-93)+' 270 '+(xx-47)+' 235Z');R(xx-64,300,130,27,5);for(let yy of [150,182,214])L('M'+(xx-29)+' '+yy+' H'+(xx+29));L('M'+(xx-26)+' 148 L'+(xx+27)+' 182 M'+(xx+27)+' 148 L'+(xx-26)+' 182')}}break;}
 case 'winter':{
  if(v===0||v===4){R(72,165,256,185,5);P('M48 165 L200 55 L352 165 Q320 187 293 165 Q270 187 247 165 Q224 187 201 165 Q178 187 155 165 Q132 187 109 165Z');R(265,74,36,60,4);R(170,246,60,104,5);for(let xx of [101,249]){R(xx,201,50,50,6);L('M'+(xx+25)+' 201 V251 M'+xx+' 226 h50')}for(let yy of [270,299,327])L('M73 '+yy+' H166 M235 '+yy+' H327');if(v===4){P('M50 350 L39 197 L52 181 L66 350Z');P('M333 350 L354 181 L365 197 L347 350Z')}}
  else if(v===1){C(200,180,139);R(89,301,222,52,13);P('M118 258 V189 L167 145 L216 189 V264Z');P('M113 188 L167 132 L220 188Z');R(153,221,28,43,3);tree(258,260,.6,true);for(let [xx,yy] of [[111,120],[204,90],[286,155],[253,115]])S(xx,yy,9)}
  else if(v===2){for(let [xx,yy,r] of [[130,260,70],[270,270,60]]){C(xx,yy,r);C(xx,yy-r-29,r*.68);eyes(xx,yy-r-35,r*.55,5);P('M'+xx+' '+(yy-r-25)+' l28 9 l-28 8Z');R(xx-r*.55,yy-r-82,r*1.1,22,4);R(xx-r*.38,yy-r-117,r*.76,35,4);for(let dy of [-8,23])C(xx,yy+dy,8);L('M'+(xx-r)+' '+yy+' l-29 -30 M'+(xx+r)+' '+yy+' l29 -30')}}
  else{for(let xx of [117,283]){P('M'+(xx-51)+' 289 L'+(xx-61)+' 172 Q'+(xx-68)+' 78 '+xx+' 78 Q'+(xx+57)+' 78 '+(xx+57)+' 172 Q'+(xx+99)+' 132 '+(xx+99)+' 174 Q'+(xx+92)+' 209 '+(xx+51)+' 237 V289Z');R(xx-57,288,114,48,6);for(let i=0;i<3;i++)S(xx,142+i*49,20);L('M'+(xx-34)+' 292 V330 M'+xx+' 292 V330 M'+(xx+34)+' 292 V330')}}break;}
 }
 ctx.restore();
}
// Three-subject scenes feature several foreground arrangements, with original
// settings drawn around (rather than over) the coloring subjects.
function storybookBackdrop(ctx,bg,g,variant){
 const {P,L,E,C,R,S,H,flower,cloud,grass,sun,leaf,tree}=sproutArtist(ctx);
 ctx.lineWidth=3.5;R(19,19,562,562,29);
 if(bg==='palace'){P('M32 202 V66 Q75 25 118 66 V202Z');P('M482 202 V66 Q525 25 568 66 V202Z');L('M32 118 H118 M75 56 V202 M482 118 H568 M525 56 V202');for(let x of [40,560]){P('M'+(x-11)+' 248 h22 l-11 21Z');S(x,228,12)}L('M34 530 Q300 506 566 530');for(let x of [79,202,398,521])diamondBackdrop(ctx,x,551,12)}
 else if(bg==='ocean'){for(let x of [60,540]){for(let i=0;i<4;i++)C(x+(i%2?14:-12),60+i*53,9+i*2)}P('M31 538 Q123 510 212 538 Q300 510 388 538 Q477 510 569 538 L569 569 H31Z');for(let x of [76,520]){P('M'+(x-23)+' 545 Q'+x+' 500 '+(x+23)+' 545Z');L('M'+x+' 511 V545')}}
 else if(bg==='woods'||bg==='garden'||bg==='meadow'||bg==='farm'||bg==='savanna'||bg==='mountain'||bg==='snow'){if(bg==='mountain'){P('M29 215 L95 91 L151 161 L202 82 L235 143',false);P('M365 143 L424 73 L482 159 L535 94 L571 215',false);L('M77 120 L95 91 L115 119 M404 108 L424 73 L444 110')}else if(bg==='woods'){tree(54,192,.57,true);tree(546,192,.57,false)}else if(bg==='farm'){for(let x of [43,73,103,497,527,557])R(x-8,160,16,73,4);L('M35 182 H111 M489 182 H565 M35 208 H111 M489 208 H565')}else if(bg==='snow'){for(let x of [70,530])for(let y of [76,142]){S(x,y,21,6);C(x,y,7)}}else{cloud(75,83,.49);sun(525,82,22)}
  L('M31 537 Q170 516 300 537 Q430 516 569 537');for(let x of [64,154,446,536]){if(bg==='garden'||bg==='meadow')flower(x,550,13);else if(bg==='snow')S(x,552,13,6);else grass(x,556)}}
 else if(bg==='space'){for(let [x,y] of [[59,62],[535,62],[58,215],[542,215],[57,521],[543,521],[300,552]])S(x,y,18);C(107,107,14);C(495,100,17);E(65,155,22,7,-.3,false)}
 else if(bg==='sky'){cloud(70,94,.5);cloud(530,80,.5);cloud(72,261,.37);cloud(528,260,.37);cloud(300,544,.5)}
 else if(bg==='shop'||bg==='room'||bg==='town'){if(bg==='shop'){for(let x=34;x<=(refinedArtMode?536:566);x+=38){P('M'+x+' 30 h30 v28 q-15 15 -30 0Z')}}else if(bg==='town'){R(36,82,70,115,4);R(494,82,70,115,4);for(let x of [51,78,510,537])for(let y of [96,135])R(x,y,16,22,3)}else{R(38,59,84,104,6);R(478,59,84,104,6);L('M80 60 V162 M38 111 H122 M520 60 V162 M478 111 H562')};L('M32 532 H568');for(let x of [74,190,300,410,526])L('M'+x+' 532 l'+(x<300?-19:19)+' 36')}
 ctx.lineWidth=5;
}
function diamondBackdrop(ctx,x,y,r){const {P}=sproutArtist(ctx);P('M'+x+' '+(y-r)+' l'+r+' '+r+' l'+(-r)+' '+r+' l'+(-r)+' '+(-r)+'Z')}
const storybookPreviousDraw=drawArt;
drawArt=function(canvas,id,hero=false){
 const m=storybookSubjects.get(id),scene=storybookScenes.get(id);
 if(!m&&!scene)return storybookPreviousDraw(canvas,id,hero);
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/600,canvas.height/600);ctx.strokeStyle='#29263b';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
 if(m){const {S,H,C,flower,cloud,sun,L,grass}=sproutArtist(ctx);if(m.cat==='Magic'){H(68,79,21);S(532,79,24);S(68,521,18);H(532,521,18)}else if(m.cat==='Space'){S(69,70,21);S(531,70,21);C(68,515,13);S(532,515,19)}else if(m.cat==='Treats'||m.cat==='Things'){S(70,78,17);S(530,78,17);C(70,522,12);C(530,522,12)}else{cloud(74,73,.5);sun(529,73,24);L('M34 550 Q300 528 566 550');grass(74,550);grass(526,550)}storybookSubject(ctx,m.id,300,295,1.25)}
 else{
  storybookBackdrop(ctx,scene.bg,scene.g,scene.variant);
  const arrangements=[[[300,154,.58],[161,389,.69],[439,389,.69]],[[151,177,.60],[449,177,.60],[300,407,.72]],[[300,159,.61],[145,395,.64],[455,395,.64]],[[155,169,.64],[445,171,.64],[300,406,.72]],[[300,164,.63],[160,395,.66],[440,395,.66]]];
  arrangements[scene.variant].forEach(([x,y,s],i)=>storybookSubject(ctx,scene.subjects[i],x,y,s,i===2));
 }
 ctx.restore();
}
