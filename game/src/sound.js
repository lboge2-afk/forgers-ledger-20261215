// Small WebAudio cues: pin thunk, paper scratch, flash pop, clock tick.
let ctx=null;
function ac(){if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==='suspended')ctx.resume();return ctx}
function tone(f,t0,dur,type='sine',gain=0.12){try{const a=ac(),o=a.createOscillator(),g=a.createGain();
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(gain,a.currentTime+t0);
  g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+t0+dur);
  o.connect(g).connect(a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+dur)}catch(e){}}
export const sfx={
 pin(){tone(1180,0,.16,'triangle',.14);tone(1760,.06,.22,'sine',.1)},
 miss(){tone(160,0,.2,'square',.05)},
 flash(){tone(2400,0,.08,'sawtooth',.04);tone(900,.05,.18,'triangle',.08)},
 tick(){tone(1500,0,.05,'square',.025)},
 clear(){[659,784,988,1319].forEach((f,i)=>tone(f,i*.11,.3,'triangle',.11))},
};
