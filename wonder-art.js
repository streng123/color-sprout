// Color Sprout 1.8 — 100 individual illustrations, 300 illustrated story pages,
// and 100 decorative designs. All old page IDs stay unchanged.
const wonderFamilies=[
['Magic','dress',['ballgown','Royal Ball Gown'],['partydress','Party Dress'],['tutu','Ballet Tutu'],['winterdress','Winter Dress']],
['Magic','accessory',['tiara','Sparkling Tiara'],['hairbow','Ribbon Hair Bow'],['sunhat','Summer Sun Hat'],['flowercrown','Flower Crown']],
['Magic','myth',['griffin','Baby Griffin'],['phoenix','Phoenix Chick'],['pegasus','Little Pegasus'],['dragonegg','Hatching Dragon Egg']],
['Magic','magicitem',['tower','Fairy Castle Tower'],['mirror','Enchanted Mirror'],['key','Magic Key'],['treasure','Treasure Chest']],
['Animals','pet',['ferret','Playful Ferret'],['axolotl','Smiling Axolotl'],['guineapig','Guinea Pig'],['chinchilla','Fluffy Chinchilla']],
['Animals','bird',['goose','Pond Goose'],['turkey','Turkey Fan'],['woodpecker','Woodpecker'],['penguin-baby','Baby Penguin']],
['Animals','wild',['wolf','Woodland Wolf'],['moose','Baby Moose'],['otter','River Otter'],['beaver','Busy Beaver']],
['Animals','sea',['sea-turtle','Little Sea Turtle'],['squid','Squid in the Sea'],['swordfish','Speedy Swordfish'],['sea-snail','Sea Snail']],
['Animals','reptile',['gecko','Spotted Gecko'],['chameleon','Chameleon on a Branch'],['snake','Smiling Snake'],['crocodile','Little Crocodile']],
['Nature','bug',['moth','Moon Moth'],['mantis','Praying Mantis'],['firefly','Glowing Firefly'],['bumblebee','Bumblebee']],
['Animals','dino',['brachiosaurus','Tall Brachiosaurus'],['spinosaurus','Sailback Dinosaur'],['pachycephalo','Domehead Dinosaur'],['therizino','Feathered Dinosaur']],
['Nature','forest',['oakleaf','Oak Leaf'],['mapleleaf','Maple Leaf'],['fern','Forest Fern'],['mushrooms','Woodland Mushrooms']],
['Nature','flower',['daisy','Daisy Bouquet'],['rose','Rose Blossom'],['daffodil','Daffodil'],['lotus','Lotus Flower']],
['Nature','garden',['wateringcan','Watering Can'],['wheelbarrow','Garden Wheelbarrow'],['seedpacket','Flower Seeds'],['birdhouse','Birdhouse']],
['Nature','season',['iceskates','Ice Skates'],['sled','Snow Sled'],['snowflakes','Snowflake Trio'],['wreath','Autumn Wreath']],
['Things','toy',['teddybear','Teddy Bear'],['top','Spinning Top'],['blocks','Toy Blocks'],['rockinghorse','Rocking Horse']],
['Things','sport',['soccer','Soccer Ball'],['basketball','Basketball'],['baseball','Baseball Glove'],['hockey','Hockey Stick']],
['Things','instrument',['guitar','Acoustic Guitar'],['piano','Grand Piano'],['drum','Little Drum'],['violin','Violin']],
['Things','transport',['motorcycle','Motorcycle'],['ambulance','Ambulance'],['motorboat','Motorboat'],['bulldozer','Bulldozer']],
['Space','space',['shuttle','Space Shuttle'],['rover','Moon Rover'],['observatory','Observatory'],['galaxy','Spiral Galaxy']],
['Treats','candy',['cakepop','Cake Pops'],['candycane','Candy Cane'],['marshmallow','Marshmallow Friends'],['gummy','Gummy Bears']],
['Treats','food',['burger','Burger Stack'],['fries','French Fries'],['taco','Crunchy Taco'],['pancake','Pancake Stack']],
['Treats','drink',['lemonade','Lemonade Stand'],['milkshake','Milkshake'],['teacup','Pretty Tea Cup'],['juicebox','Juice Box']],
['Things','school',['backpack','School Backpack'],['pencilcup','Pencil Cup'],['crayonbox','Box of Crayons'],['notebook','Doodle Notebook']],
['Things','building',['lighthouse','Lighthouse'],['windmill','Windmill'],['barn','Big Red Barn'],['bakery','Little Bakery']]
];
const wonderMap=new Map();
for(const [cat,type,...items] of wonderFamilies)items.forEach(([id,name],v)=>{const m={id,name,cat,type,v};wonderMap.set(id,m);pages.push({id:'wonder-'+id,name,cat,bg:sproutColors[cat],level:'Medium'})});
function wonderSubject(ctx,key,x,y,scale=1,flip=false){
 if(!wonderMap.has(key)){megaDrawSubject(ctx,key,x,y,scale,flip);return}
 const {type,v}=wonderMap.get(key);ctx.save();ctx.translate(x,y);ctx.scale(flip?-scale:scale,scale);ctx.translate(-200,-200);ctx.lineWidth=5/scale**.25;
 const {P,L,E,C,D,R,S,H,eyes,smile,flower,cloud,grass,sun,leaf,tree}=sproutArtist(ctx);
 const jewel=(x,y,r)=>P('M'+x+' '+(y-r)+' L'+(x+r*.7)+' '+y+' L'+x+' '+(y+r)+' L'+(x-r*.7)+' '+y+'Z');
 const snow=(x,y,r)=>{for(let i=0;i<3;i++){let a=i*Math.PI/3,dx=Math.cos(a)*r,dy=Math.sin(a)*r;L('M'+(x-dx)+' '+(y-dy)+' L'+(x+dx)+' '+(y+dy))}C(x,y,r*.18)};
 const bow=(x,y,r)=>{P('M'+(x-r*.12)+' '+y+' Q'+(x-r)+' '+(y-r)+' '+(x-r)+' '+y+' Q'+(x-r)+' '+(y+r)+' '+(x-r*.12)+' '+y+'Z');P('M'+(x+r*.12)+' '+y+' Q'+(x+r)+' '+(y-r)+' '+(x+r)+' '+y+' Q'+(x+r)+' '+(y+r)+' '+(x+r*.12)+' '+y+'Z');C(x,y,r*.2)};
 switch(type){
 case 'dress':{
  P('M158 66 L182 66 Q200 102 218 66 L242 66 L263 116 L237 141 L225 185 L175 185 L163 141 L137 116Z');
  if(v===0){P('M175 179 H225 Q253 266 353 342 Q200 382 47 342 Q147 266 175 179Z');P('M175 179 Q160 286 112 358 Q200 381 288 358 Q240 286 225 179Z');for(let [a,b] of [[140,300],[200,245],[260,300],[200,347]])flower(a,b,19)}
  if(v===1){P('M175 180 H225 L297 316 Q200 351 103 316Z');for(let [a,b] of [[158,238],[241,250],[200,297]])H(a,b,20);L('M115 302 Q200 330 285 302')}
  if(v===2){for(let i=0;i<4;i++){let a=182+i*21;P('M'+(175-i*23)+' '+a+' H'+(225+i*23)+' L'+(283+i*13)+' '+(a+45)+' Q200 '+(a+70)+' '+(117-i*13)+' '+(a+45)+'Z')}R(170,171,60,16,5);bow(200,180,30)}
  if(v===3){R(160,63,80,34,12);P('M175 176 H225 L309 341 Q200 363 91 341Z');L('M200 180 V352');for(let y of [217,257,297])C(212,y,7);snow(141,288,24);snow(259,288,24);L('M99 326 Q200 347 301 326')}
  break}
 case 'accessory':{
  if(v===0){P('M48 210 L83 117 L130 190 L200 77 L270 190 L317 117 L352 210 L330 299 Q200 326 70 299Z');P('M70 270 Q200 305 330 270 L330 299 Q200 326 70 299Z');for(let [x,y,r] of [[130,230,23],[200,183,34],[270,230,23]])jewel(x,y,r)}
  if(v===1){bow(200,179,142);P('M182 202 Q145 292 103 347 L164 322 L179 355 Q218 254 209 207Z');P('M218 202 Q255 292 297 347 L236 322 L221 355 Q182 254 191 207Z');L('M200 130 V219')}
  if(v===2){E(200,252,168,78);P('M97 236 Q97 97 200 97 Q303 97 303 236 Q200 281 97 236Z');P('M98 196 Q200 234 302 196 V232 Q200 270 98 232Z');bow(265,220,39);L('M65 260 Q200 320 335 260')}
  if(v===3){E(200,222,151,94,0,false);for(let i=0;i<10;i++){let a=i*Math.PI*2/10;flower(200+Math.cos(a)*133,222+Math.sin(a)*76,31)}H(200,219,38)}break}
 case 'myth':{
  if(v===3){E(200,210,117,151);P('M92 150 L138 173 L162 140 L202 175 L242 139 L267 172 L310 150 L302 230 Q200 291 98 230Z');C(200,181,67);eyes(200,171,44,9);E(200,201,35,22);D(190,197,4);D(210,197,4);P('M154 130 L134 96 L178 119Z');P('M246 130 L266 96 L222 119Z');for(let [x,y] of [[132,276],[200,318],[268,276]])C(x,y,15);break}
  if(v===2){megaDrawSubject(ctx,'winged-unicorn',200,200,.84);break}
  if(v===0){P('M168 215 Q88 87 28 104 Q56 186 138 257Z');P('M232 215 Q312 87 372 104 Q344 186 262 257Z');E(200,260,100,87);E(139,339,38,23);E(261,339,38,23);C(200,144,76);P('M137 115 L117 56 L174 82Z');P('M263 115 L283 56 L226 82Z');eyes(200,141,66,9);P('M180 164 L220 164 L200 205Z');L('M141 281 Q200 306 259 281');break}
  P('M145 235 Q48 174 48 82 Q106 105 171 215Z');P('M255 235 Q352 174 352 82 Q294 105 229 215Z');E(200,254,94,72);P('M149 295 Q100 340 119 374 L201 334 L281 374 Q300 340 251 295Z');C(200,149,69);P('M151 100 L163 43 L200 79 L237 43 L249 100Z');eyes(200,145,46,9);P('M184 169 L216 169 L200 186Z');for(let x of [155,200,245])jewel(x,256,17);break}
 case 'magicitem':{
  if(v===0){R(122,110,156,249,4);P('M100 110 L200 28 L300 110Z');R(168,180,64,81,32);L('M200 182 V260 M168 223 H232');P('M177 359 V303 Q200 272 223 303 V359Z');S(200,68,20);for(let y of [134,280,335])L('M122 '+y+' h156')}
  if(v===1){E(200,175,123,146);E(200,175,96,116);P('M177 316 H223 L237 374 H163Z');S(200,54,22);H(200,300,19);L('M150 129 L190 89 M156 161 L218 99');jewel(200,357,10)}
  if(v===2){C(143,120,67);C(143,120,36);P('M177 171 L309 303 L326 287 L348 309 L331 326 L348 342 L327 363 L310 346 L292 363 L269 340 L287 323 L155 191Z');jewel(143,120,19)}
  if(v===3){R(52,170,296,174,10);P('M52 177 V134 Q52 67 200 67 Q348 67 348 134 V177Z');R(53,160,294,28,5);R(84,80,27,264,5);R(289,80,27,264,5);R(173,167,54,55,8);C(200,189,8);L('M200 196 V208 M61 264 H339');jewel(200,282,22)}break}
 case 'pet':{
  if(v===1){E(200,260,134,72);P('M265 250 Q359 209 367 278 Q345 306 267 291Z');for(let side of [-1,1])for(let j=0;j<3;j++){E(200+side*(102+j*9),114+j*35,19,47,side*(.7+j*.26))}E(200,180,114,73);eyes(200,171,82,10);smile(200,208,39);E(143,206,15,8);E(257,206,15,8);E(140,312,38,14);E(260,312,38,14);break}
  if(v===0){P('M267 284 Q366 275 355 207 Q344 187 330 208 Q340 247 267 255Z');E(192,265,125,70);E(114,315,42,18);E(250,315,42,18);C(131,152,31);C(269,152,31);E(200,189,90,68);P('M114 173 Q144 135 182 170 L162 196 L121 189Z');P('M286 173 Q256 135 218 170 L238 196 L279 189Z');eyes(200,176,70,9);E(200,203,14,8);smile(200,220,20);break}
  if(v===2){E(200,251,133,100);C(115,133,27);C(285,133,27);E(200,172,102,82);P('M177 94 Q150 132 160 172 Q130 187 110 202 L115 145Z');P('M223 94 Q250 132 240 172 Q270 187 290 202 L285 145Z');eyes(200,165,73,10);E(200,198,22,13);smile(200,216,25);E(131,327,39,17);E(269,327,39,17);break}
  E(200,259,112,93);C(125,113,47);C(275,113,47);C(125,113,26);C(275,113,26);E(200,179,102,85);eyes(200,166,74,10);E(200,199,16,10);smile(200,218,21);E(145,340,39,18);E(255,340,39,18);P('M276 285 Q375 271 351 194 Q380 291 286 325Z');break}
 case 'bird':{
  if(v===0){E(164,260,125,68);P('M221 242 Q272 182 237 102 Q218 57 258 47 Q307 42 311 89 Q315 118 286 123 Q279 94 269 104 Q273 167 306 217 Q331 262 250 285Z');P('M303 84 L365 103 L308 118Z');D(289,84,8);E(154,261,65,35,-.25);L('M47 338 Q104 321 161 338 T275 338 T389 338');break}
  if(v===1){for(let i=0;i<9;i++){let a=-Math.PI+i*Math.PI/8;ctx.save();ctx.translate(200,232);ctx.rotate(a+Math.PI/2);E(0,-85,29,90);L('M0 -165 V-60');ctx.restore()}E(200,256,92,74);C(200,167,47);eyes(200,163,32,8);P('M188 180 L212 180 L200 195Z');E(218,206,11,21);L('M174 326 L165 356 M226 326 L235 356');break}
  if(v===2){R(275,58,58,312,12);for(let y of [99,159,235,300])L('M292 '+y+' q18 -18 27 0');E(173,225,66,112,.3);E(170,226,43,75,.28);P('M129 124 L147 56 L177 102Z');C(207,133,43);D(224,126,8);P('M244 128 L292 141 L245 154Z');L('M217 243 L276 226 M225 262 L276 247');break}
  E(200,253,118,113);E(200,264,73,83);E(101,252,34,60,.5);E(299,252,34,60,-.5);C(200,125,78);E(172,133,36,43);E(228,133,36,43);eyes(200,131,51,8);P('M184 152 L216 152 L200 173Z');E(150,354,43,15);E(250,354,43,15);break}
 case 'wild':{
  if(v===1){L('M125 123 L74 51 M87 78 L42 78 M76 57 L89 20 M275 123 L326 51 M313 78 L358 78 M324 57 L311 20');E(200,253,104,99);E(120,133,39,23,-.4);E(280,133,39,23,.4);E(200,171,83,71);E(200,208,68,43);eyes(200,159,58,9);D(178,204,6);D(222,204,6);smile(200,229,24);E(145,339,38,19);E(255,339,38,19);break}
  if(v===0){P('M281 294 Q355 286 348 206 Q318 253 269 257Z');E(200,265,100,86);P('M114 153 L113 56 L176 111Z');P('M286 153 L287 56 L224 111Z');E(200,166,99,77);P('M112 177 Q156 160 200 200 Q244 160 288 177 Q264 245 200 248 Q136 245 112 177Z');eyes(200,158,74,10);E(200,201,18,12);smile(200,220,25);E(143,342,40,20);E(257,342,40,20);break}
  if(v===2){P('M270 273 Q353 292 373 230 Q372 322 284 338Z');E(205,262,110,92,-.3);C(131,131,26);C(269,131,26);C(200,175,75);E(200,197,50,34);eyes(200,165,55,9);E(200,190,18,11);smile(200,215,28);E(168,265,23,38,-.5);E(232,265,23,38,.5);H(200,275,18);break}
  E(293,286,71,37,-.5);for(let i=0;i<3;i++){L('M'+(257+i*24)+' '+(270-i*12)+' l34 38')}E(200,266,99,87);C(132,112,31);C(268,112,31);E(200,170,89,76);E(200,201,47,35);eyes(200,156,67,9);E(200,191,19,11);R(185,218,30,24,4);L('M200 218 V242');E(145,342,38,16);E(255,342,38,16);P('M158 276 L242 260 L250 292 L166 308Z');break}
 case 'sea':{
  if(v===0){E(200,204,104,139);E(200,204,79,113);P('M155 136 L200 105 L245 136 L245 203 L200 236 L155 203Z');P('M155 203 L200 236 L245 203 L245 270 L200 301 L155 270Z');E(200,53,41,44);eyes(200,46,28,6);smile(200,67,16);E(82,150,38,76,-.6);E(318,150,38,76,.6);E(105,303,36,57,.7);E(295,303,36,57,-.7);break}
  if(v===1){P('M145 198 Q129 111 200 27 Q271 111 255 198 L236 257 H164Z');P('M145 122 L66 185 L153 206Z');P('M255 122 L334 185 L247 206Z');for(let i=0;i<6;i++){let x=153+i*19;P('M'+x+' 244 Q'+(x-24)+' 310 '+(x+3)+' 360 Q'+(x+28)+' 313 '+(x+12)+' 244Z')}eyes(200,177,47,9);smile(200,211,25);break}
  if(v===2){P('M100 216 L27 156 L39 225 L27 290 L110 254Z');E(210,225,123,68);P('M293 202 L388 177 L306 232Z');P('M174 165 L209 96 L237 165Z');P('M193 249 L160 310 L216 269Z');D(291,213,9);L('M111 238 Q208 270 309 234');break}
  E(199,262,142,46);C(165,180,101);L('M165 180 Q165 144 194 151 Q226 168 206 197 Q169 236 130 193 Q97 149 144 113 Q198 85 239 136');P('M228 247 Q277 248 288 204 Q302 175 335 186 Q363 207 343 245 L354 280 Q306 306 235 293Z');L('M312 190 L296 150 M337 191 L355 150');C(296,150,8);C(355,150,8);D(329,216,8);smile(330,242,20);break}
 case 'reptile':{
  if(v===2){P('M105 305 Q43 251 105 207 Q166 165 243 213 Q314 259 280 312 Q243 367 110 337 Q59 325 78 294 Q158 331 230 288 Q262 271 207 246 Q157 217 135 246 Q113 271 190 278Z');E(200,135,74,69);eyes(200,126,51,9);D(177,157,5);D(223,157,5);smile(200,173,34);L('M200 181 V202 L186 215 M200 202 L214 215');break}
  if(v===3){P('M121 257 Q57 261 23 208 L33 290 Q63 327 137 303Z');E(184,258,121,70);for(let x of [116,175,232])E(x,306,33,18);P('M232 189 Q298 171 363 186 L376 237 Q299 271 234 243Z');C(272,183,26);C(316,183,26);D(272,181,8);D(316,181,8);L('M247 235 H365');for(let x of [258,281,304,327,350])P('M'+x+' 235 l8 13 l8 -13Z');for(let x of [92,131,170,209])P('M'+x+' 203 l15 -26 l15 25Z');break}
  P('M252 249 Q369 295 353 186 Q341 151 313 174 Q295 205 323 217 Q348 227 331 195',false);E(200,224,99,76);E(268,154,71,55);D(291,148,11);smile(295,171,21);for(let sign of [-1,1]){L('M'+(200+sign*64)+' 209 L'+(200+sign*118)+' 180 M'+(200+sign*60)+' 255 L'+(200+sign*125)+' 293');for(let j=0;j<3;j++)L('M'+(200+sign*118)+' 180 l'+(sign*(12+j*4))+' '+(-15+j*13))}
  if(v===1){P('M244 111 L263 57 L300 101Z');C(291,148,23);D(291,148,8);L('M52 326 H359');for(let x of [155,193,231])L('M'+x+' 166 l25 38 l-17 31')}else for(let [x,y] of [[135,213],[171,181],[208,222],[240,254],[179,267]])C(x,y,11);break}
 case 'bug':{
  if(v===0){E(122,169,94,74,-.6);E(278,169,94,74,.6);E(121,257,73,52,.6);E(279,257,73,52,-.6);for(let [x,y] of [[110,155],[290,155],[112,259],[288,259]]){E(x,y,35,26);E(x,y,14,11)}E(200,216,22,109);C(200,103,35);eyes(200,101,31,7);L('M182 75 L154 41 M218 75 L246 41');break}
  if(v===1){E(200,248,36,112);E(200,200,55,85);P('M170 122 L127 72 L164 66 L200 102 L236 66 L273 72 L230 122Z');C(200,102,40);eyes(200,97,50,11);L('M166 149 L95 114 L52 168 L98 147 M234 149 L305 114 L348 168 L302 147 M164 228 L98 259 L72 329 M236 228 L302 259 L328 329');break}
  if(v===2){E(117,167,81,46,.5);E(283,167,81,46,-.5);E(200,241,56,104);P('M151 265 Q200 280 249 265 Q244 346 200 346 Q156 346 151 265Z');C(200,132,49);eyes(200,126,46,9);smile(200,154,26);for(let i=0;i<6;i++){let a=i*Math.PI/3;L('M'+(200+Math.cos(a)*73)+' '+(302+Math.sin(a)*47)+' L'+(200+Math.cos(a)*99)+' '+(302+Math.sin(a)*67))}break}
  E(123,145,63,91,-.5);E(277,145,63,91,.5);E(200,245,102,92);for(let y of [196,241,286])P('M'+(y===196?112:y===241?99:114)+' '+y+' Q200 '+(y+25)+' '+(y===196?288:y===241?301:286)+' '+y+' V'+(y+20)+' Q200 '+(y+45)+' '+(y===196?112:y===241?99:114)+' '+(y+20)+'Z');C(200,137,49);eyes(200,131,40,8);smile(200,158,22);L('M180 93 L163 60 M220 93 L237 60');C(163,60,8);C(237,60,8);break}
 case 'dino':{
  if(v===0){E(169,260,117,70);P('M237 246 Q232 126 265 59 Q305 27 341 58 Q357 89 315 100 L306 98 Q291 151 299 262Z');P('M65 249 Q22 217 20 187 Q9 271 67 295Z');for(let x of [100,162,231,273])R(x,291,25,74,7);D(319,69,9);smile(325,88,16);for(let [x,y] of [[117,239],[167,218],[212,255]])C(x,y,13);break}
  E(193,254,132,73);P('M86 235 Q34 198 23 231 Q56 285 107 284Z');for(let x of [120,202,269])R(x,294,35,64,8);E(306,185,67,48);P('M264 222 L261 181 L308 214 L301 261Z');D(325,179,9);smile(342,202,22);
  if(v===1){P('M81 222 Q108 87 199 108 Q270 123 299 213Z');for(let x of [112,150,191,230,267])L('M'+x+' 193 L'+(x+5)+' '+(x<190?134:149))}
  if(v===2){E(303,140,62,47);L('M260 142 Q303 114 346 142');for(let x of [138,186,234])C(x,250,11)}
  if(v===3){for(let [x,y] of [[93,220],[130,190],[170,183],[210,187],[246,209]])P('M'+(x-13)+' '+y+' l13 -31 l13 31Z');for(let y of [224,237,250])P('M255 '+y+' l-43 20 l34 -3Z')}break}
 case 'forest':{
  if(v===0){P('M200 365 Q178 309 172 258 Q83 267 101 217 Q57 195 92 157 Q54 126 103 100 Q101 50 150 72 Q176 24 200 48 Q224 24 250 72 Q299 50 297 100 Q346 126 308 157 Q343 195 299 217 Q317 267 228 258 Q222 309 200 365Z');L('M200 50 V365 M200 136 L104 100 M200 177 L91 157 M200 221 L103 220 M200 136 L296 100 M200 177 L309 157 M200 221 L297 220')}
  if(v===1){P('M200 28 L225 98 L270 67 L271 139 L342 121 L314 190 L366 209 L270 258 L287 285 L217 282 L214 369 H186 L183 282 L113 285 L130 258 L34 209 L86 190 L58 121 L129 139 L130 67 L175 98Z');L('M200 28 V369 M200 226 L100 153 M200 226 L300 153 M200 253 L58 207 M200 253 L342 207')}
  if(v===2){L('M200 366 Q214 185 196 45');for(let i=0;i<8;i++){let y=77+i*34,r=18+i*4;leaf(196-r*.65,y,r,-.95);leaf(204+r*.65,y,r,.95)}}
  if(v===3){for(let [x,y,r] of [[112,246,68],[231,196,99],[307,271,52]]){R(x-r*.25,y,r*.5,105,10);P('M'+(x-r)+' '+y+' Q'+x+' '+(y-r*1.55)+' '+(x+r)+' '+y+'Z');for(let t of [-.5,0,.5])C(x+r*t,y-r*.3,r*.13)}grass(74,358);grass(347,358)}break}
 case 'flower':{
  if(v===0){for(let [x,y,r] of [[104,116,43],[200,79,53],[296,116,43],[142,212,39],[257,207,40]]){L('M'+x+' '+y+' Q200 301 200 367');flower(x,y,r)}bow(200,284,40)}
  if(v===1){L('M200 169 Q188 267 200 369');leaf(152,255,46,-.75);leaf(245,296,43,.8);for(let i=0;i<7;i++){let a=i*Math.PI*2/7;E(200+Math.cos(a)*59,125+Math.sin(a)*59,58,31,a)}for(let i=0;i<5;i++){let a=i*Math.PI*2/5;E(200+Math.cos(a)*26,125+Math.sin(a)*26,37,22,a)}C(200,125,16)}
  if(v===2){L('M200 167 V363');leaf(155,284,68,-.5);leaf(245,267,65,.5);for(let i=0;i<6;i++){let a=i*Math.PI/3;E(200+Math.cos(a)*70,133+Math.sin(a)*70,65,37,a)}E(200,133,54,49);E(200,133,32,27)}
  if(v===3){for(let i=0;i<7;i++){let a=-Math.PI/2+i*Math.PI/6;E(200+Math.cos(a)*91,217+Math.sin(a)*104,88,36,a)}for(let i=0;i<5;i++){let a=-Math.PI/2+i*Math.PI/4;E(200+Math.cos(a)*54,220+Math.sin(a)*59,61,30,a)}E(200,230,42,29);E(200,318,160,31);L('M200 318 L342 302')}break}
 case 'garden':{
  if(v===0){E(203,231,108,91);P('M99 220 L28 156 L17 177 L99 283Z');R(13,149,33,35,5);P('M270 158 Q371 69 376 196 Q374 252 298 255 L295 225 Q347 227 345 188 Q345 133 291 178Z');E(203,143,68,20);H(203,232,32);for(let x of [30,52,74])C(x,330,5)}
  if(v===1){P('M47 150 H334 L281 269 H114Z');L('M65 171 H320 M108 269 L70 331 M279 269 L339 328 M334 150 L379 132');C(159,310,53);C(159,310,24);for(let [x,y,r] of [[128,125,27],[193,112,32],[257,128,24]])flower(x,y,r)}
  if(v===2){P('M89 51 H311 L324 350 H76Z');R(112,78,176,41,5);flower(200,207,69);L('M200 276 V329');leaf(164,300,32,-.7);leaf(237,313,31,.7);L('M89 139 H311 M89 334 H311')}
  if(v===3){P('M62 165 L200 44 L338 165Z');R(92,165,216,169,5);C(200,221,45);C(200,221,32);L('M200 266 V293');R(174,293,52,14,5);H(200,115,20);for(let x of [112,141,259,288])L('M'+x+' 171 V331');R(188,334,24,38,3)}break}
 case 'season':{
  if(v===0){for(let i=0;i<2;i++){ctx.save();ctx.translate(121+i*157,173);ctx.rotate(i?.15:-.15);P('M-54 -96 H28 L30 28 Q25 73 67 84 Q91 110 50 126 H-64Z');L('M-58 105 H61 M-48 126 V148 M43 126 V148 M-61 148 H76');for(let y=-69;y<33;y+=24)L('M-28 '+y+' L12 '+(y+12));snow(-15,66,20);ctx.restore()}}
  if(v===1){P('M47 160 H320 L369 202 H96Z');for(let x of [89,148,207,266])L('M'+x+' 160 L'+(x+49)+' 202');L('M96 202 V259 M322 202 V259 M35 254 Q35 290 70 290 H337 Q377 290 377 249');L('M35 266 Q35 304 70 304 H337 Q390 304 390 249');L('M369 202 Q388 196 390 249')}
  if(v===2){for(let [x,y,r] of [[115,115,80],[285,115,80],[200,276,91]]){for(let i=0;i<6;i++){let a=i*Math.PI/3,dx=Math.cos(a),dy=Math.sin(a);L('M'+x+' '+y+' L'+(x+dx*r)+' '+(y+dy*r));for(let h of [.55,.8])for(let q of [-1,1])L('M'+(x+dx*r*h)+' '+(y+dy*r*h)+' l'+(Math.cos(a+q*2.4)*21)+' '+(Math.sin(a+q*2.4)*21))}C(x,y,15)}}
  if(v===3){C(200,200,143);C(200,200,86);for(let i=0;i<11;i++){let a=i*Math.PI*2/11;leaf(200+Math.cos(a)*114,200+Math.sin(a)*114,41,a+Math.PI/2)}bow(200,322,46);for(let [x,y] of [[141,124],[272,141],[141,275],[273,258]])C(x,y,9)}break}
 case 'toy':{
  if(v===0){E(200,268,96,87);E(200,271,51,56);E(121,340,43,28);E(279,340,43,28);C(120,91,37);C(280,91,37);C(120,91,20);C(280,91,20);E(200,149,94,83);eyes(200,139,70,10);E(200,179,22,14);smile(200,203,28);bow(200,237,36)}
  if(v===1){R(181,46,38,79,8);P('M70 157 Q200 83 330 157 L301 228 Q277 286 200 332 Q123 286 99 228Z');E(200,157,130,34);L('M86 200 Q200 239 314 200 M115 254 Q200 286 285 254');P('M174 317 L200 361 L226 317Z')}
  if(v===2){for(let [x,y,l] of [[62,188,'A'],[178,238,'B'],[184,79,'C']]){R(x,y,120,115,8);P('M'+x+' '+y+' l38 -34 h120 l-38 34Z');P('M'+(x+120)+' '+y+' l38 -34 v115 l-38 34Z');if(l==='A')S(x+60,y+57,32);if(l==='B')H(x+60,y+57,29);if(l==='C')C(x+60,y+57,30)}}
  if(v===3){P('M82 305 L119 279 L281 279 L318 305 Q200 355 82 305Z');L('M48 316 Q200 376 352 316');P('M132 274 L139 217 Q126 129 196 99 Q265 105 257 185 L287 241 L260 274Z');P('M177 110 L161 43 L220 99Z');P('M161 122 Q103 138 92 193 L139 216Z');D(200,151,9);L('M229 237 H265 M125 272 V310 M276 272 V310');bow(213,204,30)}break}
 case 'sport':{
  if(v===0){C(200,200,145);let poly=(x,y,r,n=5)=>{let d='';for(let i=0;i<n;i++){let a=-Math.PI/2+i*Math.PI*2/n;d+=(i?'L':'M')+(x+Math.cos(a)*r)+' '+(y+Math.sin(a)*r)}P(d+'Z')};poly(200,200,50);for(let i=0;i<5;i++){let a=-Math.PI/2+i*Math.PI*2/5;let x=200+Math.cos(a)*117,y=200+Math.sin(a)*117;poly(x,y,31);L('M'+(200+Math.cos(a)*49)+' '+(200+Math.sin(a)*49)+' L'+x+' '+y)}}
  if(v===1){C(200,200,145);L('M55 200 H345 M200 55 V345 M94 99 Q240 199 94 301 M306 99 Q160 199 306 301');}
  if(v===2){P('M88 326 Q51 257 71 178 Q87 151 110 178 L121 213 L109 89 Q103 59 132 50 Q159 48 165 81 L180 177 L178 56 Q181 29 210 32 Q239 35 237 61 L237 174 L257 89 Q267 66 292 77 Q316 88 308 116 L281 220 Q317 177 342 195 Q362 216 335 254 Q317 327 250 354 Q150 381 88 326Z');L('M125 228 Q200 180 281 222 M121 287 Q196 336 280 285');C(206,262,34);L('M178 243 Q204 262 178 281 M234 243 Q208 262 234 281')}
  if(v===3){P('M242 44 L264 50 L212 267 Q207 291 236 303 L332 319 L326 350 L216 339 Q177 328 179 284Z');L('M236 83 L258 89 M231 109 L253 115 M226 136 L248 142');E(130,319,61,22);E(130,308,61,22);break}break}
 case 'instrument':{
  if(v===0){P('M176 171 Q75 134 70 237 Q44 333 144 350 Q200 373 256 350 Q356 333 330 237 Q325 134 224 171 L224 95 H176Z');C(200,224,45);C(200,224,35);R(180,48,40,132,5);R(176,19,48,48,8);R(168,32,12,10,3);R(220,32,12,10,3);R(168,48,12,10,3);R(220,48,12,10,3);R(171,299,58,15,3);for(let x of [190,197,204,211])L('M'+x+' 39 V306')}
  if(v===1){P('M63 113 Q230 34 331 116 Q364 163 318 227 H290 V314 H269 V228 H96 V314 H75 V228 H63Z');R(59,180,267,55,3);for(let x=82;x<326;x+=23)L('M'+x+' 180 V235');for(let x of [78,101,147,170,193,239,262,308])R(x,179,12,31,1);L('M68 112 Q195 62 299 103');}
  if(v===2){R(72,147,256,175,25);E(200,147,128,48);E(200,147,106,33);E(200,322,128,35);for(let x of [85,130,175,220,265,310])L('M'+x+' 179 L'+(x===310?265:x+33)+' 291');P('M58 58 L70 49 L240 126 L233 138Z');P('M342 58 L330 49 L160 126 L167 138Z')}
  if(v===3){P('M177 149 Q99 136 104 204 Q153 222 111 258 Q77 334 161 354 Q200 364 239 354 Q323 334 289 258 Q247 222 296 204 Q301 136 223 149Z');R(185,43,30,202,5);R(179,20,42,46,8);for(let y of [37,52]){R(167,y,12,9,2);R(221,y,12,9,2)}R(171,273,58,15,4);for(let x of [190,197,204,211])L('M'+x+' 38 V281');L('M147 234 q-14 20 1 33 M253 234 q14 20 -1 33');P('M319 41 L329 40 L362 337 L349 337Z')}break}
 case 'transport':{
  if(v===0){C(89,277,66);C(311,277,66);C(89,277,39);C(311,277,39);P('M89 277 L143 165 L245 176 L311 277 L207 277 L144 234Z');E(187,166,58,25);R(128,132,79,19,5);L('M245 176 L262 78 H307 M134 164 L89 277 M311 277 L262 78');C(207,251,25)}
  if(v===1){R(35,131,330,141,18);R(253,150,91,72,7);L('M298 150 V222');R(53,152,169,85,7);P('M115 162 H150 V181 H170 V207 H150 V226 H115 V207 H95 V181 H115Z');R(139,105,76,26,7);for(let x of [99,303]){C(x,276,42);C(x,276,20)}}
  if(v===2){P('M34 231 H365 L312 308 H85Z');P('M116 231 L145 143 H265 L310 231Z');P('M164 159 H251 L277 213 H147Z');L('M208 160 V213 M49 262 H344');for(let x of [75,185,295])L('M'+x+' 344 q25 -16 50 0')}
  if(v===3){R(57,259,265,79,39);for(let x of [102,158,214,270])C(x,298,24);R(96,193,217,70,6);R(134,101,103,93,5);R(147,114,76,61,4);P('M292 225 L338 160 L365 173 L373 298 L316 287Z');L('M289 237 L353 200 M315 272 L369 273')}break}
 case 'space':{
  if(v===0){P('M200 29 Q150 87 155 190 L82 277 L85 319 L160 287 L172 328 H228 L240 287 L315 319 L318 277 L245 190 Q250 87 200 29Z');P('M177 112 Q200 93 223 112 V147 H177Z');L('M158 190 H242 M161 286 H239 M172 307 H228');P('M176 328 L200 380 L224 328Z')}
  if(v===1){R(57,174,286,116,18);R(107,109,186,67,8);R(126,122,65,43,5);R(209,122,65,43,5);L('M200 109 V65 L254 45');E(254,45,35,13,-.3);for(let x of [94,200,306]){C(x,306,45);C(x,306,24)}R(137,206,126,43,6);S(200,226,16)}
  if(v===2){R(75,183,250,164,8);P('M75 183 Q75 58 200 58 Q325 58 325 183Z');P('M200 58 Q218 57 239 63 L260 181 H208Z');R(164,258,72,89,6);C(222,305,6);R(91,205,49,39,5);R(260,205,49,39,5);S(200,26,19)}
  if(v===3){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;ctx.save();ctx.translate(200,200);ctx.rotate(a);P('M-8 -25 Q-112 -170 35 -170 Q151 -160 126 -49 Q91 -106 23 -62 Q7 -48 8 -25Z');ctx.restore()}C(200,200,45);C(200,200,23);for(let [x,y] of [[68,58],[332,58],[64,337],[337,328]])S(x,y,16)}break}
 case 'candy':{
  if(v===0){for(let [x,y,r] of [[103,137,61],[200,90,69],[297,154,59]]){R(x-7,y,14,365-y,5);C(x,y,r);for(let j=0;j<5;j++){let a=j*Math.PI*2/5;R(x+Math.cos(a)*r*.55-6,y+Math.sin(a)*r*.55-3,12,6,2)}H(x,y,22)}}
  if(v===1){P('M141 338 L141 117 Q141 35 221 35 Q302 35 302 113 V158 H248 V115 Q248 90 222 90 Q195 90 195 118 V338Z');for(let y of [132,183,234,285])L('M141 '+y+' L195 '+(y+29));L('M149 79 L201 102 M211 35 L224 91 M267 50 L249 100 M248 121 H302');bow(168,226,42)}
  if(v===2){for(let [x,y] of [[120,155],[267,224]]){R(x-70,y-82,140,164,31);E(x,y-70,70,31);eyes(x,y,49,8);smile(x,y+31,27)}H(203,320,22)}
  if(v===3){for(let [x,y,s] of [[127,190,.68],[275,205,.73]]){ctx.save();ctx.translate(x,y);ctx.scale(s,s);C(-58,-73,35);C(58,-73,35);E(0,35,86,85);C(0,-28,82);E(-56,27,28,43,-.4);E(56,27,28,43,.4);eyes(0,-41,58,11);E(0,-8,17,10);smile(0,14,27);H(0,60,26);ctx.restore()}}break}
 case 'food':{
  if(v===0){E(200,242,146,75);P('M54 237 Q88 211 120 232 Q150 207 185 232 Q215 207 249 232 Q282 211 346 237 L344 257 H56Z');E(200,224,148,29);P('M53 204 Q58 87 200 87 Q342 87 347 204 Q200 238 53 204Z');for(let [x,y] of [[128,141],[177,118],[224,151],[268,119],[294,167]])E(x,y,6,11,.7);L('M61 276 Q200 313 339 276')}
  if(v===1){for(let i=0;i<7;i++){let x=76+i*35,y=61+(i%3)*19;R(x,y,25,206-y/5,6)}P('M77 192 Q200 239 323 192 L295 349 H105Z');P('M77 192 Q200 239 323 192 V224 Q200 270 77 224Z');S(200,283,38)}
  if(v===2){P('M54 276 Q61 100 200 100 Q339 100 346 276Z');P('M60 239 Q102 198 123 216 Q148 186 175 216 Q201 181 228 216 Q254 188 279 216 Q312 196 340 239 L346 276 H54Z');P('M71 276 Q82 145 200 144 Q318 145 329 276Z');for(let [x,y] of [[126,233],[175,188],[229,196],[276,241],[205,259]])C(x,y,7)}
  if(v===3){for(let y of [291,253,215,177]){E(200,y,145,42);E(200,y-14,145,34)}P('M89 162 Q111 133 137 156 Q169 131 196 156 Q225 132 253 157 Q280 131 309 162 L297 206 Q284 232 270 206 L257 185 L234 215 Q215 240 203 214 L192 188 L170 210 Q149 234 138 209 L128 186 L104 207Z');R(171,122,58,38,6);leaf(259,121,23,.8)}break}
 case 'drink':{
  if(v===0){P('M96 113 H304 L290 343 H110Z');E(200,113,104,30);L('M101 179 Q200 204 299 179');C(286,107,46);C(286,107,31);for(let i=0;i<6;i++){let a=i*Math.PI/3;L('M286 107 L'+(286+31*Math.cos(a))+' '+(107+31*Math.sin(a)))}P('M168 112 L190 37 L205 41 L185 116Z');for(let [x,y] of [[152,239],[247,250],[197,292]])R(x-16,y-12,32,24,5)}
  if(v===1){P('M97 165 H303 L264 346 H136Z');E(200,165,103,30);P('M104 157 Q86 116 137 107 Q120 76 174 72 Q171 35 200 35 Q229 35 226 72 Q280 76 263 107 Q314 116 296 157Z');L('M137 107 Q200 130 263 107 M174 72 Q200 91 226 72');C(200,39,17);H(200,246,45)}
  if(v===2){E(200,319,163,38);E(200,319,126,25);P('M301 153 Q386 129 385 207 Q381 267 300 255 L300 224 Q350 236 355 204 Q355 172 303 184Z');P('M75 140 H325 Q322 286 200 298 Q78 286 75 140Z');E(200,140,125,37);flower(200,215,43);L('M88 174 Q200 211 312 174')}
  if(v===3){P('M99 70 H277 L316 111 H135Z');P('M277 70 L316 111 V337 L277 367Z');R(99,111,178,256,4);L('M277 111 V367');P('M159 98 L160 36 L193 36 L193 49 L175 49 L175 98Z');C(188,222,59);C(188,222,39);leaf(207,165,26,.8);H(188,304,21)}break}
 case 'school':{
  if(v===0){P('M166 104 V66 Q166 37 200 37 Q234 37 234 66 V104 L217 104 V68 Q217 55 200 55 Q183 55 183 68 V104Z');R(78,100,244,252,46);R(97,208,206,125,23);R(97,208,206,40,13);L('M116 228 H284');R(168,135,64,44,8);S(200,157,15);L('M78 154 L54 166 L54 310 L78 328 M322 154 L346 166 L346 310 L322 328')}
  if(v===1){for(let [x,y,r] of [[124,101,-.14],[172,64,.06],[224,79,.13],[273,111,-.1]]){ctx.save();ctx.translate(x,y);ctx.rotate(r);P('M-13 0 L0 -30 L13 0 V174 H-13Z');L('M-13 0 H13 M-13 135 H13');ctx.restore()}P('M82 180 H318 L289 350 H111Z');E(200,180,118,28);H(200,266,39)}
  if(v===2){for(let i=0;i<6;i++){let x=99+i*35;P('M'+x+' 152 v-78 l12 -25 l12 25 v78Z');L('M'+x+' 75 h24')}P('M80 144 H320 V350 H80Z');P('M80 144 L200 218 L320 144 V185 L200 259 L80 185Z');S(200,291,37)}
  if(v===3){R(76,60,248,290,12);L('M109 60 V350');for(let y=86;y<350;y+=34){E(76,y,16,8,0,false);L('M120 '+y+' H145')}R(139,109,147,74,7);H(212,147,25);S(165,246,26);flower(260,279,28);L('M151 314 H282')}break}
 case 'building':{
  if(v===0){P('M146 351 L169 133 H231 L254 351Z');P('M150 133 H250 L238 91 L200 45 L162 91Z');R(165,91,70,42,4);L('M200 91 V133 M165 111 H235');for(let y of [190,260,310])L('M'+(169-(y-133)*.105)+' '+y+' H'+(231+(y-133)*.105));R(184,297,32,54,4);L('M60 111 L137 104 M60 139 L137 123 M263 104 L340 111 M263 123 L340 139')}
  if(v===1){P('M121 348 L151 138 H249 L279 348Z');P('M141 138 L200 69 L259 138Z');R(175,273,50,75,4);C(200,159,22);for(let i=0;i<4;i++){let a=Math.PI/4+i*Math.PI/2;ctx.save();ctx.translate(200,159);ctx.rotate(a);P('M12 -11 L137 -11 L137 28 L12 11Z');for(let x of [46,79,111])L('M'+x+' -10 V23');ctx.restore()}C(200,159,14)}
  if(v===2){P('M45 150 L112 65 H288 L355 150Z');R(65,150,270,197,4);R(142,228,116,119,3);L('M142 228 L258 347 M258 228 L142 347');R(82,177,45,45,3);R(273,177,45,45,3);C(200,111,27);L('M173 111 H227 M200 84 V138')}
  if(v===3){R(61,115,278,234,6);P('M44 115 L200 44 L356 115Z');R(107,132,186,40,8);H(200,151,14);P('M48 176 H352 L339 216 Q320 227 301 216 Q282 227 263 216 Q244 227 225 216 Q206 227 187 216 Q168 227 149 216 Q130 227 111 216 Q92 227 73 216 L61 216Z');for(let x=87;x<350;x+=44)L('M'+x+' 176 V221');R(80,236,101,86,4);R(219,236,99,113,4);C(237,296,6);C(111,279,20);E(153,281,18,25)}break}
 }
 ctx.restore();
}

const wonderExtras=['tiara','ballgown','treasure','griffin','teddybear','birdhouse','fern','axolotl','moth','daisy','dragonegg','moose','bumblebee','rose','winterdress','hairbow','top','tutu','lighthouse','dragonegg','milkshake','lemonade','cakepop','teddybear','birdhouse'];
const wonderSceneTitles=['Dress-Up Day','Pretty Accessories','Mythical Friends','Magic Quest','Pet Parade','Bird Watch','Woodland Wander','Ocean Explorers','Reptile Park','Little Bug Club','Prehistoric Pals','Forest Finds','Flower Show','Garden Helpers','Winter Fun','Toy Box','Sports Day','Music Makers','Busy Vehicles','Space Mission','Candy Celebration','Lunch Time','Tea Party','School Supplies','Little Town'];
const wonderSceneThemes=wonderFamilies.map(([cat,type,...items],i)=>[wonderSceneTitles[i],cat,[...items.map(x=>x[0]),wonderExtras[i]]]);
wonderSceneThemes.push(
 ['Royal Party','Magic',['ballgown','tiara','tower','mirror','cakepop']],
 ['Pond Adventure','Animals',['goose','otter','beaver','lotus','firefly']],
 ['Picnic in Bloom','Nature',['daisy','pancake','lemonade','bumblebee','sunhat']],
 ['Snowy Celebration','Nature',['sled','iceskates','winterdress','snowflakes','candycane']],
 ['Seaside Vacation','Things',['lighthouse','motorboat','sea-turtle','sunhat','sea-snail']]
);
const wonderScenes=new Map();
for(const [n,[title,cat,keys]] of wonderSceneThemes.entries()){
 for(let a=0;a<3;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<5;c++){
  const subjects=[keys[a],keys[b],keys[c]],id='wonder-story-'+n+'-'+a+b+c;
  wonderScenes.set(id,{subjects,cat,n,variant:a+b+c});
  pages.push({id,name:title+': '+subjects.map(k=>wonderMap.get(k).name).join(' / '),cat,bg:sproutColors[cat],level:'Medium'});
 }
}
const wonderPatterns=[
 ['Flower','Nature','daisy'],['Leaf','Nature','oakleaf'],['Heart','Magic','heart'],['Star','Space','star'],['Shell','Animals','sea-snail'],
 ['Jewel','Magic','jewel'],['Ribbon','Magic','hairbow'],['Snowflake','Nature','snowflakes'],['Butterfly','Nature','moth'],['Egg','Animals','dragonegg'],
 ['Mushroom','Nature','mushrooms'],['Moon','Space','moon'],['Sun','Nature','sun'],['Cake Pop','Treats','cakepop'],['Candy','Treats','candycane'],
 ['Pumpkin','Nature','pumpkin'],['Cloud','Nature','cloud'],['Fish','Animals','swordfish'],['Bee','Nature','bumblebee'],['Feather','Nature','feather']
];
const wonderPatternMap=new Map();
for(const [title,cat,motif] of wonderPatterns)for(const [layout,label] of ['Rosette','Quilt','Diamond Garden','Wreath','Tile Mosaic'].entries()){
 const id='wonder-pattern-'+motif+'-'+layout;
 wonderPatternMap.set(id,{layout,motif});
 pages.push({id,name:title+' '+label,cat,bg:sproutColors[cat],level:'Medium'});
}
function wonderPatternMotif(ctx,key,x,y,r,angle=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 const {P,L,E,C,D,R,S,H,flower,cloud,sun,leaf}=sproutArtist(ctx);
 switch(key){
 case 'heart':H(0,0,r);break;
 case 'star':S(0,0,r);C(0,0,r*.23);break;
 case 'jewel':P('M'+(-r)+' 0 L'+(-r*.5)+' '+(-r*.6)+' H'+(r*.5)+' L'+r+' 0 L0 '+r+'Z');L('M'+(-r)+' 0 H'+r+' M'+(-r*.5)+' '+(-r*.6)+' L0 '+r+' L'+(r*.5)+' '+(-r*.6));break;
 case 'moon':if(refinedArtMode){P('M'+(r*.35)+' '+(-r*.88)+' A'+r+' '+r+' 0 1 0 '+(r*.35)+' '+(r*.88)+' A'+(r*.76)+' '+(r*.76)+' 0 0 1 '+(r*.35)+' '+(-r*.88)+'Z')}else{P('M0 '+(-r)+' A'+r+' '+r+' 0 1 0 '+(r*.68)+' '+(r*.73)+' Q'+(-r*.55)+' '+(r*.38)+' 0 '+(-r)+'Z');C(-r*.43,r*.25,r*.12)}break;
 case 'sun':ctx.scale(r/55,r/55);sun(0,0,29);break;
 case 'cloud':cloud(0,0,r/75);break;
 case 'pumpkin':E(0,0,r,r*.73);E(0,0,r*.64,r*.73);E(0,0,r*.29,r*.73);R(-r*.14,-r*.98,r*.28,r*.28,3);break;
 case 'feather':P('M0 '+r+' Q'+(-r)+' 0 0 '+(-r)+' Q'+r+' 0 0 '+r+'Z');L('M0 '+(-r*.8)+' V'+(r*1.15));for(let k=-.55;k<.6;k+=.35)L('M0 '+(r*(k+.24))+' L'+(-r*.39)+' '+(r*k)+' M0 '+(r*(k+.24))+' L'+(r*.39)+' '+(r*k));break;
 default:wonderSubject(ctx,key,0,0,r/172);break;
 }
 ctx.restore();
}
function wonderPattern(ctx,m){
 const {layout,motif}=m,{P,L,E,C,R,S,H,flower}=sproutArtist(ctx);
 const D=(x,y,rx,ry)=>P('M'+x+' '+(y-ry)+' L'+(x+rx)+' '+y+' L'+x+' '+(y+ry)+' L'+(x-rx)+' '+y+'Z');
 ctx.lineWidth=4;
 const stamp=(x,y,r,a=0)=>wonderPatternMotif(ctx,motif,x,y,r,a);
 R(25,25,550,550,28);R(39,39,522,522,21);
 if(layout===0){
  C(300,300,230);C(300,300,105);stamp(300,300,refinedArtMode?67:78);
  for(let i=0;i<8;i++){let a=i*Math.PI/4;let x=300+166*Math.cos(a),y=300+166*Math.sin(a);E(x,y,refinedArtMode?51:59,refinedArtMode?38:44,a);stamp(x,y,refinedArtMode?27:38,a+Math.PI/2)}
  for(let [x,y] of [[77,77],[523,77],[77,523],[523,523]])S(x,y,17);
 }else if(layout===1){
  for(let y=0;y<3;y++)for(let x=0;x<3;x++){let a=48+x*168,b=48+y*168;R(a,b,168,168,5);D(a+84,b+84,68,68);stamp(a+84,b+84,refinedArtMode?35:52,(x+y)%2?Math.PI/8:0)}
 }else if(layout===2){
  D(300,300,241,241);D(300,300,215,215);stamp(300,300,refinedArtMode?70:85);
  for(let [x,y] of [[300,157],[443,300],[300,443],[157,300]])stamp(x,y,refinedArtMode?32:43);
  for(let [x,y] of [[103,103],[497,103],[103,497],[497,497]]){C(x,y,49);stamp(x,y,refinedArtMode?32:41)}
 }else if(layout===3){
  C(300,300,234);C(300,300,126);
  for(let i=0;i<10;i++){let a=i*Math.PI/5;stamp(300+180*Math.cos(a),300+180*Math.sin(a),refinedArtMode?35:47,a+Math.PI/2)}
  C(300,300,108);stamp(300,300,refinedArtMode?70:87);
 }else{
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){let px=105+x*130,py=105+y*130;R(px-65,py-65,130,130,7);if((x+y)%2===0){C(px,py,53);stamp(px,py,refinedArtMode?33:40)}else{D(px,py,59,59);stamp(px,py,refinedArtMode?27:38,Math.PI/5)}}
 }
}
const wonderBaseDraw=drawArt;
drawArt=function(canvas,id,hero=false){
 const scene=wonderScenes.get(id),pattern=wonderPatternMap.get(id),m=id.startsWith('wonder-')?wonderMap.get(id.slice(7)):null;
 if(!scene&&!pattern&&!m)return wonderBaseDraw(canvas,id,hero);
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/600,canvas.height/600);ctx.lineWidth=5;ctx.strokeStyle='#29263b';ctx.lineJoin='round';ctx.lineCap='round';
 const {P,L,C,E,R,S,H,cloud,grass,sun,flower}=sproutArtist(ctx);
 if(pattern)wonderPattern(ctx,pattern);
 else if(scene){
  const {subjects,cat,n,variant}=scene;
  if(cat==='Space'){for(let [x,y] of [[60,62],[530,62],[61,266],[541,250],[300,534]])S(x,y,18);C(60,505,18);C(540,505,18)}
  else if(cat==='Magic'||cat==='Treats'||cat==='Things'){for(let [x,y] of [[65,75],[535,75],[60,267],[540,260],[300,540]]){if(cat==='Magic')H(x,y,15);else S(x,y,15)}}
  else {cloud(76,74,.47);sun(531,70,23);L('M28 545 Q145 526 265 545 Q408 526 572 545');grass(59,543);grass(540,543);flower(300,528,15)}
  const flip=variant%2===0;wonderSubject(ctx,subjects[0],300,156,.57,flip);wonderSubject(ctx,subjects[1],154,387,refinedArtMode?.65:.72,false);wonderSubject(ctx,subjects[2],446,387,refinedArtMode?.65:.72,true);
 }else{
  if(m.cat==='Magic'||m.cat==='Treats'||m.cat==='Space'){S(75,75,23);S(525,75,23);S(73,523,18);S(527,523,18)}
  else {cloud(77,75,.45);sun(523,75,23);L('M35 552 Q300 533 565 552');grass(72,550);grass(528,550)}
  wonderSubject(ctx,m.id,300,305,1.23);
 }
 ctx.restore();
}
