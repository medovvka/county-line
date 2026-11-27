export const W = 1200, H = 760;
export const C = { ink:'#231f1b', cream:'#f8e8c7', pumpkin:'#dc783c', red:'#a63730', gold:'#efb95e', soil:'#aa6946', dark:'#673d32', sky:'#d59a75', silver:'#d9ddd3' };
export const lanes = [440, 535, 630];
export function poly(c, points, fill, stroke, width=3) {
  c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  c.fillStyle=fill;c.fill(); if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
export function ellipse(c,x,y,rx,ry,fill,rotation=0,stroke) {
  c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fillStyle=fill;c.fill();
  if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke();}
}
export function line(c,points,color=C.ink,width=3) {
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
}
export function text(c,value,x,y,size=20,color=C.cream,align='left',face='Georgia') {
  c.fillStyle=color;c.font=`bold ${size}px ${face}`;c.textAlign=align;c.fillText(value,x,y);
}
export function sign(c,x,y,scale=1) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  poly(c,[[-7,0],[7,0],[7,170],[-7,170]],C.dark);
  poly(c,[[-114,-82],[105,-82],[126,-42],[105,-2],[-114,-2]],C.cream,C.ink,4);
  text(c,'COUNTY LINE',0,-48,23,C.ink,'center');text(c,'LEAVING HACKLE FARM',0,-22,10,C.red,'center','Arial');
  c.restore();
}
export function background(c,distance=0,time=0) {
  const dusk=c.createLinearGradient(0,0,0,395);
  dusk.addColorStop(0,'#bd745d');dusk.addColorStop(1,'#efb77c');
  c.fillStyle=dusk;c.fillRect(0,0,W,H);
  ellipse(c,930,192,85,85,C.gold);
  poly(c,[[0,290],[150,255],[330,285],[510,240],[750,287],[970,245],[1200,276],[1200,390],[0,390]],'#aa6c50');
  poly(c,[[0,343],[190,310],[450,330],[670,296],[880,334],[1200,303],[1200,420],[0,420]],'#755244');
  const houseX=840-(distance*.13%1500);
  c.fillStyle=C.cream;c.fillRect(houseX,252,132,87);
  poly(c,[[houseX-15,255],[houseX+65,196],[houseX+148,255]],C.red);
  c.fillStyle=C.dark;c.fillRect(houseX+52,290,27,49);
  c.fillStyle=C.gold;c.fillRect(houseX+15,273,22,26);c.fillRect(houseX+96,273,22,26);
  c.fillStyle=C.dark;c.fillRect(houseX+113,209,13,34);
  for(let i=0;i<25;i++){
    const x=i*57-(distance*.25%57);
    line(c,[[x,377],[x+2,312]],'#93603f',3);
    poly(c,[[x,341],[x-16,323],[x-10,341],[x,353],[x+19,326],[x+13,346]],'#93603f');
    ellipse(c,x+2,315,3,10,C.gold);
  }
  for(let i=0;i<19;i++){
    const x=i*80-(distance*.45%80);
    line(c,[[x,320],[x,390]],C.dark,7);
    line(c,[[x,340],[x+80,340]],C.dark,5);line(c,[[x,364],[x+80,364]],C.dark,5);
  }
  c.fillStyle=C.soil;c.fillRect(0,395,W,365);
  poly(c,[[0,395],[1200,395],[1200,415],[0,421]],'#cc8d58');
  c.lineDashOffset=-distance*2.5;c.setLineDash([19,24]);line(c,[[0,477],[1200,477]],'#e0a370',2);line(c,[[0,573],[1200,573]],'#e0a370',2);c.setLineDash([]);c.lineDashOffset=0;
  for(let i=0;i<39;i++){
    const x=((i*193-distance*2.5)%1250+1250)%1250;
    const y=417+(i*47%280);line(c,[[x,y],[x+12,y-1]],'#8d543b',2);
  }
  poly(c,[[0,718],[1200,718],[1200,760],[0,760]],'#79503b');
  for(let i=0;i<18;i++){
    const x=i*85-(distance*.8%85),y=744;
    line(c,[[x,y],[x+3,y-73]],C.dark,3);
    poly(c,[[x+2,y-35],[x-21,y-62],[x-7,y-57]],C.dark);
    poly(c,[[x+2,y-45],[x+24,y-70],[x+10,y-62]],C.dark);
    ellipse(c,x+3,y-70,4,14,C.gold,-.2);
  }
  // The static flecks give the canvas a printed, roadside-poster texture.
  c.fillStyle='#231f1b0b';
  for(let i=0;i<360;i++)c.fillRect((i*137+17)%1200,(i*89+31)%760,2,2);
}
