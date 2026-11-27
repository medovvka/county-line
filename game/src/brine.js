import { C, ellipse, poly, line } from './draw.js';
export function drawBrine(c,x,y,{scale=1,time=0,jump=0,slide=false,hurt=false,caught=false}={}) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  ellipse(c,0,2,49,9,'#231f1b33');
  if(!jump&&!slide) c.translate(0,Math.sin(time*18)*2);
  c.translate(0,-jump);if(slide){c.scale(1.2,.5);c.translate(0,9);}
  if(hurt)c.globalAlpha=.55;
  const stride=Math.sin(time*18)*13;
  for(let i=0;i<7;i++){
    c.save();c.translate(-26,-47);c.rotate(-1.25+i*.32);
    ellipse(c,0,-27,14,47,i%2?C.red:C.pumpkin,0,C.ink);
    ellipse(c,0,-53,11,13,C.cream);line(c,[[0,-29],[0,-58]],C.dark,4);c.restore();
  }
  line(c,[[-8,-13],[-16+stride,0],[-3+stride,0]],C.gold,5);
  line(c,[[15,-12],[25-stride,-2],[39-stride,-2]],C.gold,5);
  ellipse(c,0,-42,43,36,C.dark,-.2,C.ink);
  ellipse(c,25,-31,15,16,C.cream,-.3);
  ellipse(c,6,-40,27,19,C.pumpkin,Math.sin(time*12)*.15);
  line(c,[[-8,-45],[9,-35],[21,-42]],C.dark,3);
  ellipse(c,35,-75,16,32,C.red,.22,C.ink);
  ellipse(c,44,-96,24,23,C.cream,0,C.ink);
  poly(c,[[61,-99],[82,-89],[60,-84]],C.gold,C.ink,2);
  ellipse(c,53,-101,6,8,C.ink);ellipse(c,55,-104,2,3,C.cream);
  ellipse(c,65,-86,5,13,C.red,-.2);
  line(c,[[31,-115],[38,-120],[44,-116]],C.red,5);
  line(c,[[45,-113],[59,-110]],C.ink,3);
  if(jump>10){
    line(c,[[-26,-38],[-7,-66],[15,-54]],C.cream,4);
    line(c,[[-63,-16],[-79,-10]],C.cream,2);line(c,[[-60,-3],[-72,4]],C.cream,2);
  }
  if(caught){line(c,[[43,-103],[53,-95]],C.ink,3);line(c,[[43,-95],[53,-103]],C.ink,3);}
  c.restore();
}
