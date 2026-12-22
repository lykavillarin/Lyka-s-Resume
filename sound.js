
const SND=(()=>{let ac,mg,on=localStorage.getItem('mute')!=='1',timer,step=0;
const b=()=>document.getElementById('mute');
function ui(){const e=b();if(e)e.textContent=on?'♪ ON':'♪ OFF'}
function tone(f,d,type,vol,when,slide){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,when);if(slide)o.frequency.exponentialRampToValueAtTime(slide,when+d);g.gain.setValueAtTime(vol,when);g.gain.exponentialRampToValueAtTime(.001,when+d);o.connect(g);g.connect(mg);o.start(when);o.stop(when+d+.03)}
const N=[220,262,330,392,330,262,196,247,294,370,294,247,175,220,262,330];
function music(){if(timer)return;let nx=ac.currentTime+.1;timer=setInterval(()=>{while(nx<ac.currentTime+.5){const n=N[step%N.length];tone(n,.34,'triangle',.06,nx);if(step%4===0)tone(n/4,1.3,'sine',.09,nx);if(step%8===5)tone(n*2,.16,'square',.018,nx+.15);step++;nx+=.32}},150)}
const FX={jump:[330,.12,'square',.05,660],step:[110,.05,'triangle',.05,90],pop:[660,.1,'square',.035,990],hit:[420,.1,'square',.06,840],chop:[70,.05,'sawtooth',.05,50],start:[200,.4,'sawtooth',.05,520],portal:[300,.6,'sawtooth',.06,1200],click:[520,.08,'square',.05,780]};
return{start(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=on?.55:0;mg.connect(ac.destination)}if(ac.state==='suspended')ac.resume();music()}catch(e){}},
 sfx(n){if(!ac||!on||!FX[n])return;const f=FX[n];tone(f[0],f[1],f[2],f[3],ac.currentTime,f[4])},
 toggle(){on=!on;localStorage.setItem('mute',on?'0':'1');if(mg)mg.gain.value=on?.55:0;ui()}};
})();
document.addEventListener('DOMContentLoaded',()=>{const e=document.getElementById('mute');if(e){e.onclick=()=>{SND.start();SND.toggle()};e.textContent=localStorage.getItem('mute')==='1'?'♪ OFF':'♪ ON'}});
addEventListener('keydown',e=>{if(e.key==='m'||e.key==='M')SND.toggle()});
['pointerdown','keydown'].forEach(v=>addEventListener(v,()=>SND.start()));
