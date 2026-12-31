import { paintCup } from "./takeaway.js";
// One outfit for the town, the guide portrait and the balloon tour.
export const outfit = {
  shell: "#ff672d",
  sun: "#ffae5d",
  seam: "#ba3924",
  shade: "#8b2f29",
  knit: "#fff1cf",
  rib: "#dba97b",
  glove: "#22263b",
  cuff: "#383d59",
  detail: "#f6c875",
  pack: "#243852",
  hair: "#31202b",
  skin: "#f6b483",
};
const { sin, cos, abs, PI } = Math;
const {
  shell,
  sun,
  seam,
  shade,
  knit,
  rib,
  glove,
  cuff,
  detail,
  pack,
  hair,
  skin,
} = outfit;
function fill(g, x, y, w, h, r, c) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = c;
  g.fill();
}
function oval(g, x, y, w, h, c) {
  g.beginPath();
  g.ellipse(x, y, w, h, 0, 0, 2 * PI);
  g.fillStyle = c;
  g.fill();
}
function line(g, x, y, X, Y, w, color) {
  g.strokeStyle = color;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(X, Y);
  g.stroke();
}
function ramp(g, a, b, ...colors) {
  const grad = g.createLinearGradient(a, 0, b, 0);
  colors.forEach((v, i) => grad.addColorStop(i / (colors.length - 1), v));
  return grad;
}

// Local body axes rotate with the heading. Depth is foreshortened to match the town.
export function travelerPose(model, step = 0, bend = 0) {
  const s = model.side ?? 0,
    c = model.forward ?? 1,
    sit = model.sit || 0;
  const gait=(model.gait??(step?1:0))*(1-sit);
  const run=(model.run||0)*gait;
  const swing=sin(step)*gait;
  // Transfer weight forward while the supporting foot stays planted.
  const load=(model.launch||0)*(1-sit);
  const lean=run*2.35 + 2.7*load;
  const hip=-15.3 + .82*gait - (1+1.9*run)*cos(step)**2*gait + sit*4.15 + 5*bend + 2.1*load;
  const project = (right, ahead, height) => [
    right * c + ahead * s,
    height + 0.39 * (ahead * c - right * s),
  ];
  function limb(d) {
    // During stance the foot moves back at the ground speed. During
    // swing it clears the surface and passes under the flexed knee.
    const stride=d*swing;
    const phase=Math.atan2(d*sin(step),-d*cos(step))/PI;
    const stance=model.stepLength>=16 ? .475-.185*run : .54-.205*run;
    const swingPhase=(1-abs(phase))/(1-stance);
    const lift=swingPhase<1?Math.cos(swingPhase*PI/2)**2*gait:0;
    const reach=stance*(model.stepLength ?? (9.6+7.6*run))/(.93*.79);
    const travel=gait*reach*(abs(phase)<=stance ? phase/stance :
      Math.sign(phase)*sin(swingPhase*PI/2));
    const ankle=project(d*3,travel-3.1*run*lift+sit*15.3,
      -1.9-(2.85+4.4*run)*lift-bend*(3+d*1.6));
    const knee=project(d*3,travel*.49+lift*(3.25+3.3*run)+sit*11.1+3.1*bend+2.6*load,
      -8.25-1.6*lift-2.45*run*lift-sit*2.7-bend*d+.8*load);
    const shoulder=project(d*5.45,lean-.78*stride,hip-10.4);
    const elbow=project(d*(7.1+bend*3),lean-1.1-(2.7+2.35*run)*stride+2*sit,
      hip-4.9-bend*4-.88*run);
    const palm=project(d*(7.85-4.1*sit+3*bend),lean+1.85+2.5*run-(5.8+1.7*run)*stride+sit*6.8,
      hip-.45-abs(stride)*1.6-sit*2.6-bend*8-run*(5.2-2.5*stride)-load*(2.2-1.4*stride));
    if(model.receiving && d===-1 && !model.drink){
      const blend=model.receiving;
      const wrist=project(-7.5,9.6,hip-9.7);
      const joint=project(-7.3,4,hip-6.8);
      wrist[0]-=1.7*c+1.35*s;
      wrist[1]+=1;
      for(let j=0;j<2;j++){
        palm[j]+=(wrist[j]-palm[j])*blend;
        elbow[j]+=(joint[j]-elbow[j])*blend;
      }
    }
    // Keep the cup in one anatomical hand, independent of the screen side.
    // The wrist stabilizes as the elbow folds. The lid pivots at the lips.
    let cup = null;
    const drink = !model.rail && d===-1 && model.drink;
    if (drink) {
      const {sip,tilt,reach}=drink;
      const bob = .55*stride*(1-sip)*(1-reach);
      const bendArm=project(-7.3 + .7*sip, .9+5.25*sip+3.1*reach-bob, hip-4.9-4.2*sip-1.9*reach);
      const hand=project(-7.5+3.8*sip, 6.3+2*sip+3.3*reach-bob, hip-7.5-2.2*reach+bob);
      const angle=-(.22*sip+.53*tilt)*s;
      const lipX=5.43*s-1.14*s*sit,lipY=hip-16.05;
      const x=hand[0]+(lipX-5.8*sin(angle)-hand[0])*sip;
      const y=hand[1]+(lipY+5.8*cos(angle)-hand[1])*sip;
      elbow.splice(0,2,...bendArm);
      palm.splice(0,2,x-1.7*c-1.35*s,y+1);
      if(!drink.airborne)cup={x,y,angle,steam:(1-sip)*(3-drink.sips)/3};
    }
    if (model.rail) {
      const hold = model.rail;
      palm[0] += (d * 7.85 - palm[0]) * hold;
      palm[1] += (-22.47 - palm[1]) * hold;
      elbow[0] += (d * 8.95 - elbow[0]) * hold;
      elbow[1] += (-19.1 - elbow[1]) * hold;
    }
    return {
      d,
      ankle,
      knee,
      thigh: project(d * 2.65, 0, hip),
      shoulder,
      elbow,
      palm,
      cup,
    };
  }
  const near = s >= 0 ? -1 : 1;
  return { s, c, hip, sit, lean, near: limb(near), far: limb(-near) };
}
function boots(g, l, s, c) {
  const [x, y] = l.ankle;
  line(g, ...l.thigh, ...l.knee, 5.25, "#25293f");
  line(g, ...l.knee, x, y, 4.7, "#31344c");
  line(g, x, y - 2.1, x, y - 1.5, 4.6, "#191d32");
  const toe = x + s * 3.1 + c * l.d * 0.52,
    ty = y + 0.98 * c;
  line(g, x, y + 0.55, toe, ty + 0.55, 3.8, glove);
  line(g, x, y + 0.06, toe, ty + 0.06, 3.45, knit);
  line(g, x, y - 0.7, x + s * 1.6, y - 0.7 + 0.35 * c, 2.7, "#754130");
  if (c > -0.12)
    line(
      g,
      x - 0.8 * c,
      y - 0.4,
      x + s * 1.6 + 0.8 * c,
      y - 0.4 + 0.36 * c,
      0.65,
      "#f9d487",
    );
  else line(g, x + c, y + 0.87, x - c, y + 0.87, 0.73, knit);
}
function arm(g, l, wave, time, far) {
  let { shoulder: a, elbow: b, palm: h } = l;
  if (wave && l.d === 1) {
    const outward = a[0] < 0 ? -1 : 1;
    b = [a[0] + outward * 5.1, a[1] + 0.3];
    h = [b[0] + outward * (1.6 + sin(time * 10) * 1.8), b[1] - 6];
  }
  const [x, y] = a,
    [X, Y] = b;
  const u = h[0] - X,
    v = h[1] - Y;
  line(g, x, y, X, Y, 5.25, shade);
  line(g, x - 0.23, y - 0.23, X - 0.23, Y - 0.23, 4.9, far ? "#dc4725" : shell);
  line(g, x - 0.96, y - 0.5, X - 0.96, Y - 1, 1.15, far ? shell : sun);
  line(g, X, Y, X + u * 0.71, Y + v * 0.71, 4.7, seam);
  line(
    g,
    X - 0.25,
    Y - 0.28,
    X + u * 0.7 - 0.25,
    Y + v * 0.7 - 0.28,
    4.28,
    far ? "#e65327" : "#ff7937",
  );
  g.save();
  g.translate(...h);
  g.rotate(-Math.atan2(u, v));
  fill(g, -2.16, -3.1, 4.32, 2.4, 0.74, cuff);
  fill(g, -2.13, -2.76, 4.26, 0.78, 0.28, knit);
  fill(g, -2.05, -1.72, 4.1, 4.1, 1.82, glove);
  oval(g, 1.56, -0.15, 1, 1.35, glove);
  line(g, -0.97, -0.76, -0.88, 0.75, 0.73, "#59607b");
  g.restore();
}
function packBody(g, s, c) {
  const x = -s * 6.1,
    w = 4.8 + 6.85 * abs(c);
  fill(g, x - w / 2, -12, w, 13.2, 2.4, glove);
  fill(g, x - w / 2 + 0.63, -11.6, w - 1.25, 11.9, 1.95, pack);
  if (c < 0) {
    const width = Math.max(0.6, w * -c - 0.85);
    const mid = x - 1.35 * s;
    fill(
      g,
      mid - width / 2,
      -11.1,
      width,
      5.6,
      Math.min(width * 0.4, 1.6),
      "#415979",
    );
    fill(
      g,
      mid - width * 0.46,
      -4.88,
      width * 0.92,
      3.96,
      Math.min(width * 0.4, 1.1),
      "#344964",
    );
    line(
      g,
      mid - width * 0.32,
      -3.9,
      mid + width * 0.32,
      -3.9,
      0.55,
      "#9ea3aa",
    );
    fill(g, mid - 0.88, -7.2, 1.76, 2.8, 0.4, "#b96838");
    fill(g, mid - 0.8, -6.9, 1.6, 1.06, 0.25, detail);
  }
}
function jacket(g, s, c) {
  const w = 6.9 - 0.94 * abs(s);
  const orange = ramp(g, -w, w, "#e74a25", "#ff7930", shell, "#d44024");
  fill(g, -w + 0.25, -12.7, w * 2 - 0.5, 14.4, 3.3, shade);
  for (let j = 0; j < 3; j++) {
    const y = -13.6 + 4.5 * j;
    fill(g, -w, y, 2 * w, 5.5, 2.4, orange);
    line(g, -w + 2.25, y + 0.58, w - 2.25, y + 0.58, 0.55, "#ffc971a3");
    line(g, -w + 1.6, y + 5, w - 1.65, y + 5, 0.67, "#75201c4d");
  }
  if (c > 0) {
    const x = 5.45 * s;
    line(g, x, -12.3, x, 0.25, 1.25, shade);
    line(g, x - 0.15, -11.8, x - 0.15, 0, 0.47, detail);
    for (const d of [-1, 1]) {
      const px = 4.52 * d * c + 2.8 * s;
      line(g, px, -12.55, px * 0.86, -5.4, 1.8, pack);
      line(g, px * 0.89, -7.7, px * 0.86, -6.7, 1.45, "#818fa2");
      line(g, px * 0.8, -3.85, px * 0.8 + 0.88 * d, -1.26, 0.77, shade);
    }
  }
  fill(g, -7.2, -14.5, 14.4, 4.6, 2.22, shade);
  fill(g, -6.85, -15.08, 13.7, 4.25, 1.95, glove);
  line(g, -4.86, -11.53, 4.6, -11.53, 0.81, cuff);
}
function face(g, s, c, time) {
  const f = Math.max(0, Math.min(1, (c + 0.62) / 1.62));
  const half = 5.36 * Math.sqrt(f),
    mid = s * (5.72 - half);
  oval(g, 0, -0.8, 6.12, 6.8, hair);
  if (f > 0.001) {
    oval(g, mid, 0.13, half, 6.08, skin);
    const chin = mid + 0.29 * s;
    oval(g, chin, 3.1, half * 0.91, 3.15, hair);
    oval(g, chin, 0.57, half * 0.85, 3.48, skin);
    const blink = time % 5.3 > 5.16;
    for (const d of [-1, 1]) {
      const visible = c * cos(0.45) - d * s * sin(0.45);
      if (visible < 0.03) continue;
      const x = 2.36 * d * c + 5.12 * s;
      const u = Math.min(1, visible * 3.4);
      oval(g, x, 0.24, 0.68 * u, blink ? 0.16 : 0.93, "#271d2a");
      line(
        g,
        x - 0.93 * u,
        -1.34 + 0.16 * d,
        x + 0.91 * u,
        -1.34 - 0.16 * d,
        0.63,
        hair,
      );
      oval(g, x + 0.35 * d, 1.68, 0.97 * u, 0.55, "#ea8a68");
    }
    if (c > -0.13) {
      oval(g, 5.84 * s, 1.27, 0.68 + 0.34 * abs(s), 0.7, "#da7956");
      const lip = 5 * s;
      line(g, lip - c, 3.42, lip, 3.65, 0.43, "#803d39");
      line(g, lip, 3.65, lip + c, 3.35, 0.43, "#803d39");
    }
  }
  for (const d of [-1, 1]) {
    const x = d * 5.58 * c;
    if (d * s > 0.17) continue;
    oval(g, x, 0.37, 1.08, 1.46, "#dc825f");
    oval(g, x, 0.1, 0.79, 1.03, skin);
  }
  // The folded band follows the skull. The side tab disappears on the far side.
  oval(
    g,
    -0.48 * s,
    -6.27,
    6.63,
    3.98,
    ramp(g, -7, 7, "#e3bd89", "#fff7dc", "#f6d69d"),
  );
  for (let i = -2; i <= 2; i++) {
    const x = i * 2.1 - 0.48 * s;
    line(g, x, -6.5, x * 0.76, -8.5 + 0.24 * i * i, 0.41, "#bc854c64");
  }
  fill(g, -7.2, -6.78, 14.4, 4.12, 1.65, "#b8774b");
  fill(
    g,
    -7.21,
    -7.12,
    14.42,
    3.94,
    1.54,
    ramp(g, -7, 7, rib, "#fff9e2", knit, "#e7b77d"),
  );
  for (let i = -5; i <= 5; i++)
    line(g, i * 1.16, -6.43, i * 1.16, -3.85, 0.35, "#c28d5654");
  const tabX = 4.47 * c + 4.66 * s;
  if (4.66 * c - 4.47 * s > 0.08) {
    fill(g, tabX - 1.02, -6.53, 2.05, 3.82, 0.38, seam);
    line(g, tabX - 0.4, -5.46, tabX + 0.36, -5.46, 0.51, knit);
  }
}
export function paintTraveler(g, m, step = 0, time = 0, bend = 0) {
  const { s, c, hip, sit, lean, near, far } = travelerPose(m, step, bend);
  g.save();
  g.lineCap = "round";
  g.lineJoin = "round";
  boots(g, far, s, c);
  boots(g, near, s, c);
  const upper = () => {
    g.save();
    g.translate(-1.22 * s * sit, hip + sin(time * 2.2) * 0.21);
    g.rotate(.082*lean*s);
    if (c >= 0) packBody(g, s, c);
    jacket(g, s, c);
    if (c < 0) packBody(g, s, c);
    g.restore();
  };
  function drawDrink(l) {
    if(!l.cup)return;
    const {x,y,angle,steam}=l.cup;
    paintCup(g,x,y,angle,steam,time);
    const [u,v]=l.palm;
    oval(g,u,v,1.93,1.56,glove);
    line(g,u-1.12,v-.5,u+.6,v-.25,.65,"#656885");
  }
  if (c < 0.8) {
    arm(g, far, m.wave, time, true);
    if(c<-.35)drawDrink(far);
  }
  upper();
  if (c >= 0.8) arm(g, far, m.wave, time, false);
  arm(g, near, m.wave, time, false);
  if(c<-.35)drawDrink(near);
  g.save();
  g.translate(-1.14*s*sit + (.43+lean*1.22)*s,hip-19.43+sin(time*2.2)*.21);
  g.rotate(-.11*s*(m.drink?.tilt || 0));
  face(g,s,c,time);
  g.restore();
  if(c>=-.35)drawDrink(near.cup ? near : far);
  g.restore();
}

// The wrist extends to the bottom of the viewport. The fingers curl over the
// handle or the basket rim, while the thumb stays on the inside of the grip.
export function paintGlove(g, x, y, scale, angle, hand, grip, length) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(hand * scale, scale);
  const shape = (d, c) => {
    g.fillStyle = c;
    g.fill(new Path2D(d));
  };
  const cloth = ramp(g, -0.14, 0.14, sun, "#ff8443", shell, "#e74a25", shade);
  const end = Math.max(0.56, length / scale + 0.32);
  // The sleeve widens towards the lens. One highlight follows its outer seam.
  shape(
    "M-.084 .162 Q-.139 .182 -.124 .278 Q-.155 .326 -.148 .41 L-.245 " +
      end +
      " L.32 " +
      end +
      " L.154 .426 Q.159 .33 .13 .285 Q.142 .177 .084 .162Z",
    cloth,
  );
  shape("M-.123 .268 Q-.054 .303 .13 .271 Q.06 .329 -.123 .268Z", seam);
  shape("M-.146 .412 Q-.04 .452 .15 .4 Q.065 .47 -.146 .412Z", "#9e322957");
  shape("M-.11 .264 Q-.117 .198 -.066 .195 L-.091 .27Z", "#ffe39c8c");
  shape("M-.139 .393 Q-.145 .313 -.105 .306 L-.116 .4Z", "#ffc278b0");
  fill(g, -0.096, 0.111, 0.192, 0.105, 0.023, cuff);
  for (let i = -5; i <= 5; i++)
    line(g, i * 0.016, 0.15, i * 0.016, 0.202, 0.005, "#1b243d91");
  fill(g, -0.097, 0.175, 0.194, 0.019, 0.006, knit);
  const wool = ramp(g, -0.1, 0.09, "#4f5876", cuff, glove, "#14192b");
  // Palm and four individual knuckles.
  shape(
    "M-.08 .008 Q-.098 .084 -.073 .126 Q0 .157 .078 .125 Q.105 .054 .073 -.01Z",
    wool,
  );
  for (let i = 3; i >= 0; i--) {
    const px = (i - 1.45) * 0.042;
    const tip = [-0.055, -0.065, -0.053, -0.028][i] + grip * 0.022;
    const width = 0.05 - i * 0.002;
    fill(g, px - width * 0.5 - 0.004, tip, width, 0.109, 0.024, glove);
    fill(
      g,
      px - width * 0.5 - 0.003,
      tip + 0.001,
      width,
      0.09,
      0.023,
      ramp(g, px - width * 0.49, px + width * 0.5, "#5a637e", cuff, glove),
    );
    line(
      g,
      px - 0.013,
      tip + 0.017,
      px - 0.011,
      tip + 0.012,
      0.004,
      "#d1a88896",
    );
  }
  shape(
    "M-.072 .043 Q-.028 .022 .088 .044 L.078 .109 Q.025 .13 -.064 .115Z",
    wool,
  );
  g.save();
  g.translate(-0.056, 0.087);
  g.rotate(-0.97 + grip * 0.48);
  fill(
    g,
    -0.033,
    -0.105,
    0.065,
    0.132,
    0.032,
    ramp(g, -0.032, 0.033, "#585d76", cuff, glove),
  );
  g.restore();
  line(g, -0.033, 0.099, 0.039, 0.099, 0.003, "#67748a");
  fill(g, -0.017, 0.082, 0.037, 0.023, 0.005, seam);
  line(g, -0.008, 0.093, 0.01, 0.093, 0.004, knit);
  g.restore();
}
