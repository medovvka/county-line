import { background, text, C, line, sign } from './draw.js';
import { drawBrine } from './brine.js';
import { drawHackle } from './hackle.js';
import { drawHazard } from './hazards.js';
export function drawTitle(c,time=0) {
  background(c,0,time);
  text(c,'HACKLE FARM · NOVEMBER 27',84,91,15,C.ink,'left','Arial');
  c.strokeStyle=C.ink;c.lineWidth=2;
  text(c,'COUNTY',76,202,106,C.cream);c.strokeText('COUNTY',76,202);
  text(c,'LINE',76,305,124,C.cream);c.strokeText('LINE',76,305);
  line(c,[[84,330],[420,330]],C.ink,3);
  text(c,'Thanksgiving wants you on the table.',84,375,24,C.ink);
  text(c,'Be the one that got away.',84,406,19,C.ink);
  text(c,'↑ ↓ / W S · CHANGE LANES',84,535,13,C.cream,'left','Arial');
  text(c,'SPACE · HOP     S / ↓ · SLIDE',84,558,13,C.cream,'left','Arial');
  drawHackle(c,360,665,time,.95);
  drawHazard(c,{type:'oven',x:525,lane:2},time);
  text(c,'HACKLE',360,697,12,C.cream,'center','Arial');
  drawHazard(c,{type:'knife',x:1085,lane:0},time);
  drawBrine(c,844,622,{scale:2.2,time});sign(c,1090,300,.67);
  text(c,'BRINE',854,670,16,C.cream,'center','Arial');
  text(c,'3 LANES. 3 FEATHERS. 1,000 YARDS TO FREEDOM.',84,708,16,C.cream,'left','Arial');
}
