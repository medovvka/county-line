import { C, text, line, ellipse } from './draw.js';
export function drawHud(c,s) {
  c.fillStyle=C.ink;c.fillRect(0,0,1200,112);
  text(c,'COUNTY LINE',29,38,23,C.cream);
  text(c,`CLEAN PASSES  ${s.streak}`,29,63,11,C.gold,'left','Arial');
  text(c,'SCORE',280,29,11,C.gold,'left','Arial');
  text(c,String(Math.floor(s.score)).padStart(4,'0'),280,66,31,C.cream);
  text(c,'YARDS',472,29,11,C.gold,'left','Arial');
  text(c,`${Math.floor(s.yards)} / 1000`,472,66,31,C.cream);
  text(c,'FEATHERS',737,29,11,C.gold,'left','Arial');
  for(let i=0;i<3;i++){
    const x=748+i*31,color=i<s.lives?C.cream:C.dark;
    ellipse(c,x,52,7,16,color,.5);line(c,[[x-9,70],[x+4,44]],i<s.lives?C.gold:C.dark,2);
  }
  c.fillStyle=C.dark;c.fillRect(29,87,1142,5);c.fillStyle=C.gold;c.fillRect(29,87,1142*s.yards/1000,5);
  text(c,'HACKLE FARM',29,105,8,C.cream,'left','Arial');text(c,'COUNTY LINE →',1170,105,8,C.cream,'right','Arial');
}
