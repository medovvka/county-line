import { background, text, C, sign, line } from './draw.js';
import { drawBrine } from './brine.js';
import { drawHackle } from './hackle.js';
export function drawEnd(c,s) {
  const escaped=s.outcome==='escaped';background(c,escaped?980:220,0);
  text(c,escaped?'BEYOND HACKLE’S REACH':'THE FARMER GOT HIS BIRD',84,96,15,C.ink,'left','Arial');
  text(c,escaped?'Escaped':'Caught',76,235,112,C.cream);
  text(c,escaped?'You made the line.':"You're on the table.",84,299,32,C.ink);
  text(c,`SCORE  ${Math.floor(s.score).toLocaleString('en-US')}`,84,361,27,C.ink);
  text(c,`${Math.floor(s.yards)} / 1,000 YARDS`,84,397,16,C.ink,'left','Arial');
  if(escaped){sign(c,951,359,1.45);drawBrine(c,782,650,{scale:1.8,time:1.4,jump:38});}
  else {
    drawBrine(c,861,626,{scale:1.65,caught:true});drawHackle(c,549,646,0,1.5,true);
    text(c,'RESERVATION FOR ONE',904,683,12,C.cream,'center','Arial');
  }
  text(c,escaped?'DINNER CAN WAIT. FREEDOM CAN’T.':'NEXT TIME, TAKE THE BACK ROAD.',84,708,16,C.cream,'left','Arial');
}
