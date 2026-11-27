import { W,H,lanes } from './draw.js';
import { drawTitle } from './title.js';
import { createRun,act,updateRun,drawRun } from './run.js';
import { drawEnd } from './end.js';
import { createAudio } from './audio.js';
const canvas=document.querySelector('#game'),c=canvas.getContext('2d');
const action=document.querySelector('#action'),mute=document.querySelector('#mute'),controls=document.querySelector('#play-controls'),status=document.querySelector('#status');
const params=new URLSearchParams(location.search),shot=['title','play','caught','escaped'].includes(params.get('shot'))?params.get('shot'):null;
const seed=Number(params.get('seed')??7)>>>0,audio=createAudio(params.has('muted'));
let screen='title',run=createRun(seed),time=0,last=0;
if(shot==='play'){
  screen='play';Object.assign(run,{time:22.3,yards:427,score:785,lives:3,gap:.8,hop:.39,jump:105,streak:8,notice:'CLEAN HOP +50',noticeTime:1});
  run.hazards=[{x:603,lane:1,type:'oven'},{x:875,lane:0,type:'knife'},{x:770,lane:2,type:'corn'},{x:820,lane:2,type:'corn'},{x:1100,lane:2,type:'oven'}];
}else if(shot==='caught'||shot==='escaped'){
  screen='end';Object.assign(run,{outcome:shot,yards:shot==='escaped'?1000:684,score:shot==='escaped'?1840:620,lives:shot==='escaped'?2:0});
}
function sync(){
  action.hidden=screen==='play';controls.hidden=screen!=='play';action.textContent=screen==='title'?'Run →':'Restart →';
  mute.textContent=audio.muted?'Sound: off':'Sound: on';mute.setAttribute('aria-pressed',String(audio.muted));
  status.textContent=screen==='title'?'County Line. Thanksgiving wants you on the table.':screen==='play'?'Run started. Reach 1,000 yards. Three feathers remaining.':`${run.outcome==='escaped'?'Escaped. You made the line.':"Caught. You're on the table."} Score ${Math.floor(run.score)}. Restart returns to title.`;
}
function activate(){
  if(shot)return;audio.unlock().then(()=>audio.play('title'));
  if(screen==='title'){run=createRun(seed);screen='play';}else screen='title';sync();canvas.focus();
}
action.addEventListener('click',activate);
mute.addEventListener('click',()=>{audio.unlock();audio.muted=!audio.muted;sync();});
function input(a){if(!shot&&screen==='play'){audio.unlock();act(run,a,audio);}}
document.querySelector('#hop').addEventListener('click',()=>input('hop'));
document.querySelector('#slide').addEventListener('click',()=>input('slide'));
document.addEventListener('keydown',e=>{
  if(e.target instanceof HTMLButtonElement&&['Enter',' '].includes(e.key))return;
  const key=e.key.toLowerCase();
  if([' ','arrowup','arrowdown','w','s','m','enter'].includes(key))e.preventDefault();
  if(e.repeat)return;
  if(key==='m'){mute.click();return;}
  if(key==='enter'&&screen!=='play'){activate();return;}
  if(key===' ')input('hop');if(key==='w'||key==='arrowup')input('up');if(key==='s'||key==='arrowdown')input('down');
});
canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||shot||screen!=='play')return;
  const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*W/rect.width,y=(e.clientY-rect.top)*H/rect.height;
  const lane=lanes.reduce((best,v,i)=>Math.abs(v-y)<Math.abs(lanes[best]-y)?i:best,0);
  const onBrine=Math.abs(x-395)<85&&y>run.y-run.jump-120&&y<run.y-run.jump+12;
  if(onBrine||lane===run.lane)input('hop');else run.lane=lane;
});
canvas.addEventListener('contextmenu',e=>{e.preventDefault();input('slide');});
canvas.addEventListener('wheel',e=>{if(screen==='play'&&!shot){e.preventDefault();input(e.deltaY<0?'up':'down');}},{passive:false});
function resize(){const ratio=Math.min(devicePixelRatio||1,2);canvas.width=W*ratio;canvas.height=H*ratio;c.setTransform(ratio,0,0,ratio,0,0);render();}
function render(){if(screen==='title')drawTitle(c,shot?0:time);else if(screen==='play')drawRun(c,run);else drawEnd(c,run);}
function frame(now){
  const dt=Math.min((now-last)/1000||0,.035);last=now;
  if(!document.hidden&&!shot){time+=dt;if(screen==='play'){
    const lives=run.lives;updateRun(run,dt,audio);
    if(lives!==run.lives)status.textContent=`${run.lives} feathers remaining.`;
    if(run.outcome){screen='end';sync();}
  }}render();if(!shot)requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{last=performance.now();});
window.addEventListener('resize',resize);sync();resize();if(!shot)requestAnimationFrame(frame);
