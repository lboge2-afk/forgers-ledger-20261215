import{rng,grad,rect,ell,circ,poly,line,brush,grain,vignette,shadow,glow,volume,finish}from'./paint.js';

export const stillLife={
 id:'still',title:'Still Life with Pears',sub:'attributed to M. Verhoeven, 1897',time:180,
 diffs:[
  {x:104,y:82,r:30,label:'the crescent moon became a full moon'},
  {x:188,y:138,r:32,label:'one tulip lost its flower head'},
  {x:452,y:88,r:30,label:'the clock shows a completely different hour'},
  {x:252,y:300,r:30,label:'the middle pear turned bright red'},
  {x:93,y:290,r:30,label:'the green book turned blue'},
  {x:478,y:330,r:34,label:"the cat's tail shot straight up"},
  {x:344,y:312,r:28,label:'the wine glass stands empty'},
 ],
 paint(c,v){const R=rng(41);
  rect(c,0,0,520,420,grad(c,0,0,0,420,[[0,'#3d2c1c'],[.6,'#2c1e12'],[1,'#1c120a']]));
  brush(c,R,0,0,520,300,['#54402a','#2a1c10','#6b5133','#241708'],170,34);
  // arched window, night sky
  poly(c,[[52,190],[52,84],[78,40],[130,40],[156,84],[156,190]],'#16233c');
  brush(c,R,56,44,96,142,['#24365c','#0e1830','#31497a'],60,20);
  circ(c,104,82,17,'#f2e8c8');glow(c,104,82,44,'240,230,190');
  if(v===0)circ(c,116,74,15,'#1a2a48');
  else{circ(c,98,76,3.4,'#d8c9a0');circ(c,110,90,2.6,'#d8c9a0');circ(c,104,82,2,'#e2d4ac')}
  for(let i=0;i<26;i++)circ(c,58+R()*92,48+R()*130,1.1,'rgba(240,240,220,.8)');
  line(c,104,42,104,190,'#17100a',5);line(c,52,118,156,118,'#17100a',5);
  poly(c,[[44,196],[44,60],[66,34],[78,196]],'#5c1f1a');poly(c,[[164,196],[164,60],[142,34],[130,196]],'#5c1f1a');
  brush(c,R,44,40,120,150,['#7a2c22','#431511'],50,18,1.4);
  // wall clock
  circ(c,452,88,34,'#191008');circ(c,452,88,29,'#e6d7ae');circ(c,452,88,3,'#33240e');
  for(let i=0;i<12;i++){const a=i/12*6.283;line(c,452+Math.sin(a)*24,88-Math.cos(a)*24,452+Math.sin(a)*27,88-Math.cos(a)*27,'#4c3814',2)}
  const ha=v===0?-2.6:0.6,ma=v===0?0.5:3.6;
  line(c,452,88,452+Math.sin(ha)*16,88-Math.cos(ha)*16,'#241806',4);
  line(c,452,88,452+Math.sin(ma)*23,88-Math.cos(ma)*23,'#241806',3);
  // table + cloth
  poly(c,[[30,420],[58,318],[462,318],[492,420]],'#4a2f18');
  brush(c,R,40,322,440,90,['#654222','#38220f','#7a552c'],90,30);
  poly(c,[[120,318],[400,318],[428,392],[92,392]],'#c9b489');
  brush(c,R,110,322,300,64,['#e2d2a8','#a98f5e','#f0e4c0'],70,22);
  shadow(c,260,356,180,20,.3);
  // books left
  const book=(x,y,w,h,col,gilt)=>{rect(c,x,y,w,h,col);rect(c,x,y,w,5,'rgba(255,240,200,.35)');
    if(gilt){rect(c,x+4,y+h*0.3,w-8,4,'#d9bc6a');rect(c,x+4,y+h*0.62,w-8,4,'#d9bc6a')}};
  book(58,300,66,20,'#5c1f1a',1);book(64,280,58,20,v===0?'#274435':'#2456a8',1);book(70,262,48,18,'#7a5a22',1);
  // vase + tulips
  shadow(c,188,322,44,10);
  poly(c,[[168,318],[176,252],[182,238],[194,238],[200,252],[208,318]],grad(c,168,0,208,0,[[0,'#31556b'],[.5,'#6f9db4'],[1,'#22404f']]));
  ell(c,188,240,13,5,'#16262f');line(c,178,262,176,306,'rgba(220,240,250,.5)',4);
  const tulip=(x,y,col,droop=0)=>{line(c,188,240,x,y+16,'#3d5c2e',3);
    ell(c,x,y+droop,10,15,col,droop?0.7:0);poly(c,[[x-10,y+droop-4],[x-4,y+droop-17],[x,y+droop-5],[x+5,y+droop-18],[x+10,y+droop-4]],col);
    ell(c,x-3,y+droop-3,4,9,'rgba(255,255,255,.35)')};
  tulip(150,150,'#b83a30');tulip(172,124,'#d98a2b');tulip(196,116,'#b83a30');
  tulip(220,132,'#c95d7a');
  if(v===0)tulip(188,142,'#d94f3d');else line(c,188,240,192,150,'#3d5c2e',3);
  brush(c,R,140,110,100,60,['#4c7038','#2e4a22'],36,16);
  // fruit bowl
  shadow(c,260,344,86,13);
  poly(c,[[188,318],[332,318],[306,348],[214,348]],grad(c,188,0,332,0,[[0,'#6d551f'],[.5,'#c9a44a'],[1,'#7a5f22']]));
  ell(c,260,318,72,11,'#8a6d2f');
  volume(c,222,302,21,19,'#a8b545','#d6e08a','#5c6b24');
  volume(c,252,296,22,20,v===0?'#b5bd4e':'#c22e28',v===0?'#e2e89a':'#f08a6a',v===0?'#5c6b24':'#6d100c');
  volume(c,284,302,21,19,'#c97a2b','#f0b46a','#7a4512');
  volume(c,238,284,18,16,'#8f9c3c','#c8d47a','#4c5c1e');
  volume(c,270,282,18,16,'#d98a2b','#f4c47e','#7a4512');
  line(c,252,278,256,264,'#4c3814',3);ell(c,266,266,11,5,'#4c7038',-0.5);
  // wine glass
  shadow(c,344,342,26,7);
  poly(c,[[328,282],[360,282],[356,316],[332,316]],'rgba(210,230,240,.28)');
  if(v===0)poly(c,[[331,290],[357,290],[355,314],[333,314]],'#8a1a2a');
  line(c,344,316,344,338,'rgba(220,238,248,.7)',3);ell(c,344,340,15,4,'rgba(220,238,248,.5)');
  line(c,332,286,334,310,'rgba(255,255,255,.65)',3);
  // candle right
  shadow(c,410,344,34,8);glow(c,410,128,86);
  rect(c,402,168,16,150,'#e8dcc0');brush(c,R,402,170,16,144,['#f6ecd2','#c9b489'],26,10,1.5);
  ell(c,410,168,9,4,'#f6ecd2');poly(c,[[392,344],[428,344],[420,326],[400,326]],'#8a6d2f');
  ell(c,410,146,8,17,'#f6b83d');ell(c,410,152,4,10,'#ffe9a8');line(c,410,164,410,170,'#241806',2);
  // cat on stool
  shadow(c,452,392,52,10);
  rect(c,416,344,72,10,'#4a2f18');rect(c,424,354,8,52,'#38220f');rect(c,472,354,8,52,'#38220f');
  ell(c,452,322,34,22,'#23201e');circ(c,424,306,16,'#23201e');
  poly(c,[[412,296],[416,280],[426,292]],'#23201e');poly(c,[[428,292],[438,280],[440,298]],'#23201e');
  circ(c,419,305,2.6,'#d9c25e');circ(c,430,305,2.6,'#d9c25e');
  ell(c,452,314,26,13,'#322d2a');
  if(v===0){c.beginPath();c.arc(484,306,20,2.6,5.6);c.strokeStyle='#23201e';c.lineWidth=9;c.stroke()}
  else{c.beginPath();c.moveTo(482,326);c.quadraticCurveTo(496,286,490,252);c.strokeStyle='#23201e';c.lineWidth=10;c.stroke();ell(c,490,250,7,11,'#3a3532')}
  line(c,432,338,430,350,'#23201e',8);line(c,468,338,470,350,'#23201e',8);
    // --- study detail: damask wall, extra props, floor sheen ---
  for(let yy=24;yy<300;yy+=34)for(let xx=18;xx<520;xx+=38){ell(c,xx+((yy/34)%2)*19,yy,5,8,'rgba(220,190,130,.10)');circ(c,xx+((yy/34)%2)*19,yy,1.8,'rgba(220,190,130,.16)')}
  rect(c,356,52,64,84,'#6d551f');rect(c,362,58,52,72,'#31405a');brush(c,R,362,58,52,72,['#46617e','#22364c','#c97a4a'],30,14);circ(c,388,84,10,'#e9dfc2');poly(c,[[362,130],[388,96],[414,130]],'#1e2c3c');
  for(let i=0;i<12;i++)line(c,96+i*28,392,92+i*28,404,'rgba(220,190,130,.5)',2);
  ell(c,260,408,220,12,'rgba(255,220,160,.08)');
  finish(c,R);grain(c,R);vignette(c);
 }};

export const harbor={
 id:'harbor',title:'Harbour at Dusk',sub:'attributed to E. Brandt, 1897',time:210,
 diffs:[
  {x:452,y:104,r:34,label:'the lighthouse beam has gone out'},
  {x:214,y:238,r:32,label:'the red star vanished from the sail'},
  {x:302,y:66,r:28,label:'an extra gull joined the flock'},
  {x:256,y:102,r:28,label:'the mast flag turned bright yellow'},
  {x:78,y:300,r:30,label:'the dock lantern went out'},
  {x:398,y:352,r:32,label:'the middle barrel vanished from the quay'},
  {x:118,y:350,r:32,label:'the little boat hull turned green'},
  {x:362,y:276,r:30,label:'one cottage window went dark'},
  {x:466,y:332,r:30,label:'the anchor vanished from the quay'},
 ],
 paint(c,v){const R=rng(97);
  rect(c,0,0,520,420,grad(c,0,0,0,420,[[0,'#2c3558'],[.42,'#7a4a52'],[.62,'#c97a4a'],[.66,'#33455c'],[1,'#16222f']]));
  brush(c,R,0,0,520,250,['#3d4a78','#8a5a5e','#e09a5a','#2a3352'],190,40);
  circ(c,86,64,24,'#e9dfc2');glow(c,86,64,70,'230,220,180');circ(c,78,58,4,'#d0c29c');
  // gulls
  const gull=(x,y,s)=>{c.beginPath();c.arc(x-s,y,s,3.4,5.9);c.arc(x+s,y,s,3.4,5.9);
    c.strokeStyle='rgba(20,18,26,.85)';c.lineWidth=2.4;c.stroke()};
  gull(210,58,11);gull(248,80,9);gull(356,52,10);gull(392,84,8);
  if(v===1)gull(302,66,15);
  // distant headland + lighthouse
  poly(c,[[330,272],[420,214],[520,238],[520,276]],'#232c3c');
  brush(c,R,340,220,170,50,['#31405a','#1a2230'],50,24);
  poly(c,[[440,232],[448,128],[466,128],[474,232]],'#ddd2b8');
  poly(c,[[443,196],[471,196],[473,222],[441,222]],'#a83a30');
  poly(c,[[446,152],[468,152],[469,172],[445,172]],'#a83a30');
  rect(c,444,112,26,18,'#241c12');circ(c,457,121,7,v===0?'#ffe9a8':'#2c2c30');
  poly(c,[[440,112],[457,94],[474,112]],'#33241a');
  if(v===0){poly(c,[[450,118],[250,66],[258,92],[450,130]],'rgba(255,226,150,.34)');glow(c,457,121,52)}
  // sea
  brush(c,R,0,272,520,96,['#46617e','#22364c','#c97a4a','#6f8aa8'],170,36);
  for(let i=0;i<44;i++){const y=278+R()*84;line(c,R()*480,y,R()*480+40,y,'rgba(240,200,150,.28)',2)}
  ell(c,86,318,26,60,'rgba(233,223,194,.16)');
  // tall ship centre
  shadow(c,215,330,105,14,.4);
  poly(c,[[128,318],[302,318],[276,352],[156,352]],'#3a2415');
  brush(c,R,140,318,150,30,['#54341c','#2a180c'],40,20);
  rect(c,150,306,132,13,'#54341c');
  line(c,178,306,178,96,'#241608',5);line(c,256,306,256,84,'#241608',5);
  const sail=(x,y,w,h)=>{poly(c,[[x,y],[x+w,y+h*0.14],[x+w*0.86,y+h],[x,y+h]],'#e3d5b2');
    brush(c,R,x,y,w,h,['#f2e7c8','#c9b489','#a98f5e'],26,16)};
  sail(184,112,62,74);sail(184,196,66,92);sail(262,104,54,66);sail(262,180,58,104);
  poly(c,[[172,120],[118,210],[172,292]],'#d8c8a2');
  // sail emblem
  if(v===0){c.save();c.translate(214,238);c.fillStyle='#a83a30';c.beginPath();
    for(let i=0;i<(v===0?10:8);i++){const a=-1.57+i*(v===0?0.628:0.785),r=i%2?8:17;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
    c.closePath();c.fill();c.restore()}
  
  // mast flag
  poly(c,[[256,84],[292,93],[256,104]],v===0?'#a83a30':'#f2c230');
  poly(c,[[178,96],[202,102],[178,110]],'#d9bc6a');
  for(let i=0;i<7;i++)circ(c,166+i*17,326,4,'#e8c87a');
  // cottages right shore
  const cottage=(x,y,s,lit)=>{rect(c,x,y,54*s,40*s,'#4c3a2c');poly(c,[[x-5*s,y],[x+27*s,y-24*s],[x+59*s,y]],'#2c1e16');
    rect(c,x+8*s,y+12*s,11*s,13*s,lit[0]===2?'#a87c3a':lit[0]?'#f0c46a':'#1c222c');
    rect(c,x+34*s,y+12*s,11*s,13*s,lit[1]===2?'#a87c3a':lit[1]?'#f0c46a':'#1c222c')};
  cottage(322,258,1,[1,v===0?1:0]);cottage(388,266,0.82,[1,1]);
  // quay foreground
  poly(c,[[0,420],[0,362],[520,348],[520,420]],'#2e2118');
  brush(c,R,0,356,520,60,['#453222','#1e140c','#5c4630'],80,30);
  for(let i=0;i<9;i++)line(c,i*62,420,i*62+26,354,'rgba(0,0,0,.4)',3);
  // little boat left
  poly(c,[[58,344],[178,344],[156,374],[82,374]],v===0?'#8a2c22':'#1e7a4a');
  rect(c,66,334,104,11,'#54341c');line(c,118,334,118,282,'#241608',4);
  poly(c,[[122,286],[152,330],[122,330]],'#e3d5b2');
  // dock lantern
  line(c,78,362,78,306,'#17100a',5);rect(c,66,282,24,30,'#241c12');
  rect(c,70,286,16,22,v===0?'#ffd98a':'#20242c');poly(c,[[62,282],[78,268],[94,282]],'#17100a');
  if(v===0)glow(c,78,297,58);
  // barrels
  const barrel=(x,y,hoop=1)=>{ell(c,x,y,20,24,'#6b4a28');ell(c,x,y-20,17,6,'#8a6238');
    line(c,x-19,y-8,x+19,y-8,'#33220f',4);if(hoop)line(c,x-19,y+10,x+19,y+10,'#33220f',4);
    brush(c,R,x-16,y-18,32,38,['#8a6238','#4c3016'],16,10,1.4)};
  barrel(356,366);if(v===0)barrel(398,358);barrel(432,372);
  // anchor / rope
  if(v===0){c.save();c.translate(466,330);c.translate(-466,-330);
  line(c,466,300,466,356,'#1c1c22',7);line(c,446,316,486,316,'#1c1c22',6);
  c.beginPath();c.arc(466,340,24,0.3,2.85);c.strokeStyle='#1c1c22';c.lineWidth=7;c.stroke();
  c.beginPath();c.arc(466,296,8,0,7);c.strokeStyle='#1c1c22';c.lineWidth=4;c.stroke();c.restore()}
  else{for(let i=0;i<3;i++){c.beginPath();c.ellipse(466,352-i*7,26-i*5,9,0,0,7);c.strokeStyle='#a98a58';c.lineWidth=5;c.stroke()}}
  finish(c,R);grain(c,R);vignette(c);
 }};
