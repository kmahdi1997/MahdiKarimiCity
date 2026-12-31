// The same tread centres drive the drawing and the traveller's footfall.
const smooth = v => (v = Math.min(1, Math.max(0, v)), v*v*(3-2*v));
export function tread(pad, i) {
  return {x:pad.x+36-i*5.7, y:pad.y+14-i*(14+22*pad.size)/4};
}
export function boardingPose(pad, progress) {
  const p = Math.max(0, Math.min(1, progress));
  const step = Math.min(4, p*6);
  const a = tread(pad, step);
  const arch = Math.sin(Math.PI*step)**2;
  const enter = smooth((p*6-4)/1.15);
  const settle = smooth((p*6-4.75)/1.25);
  return {
    x:a.x+(pad.x-a.x)*enter,
    y:a.y+(pad.y-a.y)*settle-2.2*arch-2*Math.sin(Math.PI*enter),
    size:0.93*0.79+(pad.size*0.89-0.93*0.79)*settle,
    stride:Math.PI*step, bend:.19*arch+.27*Math.sin(Math.PI*settle),
    rail:smooth((p-.84)/.16), behindRim:p>=.79
  };
}
export function drawSteps(g,pad) {
  g.save();
  g.lineCap='round';
  function line(a,b,color,width) {
    g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  for(let i=4;i>0;i--){
    const {x,y}=tread(pad,i);
    g.fillStyle='#593636';
    g.fillRect(x-4,y,9,pad.y+16-y);
    line({x:x-5,y:y+4},{x:x+6,y:y-1},'#8d5138',6);
    line({x:x-5,y:y+1},{x:x+6,y:y-4},'#eab472',5);
    line({x:x-4,y:y+3},{x:x+7,y:y-2},'#fbd897',1.2);
  }
  // Slim brass railing along the far edge leaves the climbing figure visible.
  let top;
  for(const i of [4,2,0]){
    const a=tread(pad,i);
    const b={x:a.x+6,y:a.y-14};
    line({x:b.x,y:a.y-1},b,'#754432',1.8);
    if(top)line(top,b,'#dca360',2);
    line(b,b,'#ffe5a0',3.3);
    top=b;
  }
  g.restore();
}
