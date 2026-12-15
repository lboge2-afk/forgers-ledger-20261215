// Painterly canvas helpers: layered brushwork, grain and vignette so plates read as oil, not flat vector.
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export function grad(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);
  for(const[p,col]of stops)g.addColorStop(p,col);return g}
export function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
export function ell(c,x,y,rx,ry,fill,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fillStyle=fill;c.fill()}
export function circ(c,x,y,r,fill){ell(c,x,y,r,r,fill)}
export function poly(c,pts,fill){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=fill;c.fill()}
export function line(c,x0,y0,x1,y1,stroke,w=2){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);
  c.strokeStyle=stroke;c.lineWidth=w;c.lineCap='round';c.stroke()}
// Short directional brush dabs inside a box — the oil-paint texture layer.
export function brush(c,rand,x,y,w,h,colors,n=90,len=26,ang=0){
  for(let i=0;i<n;i++){const bx=x+rand()*w,by=y+rand()*h,l=len*(0.4+rand());
    c.globalAlpha=0.10+rand()*0.22;c.strokeStyle=colors[(rand()*colors.length)|0];
    c.lineWidth=2+rand()*5;c.beginPath();c.moveTo(bx,by);
    c.lineTo(bx+Math.cos(ang+(rand()-0.5)*0.7)*l,by+Math.sin(ang+(rand()-0.5)*0.7)*l*0.35);c.stroke()}
  c.globalAlpha=1}
export function grain(c,rand,w=520,h=420,n=2600){
  for(let i=0;i<n;i++){c.globalAlpha=rand()*0.09;
    c.fillStyle=rand()<0.5?'#fff8e6':'#140e04';c.fillRect(rand()*w,rand()*h,1.6,1.6)}
  c.globalAlpha=1}
export function vignette(c,w=520,h=420){
  const g=c.createRadialGradient(w/2,h/2,h*0.36,w/2,h/2,h*0.95);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,6,2,0.52)');
  c.fillStyle=g;c.fillRect(0,0,w,h)}
export function shadow(c,x,y,rx,ry,a=0.35){ell(c,x,y,rx,ry,`rgba(8,5,2,${a})`)}
export function glow(c,x,y,r,col='255,196,96'){
  const g=c.createRadialGradient(x,y,2,x,y,r);
  g.addColorStop(0,`rgba(${col},0.85)`);g.addColorStop(1,`rgba(${col},0)`);
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
// A shaded vessel / fruit body: base ellipse + lit crescent + rim light.
export function volume(c,x,y,rx,ry,base,light,dark){
  ell(c,x,y,rx,ry,base);ell(c,x-rx*0.34,y-ry*0.36,rx*0.52,ry*0.5,light);
  c.beginPath();c.ellipse(x,y,rx,ry,0,0.25,2.5);c.strokeStyle=dark;c.lineWidth=3;c.stroke()}
// Final oil finish: impasto dabs, craquelure, warm glaze, light falloff.
export function finish(c,rand,w=520,h=420){
  for(let i=0;i<900;i++){const x=rand()*w,y=rand()*h,l=6+rand()*22,a=(rand()-.5)*.9;
    c.globalAlpha=.05+rand()*.13;c.strokeStyle=rand()<.55?'#ffe9c0':'#180e04';
    c.lineWidth=1+rand()*3.2;c.beginPath();c.moveTo(x,y);
    c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.4);c.stroke()}
  c.globalAlpha=1;c.strokeStyle='rgba(30,18,6,.16)';c.lineWidth=.7;
  for(let i=0;i<70;i++){let x=rand()*w,y=rand()*h;c.beginPath();c.moveTo(x,y);
    for(let j=0;j<4;j++){x+=(rand()-.5)*36;y+=(rand()-.5)*36;c.lineTo(x,y)}c.stroke()}
  const g=c.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'rgba(255,196,110,.13)');g.addColorStop(.55,'rgba(255,196,110,0)');
  g.addColorStop(1,'rgba(8,14,30,.16)');c.fillStyle=g;c.fillRect(0,0,w,h);
  const s=c.createRadialGradient(w*.38,h*.3,40,w*.38,h*.3,w*.85);
  s.addColorStop(0,'rgba(255,226,170,.14)');s.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=s;c.fillRect(0,0,w,h)}
