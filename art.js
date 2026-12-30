// Outline revision: keep legacy renders available for previously colored artwork.
const ART_OUTLINE_REV=1;
let refinedArtMode=true;
function closeFilledContours(d){
 if(!refinedArtMode)return d;
 // Canvas fills open subpaths implicitly. Stroke the same closing edge so
 // a filled shape has a complete perimeter. Explicit line paths stay open.
 return d.replace(/[Mm][^Mm]*/g,part=>/[Zz]\s*$/.test(part)?part:part+'Z');
}
function drawLegacyArt(canvas,id,hero=false){const prev=refinedArtMode;refinedArtMode=false;try{return drawArt(canvas,id,hero)}finally{refinedArtMode=prev}}
const pages=[
{id:'unicorn',name:'Magic Unicorn',cat:'Magic',bg:'#f0e8ff',level:'Easy'},
{id:'dino',name:'Little Dinosaur',cat:'Animals',bg:'#e4f6e9',level:'Easy'},
{id:'rocket',name:'Rocket Adventure',cat:'Space',bg:'#e4edff',level:'Easy'},
{id:'butterfly',name:'Garden Butterfly',cat:'Animals',bg:'#ffebf2',level:'Easy'},
{id:'castle',name:'Dreamy Castle',cat:'Magic',bg:'#f4e7ff',level:'Medium'},
{id:'turtle',name:'Ocean Turtle',cat:'Animals',bg:'#dff5f5',level:'Medium'},
{id:'truck',name:'Happy Dump Truck',cat:'Things',bg:'#fff0d9',level:'Easy'},
{id:'flower',name:'Happy Flowers',cat:'Nature',bg:'#fff4d9',level:'Easy'},
{id:'owl',name:'Sleepy Owl',cat:'Animals',bg:'#f3e9db',level:'Medium'},
{id:'planet',name:'Planet Party',cat:'Space',bg:'#e5e5ff',level:'Medium'},
{id:'rainbow',name:'Rainbow Skies',cat:'Nature',bg:'#e6f6ff',level:'Easy'},
{id:'kitten',name:'Curious Kitten',cat:'Animals',bg:'#ffe7e9',level:'Easy'},
{id:'puppy',name:'Playful Puppy',cat:'Animals',bg:'#fff0db',level:'Easy'},
{id:'bunny',name:'Bunny with a Carrot',cat:'Animals',bg:'#e5f6ec',level:'Easy'},
{id:'fox',name:'Woodland Fox',cat:'Animals',bg:'#fff0df',level:'Medium'},
{id:'penguin',name:'Waddling Penguin',cat:'Animals',bg:'#e2f3ff',level:'Easy'},
{id:'bee',name:'Busy Bee',cat:'Nature',bg:'#fff4d0',level:'Easy'},
{id:'jellyfish',name:'Jellyfish Jive',cat:'Animals',bg:'#e1f5f8',level:'Medium'},
{id:'dragon',name:'Friendly Dragon',cat:'Magic',bg:'#e8f3df',level:'Medium'},
{id:'mermaid',name:'Little Mermaid',cat:'Magic',bg:'#e5edff',level:'Medium'},
{id:'fairy',name:'Flower Fairy',cat:'Magic',bg:'#fbe6fa',level:'Medium'},
{id:'mushroom',name:'Mushroom Cottage',cat:'Magic',bg:'#ffe9df',level:'Medium'},
{id:'cupcake',name:'Party Cupcake',cat:'Treats',bg:'#ffe8f2',level:'Easy'},
{id:'icecream',name:'Ice Cream Dream',cat:'Treats',bg:'#fff2d5',level:'Easy'},
{id:'train',name:'Choo Choo Train',cat:'Things',bg:'#e3f1ff',level:'Medium'},
{id:'tractor',name:'Farm Tractor',cat:'Things',bg:'#eaf5dc',level:'Medium'},
{id:'balloon',name:'Up in the Air',cat:'Things',bg:'#f2e7ff',level:'Medium'},
{id:'sailboat',name:'Sunny Sailboat',cat:'Things',bg:'#dcf2fa',level:'Easy'},
{id:'snowman',name:'Snow Day',cat:'Nature',bg:'#e5f3ff',level:'Easy'},
{id:'horse',name:'Pretty Pony',cat:'Animals',bg:'#fce9ee',level:'Medium'},
{id:'deer',name:'Little Woodland Deer',cat:'Animals',bg:'#fff0db',level:'Medium'},
{id:'duck',name:'Duckling Splash',cat:'Animals',bg:'#e0f5fa',level:'Easy'},
{id:'ladybug',name:'Lovely Ladybug',cat:'Nature',bg:'#e6f6df',level:'Easy'},
{id:'fish',name:'Rainbow Fish',cat:'Animals',bg:'#dff4ff',level:'Easy'},
{id:'robot',name:'Happy Robot',cat:'Things',bg:'#e4e9ff',level:'Medium'},
{id:'treehouse',name:'Treehouse Hideaway',cat:'Nature',bg:'#e7f4dd',level:'Medium'},
{id:'beach',name:'Beach Day',cat:'Nature',bg:'#fff1d3',level:'Medium'},
{id:'teaparty',name:'Tiny Tea Party',cat:'Treats',bg:'#fbe5f6',level:'Medium'},
{id:'lollipop',name:'Candyland',cat:'Treats',bg:'#ffe8ed',level:'Easy'},
{id:'bronto',name:'Long-neck Dinosaur',cat:'Animals',bg:'#dfefe3',level:'Medium'},
{id:'moon',name:'Sleepy Moon',cat:'Space',bg:'#e9e5ff',level:'Easy'},
{id:'blank',name:'Your Own Masterpiece',cat:'Free draw',bg:'#e9f3ed',level:'Free draw'}
];
function drawArt(canvas,id,hero=false){
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/600,canvas.height/600);ctx.lineWidth=5.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#29263b';
 const shape=(d,c='#fff')=>{let p=new Path2D(c!==null?closeFilledContours(d):d);if(c!==null){ctx.fillStyle=hero&&c==='#fff'?'#fff':c;ctx.fill(p)}ctx.stroke(p)};
 const line=d=>shape(d,null);
 const ellipse=(x,y,rx,ry,c='#fff',r=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,r,0,Math.PI*2);if(c!==null){ctx.fillStyle=c;ctx.fill()}ctx.stroke()};
 const circle=(x,y,r,c='#fff')=>ellipse(x,y,r,r,c);
 const dot=(x,y,r=8)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#29263b';ctx.fill();ctx.beginPath();ctx.arc(x-r*.25,y-r*.25,r*.25,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill()};
 const star=(x,y,r,c='#fff')=>{let d='';for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.44:r;d+=(i?'L':'M')+(x+Math.cos(a)*rr)+' '+(y+Math.sin(a)*rr)}shape(d+'Z',c)};
 const cloud=(x,y,s=1)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);shape('M-54 18 Q-81 15 -79 -9 Q-76 -32 -50 -32 Q-45 -57 -17 -56 Q6 -56 18 -35 Q45 -45 58 -20 Q86 -18 83 4 Q82 22 55 24 L-54 24Z');ctx.restore()};
 const grass=(x,y)=>line('M'+(x-17)+' '+y+' Q'+(x-15)+' '+(y-15)+' '+(x-25)+' '+(y-23)+' M'+x+' '+y+' Q'+x+' '+(y-14)+' '+(x+10)+' '+(y-27)+' M'+(x+13)+' '+y+' Q'+(x+16)+' '+(y-10)+' '+(x+26)+' '+(y-13));
 switch(id){
 case 'unicorn':
 star(111,122,31,hero?'#ffd15f':'#fff');star(461,94,24,hero?'#ffb1cf':'#fff');star(501,304,29);star(110,404,21);cloud(468,465,.85);
 shape('M350 430 Q412 458 416 515 L397 535 L222 535 Q196 523 216 482 L249 402Z',hero?'#e6bfff':'#fff');
 shape('M276 183 Q311 95 380 152 Q435 171 421 249 Q463 303 426 342 Q461 388 411 432 Q455 474 409 513 Q359 516 340 461 Q302 480 280 435Z',hero?'#cfb5ff':'#fff');
 shape('M285 185 Q265 126 227 116 Q215 171 239 206Z',hero?'#fdb7d2':'#fff');
 shape('M299 189 L316 62 Q318 53 326 62 L356 195Z',hero?'#ffcf70':'#fff');line('M313 116 L341 132 M308 145 L348 162');
 shape('M290 177 Q237 173 212 219 Q191 263 146 292 Q120 310 139 354 Q159 383 205 372 L255 352 Q268 411 235 463 Q277 499 342 475 Q385 451 370 400 Q361 370 371 319 Q400 255 354 207 Q329 181 290 177Z');
 shape('M256 183 Q278 139 332 163 Q384 163 393 218 Q365 262 329 231 Q294 276 259 249 Q224 248 214 220 Q236 207 256 183Z',hero?'#ff9fc2':'#fff');line('M276 182 Q265 215 244 225 M324 169 Q327 204 300 231 M365 191 Q371 218 353 235');
 dot(265,291,13);line('M250 274 L241 265 M264 271 L263 259');ellipse(216,330,15,9,hero?'#ffc6dc':'#fff');dot(155,324,4);line('M145 345 Q166 357 181 345');line('M382 337 Q401 366 385 409 M388 436 Q413 463 396 486');break;
 case 'dino':
 cloud(130,114,.8);cloud(461,149,1);circle(444,70,35);line('M55 494 Q225 459 545 494');
 shape('M220 235 L194 195 L169 238 L141 214 L122 262 L87 256 L98 314 L63 327 L103 366 L166 349Z');
 shape('M106 308 Q146 335 195 307 Q217 252 260 233 Q266 170 318 144 Q382 111 440 161 Q478 188 475 233 Q500 248 489 280 Q478 303 424 300 L381 292 Q394 357 375 405 L389 477 Q389 495 371 498 L337 498 Q320 497 318 477 L311 440 Q282 449 254 436 L238 481 Q235 500 215 500 L183 500 Q172 497 177 479 L191 414 Q150 403 120 363 Q85 357 65 333 Q60 323 70 324Z');
 ellipse(282,353,76,77);ellipse(361,284,19,12,null,.4);line('M411 276 Q441 293 464 276');dot(391,220,13);dot(460,243,5);circle(243,276,13);circle(221,309,10);circle(337,195,12);line('M191 484 L205 484 M345 483 L361 483');grass(110,486);grass(460,493);grass(510,478);break;
 case 'rocket':
 star(124,137,27);star(471,124,23);star(481,385,32);star(109,356,21);circle(420,74,39);line('M395 65 Q420 50 443 66 M410 94 Q433 90 445 81');
 shape('M237 344 Q183 369 178 452 L244 430Z');shape('M363 344 Q417 369 422 452 L356 430Z');
 shape('M260 429 Q227 471 260 517 L278 489 L300 549 L324 488 L343 517 Q369 465 340 429Z');shape('M286 437 Q277 476 300 507 Q323 474 314 437Z');
 shape('M242 422 Q215 341 225 258 Q237 157 300 79 Q363 157 375 258 Q385 341 358 422Z');line('M237 211 Q300 232 363 211');circle(300,292,52);circle(300,292,39);line('M279 284 Q289 268 302 268');shape('M245 421 L355 421 L344 448 L256 448Z');break;
 case 'butterfly':
 shape('M283 302 Q185 105 80 138 Q22 160 57 262 Q77 319 134 337 Q56 358 79 432 Q105 506 192 454 Q245 413 283 344Z');
 shape('M317 302 Q415 105 520 138 Q578 160 543 262 Q523 319 466 337 Q544 358 521 432 Q495 506 408 454 Q355 413 317 344Z');
 ellipse(152,239,48,68,'#fff',-.7);ellipse(448,239,48,68,'#fff',.7);ellipse(165,395,40,43,'#fff',.6);ellipse(435,395,40,43,'#fff',-.6);circle(103,182,15);circle(497,182,15);circle(120,303,12);circle(480,303,12);ellipse(300,342,28,106);line('M280 244 Q241 176 251 143 M320 244 Q359 176 349 143');circle(251,143,9);circle(349,143,9);circle(300,233,39);dot(285,226,6);dot(315,226,6);line('M288 244 Q300 257 312 244');star(109,82,21);star(491,82,21);break;
 case 'castle':
 cloud(112,95,.75);cloud(475,104,.75);star(300,63,23);
 shape('M160 235 L160 480 L440 480 L440 235 L403 235 L403 211 L369 211 L369 235 L317 235 L317 211 L283 211 L283 235 L231 235 L231 211 L197 211 L197 235Z');
 shape('M238 237 L238 147 L362 147 L362 237Z');shape('M215 147 L300 65 L385 147Z');line('M300 65 L300 28');shape('M300 29 L357 44 L300 58Z');
 shape('M79 238 L79 486 L200 486 L200 238Z');shape('M62 238 L140 129 L217 238Z');shape('M400 238 L400 486 L521 486 L521 238Z');shape('M383 238 L460 129 L538 238Z');
 shape('M275 178 Q300 150 325 178 L325 211 L275 211Z');shape('M110 317 Q140 281 169 317 L169 367 L110 367Z');line('M140 300 L140 367 M110 342 L169 342');shape('M430 317 Q460 281 490 317 L490 367 L430 367Z');line('M460 300 L460 367 M430 342 L490 342');
 shape('M246 486 L246 398 Q300 326 354 398 L354 486Z');line('M300 363 L300 486');circle(285,431,6);circle(315,431,6);line('M54 486 L546 486 M60 519 Q300 494 540 519');grass(105,525);grass(480,525);break;
 case 'turtle':
 shape('M220 325 Q124 278 95 345 Q63 407 116 423 Q172 431 234 367Z');shape('M342 343 Q406 338 462 391 Q493 434 450 448 Q399 459 338 393Z');
 shape('M222 379 Q155 428 177 480 Q214 521 271 432Z');shape('M339 389 Q359 482 402 482 Q447 475 399 393Z');shape('M143 318 Q100 302 76 309 L108 341Z');
 ellipse(290,323,166,129);shape('M376 235 Q400 165 465 179 Q523 192 516 253 Q516 300 472 321 Q421 339 382 296Z');dot(471,229,13);line('M466 284 Q489 295 506 278');
 shape('M264 233 L321 233 L363 286 L340 344 L282 371 L232 331 L225 271Z');line('M264 233 L256 201 M321 233 L346 204 M363 286 L447 274 M340 344 L404 392 M282 371 L268 451 M232 331 L138 367 M225 271 L153 247');circle(94,132,23);circle(129,77,13);circle(526,395,15);circle(496,467,24);line('M63 535 Q78 503 62 477 M77 535 Q102 493 91 461 M90 536 Q125 516 121 491');star(508,99,31);break;
 case 'truck':
 cloud(131,107,.8);cloud(476,119,.9);line('M45 467 L555 467');
 shape('M80 376 L80 310 L133 310 L156 239 L269 239 L269 412 L80 412Z');shape('M166 257 L244 257 L244 312 L150 312Z');shape('M99 329 L124 329 L124 349 L99 349Z');line('M200 334 L232 334');shape('M267 354 L518 354 L518 414 L267 414Z');shape('M275 225 L540 225 L505 350 L310 350 Z');shape('M275 205 L540 205 L540 225 L275 225Z');line('M337 244 L361 330 M410 244 L410 330 M483 244 L459 330');circle(161,414,53);circle(161,414,29);circle(445,414,53);circle(445,414,29);line('M35 502 L133 502 M220 502 L356 502 M439 502 L553 502');break;
 case 'flower':
 circle(477,96,42);line('M477 36 L477 15 M477 156 L477 177 M417 96 L395 96 M537 96 L559 96 M434 53 L419 38 M520 53 L535 38 M520 138 L535 153');cloud(110,112,.75);
 const flower=(x,y,r)=>{line('M'+x+' '+(y+r*.7)+' Q'+(x-16)+' 404 '+x+' 503');shape('M'+x+' 450 Q'+(x-75)+' 410 '+(x-91)+' 450 Q'+(x-77)+' 488 '+x+' 474Z');shape('M'+x+' 485 Q'+(x+35)+' 418 '+(x+78)+' 431 Q'+(x+81)+' 473 '+x+' 494Z');for(let i=0;i<7;i++){let a=i*Math.PI*2/7;ellipse(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.88,r*.49,r*.34,'#fff',a)}circle(x,y,r*.48);dot(x-r*.15,y-r*.1,5);dot(x+r*.15,y-r*.1,5);line('M'+(x-r*.14)+' '+(y+r*.12)+' Q'+x+' '+(y+r*.29)+' '+(x+r*.14)+' '+(y+r*.12))};
 flower(145,301,68);flower(302,219,88);flower(461,320,62);line('M47 520 Q300 493 553 520');grass(70,514);grass(540,516);break;
 case 'owl':
 circle(465,104,54);circle(486,82,45);star(111,90,20);star(289,68,19);star(520,225,15);
 shape('M96 468 Q290 448 539 464 L538 489 Q279 489 79 504 L49 486Z');shape('M449 473 Q475 424 531 417 Q528 452 481 477Z');
 shape('M148 168 L207 187 Q300 123 393 187 L452 168 L433 259 Q464 332 430 407 Q397 473 300 475 Q203 473 170 407 Q136 332 167 259Z');
 ellipse(300,366,109,101);shape('M167 300 Q117 336 166 420 Q210 404 224 348Z');shape('M433 300 Q483 336 434 420 Q390 404 376 348Z');circle(237,259,64);circle(363,259,64);line('M204 263 Q237 231 267 263 M333 263 Q363 231 396 263');shape('M278 294 L322 294 L300 333Z');line('M247 373 Q260 391 273 373 M287 373 Q300 391 313 373 M327 373 Q340 391 353 373 M268 411 Q281 429 294 411 M308 411 Q321 429 334 411');ellipse(250,465,27,17);ellipse(350,465,27,17);break;
 case 'planet':
 star(94,109,24);star(455,86,22);star(485,430,29);star(98,464,19);circle(118,294,45);line('M80 278 Q118 295 157 270 M82 303 Q120 321 157 295');circle(299,279,132);line('M189 213 Q247 251 397 198 M168 271 Q285 311 431 249 M185 337 Q290 385 413 339');shape('M199 189 Q112 189 99 229 Q87 278 269 352 Q462 430 505 380 Q533 348 429 280 L431 306 Q485 348 477 363 Q449 392 280 328 Q133 272 128 238 Q121 220 184 219Z');circle(424,481,36);circle(416,471,9);circle(439,494,7);circle(65,370,9);circle(531,146,12);break;
 case 'rainbow':
 for(let i=0;i<5;i++){let r=220-i*33;shape('M'+(300-r)+' 375 A'+r+' '+r+' 0 0 1 '+(300+r)+' 375 L'+(300+r-33)+' 375 A'+(r-33)+' '+(r-33)+' 0 0 0 '+(300-r+33)+' 375 Z')}
 cloud(121,389,1.13);cloud(478,389,1.13);circle(300,439,41);dot(286,432,5);dot(314,432,5);line('M283 447 Q300 464 317 447');star(97,132,23);star(492,129,23);star(300,78,27);shape('M230 518 Q211 483 187 507 Q173 528 230 558 Q286 528 273 507 Q249 483 230 518Z');shape('M382 518 Q363 483 339 507 Q325 528 382 558 Q438 528 425 507 Q401 483 382 518Z');break;
 case 'kitten':
 shape('M421 407 Q524 331 505 265 Q498 239 471 246 Q451 253 465 278 Q484 319 411 350Z');
 ellipse(300,408,126,123);ellipse(300,410,74,84);ellipse(215,509,59,34);ellipse(385,509,59,34);
 shape('M146 250 L127 111 Q123 92 142 99 L242 163 Q300 145 358 163 L458 99 Q477 92 473 111 L454 250 Q494 317 434 365 Q376 407 300 407 Q224 407 166 365 Q106 317 146 250Z');
 shape('M153 130 L209 180 L163 211Z');shape('M447 130 L391 180 L437 211Z');
 dot(235,274,17);dot(365,274,17);shape('M280 310 Q300 297 320 310 Q300 337 280 310Z');line('M300 327 Q282 349 260 333 M300 327 Q318 349 340 333 M201 316 L129 306 M199 340 L131 356 M399 316 L471 306 M401 340 L469 356');
 line('M211 506 L211 520 M389 506 L389 520');star(87,188,22);star(519,168,20);break;
 case 'puppy':
 shape('M406 420 Q504 415 517 350 Q521 324 500 319 Q475 315 469 340 Q458 377 408 379Z');
 ellipse(300,405,138,117);ellipse(300,417,77,76);ellipse(211,506,63,34);ellipse(389,506,63,34);
 shape('M192 156 Q94 140 77 237 Q59 330 120 354 Q154 365 180 301Z');
 shape('M408 156 Q506 140 523 237 Q541 330 480 354 Q446 365 420 301Z');
 ellipse(300,265,148,123);ellipse(300,314,91,60);
 dot(239,246,17);dot(361,246,17);shape('M270 281 Q300 265 330 281 Q322 309 300 309 Q278 309 270 281Z');
 line('M300 309 Q283 334 260 318 M300 309 Q317 334 340 318');shape('M283 331 L317 331 L318 353 Q300 376 282 353Z');
 shape('M201 374 Q300 409 399 374 L395 397 Q300 437 205 397Z');circle(300,415,17);star(300,415,10);break;
 case 'bunny':
 ellipse(248,146,38,108,'#fff',-.18);ellipse(352,146,38,108,'#fff',.18);ellipse(245,139,18,73,'#fff',-.18);ellipse(355,139,18,73,'#fff',.18);circle(424,417,55);
 ellipse(300,416,133,122);ellipse(202,512,61,33);ellipse(398,512,61,33);ellipse(300,280,144,123);ellipse(246,324,31,24);ellipse(354,324,31,24);
 dot(248,262,15);dot(352,262,15);shape('M282 300 Q300 289 318 300 Q300 323 282 300Z');line('M300 315 Q285 339 266 327 M300 315 Q315 339 334 327');
 shape('M260 397 Q311 367 356 397 Q338 472 279 500Z');shape('M304 389 Q274 357 291 339 Q318 359 321 385 Q322 333 346 328 Q359 355 339 391 Q371 351 388 374 Q366 396 350 400Z');line('M278 419 L306 428 M308 453 L331 459');ellipse(233,409,36,25);ellipse(365,413,36,25);grass(124,533);grass(480,529);break;
 case 'fox':
 shape('M354 465 Q486 330 540 384 Q569 460 506 509 Q433 560 326 513Z');shape('M481 380 Q524 355 540 384 Q569 460 506 509 Q496 483 461 476 Q493 442 481 380Z');
 ellipse(295,419,118,111);shape('M222 375 Q295 344 368 375 L345 484 L295 508 L245 484Z');ellipse(235,510,49,27);ellipse(355,510,49,27);
 shape('M135 253 L130 105 L251 169 Q295 150 339 169 L460 105 L455 253 Q462 335 295 397 Q128 335 135 253Z');shape('M150 135 L211 176 L161 212Z');shape('M440 135 L379 176 L429 212Z');
 shape('M139 279 Q195 265 242 309 Q272 344 295 347 Q318 344 348 309 Q395 265 451 279 Q427 349 295 397 Q163 349 139 279Z');
 dot(229,268,13);dot(361,268,13);shape('M278 345 Q295 335 312 345 Q295 369 278 345Z');line('M280 373 Q295 383 310 373');cloud(88,80,.48);star(510,120,18);break;
 case 'penguin':
 shape('M48 507 Q178 483 303 506 Q428 523 552 507 L552 542 L48 542Z');ellipse(205,506,70,29);ellipse(395,506,70,29);
 shape('M159 274 Q74 304 100 408 Q116 442 167 405Z');shape('M441 274 Q526 304 500 408 Q484 442 433 405Z');
 ellipse(300,342,155,172);shape('M300 201 Q210 143 185 263 Q151 380 212 446 Q300 490 388 446 Q449 380 415 263 Q390 143 300 201Z');
 dot(249,263,14);dot(351,263,14);shape('M271 304 L300 289 L329 304 L300 330Z');
 shape('M167 320 Q300 368 433 320 L431 354 Q300 405 169 354Z');shape('M397 352 L438 361 L455 459 L422 467 L409 442 L392 459Z');line('M416 436 L449 430');
 shape('M177 185 Q178 67 300 66 Q422 67 423 185Z');shape('M160 172 Q300 145 440 172 L441 215 Q300 190 159 215Z');circle(300,57,29);star(108,104,25);star(503,161,25);break;
 case 'bee':
 cloud(119,111,.8);cloud(477,97,.68);ellipse(214,233,70,111,'#fff',-.65);ellipse(386,233,70,111,'#fff',.65);
 shape('M149 353 Q119 345 85 374 L150 394Z');ellipse(300,355,158,112);
 shape('M202 268 Q173 355 202 442 Q232 456 263 462 Q229 355 263 248 Q233 252 202 268Z');shape('M325 245 Q294 355 325 466 Q357 463 382 450 Q351 355 382 260 Q353 250 325 245Z');
 circle(439,335,87);dot(416,323,12);dot(467,323,12);line('M416 357 Q439 380 462 357 M410 255 Q391 214 373 207 M467 255 Q482 219 503 208');circle(373,207,9);circle(503,208,9);
 for(let x of [114,286,473]){line('M'+x+' 520 L'+x+' 475');for(let i=0;i<5;i++){let a=i*Math.PI*2/5;circle(x+Math.cos(a)*19,475+Math.sin(a)*19,15)}circle(x,475,12)}break;
 case 'jellyfish':
 for(let i=0;i<5;i++){let x=180+i*60;shape('M'+(x-13)+' 317 Q'+(x+47)+' 366 '+(x-7)+' 418 Q'+(x-51)+' 471 '+(x+17)+' 534 L'+(x-3)+' 542 Q'+(x-80)+' 478 '+(x-25)+' 409 Q'+(x+20)+' 360 '+(x-33)+' 325Z')}
 shape('M106 307 Q101 150 300 121 Q499 150 494 307 Q477 343 443 320 Q407 355 373 322 Q337 356 300 322 Q263 356 227 322 Q193 355 157 320 Q123 343 106 307Z');line('M109 276 Q300 243 491 276');ellipse(228,211,18,11);ellipse(372,211,18,11);dot(241,282,12);dot(359,282,12);line('M279 292 Q300 312 321 292');circle(92,164,20);circle(526,242,23);circle(503,74,15);circle(89,459,22);star(491,474,31);break;
 case 'dragon':
 shape('M248 307 Q154 157 76 182 Q100 232 96 327 Q166 295 248 358Z');line('M76 182 Q154 236 163 313');shape('M351 307 Q446 157 524 182 Q500 232 504 327 Q434 295 351 358Z');line('M524 182 Q446 236 437 313');
 shape('M361 442 Q470 489 522 407 L535 450 Q496 547 349 506Z');shape('M172 302 L128 279 L140 332 L111 355 L169 380Z');
 ellipse(300,406,140,126);ellipse(300,411,82,98);line('M231 369 Q300 392 369 369 M220 415 Q300 438 380 415 M235 456 Q300 478 365 456');ellipse(211,502,64,38);ellipse(389,502,64,38);
 shape('M179 200 L141 124 Q192 137 219 177Z');shape('M421 200 L459 124 Q408 137 381 177Z');
 ellipse(300,249,150,112);ellipse(300,306,104,61);dot(236,239,14);dot(364,239,14);dot(269,296,6);dot(331,296,6);line('M248 322 Q300 350 352 322');shape('M279 155 L300 108 L321 155Z');star(102,84,23);star(501,93,23);break;
 case 'mermaid':
 shape('M258 374 Q244 429 309 470 Q341 497 337 526 Q387 505 386 459 Q425 492 476 478 Q471 428 399 418 Q344 408 346 367Z');line('M272 417 Q303 424 320 405 M289 448 Q327 453 341 429 M319 475 Q348 475 361 452 M338 511 Q362 482 386 459 M386 459 Q411 446 456 470');
 shape('M240 285 Q166 294 148 360 Q152 385 174 377 L242 330Z');shape('M360 285 Q434 294 452 360 Q448 385 426 377 L358 330Z');
 shape('M250 274 L350 274 L367 374 Q300 414 233 374Z');
 shape('M240 337 Q251 307 282 330 L300 346 L318 330 Q349 307 360 337 L355 367 Q323 381 300 355 Q277 381 245 367Z');
 shape('M168 203 Q174 98 300 98 Q435 98 440 246 Q481 313 442 358 Q400 331 378 281 Q341 328 263 307 Q219 354 169 331 Q129 311 168 203Z');
 ellipse(300,229,103,94);shape('M191 216 Q184 137 257 126 Q300 100 366 134 Q408 153 410 208 Q351 221 305 176 Q260 230 191 216Z');
 dot(258,235,12);dot(342,235,12);line('M277 269 Q300 292 323 269');star(382,151,24);circle(100,214,25);circle(508,293,20);circle(124,461,16);star(102,505,28);break;
 case 'fairy':
 ellipse(194,272,70,120,'#fff',-.6);ellipse(406,272,70,120,'#fff',.6);ellipse(207,365,52,73,'#fff',.8);ellipse(393,365,52,73,'#fff',-.8);ellipse(183,258,24,55,'#fff',-.6);ellipse(417,258,24,55,'#fff',.6);
 shape('M262 403 L248 512 L279 512 L300 407Z');shape('M338 403 L352 512 L321 512 L300 407Z');ellipse(259,517,35,15);ellipse(341,517,35,15);
 shape('M255 277 Q200 280 166 341 L186 359 L254 321Z');shape('M345 277 Q400 280 434 341 L414 359 L346 321Z');
 shape('M259 280 L341 280 L349 347 Q386 393 407 420 Q351 442 322 420 Q300 445 278 420 Q249 442 193 420 Q214 393 251 347Z');line('M251 347 Q300 363 349 347 M300 360 L278 420 M300 360 L322 420');
 circle(300,141,51);ellipse(300,205,94,83);shape('M206 210 Q195 121 283 122 Q350 97 394 180 L394 210 Q324 198 299 159 Q268 207 206 210Z');dot(264,219,11);dot(336,219,11);line('M281 247 Q300 263 319 247');line('M429 350 L487 257');star(491,245,34);star(101,114,20);star(505,117,17);break;
 case 'mushroom':
 shape('M139 264 L139 485 Q300 499 461 485 L461 264Z');shape('M78 282 Q67 202 142 146 Q202 71 300 72 Q398 71 458 146 Q533 202 522 282 Q300 319 78 282Z');
 circle(192,177,37);circle(317,129,29);circle(427,209,42);circle(311,248,22);circle(112,242,18);
 shape('M253 490 L253 396 Q300 332 347 396 L347 490Z');circle(323,438,6);
 shape('M170 355 Q200 316 230 355 L230 408 L170 408Z');line('M200 333 L200 408 M170 381 L230 381');shape('M370 355 Q400 316 430 355 L430 408 L370 408Z');line('M400 333 L400 408 M370 381 L430 381');
 line('M53 490 Q300 469 547 490 M253 494 Q244 530 211 552 M347 494 Q356 530 389 552');grass(97,491);grass(496,491);star(478,73,20);cloud(107,75,.6);break;
 case 'cupcake':
 shape('M170 328 L200 511 Q300 539 400 511 L430 328Z');line('M219 349 L237 511 M273 351 L280 520 M327 351 L320 520 M381 349 L363 511');
 shape('M151 308 Q114 283 138 247 Q157 221 204 225 Q168 179 218 153 Q242 139 273 144 Q253 113 298 94 Q345 105 356 144 Q408 128 429 167 Q448 194 405 225 Q484 217 478 272 Q475 307 443 314 Q453 352 412 359 L188 359 Q145 355 151 308Z');line('M204 225 Q300 246 405 225 M273 144 Q313 160 356 144 M151 308 Q300 331 443 314');
 circle(302,83,32);line('M302 51 Q311 26 340 30');dot(267,279,11);dot(333,279,11);line('M282 297 Q300 311 318 297');for(let [x,y] of [[177,261],[235,188],[368,181],[427,265],[300,207]]){shape('M'+x+' '+(y-8)+' l11 -8 l7 11 l-11 8 Z')};star(98,140,25);star(506,136,25);break;
 case 'icecream':
 shape('M178 303 L300 545 L422 303Z');line('M195 337 L341 471 M221 388 L322 500 M404 337 L259 471 M379 388 L278 500 M244 321 L364 433 M356 321 L236 433');
 shape('M147 291 Q117 250 155 217 Q151 153 216 126 Q228 79 282 74 Q351 60 379 109 Q448 113 452 186 Q497 234 454 280 Q444 331 412 321 Q376 351 347 318 Q309 356 280 321 Q244 350 215 319 Q174 346 147 291Z');line('M155 217 Q300 255 452 186');dot(248,267,12);dot(352,267,12);line('M278 281 Q300 309 322 281');circle(288,78,27);line('M288 51 Q293 28 318 28');star(95,114,24);star(510,129,24);break;
 case 'train':
 cloud(130,104,.65);cloud(294,91,.6);circle(447,83,40);
 shape('M55 354 L55 291 L181 291 L181 403 L55 403Z');shape('M43 261 L193 261 L193 291 L43 291Z');shape('M78 310 L154 310 L154 354 L78 354Z');
 shape('M218 350 L218 238 L342 238 L342 350Z');shape('M205 218 L355 218 L355 238 L205 238Z');shape('M240 260 L320 260 L320 320 L240 320Z');
 shape('M342 291 L463 291 Q503 291 503 331 L503 404 L342 404Z');shape('M406 223 L460 223 L451 292 L415 292Z');shape('M400 204 L466 204 L466 223 L400 223Z');shape('M205 350 L503 350 L503 420 L205 420Z');shape('M503 371 L549 420 L503 420Z');line('M181 386 L205 386');
 circle(111,421,41);circle(111,421,20);circle(267,420,56);circle(267,420,29);circle(435,420,56);circle(435,420,29);
 line('M40 485 L560 485 M40 510 L560 510');for(let x=63;x<560;x+=45)line('M'+x+' 485 L'+(x-15)+' 510');break;
 case 'tractor':
 cloud(124,100,.7);circle(475,96,41);line('M50 520 Q300 481 550 520');
 shape('M102 350 L102 299 L170 299 L193 178 L340 178 L358 315 L495 315 L507 411 L102 411Z');
 shape('M177 154 L353 154 L353 178 L177 178Z');shape('M213 195 L313 195 L327 293 L195 293Z');line('M263 195 L263 293');shape('M193 305 L327 305 L327 353 L193 353Z');circle(304,328,8);
 shape('M389 315 L389 232 L411 232 L411 315Z');shape('M380 219 L420 219 L420 232 L380 232Z');line('M371 335 L482 335 M371 349 L482 349 M371 363 L482 363');
 circle(184,412,100);circle(184,412,65);circle(184,412,28);circle(454,447,66);circle(454,447,39);circle(454,447,16);
 for(let i=0;i<12;i++){let a=i*Math.PI/6;line('M'+(184+78*Math.cos(a))+' '+(412+78*Math.sin(a))+' L'+(184+99*Math.cos(a+.15))+' '+(412+99*Math.sin(a+.15)))}grass(333,503);break;
 case 'balloon':
 cloud(108,159,.65);cloud(480,232,.7);cloud(101,425,.6);star(510,84,25);
 shape('M111 212 Q111 70 300 65 Q489 70 489 212 Q489 312 347 409 L253 409 Q111 312 111 212Z');
 shape('M300 65 Q178 80 177 213 Q176 315 268 409 L290 409 Q240 305 240 213 Q240 77 300 65Z');
 shape('M300 65 Q422 80 423 213 Q424 315 332 409 L310 409 Q360 305 360 213 Q360 77 300 65Z');
 line('M253 409 L252 461 M347 409 L348 461');shape('M238 458 L362 458 L350 529 L250 529Z');line('M246 482 L354 482 M263 459 L269 529 M299 459 L299 529 M337 459 L331 529');break;
 case 'sailboat':
 circle(460,108,47);for(let i=0;i<8;i++){let a=i*Math.PI/4;line('M'+(460+60*Math.cos(a))+' '+(108+60*Math.sin(a))+' L'+(460+79*Math.cos(a))+' '+(108+79*Math.sin(a)))}cloud(116,110,.8);
 line('M300 89 L300 412');shape('M300 94 L363 119 L300 144Z');shape('M283 154 L283 376 L100 376Z');shape('M317 175 L317 376 L488 376Z');line('M145 320 L283 320 M317 320 L445 320');
 shape('M79 395 L521 395 L453 469 Q300 493 147 469Z');line('M115 423 L485 423');for(let x of [220,300,380])circle(x,447,14);
 for(let y of [500,548])line('M45 '+y+' Q75 '+(y-22)+' 105 '+y+' T165 '+y+' T225 '+y+' T285 '+y+' T345 '+y+' T405 '+y+' T465 '+y+' T525 '+y);break;
 case 'snowman':
 line('M43 542 Q300 523 557 542');for(let [x,y] of [[100,110],[492,153],[76,371],[511,368]]){line('M'+(x-23)+' '+y+' L'+(x+23)+' '+y+' M'+x+' '+(y-23)+' L'+x+' '+(y+23)+' M'+(x-16)+' '+(y-16)+' L'+(x+16)+' '+(y+16)+' M'+(x+16)+' '+(y-16)+' L'+(x-16)+' '+(y+16))}
 line('M194 378 L94 314 L64 322 M94 314 L82 282 M406 378 L506 314 L535 322 M506 314 L518 282');
 circle(300,424,124);circle(300,258,98);shape('M189 320 Q300 353 411 320 L408 350 Q300 392 192 350Z');shape('M376 351 L419 346 L456 440 L433 461 L415 438 L400 452Z');line('M415 438 L449 428');
 dot(263,245,12);dot(337,245,12);shape('M287 263 L360 281 L287 288Z');line('M261 296 Q300 325 339 296');circle(300,397,13);circle(300,445,13);circle(300,493,13);
 shape('M220 173 L232 73 L368 73 L380 173Z');shape('M207 142 L393 142 L393 172 L207 172Z');shape('M174 172 L426 172 L426 195 L174 195Z');break;
 case 'horse':
 shape('M370 370 Q493 307 525 380 Q555 430 494 487 Q515 437 487 412 Q468 396 420 430Z');
 shape('M233 309 Q291 277 381 306 Q438 326 442 393 L442 490 L399 490 L389 428 L330 429 L315 490 L271 490 L280 410 L225 401Z');
 shape('M252 390 L232 490 L190 490 L197 371Z');shape('M195 309 Q215 260 201 220 Q197 183 232 142 Q278 153 302 199 Q300 312 336 347 Q306 378 246 362Z');
 shape('M235 164 Q212 94 189 97 L183 179Z');shape('M249 162 Q264 95 288 98 L285 183Z');
 shape('M227 152 Q163 156 152 215 Q145 243 96 275 Q81 301 115 328 Q177 353 220 306 Q262 277 266 229 Q266 185 227 152Z');
 shape('M221 149 Q279 122 309 172 Q318 211 293 256 Q302 293 326 309 Q286 333 266 289 Q248 257 266 214 Q246 220 218 202 Q188 212 164 205 Q175 157 221 149Z');line('M272 173 Q297 204 276 245 M286 266 Q285 291 304 306');dot(207,236,12);dot(112,295,6);line('M102 316 Q128 331 144 316');line('M190 475 L232 475 M271 475 L317 475 M399 475 L442 475');
 line('M55 514 Q300 501 545 514');grass(97,514);grass(493,520);star(473,122,25);cloud(392,96,.6);break;
 case 'deer':
 shape('M225 177 Q185 100 159 75 M190 121 L135 118 M176 100 L184 62 M375 177 Q415 100 441 75 M410 121 L465 118 M424 100 L416 62');
 shape('M207 211 Q111 128 104 191 Q112 260 200 272Z');shape('M393 211 Q489 128 496 191 Q488 260 400 272Z');shape('M190 230 Q129 172 129 199 Q143 239 190 246Z');shape('M410 230 Q471 172 471 199 Q457 239 410 246Z');
 ellipse(300,413,124,112);ellipse(300,416,74,87);ellipse(218,502,51,30);ellipse(382,502,51,30);ellipse(300,267,141,120);shape('M172 296 Q232 273 272 316 Q300 329 328 316 Q368 273 428 296 Q411 387 300 387 Q189 387 172 296Z');
 dot(245,259,15);dot(355,259,15);shape('M274 317 Q300 303 326 317 Q300 344 274 317Z');line('M300 337 Q282 355 260 341 M300 337 Q318 355 340 341');
 for(let [x,y] of [[244,192],[287,178],[330,185],[360,203]])circle(x,y,9);grass(100,515);grass(500,515);cloud(299,57,.65);break;
 case 'duck':
 shape('M86 457 Q148 427 210 457 T334 457 T458 457 T552 457 L552 519 L48 519 L48 457Z');shape('M160 352 Q98 303 72 364 Q97 412 188 415Z');ellipse(314,374,169,103);ellipse(313,368,85,49,'#fff',-.25);circle(360,209,112);
 shape('M438 206 Q493 185 539 221 Q527 252 467 252 L435 245Z');line('M447 229 Q496 237 530 223');dot(398,199,15);line('M335 104 Q320 68 296 70 M352 99 Q353 65 378 60');ellipse(365,248,22,11);circle(94,226,28);circle(137,174,17);circle(72,130,12);cloud(483,87,.7);break;
 case 'ladybug':
 shape('M63 494 Q112 278 524 384 Q399 583 63 494Z');line('M63 494 Q281 446 524 384 M162 473 L132 415 M246 452 L208 386 M338 431 L305 389 M240 453 L293 505 M351 429 L399 471');
 for(let [x,y,dx,dy] of [[185,258,-48,-30],[166,312,-55,0],[185,367,-46,34],[415,258,48,-30],[434,312,55,0],[415,367,46,34]])line('M'+x+' '+y+' l'+dx+' '+dy);
 ellipse(300,308,142,152);line('M300 167 L300 460');circle(300,170,70);line('M271 109 Q239 69 213 62 M329 109 Q361 69 387 62');circle(213,62,10);circle(387,62,10);dot(278,162,9);dot(322,162,9);line('M282 191 Q300 208 318 191');
 for(let [x,y,r] of [[227,260,24],[216,342,29],[267,389,17],[373,260,24],[384,342,29],[333,389,17]])circle(x,y,r);star(93,116,21);star(506,118,21);break;
 case 'fish':
 shape('M428 296 Q477 206 545 197 L520 300 L545 403 Q477 394 428 304Z');shape('M281 181 Q278 104 372 100 Q394 124 403 190Z');shape('M276 417 Q270 491 371 500 Q402 469 407 411Z');ellipse(268,300,179,133);
 shape('M271 218 Q340 167 433 226 Q478 302 433 374 Q340 433 271 382 Q314 300 271 218Z');line('M320 201 Q363 301 320 399 M371 201 Q412 301 371 399');
 dot(173,273,24);line('M106 319 Q144 341 182 319');ellipse(243,344,38,25,'#fff',-.5);circle(91,144,22);circle(148,90,15);circle(68,77,10);star(501,97,24);star(100,473,29);line('M531 530 Q505 493 532 456 M514 530 Q478 506 486 469');break;
 case 'robot':
 shape('M197 516 L197 450 L258 450 L258 516Z');shape('M342 516 L342 450 L403 450 L403 516Z');shape('M168 515 L272 515 L272 547 L168 547Z');shape('M328 515 L432 515 L432 547 L328 547Z');
 shape('M182 316 L103 343 L77 425 L113 438 L145 372 L182 361Z');shape('M418 316 L497 343 L523 425 L487 438 L455 372 L418 361Z');circle(96,442,23);circle(504,442,23);
 shape('M181 306 L419 306 L419 450 L181 450Z');shape('M209 329 L391 329 L391 423 L209 423Z');circle(239,376,13);circle(300,376,13);circle(361,376,13);
 shape('M274 282 L326 282 L326 306 L274 306Z');shape('M163 129 Q163 112 180 112 L420 112 Q437 112 437 129 L437 265 Q437 282 420 282 L180 282 Q163 282 163 265Z');shape('M142 166 L163 166 L163 238 L142 238Z');shape('M437 166 L458 166 L458 238 L437 238Z');line('M300 112 L300 62');circle(300,52,17);circle(230,193,33);circle(370,193,33);dot(230,193,12);dot(370,193,12);shape('M261 235 L339 235 L339 253 L261 253Z');line('M283 235 L283 253 M317 235 L317 253');star(95,88,24);star(506,100,27);break;
 case 'treehouse':
 shape('M249 513 Q267 438 252 369 L226 287 L266 273 L300 346 L346 273 L378 297 L346 374 Q336 453 362 513Z');
 shape('M71 248 Q40 164 119 137 Q137 68 212 75 Q256 22 320 64 Q375 27 427 84 Q514 74 529 157 Q586 211 530 264 Q499 321 411 298 Q360 339 300 305 Q232 343 182 302 Q93 326 71 248Z');
 shape('M150 190 L450 190 L450 343 L150 343Z');shape('M119 190 L300 86 L481 190Z');line('M167 190 L300 112 L431 190');shape('M271 252 Q300 222 329 252 L329 343 L271 343Z');circle(316,297,5);shape('M178 229 L246 229 L246 294 L178 294Z');line('M212 229 L212 294 M178 263 L246 263');shape('M354 229 L422 229 L422 294 L354 294Z');line('M388 229 L388 294 M354 263 L422 263');
 shape('M128 343 L472 343 L472 373 L128 373Z');line('M270 373 L218 531 M320 373 L268 531');for(let y=391;y<531;y+=28){let x=270-(y-373)/3;line('M'+x+' '+y+' L'+(x+50)+' '+y)}
 line('M51 530 Q300 503 549 530');grass(104,526);grass(491,526);break;
 case 'beach':
 circle(478,94,44);for(let i=0;i<8;i++){let a=i*Math.PI/4;line('M'+(478+54*Math.cos(a))+' '+(94+54*Math.sin(a))+' L'+(478+74*Math.cos(a))+' '+(94+74*Math.sin(a)))}cloud(119,98,.74);
 line('M48 299 Q114 278 180 299 T312 299 T444 299 T556 299 M50 330 Q116 310 182 330 T314 330 T446 330 T557 330 M48 379 Q182 348 297 382 T554 379');
 shape('M209 221 L233 221 L233 509 L209 509Z');shape('M54 233 Q65 102 221 124 Q377 102 388 233 Q352 210 308 233 Q265 212 221 233 Q177 212 134 233 Q90 210 54 233Z');line('M221 124 Q157 135 134 233 M221 124 Q285 135 308 233 M221 124 L221 233');circle(221,119,9);
 circle(424,454,79);circle(424,454,19);line('M407 441 Q359 416 359 412 M441 441 Q481 412 485 412 M424 473 Q404 513 405 530 M441 464 Q471 485 486 493 M405 458 Q379 477 356 472');star(91,466,40);shape('M132 515 Q158 469 188 515 Q160 537 132 515Z');line('M160 516 L160 495');break;
 case 'teaparty':
 shape('M70 477 L530 477 L530 515 L70 515Z');line('M48 515 L552 515');
 shape('M400 278 Q485 233 504 305 Q517 363 433 383 L419 355 Q476 339 469 310 Q462 287 421 309Z');
 shape('M165 286 L88 225 L69 238 L116 344 L171 381Z');ellipse(300,354,140,121);shape('M171 283 Q300 310 429 283 L420 254 L180 254Z');shape('M205 254 Q209 204 300 203 Q391 204 395 254Z');circle(300,193,17);
 shape('M243 338 Q212 296 191 328 Q177 354 243 395 Q309 354 295 328 Q274 296 243 338Z');star(348,355,30);circle(362,397,12);
 shape('M90 407 Q74 387 49 408 Q35 430 65 448 L92 448Z');shape('M90 400 L181 400 Q180 472 135 477 Q90 472 90 400Z');line('M94 420 L177 420');shape('M451 407 Q467 387 492 408 Q506 430 476 448 L449 448Z');shape('M360 400 L451 400 Q451 472 405 477 Q360 472 360 400Z');line('M364 420 L447 420');
 for(let [x,y] of [[111,112],[300,78],[480,114]])star(x,y,24);break;
 case 'lollipop':
 shape('M275 310 L297 310 L297 542 L275 542Z');circle(286,233,141);circle(286,233,106);circle(286,233,71);circle(286,233,35);
 shape('M83 367 L101 384 L83 413 L46 426 L57 390 L46 354Z');shape('M178 384 L196 367 L233 354 L222 390 L233 426 L196 413Z');ellipse(140,390,57,37);line('M124 356 L124 424 M155 356 L155 424');
 shape('M422 372 L438 390 L422 417 L387 433 L396 399 L387 365Z');shape('M515 390 L531 372 L566 365 L557 399 L566 433 L531 417Z');ellipse(477,399,55,37);line('M461 364 L461 434 M492 364 L492 434');star(106,136,24);star(489,136,24);star(390,76,21);star(112,495,26);star(473,503,26);break;
 case 'bronto':
 cloud(128,104,.8);circle(482,91,42);line('M50 512 Q300 482 550 512');
 shape('M83 320 Q135 351 203 320 Q247 277 348 302 Q365 293 371 235 Q377 92 463 109 Q527 119 522 168 Q516 192 472 193 L454 190 Q449 305 421 356 Q420 420 410 452 L418 494 L371 494 L363 430 Q315 449 261 429 L253 494 L205 494 L209 402 Q134 408 83 343Z');
 ellipse(306,365,73,47);circle(246,329,13);circle(282,315,11);circle(350,324,13);circle(390,258,11);circle(402,224,9);dot(477,150,11);dot(513,166,5);line('M480 177 Q500 186 515 176');line('M216 479 L236 479 M384 481 L403 481');grass(93,502);grass(469,503);grass(527,516);break;
 case 'moon':
 shape('M359 89 Q167 91 127 271 Q87 478 298 514 Q474 544 514 375 Q398 443 310 341 Q209 227 359 89Z');
 line('M218 295 Q241 276 265 295 M204 347 Q230 363 254 346');ellipse(195,321,18,11);
 star(430,127,42);star(506,254,32);star(133,109,28);star(90,390,24);star(458,486,23);cloud(423,406,.9);cloud(91,208,.6);break;
 case 'blank':break;
 }
 ctx.restore();
}
