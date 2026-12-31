import {paintService,paintBarista,brewPose} from "./counter.js";
import {pickupU, pickupSeconds, roadPoint, along, lateral, bayV, slope} from "./traffic.js";
const [x,y] = roadPoint(pickupU,-140);
export const kiosk = {x,y};
export const counter = {x:x+48, y:y-6};
const ease = n => (n=Math.max(0,Math.min(1,n)), n*n*(3-2*n));
export function paintDriveway(g, dark) {
  g.save();
  // Walkway, kerb, and the two tapered entrances to the pickup bay.
  const path = (v,from,to,shift, width, color) => {
    g.beginPath();
    for(let i=from;i<=to;i+=2)g.lineTo(i+v(i)+shift, slope*(v(i)-i+shift));
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  };
  const bend = d=>bayV(pickupU+d)+140;
  const pad = (u,v,w,h,c)=>{
    g.beginPath();
    for(const [a,b] of [[u,v],[u+w,v],[u+w,v+h],[u,v+h]])g.lineTo(a+b,(b-a)*slope);
    g.closePath();g.fillStyle=c;g.fill();
  };
  pad(-53,-45,106,82,dark>.5?'#827576':'#c3ab93');
  pad(-49,-41,98,74,dark>.5?'#ae9582':'#dfc8a9');
  for(let i=-48;i<48;i+=9)pad(i,-41,1,74,'#573e3626');
  // Feather the new lane across the baked roadway instead of drawing end caps.
  const blend=g.createLinearGradient(0,0,41,41/slope);
  const road=dark>.5?'#615a6b':'#878583';
  blend.addColorStop(0,road);
  blend.addColorStop(.51,road);
  blend.addColorStop(.6,road+'e0');
  blend.addColorStop(.72,road+'00');
  g.beginPath();
  for(let d=-152;d<=152;d+=2){
    const v=bend(d)-23;
    g.lineTo(d+v,(v-d)*slope);
  }
  g.lineTo(152+124,(124-152)*slope);
  g.lineTo(-152+124,(124+152)*slope);
  g.closePath();g.fillStyle=blend;g.fill();
  path(bend,-144,144,-23,2.2,'#dfd3bf');
  path(bend,-69,69,22,1.4,'#e5d8b8');
  for(const d of [-48,-29,-10,9,28,47])pad(d,79,10,1.7,'#f1e5d5aa');
  for(const d of [-79,68]){
    const v=bend(d);
    g.save();g.translate(d+v,(v-d)*slope);
    const a= Math.atan((bend(d+1)-bend(d-1))/2);
    g.scale(1,slope);g.rotate(a-Math.PI/4);
    g.fillStyle='#ffedbe';g.beginPath();
    for(const [x,y] of [[-13,-2],[1,-2],[1,-7],[12,0],[1,7],[1,2],[-13,2]])g.lineTo(x,y);
    g.fill();g.restore();
  }
  pad(29,32,2,41,'#ffe9b8');
  for(const d of [-42,42]){
    const x=d+30,y=(30-d)*slope;
    g.fillStyle='#433d40';g.fillRect(x-2,y-13,4,13);
    g.fillStyle='#ffbf5d';g.fillRect(x-2,y-10,4,4);
    g.fillStyle='#fff5cd';g.fillRect(x-2,y-14,4,4);
  }
  g.restore();
}

// The driver's short reach begins at the window, beside a separate
// collection shelf. The cafe staff stay behind the pedestrian counter.
export function driverCup(g,car) {
  if(!car.wait)return;
  const t=pickupSeconds-car.wait;
  const reach=ease((t-.52)/.94),take=ease((t-1.6)/1.15);
  const x=-16+12*take, y=-22-3.1*Math.sin(take*Math.PI)+8*take;
  const u=-4+reach*(x+6),v=-14+reach*(y+15);
  g.save();
  g.lineCap='round';
  g.globalAlpha=reach*(1-take);
  g.strokeStyle='#344255';g.lineWidth=3.7;
  g.beginPath();g.moveTo(-4,-14);g.quadraticCurveTo(u+1.6,-14,u,v);g.stroke();
  g.fillStyle='#ffba86';g.beginPath();g.arc(u,v,1.9,0,7);g.fill();
  g.globalAlpha=ease(t/.3)*(1-ease((take-.74)/.26));
  g.translate(x,y);
  g.scale(.74-take*.35,.74-take*.35);
  g.fillStyle='#fff3d4';g.fillRect(-3,-8,6,9);
  g.fillStyle='#126354';g.fillRect(-3,-6,6,4);g.fillRect(-4,-9,8,2);
  g.fillStyle='#fff';g.beginPath();g.arc(0,-4,1,0,7);g.fill();
  g.restore();
}

export function coffeeHit(x,y) {
  const dx = x-kiosk.x, dy = y-kiosk.y;
  return (Math.abs(dx)<46 && dy>-67 && dy<20-Math.abs(dx)*.3)
    || (Math.abs(dx)<22 && dy<=-67 && dy>-100);
}

export function blocksKiosk(x,y) {
  const u=along(x,y),v=lateral(x,y);
  return Math.abs(x-kiosk.x) + Math.abs(y-kiosk.y)/slope < 48 ||
    (Math.abs(u-pickupU)<135 && v>bayV(u)-21 && v<-53);
}

// Draw in the same projection as the town. The lamp, cup and awning face the pickup lane.
export function paintKiosk(g,time,night,hot,order) {
  const pine='#164a42', teal='#267364', deep='#102f32', cream='#fff1cc', wood='#ca7947';
  function poly(color,...points) {
    g.beginPath();
    for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
    g.closePath();g.fillStyle=color;g.fill();
  }
  function disk(x,y,w,h,c) {
    g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=c;g.fill();
  }
  function box(x,y,w,h,r,c) {
    g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();
  }
  g.save();
  disk(1,6,53,18,'#21193447');
  disk(0,4,43,15,'#20172661');
  poly(deep,-40,1,-7,18,40,-3,8,-18);
  poly(pine,-37,0,-37,-48,-6,-34,-6,15);
  poly(teal,-6,15,-6,-34,37,-54,37,-5);
  for(let i=0;i<7;i++) {
    const x=-35+i*4;
    box(x,-42+i*1.9,1,42,0,'#082c2959');
    box(-3+i*6,-5-i*2.7,1.3,17,0,'#133f3a99');
  }
  poly('#955531',-32,-12,-32,-36,-13,-27,-13,-3);
  poly('#ffca69',-30,-14,-30,-33,-15,-26,-15,-7);
  poly(wood,-23,-10,-23,-30,-21,-29,-21,-9);
  poly(wood,-31,-24,-14,-16,-14,-14,-31,-22);
  poly('#643d34',-5,-6,-5,-34,35,-52,35,-24);
  poly('#f79b42',-4,-9,-4,-34,34,-50,34,-26);
  poly('#ffcf7e',-4,-11,-4,-28,34,-45,34,-28);
  const barista=order||brewPose(0);
  paintBarista(g,barista,time);
  poly('#844a34',-9,-1,-9,-5,39,-22,39,-18);
  poly('#ffc88a',-9,-5,-5,-8,35,-22.5,39,-22);
  paintService(g,barista,time,!!order);
  poly(deep,-43,-48,-43,-54,-6,-38,43,-60,43,-54,-6,-32);
  poly(teal,-43,-54,6,-76,43,-60,-6,-37);
  poly(pine,-37,-54,6,-73,37,-60,-6,-41);
  poly('#ece6d0',-43,-54,7,-77,43,-60,35,-62,6,-73,-36,-52);
  for(let i=0;i<9;i++){
    const x=-7+i*5.2,y=-40-i*2.4;
    poly(i%2?cream:'#e65c32',x,y,x+5.4,y-2.5,x+12,y+4,x+6.6,y+6.5);
    poly(i%2?'#ffdb98':'#b84024',x+6.6,y+6.5,x+12,y+4,x+12,y+8,x+6.6,y+10.5);
    disk(x+9,y+8,1,1,'#ffffce');
  }
  // Lower ledge for drive-through orders.
  poly('#754733',27,3,36,7,44,3,44,6,36,10,27,6);
  poly('#eda55f',27,3,35,-1,44,3,36,7);
  for(const x of [-39,19]){
    box(x-4,-2,8,7,2,wood);
    disk(x,-6,6,8,pine);
    disk(x-1,-10,4,6,teal);
    disk(x-2,-14,3,1.5,cream);
  }

  // Lit enamel sign and rising steam.
  g.translate(0,-69-(hot?3:0));
  disk(0,1,17,17,deep);
  disk(0,0,16,16,hot || night > .5 ?'#ffbe53':cream);
  disk(0,0,14,14,pine);
  poly(cream,-7,-5,7,-5,5,10,-5,10);
  box(-8,-7,16,3,1,'#ff9348');
  box(-6,-9,12,2,1,'#ffba67');
  disk(0,2,3,3.8,'#a14729');
  for(let i=0;i<3;i++){
    const phase=(time*.57+i/3)%1;
    g.globalAlpha=(1-phase)*.95;
    const y=-17-phase*16, x=Math.sin(phase*6+i)*4;
    g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+6,y-3,x-5,y-6,x,y-9);
    g.strokeStyle='#fff9e6';g.lineWidth=1.8+phase;g.lineCap='round';g.stroke();
  }
  g.restore();
}

const digits = '6037701162870437';
export function coffeeDialog(dialog) {
  const copy=dialog.querySelector('.coffee-copy');
  const label=copy.querySelector('span');
  const number=dialog.querySelector('bdi');
  const feedback=dialog.querySelector('[role=status]');
  let session=0;
  dialog.querySelector('.coffee-close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
  dialog.addEventListener('close',()=>{
    session++;
    number.textContent=feedback.textContent='';
    label.textContent='کپی شماره کارت';
  });
  copy.onclick=async()=>{
    feedback.textContent='';
    const opened=session;
    try {
      await navigator.clipboard.writeText(digits);
    } catch {
      if(opened!==session)return;
      const range=document.createRange();
      number.textContent=digits;
      range.selectNodeContents(number);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      let done=false;
      try{done=document.execCommand('copy')}catch{}
      if(!done){
        feedback.textContent='شماره رو انتخاب کن و کپی بگیر.';
        return;
      }
      selection.removeAllRanges();
      number.textContent=digits.match(/.{4}/g).join(' ');
      copy.focus();
    }
    if(opened===session) label.textContent='شماره کارت کپی شد';
  };
  const invitation=dialog.querySelector('.coffee-invite');
  const details=dialog.querySelector('.coffee-details');
  const leave=dialog.querySelector('.coffee-back');
  leave.onclick=()=>dialog.close();
  invitation.onclick=()=>{
    invitation.hidden=true;
    details.hidden=false;
    number.textContent=digits.match(/.{4}/g).join(' ');
    copy.focus();
  };
  return ()=>{
    details.hidden=true;
    invitation.hidden=false;
    number.textContent='';
    dialog.show();
  };
}
