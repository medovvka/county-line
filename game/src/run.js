import { background, lanes, sign, text, C, line, ellipse, poly } from './draw.js';
import { drawBrine } from './brine.js';
import { drawHackle } from './hackle.js';
import { drawHazard, spawnHazards } from './hazards.js';
import { drawHud } from './hud.js';
export const FINISH=1000;
export function seeded(seed) {
  let n=seed>>>0;return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};
}
export function createRun(seed=7) {
  return {rng:seeded(seed),time:0,yards:0,score:0,lives:3,lane:1,y:lanes[1],jump:0,hop:0,slide:0,hurt:0,gap:1,spawn:.8,putter:0,wave:0,streak:0,notice:'THE LINE IS 1,000 YARDS EAST',noticeTime:3,particles:[],hazards:[],outcome:null};
}
export function act(s,action,audio) {
  if(s.outcome)return;
  if(action==='hop'&&s.hop===0){s.hop=.72;s.slide=0;audio.play('flap');}
  if(action==='slide'&&s.hop===0)s.slide=.65;
  if(action==='up'){s.lane=Math.max(0,s.lane-1);act(s,'hop',audio);}
  if(action==='down'){s.lane=Math.min(2,s.lane+1);act(s,'slide',audio);}
}
export function updateRun(s,dt,audio) {
  if(s.outcome)return;
  s.time+=dt;s.yards=Math.min(FINISH,s.yards+17*dt);s.score+=dt*5;
  s.noticeTime=Math.max(0,s.noticeTime-dt);
  for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;p.life-=dt;}
  s.particles=s.particles.filter(p=>p.life>0);
  s.hop=Math.max(0,s.hop-dt);s.slide=Math.max(0,s.slide-dt);s.hurt=Math.max(0,s.hurt-dt);
  s.jump=s.hop>0?Math.sin((1-s.hop/.72)*Math.PI)*107:0;
  s.y+=(lanes[s.lane]-s.y)*Math.min(1,dt*15);s.gap=Math.min(1,s.gap+dt*.024);
  s.putter-=dt;if(s.putter<=0){audio.play('putter');s.putter=.19;}
  s.spawn-=dt;if(s.spawn<=0){spawnHazards(s);s.spawn=1.8-s.yards*.0004+s.rng()*.4;}
  const speed=300+s.yards*.07;
  for(const h of s.hazards){
    const before=h.x;h.x-=speed*dt;
    if(!h.sounded&&h.type==='knife'&&h.x<660){audio.play('knife');h.sounded=true;}
    if(!h.done&&before>=395&&h.x<395){
      h.done=true;const inLane=Math.abs(s.y-lanes[h.lane])<43;
      if(h.type==='corn'){
        if(inLane){s.score+=50;audio.play('corn');h.collected=true;s.notice='+50 · CORN';s.noticeTime=.6;}
      }else if(inLane&&s.hurt===0&&(h.type==='oven'?s.jump<58:!(s.slide>0&&s.jump===0))){
        s.lives--;s.streak=0;s.gap=Math.max(0,s.gap-.38);s.hurt=1.2;audio.play(h.type==='oven'?'clang':'knife');
        s.notice=h.type==='oven'?'OVEN! SPACE TO HOP.':'KNIFE! DOWN TO SLIDE.';s.noticeTime=1.8;
        for(let i=0;i<8;i++)s.particles.push({x:390,y:s.y-45,vx:-70-s.rng()*150,vy:-100-s.rng()*100,life:.7+s.rng()*.4});
        if(s.lives===0){s.outcome='caught';audio.play('caught');}
      }else {
        s.streak++;s.score+=20;
        if(inLane&&s.hurt===0){s.score+=30;s.gap=Math.min(1,s.gap+.06);s.notice=h.type==='oven'?'CLEAN HOP +50':'CLEAN SLIDE +50';s.noticeTime=1;}
      }
    }
  }
  s.hazards=s.hazards.filter(h=>h.x>-100&&!h.collected);
  if(!s.outcome&&s.yards>=FINISH){s.outcome='escaped';s.score+=500;audio.play('win');}
}
export function drawRun(c,s) {
  background(c,s.yards,s.time);
  for(let i=0;i<3;i++){
    if(i===s.lane){
      line(c,[[305,lanes[i]+17],[470,lanes[i]+17]],'#f8e8c76b',2);
      poly(c,[[478,lanes[i]+12],[486,lanes[i]+17],[478,lanes[i]+22]],C.cream);
    }
    text(c,['UP','MID','LOW'][i],1167,lanes[i]+18,11,C.cream,'right','Arial');
  }
  if(s.yards>880)sign(c,1300-(s.yards-880)*6,350,.8);
  const actors=s.hazards.map(h=>({y:lanes[h.lane],draw:()=>drawHazard(c,h,s.time)}));
  actors.push({y:s.y,draw:()=>drawBrine(c,395,s.y,{time:s.time,jump:s.jump,slide:s.slide>0,hurt:s.hurt>0&&Math.floor(s.time*12)%2===0})});
  actors.push({y:s.y+5,draw:()=>drawHackle(c,135+(1-s.gap)*125,s.y+5,s.time,.94)});
  actors.sort((a,b)=>a.y-b.y).forEach(a=>a.draw());
  for(const p of s.particles)ellipse(c,p.x,p.y,3,9,C.cream,p.life*7);
  const upcoming=s.hazards.find(h=>h.type!=='corn'&&!h.done&&h.lane===s.lane&&h.x>470&&h.x<950);
  if(upcoming){
    const y=lanes[upcoming.lane]-124;
    c.fillStyle=C.ink;c.fillRect(upcoming.x-37,y-19,74,26);
    text(c,upcoming.type==='oven'?'HOP ↑':'SLIDE ↓',upcoming.x,y,12,C.cream,'center','Arial');
  }
  if(s.noticeTime>0)text(c,s.notice,600,159,19,C.cream,'center','Arial');
  text(c,s.gap<.4?'HACKLE IS CLOSING!':'KEEP YOUR FEATHERS.',33,667,12,C.cream,'left','Arial');
  drawHud(c,s);
  text(c,'CLICK A LANE TO SWITCH · CLICK BRINE TO HOP',33,709,12,C.cream,'left','Arial');
}
