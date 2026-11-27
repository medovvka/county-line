import { C, lanes, ellipse, poly, line, text } from './draw.js';
export function drawHazard(c,h,time=0) {
  const y=lanes[h.lane];c.save();c.translate(h.x,y);
  if(h.type==='corn'){
    c.translate(0,Math.sin(time*5+h.x*.01)*3);
    ellipse(c,0,-26,11,22,C.gold,-.3,C.ink);
    for(let j=0;j<4;j++)line(c,[[-6,-39+j*8],[7,-38+j*8]],C.pumpkin,2);
    poly(c,[[-9,-6],[-21,-35],[-3,-21],[10,-8],[21,-28],[12,-3]],'#79563a',C.ink,2);
  }else if(h.type==='oven'){
    ellipse(c,0,4,43,7,'#231f1b33');
    for(const x of [-25,26]){
      ellipse(c,x,-5,10,10,C.ink);ellipse(c,x,-5,3,3,C.cream);
      const a=-time*9;line(c,[[x+Math.cos(a)*8,-5+Math.sin(a)*8],[x-Math.cos(a)*8,-5-Math.sin(a)*8]],C.cream,2);
    }
    poly(c,[[-38,-16],[-38,-66],[37,-66],[37,-16]],C.ink,C.cream,2);
    poly(c,[[-42,-66],[-33,-76],[31,-76],[42,-66]],C.ink,C.cream,2);
    c.fillStyle=C.red;c.fillRect(-28,-52,56,29);c.fillStyle=C.pumpkin;c.fillRect(-23,-46,46,18);
    poly(c,[[-19,-28],[-9,-45],[1,-34],[9,-48],[20,-28]],C.gold);
    line(c,[[-18,-58],[18,-58]],C.cream,4);
    for(const x of [-23,0,23])ellipse(c,x,-68,3,3,C.cream);
    line(c,[[-39,-35],[-49,-40]],C.ink,5);line(c,[[38,-35],[48,-40]],C.ink,5);
    for(let i=0;i<2;i++){
      const drift=(time*22+i*17)%34;
      line(c,[[-15+i*26,-83-drift],[-19+i*26,-91-drift],[-14+i*26,-98-drift]],'#f8e8c770',2);
    }
  }else{
    ellipse(c,0,4,44,5,'#231f1b20');
    line(c,[[45,-71],[76,-71]],'#f8e8c755',3);line(c,[[51,-83],[89,-83]],'#f8e8c755',2);
    poly(c,[[-66,-79],[20,-88],[19,-64],[-37,-61]],C.silver,C.ink,3);
    poly(c,[[-54,-79],[20,-88],[7,-78],[-36,-71]],C.cream);
    poly(c,[[20,-89],[55,-87],[60,-78],[54,-68],[20,-68]],C.dark,C.ink,3);
    ellipse(c,33,-79,2,2,C.cream);ellipse(c,48,-79,2,2,C.cream);
    line(c,[[-21,-99],[-21,-84]],C.cream,2);line(c,[[-28,-92],[-14,-92]],C.cream,2);
  }c.restore();
}
export function spawnHazards(s) {
  const lane=Math.floor(s.rng()*3),type=s.wave%2===0?'oven':'knife';
  s.hazards.push({x:1290,lane,type,done:false});
  if(s.yards>220&&s.wave%3===2)s.hazards.push({x:1290,lane:(lane+1)%3,type:type==='oven'?'knife':'oven',done:false});
  for(let i=0;i<3;i++)s.hazards.push({x:1415+i*48,lane:(lane+2)%3,type:'corn',done:false});
  s.wave++;
}
