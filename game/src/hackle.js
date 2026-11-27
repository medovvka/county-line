import { C, ellipse, poly, line } from './draw.js';
export function drawHackle(c,x,y,time=0,scale=1,net=false) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  c.translate(0,Math.sin(time*28)*1.5);
  ellipse(c,0,7,118,14,'#231f1b33');
  c.fillStyle=C.red;c.fillRect(-73,-92,169,63);
  poly(c,[[-83,-96],[-33,-96],[-23,-61],[-83,-61]],C.red,C.ink,4);
  poly(c,[[15,-95],[92,-95],[110,-76],[110,-35],[15,-35]],C.red,C.ink,4);
  c.fillStyle=C.dark;c.fillRect(72,-79,31,31);
  ellipse(c,108,-65,7,10,C.gold,0,C.ink);
  line(c,[[21,-88],[53,-88]],C.cream,2);
  for(let i=0;i<4;i++)line(c,[[77+i*7,-73],[77+i*7,-52]],C.cream,2);
  line(c,[[60,-99],[60,-142]],C.ink,9);
  for(let i=0;i<3;i++)ellipse(c,55-i*10,-157-i*22-((time*14)%14),12+i*5,7+i*4,'#231f1b30');
  for(const [wx,r] of [[-58,45],[79,29]]){
    ellipse(c,wx,-r+7,r,r,C.ink);ellipse(c,wx,-r+7,r*.55,r*.55,C.cream);ellipse(c,wx,-r+7,8,8,C.red);
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5-time*3;
      line(c,[[wx+Math.cos(a)*(r-7),-r+7+Math.sin(a)*(r-7)],[wx+Math.cos(a+.1)*(r-1),-r+7+Math.sin(a+.1)*(r-1)]],C.dark,5);
    }
  }
  poly(c,[[-34,-95],[-39,-134],[-8,-140],[5,-103]],C.dark,C.ink);
  ellipse(c,-23,-153,16,22,C.cream);poly(c,[[-50,-170],[6,-170],[-4,-177],[-8,-193],[-38,-193],[-41,-178]],C.ink);
  line(c,[[-9,-156],[4,-153],[-8,-150]],C.ink,3);
  line(c,[[-7,-127],[22,-113],[34,-126]],C.cream,8);line(c,[[26,-135],[43,-118]],C.ink,4);
  if(net){
    line(c,[[0,-118],[171,-132]],C.dark,8);
    ellipse(c,210,-105,70,90,'#f8e8c72b',-.3,C.cream);
    c.save();c.beginPath();c.ellipse(210,-105,70,90,-.3,0,Math.PI*2);c.clip();
    for(let i=-4;i<6;i++){
      line(c,[[130+i*22,-240],[260+i*22,10]],C.cream,2);
      line(c,[[120+i*22,10],[250+i*22,-240]],C.cream,2);
    }c.restore();
  }
  c.restore();
}
