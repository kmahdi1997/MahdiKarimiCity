import { lateral, slope } from "./traffic.js";
import { creek } from "./geography.js";

const ease = n => {
  n = Math.min(1, Math.max(0, n));
  return n*n*(3-2*n);
};

// Each bin has a clear place to stand to its left. Use the existing pedestrian
// pathfinder for the walk, including any crossings. Never send a walker over
// the bridge or across the avenue just to get rid of their cup.
export const bins = [
  [-666,53],[-1003,166],[-307,-116],[-130,-249],[209,-132],
  [-760,-202],[-408,-336],[-100,-531],[318,-411],[613,-548],
  [132,-654],[-120,105],[222,91],[564,4],[777,205],[-298,207],
  [-608,315],[-165,391],[74,402],[346,436],[655,537],[-627,619],
  [150,735],[985,-756],[1018,-300],[1022,103],[998,482],[-873,410],
].map(([x,y])=>({x,y}));

export function nearestBin(p) {
  let nearest=null, cost=Infinity;
  for (const b of bins) {
    if (lateral(p.x,p.y)*lateral(b.x,b.y)<0) continue;
    if ((p.x-creek(p.y))*(b.x-creek(b.y))<0) continue;
    const d = Math.hypot(p.x-b.x+13, (p.y-b.y)/slope);
    if(d<cost){nearest=b;cost=d;}
  }
  return nearest;
}

export const stroll = [
  [-875,116],[-844,115],[-807,96],[-779,82],[-756,82],[-736,76],
];

export function newDrink() {
  return {phase:"carry", sips:0, sip:0, tilt:0, reach:0, drop:0,
    timer:1.55, auto:true, bin:null, airborne:false};
}

// Time spent in a dialog, on the balloon or waiting for the game to
// resume doesn't count. Drinking takes longer if the visitor stands still.
export function stepDrink(c, dt, moving) {
  if (c.phase==="carry") {
    c.timer-=dt*(moving ? 1 : .72);
    if(c.timer<=0){c.phase="sip";c.timer=0;}
  } else if(c.phase==="sip") {
    const t=c.timer+=dt;
    c.sip=ease(t/.48)*(1-ease((t-1.08)/.55));
    c.tilt=ease((t-.36)/.39)*(1-ease((t-.91)/.31));
    if(t>=1.63) {
      c.sips++;
      c.phase=c.sips===3?"empty":"carry";
      c.timer=[0,1.94,2.52,.38][c.sips];
    }
  } else if(c.phase==="empty"){
    c.timer=Math.max(0,c.timer-dt);
  } else if(c.phase==="release"){
    c.timer+=dt;
    c.reach=ease((c.timer-.18)/.42)*(1-ease((c.timer-.72)/.55));
    c.airborne=c.timer>=.62;
    c.drop=Math.min(1,Math.max(0,(c.timer-.62)/.54));
    if(c.timer>=1.35)c.phase="done";
  }
}

export function paintBin(g) {
  g.save();
  const metal=g.createLinearGradient(-7,0,7,0);
  ['#192832','#44625d','#31504a','#192832'].forEach((c,i)=>metal.addColorStop(i/3,c));
  function oval(y,w,h,color) {
    g.beginPath();g.ellipse(0,y,w,h,0,0,Math.PI*2);g.fillStyle=color;g.fill();
  }
  oval(0,10,3,"#1c203440");
  oval(-1,6.6,2.5,"#192e33");
  g.fillStyle=metal;g.fillRect(-6.6,-14,13.2,13);
  for(let i=-5;i<6;i+=2.5){g.fillStyle="#101e2966";g.fillRect(i,-12,.75,10);}
  oval(-13,7.5,3.3,"#263538");
  oval(-14.6,7.6,3.4,"#bc9161");
  oval(-15.4,7.5,3.35,"#f5cb86");
  oval(-15.4,5.95,2.3,"#15232b");
  g.fillStyle="#ece7cf";g.fillRect(-2.2,-9.6,4.4,4.8);g.fillRect(-2.8,-11,5.6,.8);
  g.fillStyle="#314d4d";g.fillRect(-.9,-9,.6,3.2);g.fillRect(.55,-9,.6,3.2);
  g.restore();
}

// Shared by the hand, the drinking animation and the final short toss.
export function paintCup(g, x,y, angle, steam, time, capped=true) {
  g.save();
  g.translate(x,y);g.rotate(angle);
  g.lineWidth=.55;
  g.strokeStyle="#4a2d24";
  g.fillStyle="#fff0ca";
  g.beginPath();g.moveTo(-3.8,-4.4);g.lineTo(3.8,-4.4);
  g.lineTo(2.85,4.4);g.quadraticCurveTo(0,5.4,-2.85,4.4);g.closePath();
  g.fill();g.stroke();
  g.fillStyle="#176453";g.fillRect(-3.5,-2.45,7,5.1);
  g.fillStyle="#ffe6aa";g.beginPath();g.ellipse(0,-.17,1.1,1.55,.55,0,2*Math.PI);g.fill();
  if(capped){
  g.fillStyle="#18363b";g.beginPath();g.roundRect(-4.3,-5.7,8.6,1.9,.7);g.fill();
  g.fillStyle="#44786a";g.fillRect(-3.55,-6.14,7.1,.9);
  }
  if(steam>0){
    for(let i=0;i<2;i++){
      const p=(time*.74+.5*i)%1, a=1.2*Math.sin(6*p+i);
      g.beginPath();g.moveTo(a,-7-p*5);g.quadraticCurveTo(a+2,-9-p*5,a,-11-p*5);
      g.lineWidth=.94;g.strokeStyle="rgba(255,249,221,"+.8*(1-p)*steam+")";g.stroke();
    }
  }
  g.restore();
}

export function dropPoint(from, bin, p) {
  return {
    x:from.x+(bin.x-from.x)*p,
    y:from.y+(bin.y-10-from.y)*p-7.5*4*p*(1-p)
  };
}
export function paintDrop(g,c,time) {
  const b=c.bin, p=c.drop;
  const {x,y}=dropPoint(c.from,b,p);
  g.save();
  if(p>.45){
    g.beginPath();g.rect(b.x-22,b.y-80,44,66.4);g.clip();
  }
  g.translate(x,y);g.scale(.7347,.7347);
  paintCup(g,0,0,c.from.angle*(1-p)+.44*Math.sin(p*Math.PI),0,time);
  g.restore();
}
