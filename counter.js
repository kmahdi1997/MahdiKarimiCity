import {paintCup} from "./takeaway.js";

const ease = t => (t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
const mix = (a,b,q) => a+(b-a)*q;
export const duration = 4.65;
export const pickup = 3.64;

// Start and finish with zero velocity and acceleration.
export function coffeeZoom(t){
  const smoother = u => (u=Math.max(0,Math.min(1,u)),u**3*(10+u*(6*u-15)));
  return smoother(t/1.16)*(1-smoother((t-pickup)/1.01));
}

// A two-link elbow folds to the outside of the torso. Target placement
// keeps the wrist within reach, even while the barista sidesteps.
function arm(x,y,tx,ty,side){
  const dx=tx-x,dy=ty-y;
  const length=Math.hypot(dx,dy);
  // Keep the elbow below the shoulder as the hand passes in front
  // of it. Orthographic foreshortening avoids an elbow flip at dx=0.
  const fold=Math.sqrt(Math.max(0,5.75**2-length**2/4));
  const ux=side*Math.min(.92,Math.max(.09,dy/7));
  return {x,y,u:(x+tx)/2+ux*fold,v:(y+ty)/2+Math.sqrt(1-ux*ux)*fold*.88,tx,ty};
}

export function brewPose(t, hand={x:41,y:-26}){
  const pour=ease((t-.39)/.33)*(1-ease((t-1.42)/.26));
  const lift=ease((t-1.7)/.74);
  const lid=ease((t-2.44)/.31);
  const extend=ease((t-2.78)/.8);
  const take=ease((t-3.42)/.19);
  const release=ease((t-pickup)/.31);
  const back=ease((t-3.93)/.72);
  const x=mix(6.6+13.9*lift,hand.x,extend);
  const y=mix(-13.1-4.9*lift-1.4*Math.sin(Math.PI*lift),hand.y,extend)-1.2*Math.sin(Math.PI*extend);
  const cx=16.4+4.4*lift+9.4*extend-13.8*back;
  const cy=-20.8-(cx-16.4)*.35-.57*Math.sin(Math.PI*(lift+extend+back));
  const hold=ease((t-1.41)/.28)*(1-ease((t-2.75)/.36));
  const cap=ease((t-2.24)/.28)*(1-ease((t-2.77)/.22));
  const grip=ease((t-2.71)/.27)*(1-release);
  const left=arm(cx-3.5,cy,mix(cx-4,x+2.75-5.3*lift,hold),mix(cy+6,y+.25,hold),1);
  const right=arm(cx+3.5,cy,
    mix(cx+4.5-4.7*cap,x-2.75,grip),
    mix(cy+6.6-(9.2-2.5*lid)*cap,y+.65,grip)-2.5*Math.sin(Math.PI*grip),1);
  return {pour,lift,lid,extend,take,release,cx,cy,x,y,left,right,
    look:-1+lift+extend,served:t>=pickup};
}

function brush(g) {
  return {
    disc(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()},
    box(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},
    line(x,y,u,v,r,c){g.strokeStyle=c;g.lineWidth=r;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
  };
}
const skin='#ffc18c',hair='#452734',apron='#126054',shirt='#fff1d2';
export function paintBarista(g,p,t){
  const {disc,box,line}=brush(g);
  g.save();
  g.translate(p.cx,p.cy);
  box(-5,-1,10,12,3,shirt);
  box(-4,1,8,9,1.4,apron);
  for(const d of [-1,1])line(d*3.6,-1,d*2,3,1.3,apron);
  disc(.35,4,1.25,1.25,'#ffc460');
  g.translate(.8*p.look,Math.sin(t*2)*.14);
  g.rotate(.065*p.look);
  disc(0,-5,5.55,5.9,hair);
  for(const d of [-1,1])disc(d*4.85,-3.8,1.2,1.48,'#e89266');
  disc(.48*p.look,-4.55,4.76,5.08,skin);
  for(const d of [-1,1]){
    const x=d*1.94+.9*p.look;
    disc(x,-4.85,.56,t%3.8<.12?.12:.87,hair);
    line(x-.68,-6.41,x+.62,-6.48,.5,hair);
    disc(x*1.34,-3.24,.91,.51,'#f49b72');
  }
  disc(p.look*.95,-3.82,.64,.56,'#da784a');
  line(-1.3+.7*p.look,-2.14,.65*p.look,-1.7,.58,hair);
  line(.65*p.look,-1.7,1.3+.7*p.look,-2.22,.58,hair);
  box(-5.3,-12.15,10.6,4.7,2.4,'#af3931');
  box(-5.8+p.look,-9.25,11.6,1.88,.9,'#ff7643');
  disc(.9*p.look,-10.65,1,1,'#ffdd8f');
  g.restore();
}

export function paintService(g,p,time,active){
  const {line,disc,box}=brush(g);
  // All props sit on the left. The nozzle is above the cup and the
  // handle faces away from the pickup side.
  box(-4,-25.5,12,18,1.8,'#492d35');
  box(-3,-24.3,10,5.3,.8,'#dcac76');
  disc(-.7,-21.6,1.4,1.4,shirt);
  line(-.7,-21.6,0,-22.3,.45,hair);
  disc(3,-21.5,.75,.75,p.pour?'#97fcd7':'#ffc361');
  box(4.6,-20,4,1.7,.55,'#252531');
  box(-4.6,-9.5,14.4,1.55,.6,'#a47151');
  if(p.pour)line(6.6,-18.5,6.6,-18.5+2.6*p.pour,1.05,'#833c18');
  for(const a of [p.left,p.right]){
    line(a.x,a.y,a.u,a.v,3.8,shirt);
    line(a.u,a.v,a.tx,a.ty,2.78,'#ed9967');
    line(a.u,a.v,mix(a.u,a.tx,.24),mix(a.v,a.ty,.24),3.7,'#f6dab7');
    disc(a.tx,a.ty,1.65,1.6,skin);
  }
  if(!active||p.served)return;
  g.save();g.translate(p.x,p.y);g.scale(.7347,.7347);
  paintCup(g,0,0,0,p.lift,time,p.lid===1);
  if(p.lid<1){
    line(-3.5,-4.35,3.5,-4.35,1.5,shirt);
    line(-2.8,-4.35,2.8,-4.35,.8,'#733825');
    if(p.lift===1){
      const u=(p.right.tx-p.x)/.7347,v=(p.right.ty-p.y+1.15)/.7347;
      line(u-3.5,v,u+3.5,v,1.9,'#173c39');
    }
  }
  g.restore();
}
