import{rng,grad,rect,ell,circ,poly,line,brush,grain,vignette,shadow,glow,volume,finish}from'./paint.js';

export const portraitRoom={
 id:'room',title:'The Portrait Room',sub:'attributed to A. Hartley, 1897',time:240,
 diffs:[
  {x:260,y:152,r:30,label:"the sitter's brooch gem is missing"},
  {x:96,y:168,r:30,label:'a book leans the other way on the shelf'},
  {x:424,y:80,r:30,label:'the centre chandelier candle went out'},
  {x:260,y:300,r:32,label:'the fire turned blue'},
  {x:368,y:300,r:34,label:'the armchair cushion turned teal'},
  {x:430,y:340,r:32,label:'the dog lifted its head and woke'},
  {x:208,y:368,r:30,label:'the rug medallion lost its diamond'},
  {x:330,y:160,r:28,label:'the mantel lilies turned red'},
  {x:64,y:256,r:28,label:'the wall sconce went out'},
  {x:492,y:212,r:28,label:'the curtain tieback is missing'},
 ],
 paint(c,v){const R=rng(7);
  rect(c,0,0,520,420,grad(c,0,0,0,420,[[0,'#33402f'],[.68,'#26301f'],[1,'#171208']]));
  brush(c,R,0,0,520,300,['#42543a','#222c1c','#55684a'],160,34);
  // floor + rug
  poly(c,[[0,420],[0,338],[520,338],[520,420]],'#3a2816');
  brush(c,R,0,342,520,74,['#543a20','#2a1a0c'],70,30);
  poly(c,[[110,420],[150,352],[370,352],[414,420]],'#6d2430');
  poly(c,[[132,420],[166,362],[354,362],[390,420]],'#84303c');
  brush(c,R,140,356,240,58,['#9c4450','#571c26','#c9a44a'],60,18);
  ell(c,260,390,66,17,'#c9a44a');ell(c,260,390,52,12,'#6d2430');
  if(v===0)poly(c,[[260,376],[276,390],[260,404],[244,390]],'#e8d9ac');
  // bookshelf left
  rect(c,34,66,124,196,'#2c1c0e');rect(c,42,74,108,180,'#1e130a');
  const shelf=(y,leanAt)=>{let x=48;const cols=['#7a2c22','#274435','#7a5a22','#31556b','#5c2c4a','#84303c'];
    for(let i=0;i<7;i++){const w=11+R()*6,h=34+R()*12;
      c.save();c.translate(x,y);if(i===leanAt)c.rotate(v===0?0.34:-0.34);
      rect(c,0,-h,w,h,cols[i%6]);rect(c,2,-h+5,w-4,3,'#d9bc6a');c.restore();x+=w+3}
    rect(c,42,y,108,6,'#3a2816')};
  shelf(132,-1);shelf(190,3);shelf(248,-1);
  // sconce
  line(c,64,282,64,256,'#8a6d2f',4);rect(c,60,242,8,16,'#e8dcc0');if(v===0){ell(c,64,232,6,10,'#ffe0a0');glow(c,64,232,52)}
  // portrait centre
  rect(c,196,34,128,158,'#8a6d2f');rect(c,204,42,112,142,'#2c3444');
  brush(c,R,204,42,112,142,['#3d4a66','#1e2636','#55688a'],60,20);
  ell(c,260,96,27,34,'#d9b48f');ell(c,250,88,16,24,'#e8c8a4');ell(c,272,100,12,22,'rgba(150,100,70,.45)');brush(c,R,238,64,46,66,['#e8c8a4','#b98a64','#f2d8b4'],42,10); // face
  ell(c,260,66,30,20,'#3a2415');ell(c,232,96,10,34,'#3a2415');ell(c,288,96,10,34,'#3a2415');
  ell(c,250,93,5,3,'#f2e6d2');ell(c,270,93,5,3,'#f2e6d2');circ(c,250,94,2.4,'#241608');circ(c,270,94,2.4,'#241608');line(c,244,87,256,86,'#4c2e18',2.4);line(c,264,86,276,87,'#4c2e18',2.4);line(c,260,96,258,104,'rgba(150,100,70,.7)',2);
  c.beginPath();c.arc(260,108,8,0.3,2.8);c.strokeStyle='#8a4a3a';c.lineWidth=2.4;c.stroke();
  ell(c,244,104,6,4,'rgba(200,110,90,.5)');ell(c,276,104,6,4,'rgba(200,110,90,.5)');
  poly(c,[[216,184],[232,132],[260,122],[288,132],[304,184]],'#24382e');
  brush(c,R,220,130,84,50,['#334f3e','#18261e','#486a54'],64,14);for(let i=0;i<6;i++)line(c,230+i*12,136,226+i*13,182,'rgba(0,0,0,.35)',2.4);
  poly(c,[[244,128],[260,146],[276,128],[268,122],[252,122]],'#e8dcc0');
  circ(c,260,152,9,'#c9a44a');if(v===0){circ(c,260,152,5.5,'#c22e3e');glow(c,260,152,22,'255,220,140')}else circ(c,260,152,5.5,'#24382e');
  // fireplace under portrait
  rect(c,196,196,128,128,'#4c3a30');brush(c,R,196,196,128,128,['#66504a','#382820'],50,20);
  rect(c,188,188,144,12,'#e0d2ae');rect(c,222,238,76,86,'#140c06');
  glow(c,260,300,84,'255,150,60');
  for(let i=0;i<9;i++){const fx=234+R()*52,fh=26+R()*44;
    ell(c,fx,322-fh/2,8,fh/2,v===1?(i%3?'#2b6ae0':'#7ac2f4'):(i%3?'#e07a2b':'#f4b83d'))}
  rect(c,232,318,56,10,'#33200f');rect(c,240,308,42,9,'#241608');
  // mantel vase
  poly(c,[[320,188],[326,162],[334,162],[340,188]],'#31556b');
  for(let i=0;i<5;i++){const fx=318+i*6,fy=146+((i*37)%14);
    line(c,330,164,fx,fy+8,'#3d5c2e',2);
    circ(c,fx,fy,7,v===0?'#efe6d2':'#c22e3e');circ(c,fx,fy,2.4,'#d9a83d')}
  circ(c,206,178,9,'#c9a44a');line(c,206,188,206,196,'#8a6d2f',3);
  // chandelier right
  line(c,424,0,424,58,'#8a6d2f',3);circ(c,424,66,8,'#c9a44a');
  const candle=(x,y,lit)=>{const hh=lit===2?11:20;rect(c,x-3,y+20-hh,6,hh,'#e8dcc0');y=y+20-hh;
    if(lit){ell(c,x,y-7,4,8,'#f6b83d');glow(c,x,y-7,30)}};
  c.beginPath();c.arc(424,84,52,0.15,2.99);c.strokeStyle='#8a6d2f';c.lineWidth=4;c.stroke();
  candle(376,96,1);candle(400,78,1);candle(424,72,v===0?1:0);candle(448,78,1);candle(472,96,1);
  // curtain right
  poly(c,[[486,20],[520,20],[520,330],[492,330],[482,180]],'#5c2430');
  brush(c,R,484,24,34,300,['#7a3040','#431824'],44,14,1.5);
  if(v===0){ell(c,492,196,14,8,'#e2c87e');line(c,492,202,488,232,'#c9a44a',4)}
  // armchair
  shadow(c,368,382,74,14);
  ell(c,368,282,52,58,'#5c2c22');ell(c,368,282,42,48,'#6d382a');
  brush(c,R,324,232,88,100,['#843f2e','#4c2016'],44,16);
  ell(c,322,322,20,34,'#5c2c22');ell(c,414,322,20,34,'#5c2c22');
  rect(c,330,330,76,34,'#6d382a');
  ell(c,368,318,30,22,v===0?'#c9a44a':'#17808a');
  brush(c,R,342,300,52,34,[v===0?'#e2c87e':'#3aa8b4','#00000022'],20,10);
  rect(c,336,364,10,26,'#33200f');rect(c,392,364,10,26,'#33200f');
  // fireplace-side chair shadow + dog
  shadow(c,452,384,52,11);
  ell(c,452,352,40,20,'#8a6a42');
  const hy=v===0?340:316;circ(c,420,hy,16,'#96754c');
  ell(c,414,hy-10,7,13,'#6b4f2e',0.5);ell(c,452,344,28,13,'#a37f52');
  if(v===0){c.beginPath();c.arc(417,339,4,0.2,2.9);c.strokeStyle='#33240e';c.lineWidth=2.4;c.stroke()}
  else{circ(c,414,hy-2,3.2,'#1c1206');circ(c,426,hy-2,3.2,'#1c1206');ell(c,420,hy+12,6,9,'#d97a8a')}
  ell(c,420,hy+10,9,6,'#c9a878');circ(c,412,hy+8,3,'#241608');
  c.beginPath();c.arc(490,348,15,3.6,5.9);c.strokeStyle='#8a6a42';c.lineWidth=7;c.stroke();
  // tea table
  ell(c,120,300,52,12,'#54341c');rect(c,114,300,10,58,'#3a2410');ell(c,120,362,30,7,'#2c1a0a');
  glow(c,120,268,64,'255,170,80');
  rect(c,112,252,16,42,'#e8dcc0');ell(c,120,238,6,13,'#f6b83d');ell(c,120,243,3,7,'#ffe9a8');
  poly(c,[[84,300],[96,276],[108,300]],'#31556b');circ(c,150,292,10,'#e8dcc0');ell(c,150,290,8,3,'#7a4a22');
    // --- study detail: damask, moulding, bricks, mantel clutter, sheen ---
  for(let yy=20;yy<330;yy+=36)for(let xx=16;xx<520;xx+=40){ell(c,xx+((yy/36)%2)*20,yy,5,8,'rgba(220,200,150,.08)')}
  rect(c,170,60,18,250,'rgba(0,0,0,.18)');rect(c,338,60,18,250,'rgba(0,0,0,.18)');
  for(let i=0;i<6;i++)line(c,196,210+i*20,324,210+i*20,'rgba(20,12,6,.35)',2);
  for(let i=0;i<5;i++)line(c,216+i*24,196,216+i*24,324,'rgba(20,12,6,.22)',2);
  ell(c,260,414,230,10,'rgba(255,210,150,.07)');ell(c,120,398,90,8,'rgba(255,180,100,.10)');
  finish(c,R);grain(c,R);vignette(c);
 }};

export const alpine={
 id:'alpine',title:'The Alpine Observatory',sub:'attributed to J. Keller, 1897',time:270,
 diffs:[
  {x:428,y:64,r:30,label:'the comet vanished from the sky'},
  {x:120,y:92,r:30,label:'the crescent moon became a full moon'},
  {x:262,y:150,r:30,label:'the summit flag vanished'},
  {x:380,y:250,r:42,label:'the telescope swung down toward the snow'},
  {x:150,y:286,r:30,label:'the cabin window went dark'},
  {x:222,y:310,r:30,label:'the sled lantern went out'},
  {x:84,y:352,r:30,label:'the tall pine lost all its snow'},
  {x:430,y:340,r:32,label:'the fox turned round to face the cabin'},
  {x:300,y:368,r:30,label:'the footprints vanished from the snow'},
  {x:168,y:206,r:28,label:'the weather vane points east, not west'},
  {x:398,y:168,r:28,label:'the owl vanished from the branch'},
  {x:58,y:222,r:28,label:'every village window lit up'},
 ],
 paint(c,v){const R=rng(23);
  rect(c,0,0,520,420,grad(c,0,0,0,420,[[0,'#101a33'],[.55,'#24365c'],[.72,'#8aa4c4'],[1,'#dfe8f2']]));
  brush(c,R,0,0,520,260,['#1c2c4e','#31497a','#0c1426'],150,34);
  for(let i=0;i<150;i++){const sx=R()*520,sy=R()*220;circ(c,sx,sy,R()*1.5+0.4,'rgba(245,248,255,.9)')}
  // moon + comet
  glow(c,120,92,74,'225,232,250');
  circ(c,120,92,24,'#f2f2e2');
  if(v===0)circ(c,136,82,21,'#16233f');
  else{circ(c,112,84,4,'#d8d8c2');circ(c,128,100,3,'#d8d8c2')}
  if(v===0){circ(c,428,64,7,'#eaf2ff');glow(c,428,64,36,'200,220,255');
  for(let i=0;i<5;i++)line(c,428,64,428+58+i*7,64-26-i*5,'rgba(190,215,255,.55)',3-i*0.4)}
  // mountains
  poly(c,[[0,300],[110,150],[196,238],[262,128],[348,244],[430,166],[520,286],[520,330],[0,330]],'#5c708c');
  brush(c,R,0,140,520,180,['#748aa8','#44586f','#93a9c4'],150,30);
  const peak=(x,y,s)=>{poly(c,[[x-s,y+s*0.9],[x,y],[x+s,y+s*0.9],[x+s*0.4,y+s*0.62],[x,y+s*0.86],[x-s*0.42,y+s*0.6]],'#eef3fa')};
  peak(110,150,44);peak(262,128,52);peak(430,166,40);
  line(c,262,128,262,104,'#241608',3);if(v===0)poly(c,[[262,104],[288,111],[262,120]],'#c22e28');
  // owl on branch right (diff) / bare branch
  line(c,520,196,428,168,'#2c1e12',7);line(c,468,182,446,156,'#2c1e12',4);
  if(v===0){ell(c,398,168,15,19,'#6b5133');circ(c,398,150,12,'#7d6240');
    circ(c,393,149,4.4,'#f2e2b8');circ(c,403,149,4.4,'#f2e2b8');
    if(v===1){circ(c,393,149,2,'#14100a');circ(c,403,149,2,'#14100a')}
    else{line(c,390,149,396,149,'#33240e',2);line(c,400,149,406,149,'#33240e',2)}
    poly(c,[[394,156],[402,156],[398,162]],'#d98a2b');ell(c,398,172,9,12,'#c9b489')}
  // distant village left
  for(let i=0;i<6;i++){const vx=22+i*17,vy=214+((i*29)%16);
    rect(c,vx,vy,13,11,'#2c3444');poly(c,[[vx-2,vy],[vx+6,vy-7],[vx+15,vy]],'#e8eef6');
    if(i<2||v===1)rect(c,vx+3,vy+3,6,6,'#ffd98a')}
  // snow field
  poly(c,[[0,420],[0,318],[180,296],[380,310],[520,296],[520,420]],'#e6edf6');
  brush(c,R,0,300,520,116,['#f6f9fd','#c4d4e8','#a9bed8'],110,30);
  ell(c,150,398,190,26,'rgba(140,165,200,.35)');ell(c,430,386,150,22,'rgba(140,165,200,.3)');
  // pines
  const pine=(x,y,s,snow=true)=>{rect(c,x-3*s,y-14*s,6*s,16*s,'#3a2816');
    for(let i=0;i<4;i++){const w=(34-i*7)*s,yy=y-(12+i*17)*s;
      poly(c,[[x-w,yy],[x,yy-30*s],[x+w,yy]],i%2?'#24402e':'#2e4f38');
      if(snow===true||(snow===2&&i>0))poly(c,[[x-w*0.55,yy-12*s],[x,yy-30*s],[x+w*0.55,yy-12*s]],'rgba(240,246,252,.85)')}};
  pine(84,368,1.15,v===0);pine(128,352,0.8);pine(474,356,0.95);pine(40,344,0.7);
  // cabin
  shadow(c,168,348,86,13,.25);
  rect(c,104,272,128,72,'#54341c');brush(c,R,104,272,128,72,['#6b4526','#3c2410'],44,18);
  for(let i=0;i<5;i++)line(c,104,286+i*14,232,286+i*14,'rgba(20,12,4,.45)',2.4);
  poly(c,[[92,276],[168,226],[244,276]],'#3a2412');
  poly(c,[[92,276],[168,226],[244,276],[228,276],[168,240],[108,276]],'#eef3fa');
  rect(c,206,238,17,34,'#6b5a4a');
  for(let i=0;i<6;i++)ell(c,214+Math.sin(i*1.7)*7,226-i*15,8+i*2.4,6+i*1.6,'rgba(235,240,248,.55)');
  rect(c,124,292,34,34,'#241608');rect(c,128,296,26,26,v===0?'#ffd98a':'#1c222c');
  line(c,141,296,141,322,'#241608',3);line(c,128,309,154,309,'#241608',3);
  if(v===0)glow(c,141,309,46);
  rect(c,182,292,32,52,'#3c2410');circ(c,206,320,3,'#d9bc6a');
  ell(c,198,300,9,9,'#2e4f38');circ(c,198,292,3,'#b83a30');circ(c,190,302,3,'#b83a30');circ(c,206,302,3,'#d9bc6a');
  // weather vane on cabin roof
  line(c,168,226,168,202,'#1c1c22',3);
  const vd=v===0?-1:1;
  line(c,168-20*vd,206,168+20*vd,206,'#1c1c22',3);
  poly(c,[[168+20*vd,206],[168+10*vd,200],[168+10*vd,212]],'#c9a44a');
  // telescope on tripod
  shadow(c,352,366,58,11,.25);
  line(c,352,300,322,366,'#33241a',6);line(c,352,300,382,366,'#33241a',6);line(c,352,300,352,368,'#241608',5);
  c.save();c.translate(352,286);c.rotate(v===0?-0.62:-0.08);
  rect(c,-14,-13,118,26,'#8a6d2f');rect(c,88,-16,26,32,'#6d551f');rect(c,-30,-9,18,18,'#4c3a12');
  line(c,-8,-13,96,-13,'rgba(255,240,200,.55)',4);circ(c,114,0,11,'#bcd2e8');
  c.restore();circ(c,352,300,10,'#5c4716');
  // sled + lantern
  shadow(c,222,360,54,9,.25);
  line(c,182,356,268,356,'#7a2c22',6);c.beginPath();c.arc(268,348,12,4.2,6.1);
  c.strokeStyle='#7a2c22';c.lineWidth=6;c.stroke();
  rect(c,192,330,62,16,'#8a6238');rect(c,200,314,44,18,'#6d2430');
  brush(c,R,192,314,62,30,['#a37f52','#84303c'],20,10);
  line(c,222,330,222,306,'#241608',3);rect(c,212,292,20,20,'#241608');
  rect(c,215,295,14,14,v===0?'#ffd98a':'#20242c');if(v===0)glow(c,222,302,44);
  // footprints
  const fp=(x,y,a)=>ell(c,x,y,7,4,'rgba(120,145,180,.75)',a);
  if(v===0)for(let i=0;i<7;i++)fp(238+i*13,382-((i%2)*9),0.4);
  // fox
  shadow(c,452,362,42,9,.25);
  ell(c,452,338,30,16,'#c96a2e');brush(c,R,428,326,52,24,['#e08a44','#a34f1e'],22,10);
  const fx=v===0?482:424,dir=v===0?1:-1;
  circ(c,fx,326,13,'#d97c36');
  poly(c,[[fx-10,318],[fx-7,302],[fx-1,316]],'#c96a2e');
  poly(c,[[fx+2,316],[fx+9,302],[fx+12,318]],'#c96a2e');
  poly(c,[[fx+dir*10,330],[fx+dir*24,336],[fx+dir*9,340]],'#e8dcc0');
  circ(c,fx+dir*5,324,2.4,'#1c1206');
  c.beginPath();c.moveTo(424,336);c.quadraticCurveTo(400,326,396,306);
  c.strokeStyle='#c96a2e';c.lineWidth=13;c.stroke();
  ell(c,397,304,9,9,'#f2ead8');
  line(c,436,350,434,364,'#8a451c',6);line(c,468,350,470,364,'#8a451c',6);
  finish(c,R);grain(c,R);vignette(c);
 }};
