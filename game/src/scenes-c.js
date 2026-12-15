import{rng,grad,rect,ell,circ,poly,line,brush,grain,vignette,shadow,glow,volume,finish}from'./paint.js';

// Case V — densest plate; discrepancies smaller than early cases but all plainly visible.
export const conservatory={
 id:'glass',title:'The Glass Conservatory',sub:'attributed to L. Moreau, 1897',time:300,
 diffs:[
  {x:92,y:96,r:28,label:'one glass pane glows orange'},
  {x:196,y:74,r:26,label:'the hanging fern vanished'},
  {x:330,y:88,r:26,label:'the hanging lantern went out'},
  {x:442,y:110,r:28,label:'the butterfly turned orange and dropped lower'},
  {x:128,y:196,r:28,label:'the orchid blooms turned red'},
  {x:252,y:178,r:28,label:'the fountain stopped flowing'},
  {x:392,y:196,r:28,label:'the big koi swam to the other side'},
  {x:76,y:300,r:28,label:'the terracotta pot lost its plant'},
  {x:186,y:322,r:28,label:'one stepping stone vanished'},
  {x:300,y:300,r:28,label:'the bench cushion turned teal'},
  {x:424,y:316,r:28,label:'the watering can turned red'},
  {x:150,y:262,r:26,label:'the snail vanished from the leaf'},
  {x:356,y:262,r:26,label:'the sundial shadow swung round'},
  {x:472,y:354,r:26,label:'a fallen flower rests on the path'},
 ],
 paint(c,v){const R=rng(61);
  rect(c,0,0,520,420,grad(c,0,0,0,420,[[0,'#b8d2dc'],[.45,'#7fa88f'],[.72,'#3d5c42'],[1,'#22331f']]));
  brush(c,R,0,0,520,300,['#cfe4ea','#8fb89a','#5c8464','#2e4a34'],210,38);
  // glass roof arches + panes
  for(let i=0;i<6;i++){c.beginPath();c.arc(260,300,120+i*62,3.35,6.05);
    c.strokeStyle='rgba(40,54,50,.75)';c.lineWidth=5;c.stroke()}
  for(let i=-4;i<=4;i++)line(c,260+i*58,26,260+i*86,300,'rgba(40,54,50,.55)',4);
  poly(c,[[58,60],[126,44],[140,128],[72,142]],v===0?'rgba(240,250,252,.34)':'rgba(245,140,40,.62)');
  poly(c,[[330,40],[420,58],[406,140],[322,124]],'rgba(240,250,252,.26)');
  glow(c,430,66,90,'255,236,180');
  // hanging ferns + lantern
  const fern=(x,y,fronds)=>{line(c,x,0,x,y-26,'#33463a',3);ell(c,x,y-20,20,12,'#6d4a2c');
    for(let i=0;i<fronds;i++){const a=0.4+i*(2.3/fronds);
      c.beginPath();c.moveTo(x,y-16);
      c.quadraticCurveTo(x+Math.cos(a)*44,y+8,x+Math.cos(a)*58,y+34+((i*19)%16));
      c.strokeStyle=i%2?'#3d6b42':'#2e5434';c.lineWidth=4;c.stroke();
      for(let j=1;j<5;j++)ell(c,x+Math.cos(a)*j*12,y-8+j*9,7,3.4,'#4c7d4e',a)}};
  if(v===0)fern(196,74,7);fern(96,120,6);fern(452,96,6);
  line(c,330,0,330,58,'#2c2416',3);rect(c,316,58,28,36,'#33291a');
  ell(c,330,78,6,11,v===0?'#ffd98a':'#2c2c30');if(v===0)glow(c,330,78,46);
  poly(c,[[312,58],[330,42],[348,58]],'#241c10');
  // back foliage wall, layered leaves
  for(let i=0;i<190;i++){const lx=R()*520,ly=150+R()*170;
    ell(c,lx,ly,10+R()*16,5+R()*8,['#2e5434','#3d6b42','#4c7d4e','#243f2a'][(R()*4)|0],R()*3)}
  brush(c,R,0,150,520,180,['#4c7d4e','#1e3624','#6b9a5e'],120,26);
  // palm trunks
  const palm=(x,y,s)=>{c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14*s,y-90*s,x+6*s,y-168*s);
    c.strokeStyle='#5c4630';c.lineWidth=11*s;c.stroke();
    for(let i=0;i<8;i++){const a=-0.4-i*0.42;
      c.beginPath();c.moveTo(x+6*s,y-168*s);
      c.quadraticCurveTo(x+6*s+Math.cos(a)*70*s,y-168*s+Math.sin(a)*44*s-18*s,
        x+6*s+Math.cos(a)*104*s,y-168*s+Math.sin(a)*70*s+22*s);
      c.strokeStyle=i%2?'#35603c':'#2a4f30';c.lineWidth=5*s;c.stroke()}};
  palm(38,340,1);palm(486,344,0.92);
  // butterfly (settles lower in v1)
  const by=v===0?104:138;
  ell(c,434,by,13,8,v===0?'#7a5aa8':'#e07a2b',-0.6);ell(c,452,by,13,8,v===0?'#8a6ab8':'#f09a3d',0.6);
  ell(c,436,by+11,9,6,v===0?'#5c4488':'#b85a1e',0.5);ell(c,450,by+11,9,6,v===0?'#6b5298':'#c96a2e',-0.5);
  line(c,443,by-6,443,by+14,'#241a30',3);
  // fountain centre
  shadow(c,252,300,86,14,.3);
  ell(c,252,288,82,20,'#8a9aa2');ell(c,252,282,74,16,'#aebfc6');ell(c,252,282,64,12,'#5c84a0');
  for(let i=0;i<26;i++)line(c,196+R()*112,278+R()*8,206+R()*112,278+R()*8,'rgba(235,248,252,.5)',2);
  rect(c,244,214,16,62,'#93a5ae');ell(c,252,214,30,9,'#aebfc6');ell(c,252,210,24,7,'#6d94ac');
  circ(c,252,192,9,'#aebfc6');
  const jet=58;
  if(v===0)for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(252,186);
    c.quadraticCurveTo(252+i*22,186-jet,252+i*38,214);
    c.strokeStyle='rgba(220,242,252,.75)';c.lineWidth=2.6;c.stroke()}
  for(let i=0;i<30;i++)circ(c,252+(R()-.5)*130,196+R()*80,1.6,'rgba(235,248,252,.8)');
  // orchid left (fifth bloom)
  poly(c,[[104,258],[152,258],[144,300],[112,300]],'#a85f3a');ell(c,128,258,25,7,'#7d4526');
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(128,256);
    c.quadraticCurveTo(128+(i-2.5)*22,214,128+(i-2.5)*34,196+((i*23)%18));
    c.strokeStyle='#35603c';c.lineWidth=4;c.stroke()}
  const blooms=4;
  for(let i=0;i<blooms;i++){const bx=104+i*15,by2=182+((i*31)%22);
    for(let p=0;p<5;p++){const a=p*1.257;ell(c,bx+Math.cos(a)*7,by2+Math.sin(a)*7,7,4.6,v===0?'#e8c8dc':'#c22e3e',a)}
    circ(c,bx,by2,3.4,'#b83a6a')}
  // snail on leaf
  ell(c,150,270,30,10,'#3d6b42',-0.25);
  if(v===0){circ(c,150,262,11,'#c9a878');
  c.beginPath();c.arc(150,262,7,0.4,5.4);c.strokeStyle='#8a6238';c.lineWidth=2.6;c.stroke();
  c.beginPath();c.arc(150,262,3.6,0,7);c.stroke();
  ell(c,164,266,10,5,'#a8b89a');line(c,170,262,176,252,'#a8b89a',2.4);circ(c,177,251,2.6,'#33402a')}
  // koi pond right
  ell(c,404,232,76,34,'#3d6478');ell(c,404,228,68,28,'#4c7a92');
  for(let i=0;i<20;i++)line(c,348+R()*112,214+R()*30,360+R()*112,214+R()*30,'rgba(230,246,252,.35)',2);
  const koi=(x,y,dir,col)=>{ell(c,x,y,17,7,col,dir*0.25);
    poly(c,[[x-dir*16,y],[x-dir*27,y-8],[x-dir*27,y+8]],col);circ(c,x+dir*11,y-2,2,'#1c2c34')};
  koi(v===0?374:438,222,v===0?1:-1,'#e08a44');koi(430,244,-1,'#e8e0d0');koi(372,248,1,'#c95d4a');
  for(let i=0;i<5;i++){const lx=356+i*26,ly=212+((i*37)%34);
    ell(c,lx,ly,15,7,'#3d7a4a',i*0.5);line(c,lx,ly,lx+13,ly-3,'#2a5434',2)}
  circ(c,418,216,6,'#e8b8cc');circ(c,418,216,2.6,'#d98a2b');
  // sundial
  shadow(c,356,300,34,8,.3);rect(c,348,272,16,28,'#8a8f96');ell(c,356,270,26,9,'#b8bcc2');
  line(c,356,270,356,254,'#5c6066',3);
  line(c,356,270,356+(v===0?20:-20),270+6,'rgba(20,24,30,.85)',5);
  for(let i=0;i<8;i++){const a=i*0.785;line(c,356+Math.cos(a)*20,270+Math.sin(a)*7,356+Math.cos(a)*24,270+Math.sin(a)*8,'#5c6066',1.8)}
  // gravel path + stepping stones
  poly(c,[[0,420],[70,330],[450,330],[520,420]],'#c9b894');
  brush(c,R,0,334,520,82,['#e2d2a8','#a98f5e','#8a7450'],130,20);
  for(let i=0;i<160;i++)circ(c,R()*520,338+R()*78,1.8,'rgba(90,72,44,.4)');
  const stone=(x,y,rx)=>{ell(c,x,y,rx,rx*0.36,'#9aa0a4');ell(c,x-rx*0.2,y-2,rx*0.6,rx*0.2,'#bcc2c6')};
  stone(120,368,30);if(v===0)stone(186,356,27);stone(252,376,32);stone(322,362,27);stone(392,378,30);
  // fallen petal
  if(v===1){for(let p=0;p<6;p++){const a=p*1.047;ell(c,472+Math.cos(a)*11,354+Math.sin(a)*8,11,6,'#e88ab8',a)}circ(c,472,354,5,'#d98a2b')}
  // terracotta pots row
  const pot=(x,y,s,crack)=>{poly(c,[[x-22*s,y],[x+22*s,y],[x+16*s,y+40*s],[x-16*s,y+40*s]],'#a85f3a');
    rect(c,x-24*s,y-8*s,48*s,10*s,'#7d4526');brush(c,R,x-18*s,y,36*s,36*s,['#c47a4e','#7d4526'],16,10);
    if(!crack)for(let i=0;i<7;i++){const a=-1.4+i*0.45;
      c.beginPath();c.moveTo(x,y-6*s);c.quadraticCurveTo(x+Math.cos(a)*30*s,y-34*s,x+Math.cos(a)*42*s,y-22*s);
      c.strokeStyle='#3d6b42';c.lineWidth=4*s;c.stroke()}
    if(crack){c.beginPath();c.moveTo(x-4*s,y+4*s);c.lineTo(x+2*s,y+16*s);c.lineTo(x-3*s,y+28*s);
      c.strokeStyle='rgba(50,26,12,.8)';c.lineWidth=2;c.stroke()}};
  pot(76,286,1,v===1);pot(452,300,0.8,false);
  // bench with cushion
  shadow(c,300,356,72,11,.3);
  rect(c,238,326,124,12,'#4c341e');rect(c,246,338,10,30,'#38240f');rect(c,344,338,10,30,'#38240f');
  rect(c,240,292,120,10,'#5c4026');rect(c,240,292,10,40,'#4c341e');rect(c,350,292,10,40,'#4c341e');
  for(let i=0;i<5;i++)rect(c,258+i*22,296,7,30,'#5c4026');
  ell(c,300,318,44,15,v===0?'#7a3040':'#17808a');brush(c,R,262,306,76,22,[v===0?'#9c4450':'#3aa8b4','#00000022'],24,12);
  circ(c,282,318,3.4,'#d9bc6a');circ(c,318,318,3.4,'#d9bc6a');
  if(v===0)circ(c,300,318,3.4,'#d9bc6a');else{line(c,300,318,306,328,'#d9bc6a',2);circ(c,307,330,3.4,'#d9bc6a')}
  // watering can
  shadow(c,428,352,40,9,.3);
  ell(c,428,330,26,20,v===0?'#5c7a72':'#c22e28');rect(c,412,302,32,12,v===0?'#46625a':'#8a1a16');
  c.beginPath();c.arc(428,308,20,3.4,6.0);c.strokeStyle='#46625a';c.lineWidth=5;c.stroke();
  line(c,450,322,478,300,v===0?'#46625a':'#8a1a16',7);ell(c,480,298,9,6,v===0?'#5c7a72':'#c22e28',-0.7);
  if(v===1){circ(c,482,312,3,'rgba(180,220,240,.9)');circ(c,482,326,2.4,'rgba(180,220,240,.7)')}
  else circ(c,482,312,2.2,'rgba(180,220,240,.55)');
  for(let i=0;i<26;i++){const bx=14+i*20;ell(c,bx,338+((i*17)%10),16,10,i%2?'#35603c':'#2a4f30',i*0.4)}
  for(let i=0;i<40;i++)circ(c,20+R()*480,332+R()*14,2.6,['#e8b8cc','#f2d98a','#e8e0d0'][(R()*3)|0]);
  ell(c,260,414,240,10,'rgba(255,240,200,.10)');
  finish(c,R);grain(c,R);vignette(c);
 }};
