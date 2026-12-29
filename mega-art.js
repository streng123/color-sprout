// Color Sprout 1.5: additional original subjects and paired storybook scenes.
// Stable identifiers protect artwork already saved on the device.
const megaSubjects = [
['rose-princess','Rose Princess','Magic','princess',0],['star-princess','Starlight Princess','Magic','princess',1],['snow-princess','Snowflake Princess','Magic','princess',2],['garden-princess','Garden Princess','Magic','princess',3],['moon-princess','Moonlight Princess','Magic','princess',4],['ocean-princess','Ocean Princess','Magic','princess',5],['rainbow-princess','Rainbow Princess','Magic','princess',6],['heart-princess','Heart Princess','Magic','princess',7],
['cloud-unicorn','Cloud Unicorn','Magic','unicorn',0],['winged-unicorn','Winged Unicorn','Magic','unicorn',1],['baby-unicorn','Baby Unicorn','Magic','unicorn',2],['forest-unicorn','Forest Unicorn','Magic','unicorn',3],
['petal-fairy','Petal Fairy','Magic','fairy',0],['star-fairy','Star Fairy','Magic','fairy',1],['butterfly-fairy','Butterfly Fairy','Magic','fairy',2],
['coral-mermaid','Coral Mermaid','Magic','mermaid',0],['pearl-mermaid','Pearl Mermaid','Magic','mermaid',1],['seaweed-mermaid','Seaweed Mermaid','Magic','mermaid',2],
['triceratops','Tiny Triceratops','Animals','dinosaur',0],['stegosaurus','Spiky Stegosaurus','Animals','dinosaur',1],['raptor','Little Raptor','Animals','dinosaur',2],['ankylosaurus','Armored Ankylosaurus','Animals','dinosaur',3],['pterodactyl','Flying Pterodactyl','Animals','dinosaur',4],['parasaur','Crested Dinosaur','Animals','dinosaur',5],
['fire-dragon','Fire Dragon','Magic','dragon',0],['ice-dragon','Ice Dragon','Magic','dragon',1],['baby-dragon','Baby Dragon','Magic','dragon',2],
['snow-globe','Snow Globe','Nature','seasonal',0],['gingerbread','Gingerbread Friend','Treats','seasonal',1],['pumpkin','Happy Pumpkin','Nature','seasonal',2],['easter-basket','Easter Basket','Nature','seasonal',3],['mittens','Cozy Mittens','Things','seasonal',4],['ornament','Holiday Ornament','Nature','seasonal',5],
['waterfall','Forest Waterfall','Nature','nature',0],['mountains','Mountain Peaks','Nature','nature',1],['wildflowers','Wildflower Meadow','Nature','nature',2],['rainboots','Rainy Day Boots','Things','nature',3],
['dollhouse','Little Dollhouse','Things','thing',0],['ballerina','Ballerina Slippers','Things','thing',1],['kite','Flying Kite','Things','thing',2],['gift','Bow-Tied Present','Things','thing',3],
['macaron','Macaron Stack','Treats','treat',0],['waffle','Heart Waffle','Treats','treat',1],['smoothie','Berry Smoothie','Treats','treat',2],['chocolate','Chocolate Bar','Treats','treat',3]
];
const megaMap=new Map(megaSubjects.map(([id,name,cat,type,v])=>[id,{id,name,cat,type,v}]));
for(const m of megaMap.values())pages.push({id:'mega-'+m.id,name:m.name,cat:m.cat,bg:sproutColors[m.cat],level:['seasonal','treat','thing'].includes(m.type)?'Easy':'Medium'});
function megaDrawSubject(ctx,key,x,y,scale=1,flip=false){
 if(!megaMap.has(key)){drawSproutMotif(ctx,key,x,y,scale,flip);return}
 const {type,v}=megaMap.get(key);ctx.save();ctx.translate(x,y);ctx.scale(flip?-scale:scale,scale);ctx.translate(-200,-200);ctx.lineWidth=5/scale**.25;
 const {P,L,E,C,D,R,S,H,eyes,smile,flower,cloud,grass,sun,leaf,tree}=sproutArtist(ctx);
 const jewel=(x,y,r)=>P('M'+x+' '+(y-r)+' L'+(x+r*.75)+' '+y+' L'+x+' '+(y+r)+' L'+(x-r*.75)+' '+y+'Z');
 const snow=(x,y,r)=>{for(let i=0;i<3;i++){let a=i*Math.PI/3,dx=Math.cos(a)*r,dy=Math.sin(a)*r;L('M'+(x-dx)+' '+(y-dy)+' L'+(x+dx)+' '+(y+dy))}C(x,y,r*.2)};
 const adorn=(x,y,r,i)=>{if(i===0||i===3)flower(x,y,r);else if(i===1||i===6)S(x,y,r);else if(i===2)snow(x,y,r);else if(i===4)P('M'+x+' '+(y-r)+' Q'+(x-r*1.4)+' '+y+' '+x+' '+(y+r)+' Q'+(x-r*.4)+' '+y+' '+x+' '+(y-r)+'Z');else if(i===5)jewel(x,y,r);else H(x,y,r)};
 const princess=(i)=>{
  if(i===1||i===4||i===5){P('M139 105 Q111 82 116 173 Q103 225 153 249 L247 249 Q297 225 284 173 Q289 82 261 105Z');for(let a=0;a<3;a++)L('M'+(126+a*11)+' 124 Q'+(121+a*11)+' 184 '+(140+a*11)+' 224 M'+(274-a*11)+' 124 Q'+(279-a*11)+' 184 '+(260-a*11)+' 224')}
  else if(i===2||i===6){C(200,47,35);E(200,99,70,65)}
  else{E(200,102,73,78);E(139,177,24,52,-.22);E(261,177,24,52,.22);if(i===3||i===7){C(132,119,19);C(268,119,19)}}
  E(200,116,59,57);P('M143 104 Q138 48 200 46 Q262 48 257 104 Q225 91 207 70 Q183 105 143 104Z');eyes(200,116,42,7);smile(200,141,21);
  P('M169 54 L164 22 L183 36 L200 13 L217 36 L236 22 L231 54Z');jewel(200,40,9);
  R(184,161,32,29,5);P('M160 178 Q127 173 119 197 L83 245 L97 256 L148 222 L158 207Z');P('M240 178 Q273 173 281 197 L317 245 L303 256 L252 222 L242 207Z');E(88,252,13,13);E(312,252,13,13);E(154,188,23,17,-.25);E(246,188,23,17,.25);
  P('M167 177 Q200 198 233 177 L222 235 L178 235Z');P('M178 229 L222 229 Q245 258 270 287 L340 358 Q200 395 60 358 L130 287 Q155 258 178 229Z');
  P('M177 232 Q164 282 111 368 Q150 377 200 379 Q250 377 289 368 Q236 282 223 232Z');
  if(i===0||i===3||i===7){for(const [x,y] of [[143,288],[200,273],[257,288],[115,336],[200,333],[285,336]])adorn(x,y,16,i);L('M64 355 Q200 381 336 355')}
  else if(i===1||i===2||i===4){for(const [x,y] of [[166,270],[234,270],[121,323],[200,318],[279,323]])adorn(x,y,18,i);L('M78 345 Q200 364 322 345')}
  else if(i===5){for(let a=0;a<3;a++){let yy=270+a*34;L('M'+(153-a*27)+' '+yy+' Q200 '+(yy+18)+' '+(247+a*27)+' '+yy)}jewel(200,253,15)}
  else{for(let j=0;j<5;j++){let a=246+j*23;L('M'+(175-j*23)+' '+a+' Q200 '+(a+16)+' '+(225+j*23)+' '+a)}}
  adorn(200,216,13,i)
 };
 switch(type){
 case 'princess':princess(v);break;
 case 'unicorn':{
 if(v===1){P('M222 241 Q250 113 349 91 Q344 151 302 173 Q363 143 367 185 Q348 246 269 273Z');L('M265 220 Q301 161 344 119 M276 242 Q323 213 349 184')}
 P('M272 277 Q371 286 365 216 Q362 183 338 194 Q333 217 349 239 Q327 261 272 255Z');
 E(217,270,v===2?94:116,64);for(let xx of [148,200,261]){R(xx,300,29,64,8);L('M'+xx+' 345 h29')}
 P('M153 255 Q130 214 126 176 Q123 120 171 103 Q220 96 231 150 Q219 193 220 256Z');
 P('M148 122 L120 55 Q164 68 178 106Z');P('M190 103 L223 24 L230 115Z');L('M208 60 l18 6 M199 83 l29 7');
 P('M153 104 Q111 99 97 140 Q90 173 53 198 Q44 219 71 232 Q114 244 143 215 Q188 210 202 173 Q211 139 185 116Z');
 P('M143 104 Q184 73 223 117 Q249 140 225 176 Q254 198 224 222 Q256 244 220 264 Q184 231 180 188 Q153 176 170 139 Q141 147 115 133Z');
 L('M175 105 Q193 127 181 151 M211 137 Q227 164 205 183 M209 199 Q220 222 207 242');D(145,171,9);D(67,215,4);smile(97,222,18);
 if(v===0){cloud(270,91,.45);S(79,79,19)}if(v===2){H(245,265,22);E(129,200,13,8)}if(v===3){flower(201,133,15);leaf(234,157,20,.8);flower(265,280,16)}break}
 case 'fairy':{
 for(let sign of [-1,1]){let xx=200+sign*77;E(xx,176,45,89,sign*.56);E(200+sign*65,247,38,60,-sign*.64);adorn(xx,176,20,v===0?0:v===1?1:7)}
 E(200,105,54,54);P('M146 104 Q139 38 200 41 Q260 38 254 104 Q223 96 200 69 Q177 95 146 104Z');eyes(200,107,36,7);smile(200,132,22);adorn(200,54,16,v===0?0:1);
 P('M170 160 L230 160 L222 213 Q251 242 275 282 Q247 295 225 280 Q200 303 175 280 Q153 295 125 282 Q149 242 178 213Z');L('M178 213 Q200 228 222 213');
 P('M174 285 L166 351 L186 353 L200 286Z');P('M226 285 L234 351 L214 353 L200 286Z');E(174,355,25,12);E(226,355,25,12);
 P('M170 164 L120 202 L95 187 L91 202 L123 224 L181 188Z');P('M230 164 L280 202 L305 187 L309 202 L277 224 L219 188Z');L('M305 194 L340 115');S(345,107,26);adorn(200,248,22,v===0?3:v===1?1:7);break}
 case 'mermaid':{
 P('M164 190 Q113 201 119 117 Q110 36 200 38 Q290 36 281 117 Q287 201 236 190Z');E(200,103,57,56);P('M143 102 Q136 41 200 43 Q263 41 257 102 Q222 94 202 67 Q179 101 143 102Z');eyes(200,110,42,8);smile(200,136,25);adorn(235,57,19,v===1?5:0);
 P('M170 162 L230 162 L241 229 L159 229Z');C(180,194,21);C(220,194,21);L('M170 166 L122 195 L94 182 M230 166 L279 195 L306 182');
 P('M159 225 Q134 284 194 316 Q245 345 264 304 Q275 276 308 266 Q342 251 366 283 Q315 309 305 330 Q324 348 335 379 Q278 384 248 349 Q185 378 148 328 Q123 269 159 225Z');L('M146 270 Q178 282 207 265 M154 306 Q187 321 219 302 M189 337 Q220 349 244 327 M266 320 Q291 300 325 285');for(let i=0;i<3;i++)adorn(173+i*23,244,8,v===1?5:v===2?3:7);break}
 case 'dinosaur':{
 if(v===4){P('M174 182 Q80 117 26 151 L83 211 L47 273 L178 238Z');P('M226 182 Q320 117 374 151 L317 211 L353 273 L222 238Z');E(200,238,47,78);C(200,150,49);P('M204 110 L223 65 L230 121Z');P('M226 143 L296 165 L230 184Z');D(219,140,8);L('M170 300 L145 347 M230 300 L255 347');break}
 P('M98 224 Q53 211 26 246 Q67 284 121 276Z');E(202,249,132,78);for(let x of [117,194,267])R(x,294,36,63,9);
 if(v===0){P('M259 200 Q232 117 298 97 Q356 88 378 159 L359 233Z');for(let a=0;a<3;a++)P('M'+(285+a*30)+' '+(107+a*6)+' l8 -24 l12 31Z')}
 if(v===1){for(let [xx,yy] of [[102,193],[142,169],[187,158],[231,167],[272,191]])P('M'+(xx-21)+' '+yy+' L'+xx+' '+(yy-43)+' L'+(xx+20)+' '+yy+'Z')}
 if(v===2){P('M267 225 Q267 114 308 116 Q347 116 352 161 L323 210Z');P('M213 241 L250 263 L238 280Z')}
 if(v===3){for(let [xx,yy] of [[113,221],[157,192],[205,182],[252,204]]){E(xx,yy,26,19);P('M'+(xx-13)+' '+(yy-10)+' l13 -26 l13 26Z')}E(39,240,35,24)}
 E(315,216,65,54);if(v===5)P('M277 171 Q258 85 318 83 Q302 121 343 164Z');if(v===0){P('M301 174 L319 124 L326 179Z');P('M352 190 L377 166 L366 207Z')}
 D(329,203,10);D(367,221,4);smile(340,238,25);if(v!==3){for(let [xx,yy,r] of [[144,238,15],[194,217,13],[239,251,18]])C(xx,yy,r)}else for(let x of [120,170,220,270])L('M'+x+' 254 l14 13');break}
 case 'dragon':{
 P('M174 220 Q96 72 40 104 L63 166 L38 213 L144 253Z');P('M226 220 Q304 72 360 104 L337 166 L362 213 L256 253Z');L('M145 234 L55 116 M255 234 L345 116');
 P('M259 300 Q356 335 357 267 L380 277 Q383 368 249 352Z');E(200,277,96,86);E(200,285,51,53);L('M155 272 Q200 290 245 272 M158 296 Q200 313 242 296');E(145,348,44,18);E(255,348,44,18);P('M136 150 L104 81 L174 123Z');P('M264 150 L296 81 L226 123Z');E(200,155,93,69);E(200,190,59,33);eyes(200,149,75,10);D(183,183,5);D(217,183,5);smile(200,208,28);if(v===0)P('M289 210 Q321 184 324 159 Q355 184 341 219 Q370 217 376 246 Q338 260 289 210Z');if(v===1){snow(314,265,25);snow(78,278,19)}if(v===2)H(200,310,20);break}
 case 'seasonal':{
 if(v===0){R(91,290,218,64,15);C(200,177,128);tree(200,280,.85,true);for(let [x,y] of [[113,120],[270,121],[240,209],[147,191],[197,86]])snow(x,y,12);L('M109 291 H291');S(200,320,20)}
 if(v===1){C(200,105,61);P('M173 159 Q116 155 72 188 Q50 208 67 230 L128 221 L144 302 Q128 359 160 358 Q187 358 200 305 Q213 358 240 358 Q272 359 256 302 L272 221 L333 230 Q350 208 328 188 Q284 155 227 159Z');eyes(200,99,46,8);smile(200,129,29);for(let y of [190,225,260])C(200,y,12);L('M81 194 l22 22 M319 194 l-22 22 M145 318 l32 16 M255 318 l-32 16')}
 if(v===2){R(183,53,34,72,9);E(200,221,150,119);E(200,221,89,119);E(200,221,39,119);P('M174 115 Q118 59 84 98 Q125 125 174 115Z');eyes(200,206,80,13);P('M153 239 Q200 276 247 239 Q238 289 200 289 Q162 289 153 239Z')}
 if(v===3){P('M88 192 Q88 48 200 48 Q312 48 312 192 L285 192 Q285 78 200 78 Q115 78 115 192Z');for(let [x,y] of [[125,170],[185,135],[242,155],[285,195]]){E(x,y,35,58);L('M'+(x-33)+' '+y+' Q'+x+' '+(y+18)+' '+(x+33)+' '+y);S(x,y-22,12)}P('M66 207 H334 L303 332 H97Z');R(58,194,284,30,9);for(let x of [105,150,200,250,295])L('M'+x+' 224 L'+(200+(x-200)*.75)+' 331');for(let y of [259,291])L('M'+(80+(y-224)*.25)+' '+y+' H'+(320-(y-224)*.25))}
 if(v===4){for(let i=0;i<2;i++){ctx.save();ctx.translate(i?255:145,195);ctx.rotate(i?.26:-.26);P('M-58 87 L-66 -23 Q-66 -82 -21 -98 Q22 -108 34 -51 L38 -14 Q58 -50 74 -30 Q89 -13 65 19 L43 51 L44 87Z');R(-62,69,111,47,8);L('M-44 77 V108 M-24 77 V108 M-4 77 V108 M16 77 V108 M36 77 V108');snow(-9,8,28);ctx.restore()}L('M122 305 Q190 369 282 308')}
 if(v===5){R(170,37,60,29,5);C(200,42,11);C(200,211,145);L('M69 150 Q200 176 331 150 M57 211 Q200 237 343 211 M72 281 Q200 306 328 281');for(let x of [122,200,278])S(x,202,23);for(let x of [158,242])H(x,267,18);snow(200,110,25)}break}
 case 'nature':{
 if(v===0){P('M40 318 L88 122 L167 72 L246 138 L306 72 L362 318Z');P('M167 72 L193 145 L156 128 L126 155 L113 125Z');P('M306 72 L327 145 L299 125 L276 151 L260 143Z');P('M170 154 Q214 208 177 261 Q160 292 135 335 L267 335 Q229 301 245 270 Q278 212 235 154Z');L('M187 189 Q234 211 207 256 M201 288 Q188 312 180 333');E(200,348,153,31)}
 if(v===1){P('M23 330 L138 93 L210 225 L281 43 L377 330Z');P('M138 93 L176 164 L146 150 L129 170 L103 164Z');P('M281 43 L316 150 L286 124 L265 148 L248 127Z');sun(63,68,26);tree(71,350,.54,true);tree(329,350,.64,true)}
 if(v===2){for(let [x,y,r] of [[87,189,40],[200,103,49],[313,190,40],[151,255,31],[249,263,30]]){L('M'+x+' '+y+' V355');leaf(x-23,y+80,24,-.72);leaf(x+23,y+120,23,.73);flower(x,y,r)}}
 if(v===3){for(let i=0;i<2;i++){let xx=95+i*124;P('M'+xx+' 80 H'+(xx+80)+' L'+(xx+70)+' 206 Q'+(xx+68)+' 247 '+(xx+118)+' 255 Q'+(xx+145)+' 279 '+(xx+117)+' 311 H'+(xx-8)+'Z');R(xx-6,68,92,30,6);L('M'+(xx-6)+' 298 H'+(xx+123));H(xx+34,157,25);L('M'+xx+' 221 Q'+(xx+35)+' 231 '+(xx+70)+' 221')}}
 break}
 case 'thing':{
 if(v===0){P('M48 159 L200 46 L352 159Z');R(67,159,266,186,3);R(164,252,72,93,8);C(221,304,6);for(let [x,y] of [[91,185],[251,185],[91,266],[251,266]]){R(x,y,57,53,4);L('M'+(x+28)+' '+y+' V'+(y+53)+' M'+x+' '+(y+26)+' h57')}C(200,114,26);L('M174 114 H226 M200 88 V140')}
 if(v===1){for(let i=0;i<2;i++){ctx.save();ctx.translate(130+i*140,201);ctx.rotate(i?.18:-.18);E(0,46,51,124);E(0,-4,34,65);L('M-30 -70 L24 -134 L-9 -155 L30 -182 M30 -70 L-24 -134 L9 -155 L-30 -182');H(0,102,22);ctx.restore()}}
 if(v===2){P('M200 28 L348 176 L200 325 L52 176Z');L('M200 28 V325 M52 176 H348');S(147,126,30);H(252,126,28);flower(147,228,27);jewel(252,228,24);L('M200 325 Q228 351 194 379');H(207,351,12)}
 if(v===3){R(65,167,270,193,13);R(48,133,304,47,8);R(169,133,62,227,3);P('M200 135 Q99 148 103 89 Q117 38 186 104 L200 117 Q214 104 217 104 Q283 38 297 89 Q301 148 200 135Z');C(200,123,19);S(112,263,23);S(288,263,23)}break}
 case 'treat':{
 if(v===0){for(let y of [285,209,133]){E(200,y+25,137,42);R(64,y-6,272,41,16);E(200,y-6,137,43);L('M75 '+(y+9)+' Q99 '+(y+21)+' 123 '+(y+9)+' T171 '+(y+9)+' T219 '+(y+9)+' T267 '+(y+9)+' T315 '+(y+9))}H(200,113,22)}
 if(v===1){H(200,192,143);for(let y=105;y<283;y+=39)for(let x=91;x<320;x+=40)if((Math.abs(x-200)<92||y<190)&&!(y>230&&Math.abs(x-200)>55))R(x,y,24,24,4);H(200,192,32);for(let x of [117,285])C(x,154,10)}
 if(v===2){P('M78 115 H322 L289 353 H111Z');E(200,111,123,33);P('M233 103 L271 26 L287 34 L254 113Z');L('M96 177 Q200 195 304 177 M105 267 Q200 284 295 267');for(let [x,y] of [[154,211],[246,211],[200,242]]){C(x,y,20);leaf(x+9,y-19,12,.7)}}
 if(v===3){R(77,64,246,285,17);for(let y=87;y<322;y+=76)for(let x of [95,172,249])R(x,y,58,59,7);P('M77 278 Q156 260 197 290 Q241 313 323 276 V349 H77Z');H(200,310,23)}break}
 }
 ctx.restore();
}
// Twenty-five storybook collections, each with ten distinct pairings.
const megaThemes=[
['palace-ball','Palace Ball','Magic','magic',['rose-princess','star-princess','snow-princess','garden-princess','moon-princess'],'palace'],
['royal-garden','Royal Garden','Magic','garden',['ocean-princess','rainbow-princess','heart-princess','petal-fairy','forest-unicorn'],'flowers'],
['princess-adventure','Royal Adventure','Magic','magic',['rose-princess','winged-unicorn','crown','shield','fire-dragon'],'castle'],
['enchantment','Enchanted Forest','Magic','woods',['butterfly-fairy','cloud-unicorn','ice-dragon','door','crystal'],'mushrooms'],
['unicorn-valley','Unicorn Valley','Magic','garden',['cloud-unicorn','winged-unicorn','baby-unicorn','forest-unicorn','star-fairy'],'rainbow'],
['mermaid-lagoon','Mermaid Lagoon','Magic','ocean',['coral-mermaid','pearl-mermaid','seaweed-mermaid','dolphin','seahorse'],'shells'],
['undersea-kingdom','Undersea Kingdom','Animals','ocean',['octopus','whale','narwhal','ray','lobster'],'coral'],
['reef-party','Reef Party','Animals','ocean',['clownfish','puffer','crab','starfish','seal'],'bubbles'],
['dino-valley','Dino Valley','Animals','sunny',['triceratops','stegosaurus','raptor','ankylosaurus','parasaur'],'volcano'],
['prehistoric-island','Prehistoric Island','Animals','garden',['pterodactyl','triceratops','baby-dragon','stegosaurus','dinosaur-egg'],'fern'],
['woodland-trail','Woodland Trail','Animals','woods',['bear','raccoon','squirrel','hedgehog','skunk'],'leaves'],
['farm-picnic','Farm Picnic','Animals','farm',['cow','pig','goat','llama','chick'],'fence'],
['safari-waterhole','Safari Waterhole','Animals','sunny',['elephant','rhino','hippo','zebra','lion'],'pond'],
['jungle-explorers','Jungle Explorers','Animals','garden',['monkey','sloth','tiger','parrot','toucan'],'vines'],
['garden-buddies','Garden Buddies','Nature','garden',['snail','caterpillar','dragonfly','beetle','tulips'],'flowers'],
['springtime','Springtime Surprise','Nature','garden',['easter-basket','chick','wildflowers','rainboots','sunflower'],'eggs'],
['summer-picnic','Summer Picnic','Treats','garden',['watermelon','smoothie','sandwich','strawberry','popsicle'],'blanket'],
['autumn-festival','Autumn Festival','Nature','woods',['pumpkin','leaf','acorn','squirrel','pear'],'leaves'],
['winter-wonderland','Winter Wonderland','Nature','sky',['snow-globe','mittens','snow-princess','ice-dragon','pine'],'snow'],
['holiday-party','Holiday Party','Treats','party',['gingerbread','ornament','gift','chocolate','cake'],'snow'],
['sweet-shop','Sweet Shop','Treats','party',['macaron','waffle','donut','cookies','popcorn'],'bunting'],
['playroom','Playroom Fun','Things','party',['dollhouse','ballerina','kite','gift','crown'],'play'],
['on-the-road','On the Road','Things','town',['firetruck','bus','racecar','excavator','camper'],'signs'],
['adventure-day','Adventure Day','Nature','sunny',['mountains','waterfall','bike','kite','camper'],'trail'],
['space-discovery','Space Discovery','Space','space',['astronaut','satellite','comet','ufo','telescope'],'planets']
];
// An extra icon is used in the prehistoric scenes without adding a standalone page.
function megaEgg(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineWidth=5/s**.25;const {P,L,C,S}=sproutArtist(ctx);P('M0 -130 Q-95 -95 -110 34 Q-110 115 0 130 Q110 115 110 34 Q95 -95 0 -130Z');L('M-91 -17 L-53 5 L-17 -14 L19 9 L55 -12 L91 10');S(0,64,26);C(-33,-62,14);C(33,-64,14);ctx.restore()}
const megaSceneMap=new Map();
function megaName(key){if(key==='dinosaur-egg')return 'Dino Egg';return megaMap.get(key)?.name||sproutMap.get(key)?.name||key}
for(const [key,title,cat,bg,subjects,decor] of megaThemes){
 for(let i=0;i<subjects.length;i++)for(let j=i+1;j<subjects.length;j++){
  const a=subjects[i],b=subjects[j],id='mega-scene-'+key+'-'+a+'-'+b;
  const name=title+': '+megaName(a)+' & '+megaName(b);
  megaSceneMap.set(id,{a,b,bg,decor,i,j,key});
  pages.push({id,name,cat,bg:sproutColors[cat],level:'Medium'});
 }
}
function megaSceneDecor(ctx,kind,i,j){
 const {P,L,E,C,D,R,S,H,eyes,smile,flower,cloud,grass,sun,leaf,tree}=sproutArtist(ctx);
 const snow=(x,y,r)=>{for(let k=0;k<3;k++){let a=k*Math.PI/3,dx=Math.cos(a)*r,dy=Math.sin(a)*r;L('M'+(x-dx)+' '+(y-dy)+' L'+(x+dx)+' '+(y+dy))}C(x,y,r*.17)};
 const egg=(x,y,r)=>{P('M'+x+' '+(y-r)+' Q'+(x-r*.8)+' '+(y-r*.45)+' '+(x-r*.7)+' '+(y+r*.25)+' Q'+(x-r*.5)+' '+(y+r)+' '+x+' '+(y+r)+' Q'+(x+r*.5)+' '+(y+r)+' '+(x+r*.7)+' '+(y+r*.25)+' Q'+(x+r*.8)+' '+(y-r*.45)+' '+x+' '+(y-r)+'Z');L('M'+(x-r*.66)+' '+y+' Q'+x+' '+(y+r*.3)+' '+(x+r*.66)+' '+y)};
 switch(kind){
 case 'palace':case 'castle':R(245,72,110,140,5);P('M225 72 L300 20 L375 72Z');R(273,112,54,100,4);L('M273 153 H327 M300 112 V212');S(185,77,17);S(415,77,17);break;
 case 'flowers':for(let x of [228,300,372]){L('M'+x+' 521 V470');flower(x,462,21);leaf(x+12,505,16,.7)}break;
 case 'mushrooms':for(let [x,y,r] of [[235,502,25],[300,478,33],[365,502,25]]){R(x-r*.23,y,r*.46,r*.9,4);P('M'+(x-r)+' '+y+' Q'+x+' '+(y-r*1.7)+' '+(x+r)+' '+y+'Z');C(x,y-r*.3,r*.17)}break;
 case 'rainbow':for(let k=0;k<4;k++){let r=98-k*17;P('M'+(300-r)+' 132 A'+r+' '+r+' 0 0 1 '+(300+r)+' 132 L'+(300+r-17)+' 132 A'+(r-17)+' '+(r-17)+' 0 0 0 '+(300-r+17)+' 132Z')}cloud(195,139,.48);cloud(405,139,.48);break;
 case 'shells':for(let x of [233,300,367]){P('M'+(x-21)+' 533 Q'+(x-43)+' 499 '+x+' 486 Q'+(x+43)+' 499 '+(x+21)+' 533Z');for(let dx of [-16,0,16])L('M'+(x+dx)+' 502 L'+x+' 533')}break;
 case 'coral':for(let x of [260,340]){L('M'+x+' 553 V473 M'+x+' 517 Q'+(x-32)+' 514 '+(x-34)+' 488 M'+x+' 496 Q'+(x+31)+' 491 '+(x+34)+' 463')}break;
 case 'bubbles':for(let [x,y,r] of [[271,130,16],[329,94,24],[302,173,11],[331,531,13],[267,548,9]])C(x,y,r);break;
 case 'volcano':P('M230 158 L274 57 L326 57 L370 158Z');P('M274 57 L284 77 L301 66 L315 85 L326 57Z');cloud(300,40,.36);for(let x of [260,340])L('M'+x+' 146 l12 -27');break;
 case 'fern':for(let x of [263,337]){L('M'+x+' 545 Q'+(x-14)+' 493 '+x+' 450');for(let y of [474,492,513]){leaf(x-13,y,14,-.9);leaf(x+13,y+5,14,.8)}}break;
 case 'leaves':leaf(251,520,28,-.7);leaf(349,520,28,.7);leaf(300,551,17,.1);break;
 case 'fence':for(let x of [245,278,311,344])R(x,503,15,45,3);L('M245 517 H359 M245 534 H359');break;
 case 'pond':E(300,537,115,31);E(300,535,71,15);L('M216 541 q22 -9 44 0 M340 544 q22 -9 44 0');break;
 case 'vines':L('M231 45 Q271 87 301 51 Q331 15 370 56');for(let [x,y,r] of [[250,73,25],[300,54,22],[351,68,25]])leaf(x,y,r,.7);break;
 case 'eggs':egg(252,523,25);egg(300,516,27);egg(348,523,25);break;
 case 'blanket':P('M194 512 H406 L432 560 H168Z');for(let x of [227,264,300,336,373])L('M'+x+' 512 L'+(300+(x-300)*1.22)+' 560');L('M181 536 H419');break;
 case 'snow':for(let [x,y,r] of [[234,95,17],[300,64,27],[367,95,17],[260,536,19],[340,536,19]])snow(x,y,r);break;
 case 'bunting':L('M196 486 Q300 525 404 486');for(let x of [220,260,300,340,380])P('M'+(x-15)+' '+(x===300?505:495)+' l30 0 l-15 26Z');break;
 case 'play':S(300,109,38);H(243,89,18);H(357,89,18);R(271,503,58,45,7);S(300,526,17);break;
 case 'signs':R(294,77,12,111,3);P('M248 82 H350 L367 101 L350 120 H248Z');L('M264 101 H342');break;
 case 'trail':P('M265 449 Q340 478 292 515 Q265 537 343 564 H243 Q195 530 253 494 Q287 474 265 449Z');break;
 case 'planets':E(300,88,53,33);E(300,88,74,14,-.22,false);S(238,144,14);S(362,144,14);break;
 }
}
const megaBaseDraw=drawArt;
drawArt=function(canvas,id,hero=false){
 const s=megaSceneMap.get(id),m=id.startsWith('mega-')?megaMap.get(id.slice(5)):null;
 if(!s&&!m)return megaBaseDraw(canvas,id,hero);
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/600,canvas.height/600);ctx.lineWidth=5.2;ctx.strokeStyle='#29263b';ctx.lineCap='round';ctx.lineJoin='round';
 if(s){sproutBackdrop(ctx,s.bg);megaSceneDecor(ctx,s.decor,s.i,s.j);const v=(s.i*3+s.j)%4;
  const leftY=[314,291,333,307][v],rightY=[324,340,295,319][v],leftS=[.68,.69,.60,.66][v],rightS=[.66,.60,.69,.66][v];
  const show=(key,x,y,z,flip)=>key==='dinosaur-egg'?megaEgg(ctx,x,y,z):megaDrawSubject(ctx,key,x,y,z,flip);
  show(s.a,158,leftY,leftS,false);show(s.b,442,rightY,rightS,true);
 }else{const {S,C,cloud,grass,sun,flower,L}=sproutArtist(ctx);if(m.cat==='Magic'){S(82,90,25);S(518,100,25);S(70,491,18);S(530,506,20)}else if(m.cat==='Treats'){S(92,100,23);S(514,98,23);C(65,494,12);C(533,492,12)}else{cloud(98,87,.57);sun(509,87,26);L('M37 543 Q300 516 563 543');grass(82,546);grass(518,546)}megaDrawSubject(ctx,m.id,300,305,1.20)}
 ctx.restore();
}
