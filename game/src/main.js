import{SCENES}from'./scenes.js';
import{sfx}from'./sound.js';
const $=id=>document.getElementById(id);
const cvA=$('cvA'),cvB=$('cvB'),mkA=$('mkA'),mkB=$('mkB');
const shot=new URLSearchParams(location.search).get('shot');
let scene=0,found=new Set(),score=0,combo=0,timeLeft=0,timer=null,paused=false,over=false;
let lensOn=true,blinkTimer=null,hintAt=null,cleared=new Set();

function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function toast(msg){const t=$('toast');t.textContent=msg;t.style.opacity=1;
  clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,1900)}

function paintPlates(){const sc=SCENES[scene];
  sc.paint(cvA.getContext('2d'),0);sc.paint(cvB.getContext('2d'),1);drawMarks()}
function drawMarks(){const sc=SCENES[scene];
  for(const mk of[mkA,mkB]){const c=mk.getContext('2d');c.clearRect(0,0,520,420);
    let n=0;
    for(const i of[...found].sort((a,b)=>a-b)){n++;const d=sc.diffs[i];
      c.beginPath();c.arc(d.x,d.y,d.r*0.72,0,7);
      c.strokeStyle='rgba(196,44,36,.92)';c.lineWidth=3.4;c.stroke();
      c.beginPath();c.arc(d.x,d.y,d.r*0.72,0,7);
      c.strokeStyle='rgba(255,236,200,.5)';c.lineWidth=1.2;c.stroke();
      // evidence pin
      const px=d.x+d.r*0.52,py=d.y-d.r*0.52;
      c.beginPath();c.moveTo(px,py);c.lineTo(d.x+4,d.y-4);
      c.strokeStyle='#7a7f86';c.lineWidth=2;c.stroke();
      const g=c.createRadialGradient(px-3,py-3,1,px,py,11);
      g.addColorStop(0,'#e86a5a');g.addColorStop(1,'#7e1d16');
      c.beginPath();c.arc(px,py,10.5,0,7);c.fillStyle=g;c.fill();
      c.fillStyle='#fff2dc';c.font='bold 11px Georgia';c.textAlign='center';
      c.fillText(n,px,py+4)}
    if(hintAt&&Date.now()-hintAt.t<2600){const d=sc.diffs[hintAt.i];
      const p=1+Math.sin(Date.now()/130)*0.12;
      c.beginPath();c.arc(d.x,d.y,d.r*1.15*p,0,7);
      c.strokeStyle='rgba(255,205,90,.95)';c.lineWidth=4;c.stroke()}}}
function hud(){const sc=SCENES[scene],remain=sc.diffs.length-found.size;
  $('clock').textContent=fmt(Math.max(0,timeLeft));
  $('watch').classList.toggle('low',timeLeft<=30&&!over);
  $('remaincap').textContent=remain===0?'CASE PROVED — FORGERY!':
    remain+' DISCREPANC'+(remain===1?'Y':'IES')+' REMAIN';
  $('sealrow').innerHTML=sc.diffs.map((_,i)=>
    `<div class="seal ${found.has(i)?'done':''}">${found.has(i)?'✓':i+1}</div>`).join('');
  $('score').textContent=score;
  $('combo').textContent=combo>1?'· streak ×'+combo:'';
  $('prog').textContent='PLATE '+(scene+1)+' / '+SCENES.length;
  $('caseline').textContent='CASE № '+(47+scene)+' — “'+sc.title+'”, '+sc.sub;
  const notes=$('notes');
  notes.innerHTML=found.size?[...found].sort((a,b)=>a-b).map((i,k)=>
    `<li>${sc.diffs[i].label}.</li>`).join('')
    :'<li class="dim">Nothing pinned yet. Study both plates…</li>';
  $('cases').innerHTML=SCENES.map((s,i)=>
    `<div class="case ${i===scene?'cur':''} ${cleared.has(i)?'done':''}" data-i="${i}">
     <b>CASE ${['I','II','III','IV','V'][i]}</b>${['Still Life','Harbour','Portrait Room','Observatory','Conservatory'][i]} · ${s.diffs.length}</div>`).join('');
  document.querySelectorAll('.case').forEach(el=>el.onclick=()=>load(+el.dataset.i));
}
function load(i){scene=i;found=new Set();combo=0;over=false;paused=false;hintAt=null;
  timeLeft=SCENES[i].time;$('overlay').classList.add('hidden');
  paintPlates();hud();startTimer()}
function startTimer(){clearInterval(timer);
  timer=setInterval(()=>{if(paused||over||shot)return;
    timeLeft--;if(timeLeft<=10&&timeLeft>0)sfx.tick();
    if(timeLeft<=0){timeLeft=0;endCase(false)}hud()},1000)}
function endCase(won){over=true;clearInterval(timer);
  let bonus=0;
  if(won){bonus=timeLeft*5;score+=bonus;cleared.add(scene);sfx.clear()}
  hud();
  const sc=SCENES[scene],last=scene===SCENES.length-1;
  $('card').innerHTML=won?
   `<h2>Forgery proved.</h2><p>Every discrepancy in “${sc.title}” is pinned in the ledger.
    Time bonus +${bonus}. Ledger score <b>${score}</b>.</p>
    <button id="nextBtn">${last?'Close the ledger':'Open Case '+['II','III','IV','V'][scene]}</button>`
   :`<h2>The trail went cold.</h2><p>${sc.diffs.length-found.size} discrepanc${sc.diffs.length-found.size===1?'y':'ies'}
    in “${sc.title}” escaped the ledger. Score <b>${score}</b>.</p>
    <button id="nextBtn">Reopen this case</button>`;
  $('overlay').classList.remove('hidden');
  $('nextBtn').onclick=()=>load(won&&!last?scene+1:scene);
}
function clickPlate(cv,e){if(paused||over)return;
  const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)*520/r.width,y=(e.clientY-r.top)*420/r.height;
  const sc=SCENES[scene];
  let best=-1,bd=1e9;
  sc.diffs.forEach((d,i)=>{if(found.has(i))return;
    const dist=Math.hypot(x-d.x,y-d.y);if(dist<d.r+8&&dist<bd){bd=dist;best=i}});
  if(best>=0){found.add(best);combo++;const pts=100+25*(combo-1);score+=pts;sfx.pin();
    toast('Pinned №'+found.size+' — '+sc.diffs[best].label+'  +'+pts);
    drawMarks();hud();
    if(found.size===sc.diffs.length)setTimeout(()=>endCase(true),650);
  }else{combo=0;timeLeft=Math.max(0,timeLeft-5);sfx.miss();
    toast('No discrepancy there — five seconds lost.');
    const f=cv.closest('.frame');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');
    hud();if(timeLeft<=0)endCase(false)}
}
cvA.addEventListener('click',e=>clickPlate(cvA,e));
cvB.addEventListener('click',e=>clickPlate(cvB,e));

// Magnifying lens: zoomed copy of whichever plate is under the cursor.
const lens=$('lens'),lensCtx=$('lensCv').getContext('2d');
function moveLens(cv,e){if(!lensOn||paused){lens.style.display='none';return}
  const r=cv.getBoundingClientRect(),room=$('room').getBoundingClientRect();
  const x=(e.clientX-r.left)*520/r.width,y=(e.clientY-r.top)*420/r.height;
  lens.style.display='block';
  lens.style.left=(e.clientX-room.left-92)+'px';
  lens.style.top=(e.clientY-room.top-92)+'px';
  lensCtx.fillStyle='#111';lensCtx.fillRect(0,0,184,184);
  lensCtx.drawImage(cv,x-46,y-46,92,92,0,0,184,184);
  lensCtx.beginPath();lensCtx.arc(92,92,88,0,7);
  lensCtx.strokeStyle='rgba(255,240,200,.35)';lensCtx.lineWidth=2;lensCtx.stroke()}
for(const cv of[cvA,cvB]){cv.addEventListener('mousemove',e=>moveLens(cv,e));
  cv.addEventListener('mouseleave',()=>lens.style.display='none')}
$('btnLens').onclick=()=>{lensOn=!lensOn;$('btnLens').classList.toggle('on',lensOn);
  if(!lensOn)lens.style.display='none'};

// Blink comparator: flicker Plate II over Plate I while held.
function blink(on){const btn=$('btnBlink');btn.classList.toggle('on',on);
  clearInterval(blinkTimer);mkB.style.opacity=1;
  if(!on){cvA.style.opacity=1;paintPlates();return}
  let flip=false;
  blinkTimer=setInterval(()=>{flip=!flip;
    const c=cvA.getContext('2d');
    SCENES[scene].paint(c,flip?1:0);drawMarks()},420)}
$('btnBlink').addEventListener('mousedown',()=>blink(true));
addEventListener('mouseup',()=>blink(false));
$('btnHint').onclick=hint;
function hint(){if(paused||over)return;const sc=SCENES[scene];
  const left=sc.diffs.map((_,i)=>i).filter(i=>!found.has(i));
  if(!left.length)return;
  score=Math.max(0,score-150);combo=0;sfx.flash();
  hintAt={i:left[Math.floor(Math.random()*left.length)],t:Date.now()};
  toast('Flash powder! A gold ring betrays one discrepancy. −150');
  const iv=setInterval(()=>{if(!hintAt){clearInterval(iv);return}drawMarks();
    if(Date.now()-hintAt.t>2600){clearInterval(iv);drawMarks()}},90);
  hud()}
function pause(){if(over)return;paused=!paused;
  $('overlay').classList.toggle('hidden',!paused);
  if(paused)$('card').innerHTML=`<h2>Case suspended.</h2><p>The gallery lights dim.
    Press P or the button to resume the hunt.</p><button id="nextBtn">Resume</button>`,
    $('nextBtn').onclick=pause}
$('btnPause').onclick=pause;
addEventListener('keydown',e=>{
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)blink(true)}
  else if(e.key==='l'||e.key==='L')$('btnLens').click();
  else if(e.key==='h'||e.key==='H')hint();
  else if(e.key==='p'||e.key==='P')pause();
  else if(e.key>='1'&&e.key<='5')load(+e.key-1)});
addEventListener('keyup',e=>{if(e.code==='Space')blink(false)});

// Screenshot staging: deterministic mid-hunt states for the dossier frames.
if(shot){const stage={cover:[1,[0,2,4,6],132,1450],still:[0,[1,3],151,620],
   cleared:[2,[0,1,2,4,5,7],196,2380],alpine:[3,[0,3,5,8,10],174,1710],glass:[4,[1,4,7,10,12],228,2140]}[shot];
  if(stage){scene=stage[0];timeLeft=stage[2];score=stage[3];combo=3;
    found=new Set(stage[1]==='all'?SCENES[scene].diffs.map((_,i)=>i):stage[1]);
    paintPlates();hud();
    if(shot==='alpine'||shot==='glass'){hintAt={i:4,t:Date.now()};drawMarks()}
  }else load(0);
}else load(0);
