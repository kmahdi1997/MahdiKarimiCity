import {bins,nearestBin,stroll as coffeeWalk,newDrink,stepDrink,paintBin,paintDrop} from "./takeaway.js";
import {brewPose,coffeeZoom,pickup,duration as brewDuration} from "./counter.js";
import { kiosk, counter, driverCup, paintDriveway, coffeeHit, blocksKiosk, paintKiosk, coffeeDialog } from "./coffee.js";
const coffee = document.getElementById("coffee");
const openCoffee = coffeeDialog(coffee);
let coffeeHover = false;
import { wardrobe, residentPainter } from "./residents.js";
import { paintTraveler, travelerPose, outfit } from "./traveler.js";
import {
  itinerary,
  flightFrame,
  smooth,
  exitPose,
  paintBalloon,
} from "./balloon.js";
import { drawSteps, tread, boardingPose } from "./boarding.js";
import { mapGestures, zoomLimit } from "./gestures.js";
import {
  createTraffic,
  drivewayPose,
  doors,
  busStop,
  stepPoint,
  passengerPoses,
  crossings,
  roadPoint,
  roadY,
  slope,
  along,
  lateral,
  curb,
} from "./traffic.js";
const traffic = createTraffic();
const root = document.getElementById("mahdi-town"),
  $ = (s) => root.querySelector(s),
  all = (s) => [...root.querySelectorAll(s)],
  world = $("#mt-world"),
  ctx = world.getContext("2d", { alpha: false }),
  panel = $(".mt-project"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sites = [
  [
    "Poolex",
    -1,
    0,
    192,
    "#e55f36",
    "Personal finance",
    "I interviewed users about managing their money, prototyped a budgeting app and tested the flows in Maze.",
    "https://www.behance.net/gallery/194665727/Poolex-Personal-Financial-Management",
  ],
  [
    "Kodam Broker",
    0,
    -1,
    265,
    "#3879ce",
    "Product design · In progress",
    "That’s me outside, sketching the next floor. I’m designing comparison tools and building the design system behind them. BackTest is part of this product.",
    "https://kodambroker.com/best-brokers-bonus/",
  ],
  ["Contact Mahdi", -1, -1, -64, "#ec4b8d", "Get in touch", ""],
  [
    "Balloon tour",
    0,
    1,
    243,
    "#f05938",
    "Four stops",
    "Tour my work by balloon.",
  ],
  [
    "AI campus",
    1,
    0,
    -89,
    "#9364d2",
    "Two studios",
    "The mint building houses my custom AI skills. The violet studio is for motion design. Both collections are coming soon.",
  ],
  [
    "LuxTrip",
    1,
    -1,
    181,
    "#2586aa",
    "Travel · Search and services",
    "I put search first and reorganized the service and embassy pages around the information travelers need.",
    "https://luxtrip.net/",
  ],
  [
    "Chocologo",
    -1,
    1,
    195,
    "#b24a3d",
    "E-commerce redesign",
    "I worked on the redesign of Chocologo’s online shopping experience.",
    "https://chocologo.ir/",
  ],
  [
    "Kahroba",
    -1,
    -2,
    184,
    "#eb7939",
    "Industrial materials · Information design",
    "I organized technical content so readers could find their way through the company’s products.",
    "https://kahrobaco.com/",
  ],
  [
    "Mobasher",
    -2,
    -1,
    184,
    "#147e68",
    "Business consulting · Navigation",
    "I worked on simplifying navigation and making the paths between pages clearer.",
    "https://mymobasher.com/",
  ],
  [
    "Risloo",
    2,
    2,
    144,
    "#7846bd",
    "Mental health · Design internship",
    "I used heuristic evaluations to identify usability issues during my design internship.",
    "https://risloo.ir/",
  ],
];
const subpages = {
  backtest: [
    "BackTest",
    "Kodam Broker · Trading tools",
    "Traders missed the replay option in a three-dot menu. I brought it onto the card and used green to distinguish finished tests from sessions in progress.",
  ],
  skills: [
    "Skills",
    "AI campus · Coming soon",
    "A home for the custom AI skills I build for my design workflow.",
  ],
  motion: [
    "Motion",
    "AI campus · Coming soon",
    "A studio for motion design, interaction studies and animation reels.",
  ],
};
import {
  layout,
  creek,
  lane,
  walks,
  links,
  fair,
  camp,
  homes,
  archX,
  lookouts,
  lookoutPos,
  nearWater,
  seatX,
  seatY,
  rink,
} from "./geography.js";
import { scene } from "./map/scene.js";
import { postOffice } from "./post-office.js";
let C,
  seed = 1;
const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  choose = (a) => a[Math.floor(rand() * a.length)],
  round = Math.round,
  pi = Math.PI,
  cos = Math.cos,
  sin = Math.sin,
  clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
  k = slope,
  D = 340;
const sheet = (w, h) => {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  return a;
};
function r(x, y, w, h, c) {
  C.fillStyle = c;
  C.fillRect(x, y, w, h);
}
function poly(a, c) {
  C.beginPath();
  for (let i = 0; i < a.length; i += 2) C.lineTo(a[i], a[i + 1]);
  C.closePath();
  C.fillStyle = c;
  C.fill();
}
function line(x, y, X, Y, c, w = 1) {
  C.beginPath();
  C.lineCap = "round";
  C.strokeStyle = c;
  C.lineWidth = w;
  C.moveTo(x, y);
  C.lineTo(X, Y);
  C.stroke();
}
function oval(x, y, a, b, c) {
  C.beginPath();
  C.ellipse(x, y, a, b, 0, 0, pi * 2);
  C.fillStyle = c;
  C.fill();
}
function place(x, y, f) {
  C.save();
  C.translate(x, y);
  f();
  C.restore();
}
const X = (a, b) => a - b,
  Y = (a, b) => k * (a + b);
function tile(a, b, w, d, c, z = 0) {
  let x = X(a, b),
    y = Y(a, b) - z;
  poly(
    [x, y, x + w, y + k * w, x + w - d, y + k * (w + d), x - d, y + k * d],
    c,
  );
}
function box(a, b, w, d, z, h, l, s, t) {
  let x = a - b,
    y = Y(a, b) - z,
    Z = y - h,
    m = x + w - d,
    n = y + k * (w + d);

  poly([x - d, y + k * d, m, n, m, n - h, x - d, Z + k * d], l);

  poly([m, n, x + w, y + k * w, x + w, Z + k * w, m, n - h], s);

  tile(a, b, w, d, t, z + h);
}
function cube(W, B, z, h, l, s, t) {
  box(-W, -B, W * 2, B * 2, z, h, l, s, t);
}
function wall(side, W, B, z, f) {
  C.save();
  C.translate(W - B, k * (W + B) - z);
  C.transform(1, side ? -k : k, 0, 1, 0, 0);
  if (!side) C.translate(-2 * W, 0);
  f(side ? 2 * B : 2 * W);
  C.restore();
}
function both(w, b, z, f) {
  wall(0, w, b, z, (n) => f(n, 0));
  wall(1, w, b, z, (n) => f(n, 1));
}
function label(t, x, y, size, c) {
  C.font = "bold " + size + "px Arial";
  C.fillStyle = c;
  C.textAlign = "center";
  C.fillText(t, x, y);
}
const ink = "#31323c",
  sand = "#fbe0ad",
  clay = "#a76848",
  white = "#fff4d0",
  glass = "#274450",
  deep = "#233644",
  shadow = "#33274645",
  lit = "#ffcd75";
// Geometry and both light treatments are baked by tools/bake.mjs.
// Only the current light treatment is decoded. The other one is fetched on demand.
const constrained =
  navigator.hardwareConcurrency <= 4 ||
  navigator.deviceMemory <= 4 ||
  navigator.connection?.saveData;
let quality = constrained ? 0 : 2;
let economy = false;
const lite = constrained || Math.max(root.clientWidth, root.clientHeight) < 900;
let startMode = "night";
try {
  if (localStorage.getItem("mahdi-light") === "day") startMode = "day";
} catch {}
const themes = new Map();
async function loadBitmap(path) {
  const image = new Image();
  image.decoding = "async";
  image.src = path;
  await image.decode();
  return image;
}
function loadTheme(name) {
  if (!themes.has(name)) {
    const file = (part) =>
      loadBitmap("./map/" + name + "-" + part + (lite ? "-lite" : "") + ".webp");
    themes.set(
      name,
      Promise.all([file("ground"), file("town")])
        .then(([ground, town]) => ({ name, ground, town }))
        .catch((err) => {
          themes.delete(name);
          throw err;
        }),
    );
  }
  return themes.get(name);
}
let currentArt,
  priorArt = null,
  requestedTheme = startMode;
try {
  currentArt = await loadTheme(startMode);
} catch (err) {
  const retry = document.createElement("button");
  retry.textContent = "Reload city";
  retry.className = "mt-retry";
  retry.onclick = () => location.reload();
  root.append(retry);
  throw err;
}
const { benches, lights } = scene;
rink.lamps = scene.lamps;
const builds = [];
const factor = currentArt.town.width / 2048,
  fy = currentArt.town.height / scene.height;
function stamp(g, o, art, x, y, w, h) {
  if (o.id === 2) {
    art.postOffice ??= postOffice(art.name === "night", lite ? 2 : 3, k);
    g.drawImage(art.postOffice, x, y, w, h);
    return;
  }
  g.drawImage(art.town, o.u, o.v, o.sw, o.sh, x, y, w, h);
}
function drawObject() {
  if (priorArt) {
    stamp(C, this, priorArt, this.left, this.top, this.w, this.h);
    C.globalAlpha = mode === "night" ? dark : 1 - dark;
  }
  stamp(C, this, currentArt, this.left, this.top, this.w, this.h);
  if (priorArt) C.globalAlpha = 1;
  if (this.cottage >= 0) {
    const [x, y, size] = homes[this.cottage];
    place(x, y, () => {
      C.scale(size, size);
      neighbor(false, this.cottage);
    });
  }
  if (this.id >= 0) facade(this.id, this.x, this.y - 94);
}
const objects = scene.sprites
  .map(([x, y, depth, id, cottage, u, v, sw, sh, left, top, w, h, ox, oy]) => {
    const o = {
      x,
      y,
      depth,
      id,
      cottage,
      u: u * factor,
      v: v * fy,
      sw: sw * factor,
      sh: sh * fy,
      left,
      top,
      w,
      h,
      ox,
      oy,
      right: left + w,
      bottom: top + h,
      draw: drawObject,
    };
    if (id >= 0) builds[id] = { x, y: y - 94, o };
    return o;
  })
  .sort((a, b) => a.depth - b.depth);
const balloonArt = sheet(320, 448);
paintBalloon(balloonArt.getContext("2d"));
let tourStop = -1,
  flight = null,
  aboard = false,
  hasFlown = false;
const exitTour = $(".mt-exit");
exitTour.onclick = () => {
  close();
  save();
  wake();
};
function coffeeView(){
  return {x:kiosk.x+26,y:kiosk.y-56,z:Math.min(4.25,Math.min(w/165,h/216)/scale)};
}
function stopStroll(){
  const c=avatar.drink;
  if(!c)return;
  c.auto=false;
  if(c.strolling){
    if(c.phase==="approach"){c.phase="empty";c.bin=null;c.timer=1;}
    c.strolling=false;
    cancelRoute();
  }
}
function findDisposal(c) {
  const b=nearestBin(player);
  if(!b)return;
  const foot={x:b.x-13,y:b.y};
  const path=walkTo(foot.x,foot.y,{x:player.x,y:player.y});
  const end=path.at(-1);
  if(!end || Math.hypot(end.x-foot.x,end.y-foot.y)>14) {
    c.timer=2;
    return;
  }
  c.bin=b;
  c.phase="approach";
  c.timer=0;
  route=[...path,foot];
  c.strolling=true;
}
function advanceDrink(dt,moving){
  const c=avatar.drink;
  if(!c || visit || !dt || coffee.open || flight || aboard) return;
  if(c.phase==="release"){
    turnTo(avatar,1,0,dt);
    const held=!c.airborne;
    stepDrink(c,dt,false);
    if(held && c.airborne){
      // Release from the exact world-space grip, then let gravity take over.
      const pose=travelerPose({...avatar,drink:{...c,airborne:false,reach:1}});
      const cup=pose.near.cup;
      c.from={x:player.x+cup.x*.93*.79,y:player.y+cup.y*.93*.79,angle:cup.angle};
    }
    if(c.phase==="done")avatar.drink=null;
    return;
  }
  if(active!==-1 || friend || focusGroup || destination || down)return;
  if(c.phase==="approach"){
    if(!route.length) {
      c.strolling=false;
      if(Math.hypot(player.x-c.bin.x+13,player.y-c.bin.y)<1){
        c.phase="release";
      } else {
        c.bin=null;
        c.phase="empty";
        c.timer=1;
      }
    }
  } else {
    stepDrink(c,dt,moving);
    if(c.auto && !c.started && !route.length && c.timer<1.38 && !sitting){
      c.started=true;
      c.strolling=true;
      route=coffeeWalk.map(([x,y])=>({x,y}));
    }
    if(!route.length)c.strolling=false;
    if(c.phase==="empty" && c.timer===0 && !route.length && !sitting && !seated)
      findDisposal(c);
  }
  if(c.auto){
    target.x=player.x+13;
    target.y=player.y-15;
  }
}
function drawBins(add){
  for(const b of bins)if(inView(b.x,b.y,42))
    add(b.y+1,()=>place(b.x,b.y,()=>paintBin(C)));
  const c=avatar.drink;
  if(c?.airborne && c.drop<1 && inView(c.bin.x,c.bin.y,54))
    add(c.bin.y+2,()=>paintDrop(C,c,t));
}

let visit=null;
function leaveCoffee(){
  if(visit?.phase==="walk") cancelRoute();
  if(visit)target=visit.phase==="brew"&&visit.follow?coffeeView():{...current};
  if(visit?.served)avatar.drink.reach=0;
  avatar.receiving=0;
  visit=null;
  if(coffee.open)coffee.close();
}
function visitCoffee(){
  if(visit || coffee.open || avatar.drink?.phase==="release") return;
  if(avatar.drink && Math.hypot(player.x-counter.x,player.y-counter.y)<10){
    openCoffee();
    return;
  }
  close(false);
  stand();
  coffeeHover=false;
  visit={phase:"walk",elapsed:0,follow:true,drink:newDrink()};
  if(Math.hypot(player.x-counter.x,player.y-counter.y)>12) walkTo(counter.x,counter.y);
  else cancelRoute();
  route.push({...counter});
  wake();
}
function advanceCoffee(dt){
  visit.elapsed+=dt;
  const d=Math.hypot(counter.x-player.x,counter.y-player.y);
  if(visit.follow){
    const a=smooth(1-Math.min(1,d/245));
    const end=coffeeView();
    if(visit.phase==="brew" && running.motion && !reduced){
      const blend=coffeeZoom(visit.elapsed);
      const close={x:kiosk.x+24,y:kiosk.y-26,z:Math.min(5.15,w/98,h/99)/scale};
      for(const k of ["x","y","z"])end[k]+=(close[k]-end[k])*blend;
    }
    const base={x:player.x,y:player.y-28,z:Math.min(2.2,Math.min(1.34,w/325)/scale)};
    for(const k of ["x","y","z"])target[k]=base[k]+(end[k]-base[k])*a;
  }
  if(visit.phase==="walk"){
    if(route.length)return;
    if(d>2)return leaveCoffee();
    if(avatar.drink){
      visit=null;
      openCoffee();
      return;
    }
    visit.phase="brew";
    visit.elapsed=0;
  }
  const instant=reduced||!running.motion;
  const {drink,elapsed}=visit;
  turnTo(avatar,-1,-.05,instant?undefined:dt);
  drink.auto=false;
  drink.reach=instant?0:1-smooth(clamp((elapsed-pickup)/.65,0,1));
  avatar.receiving=smooth(clamp((elapsed-2.85)/.64,0,1));
  const grip=travelerPose({...avatar,drink});
  const cup=grip.near.cup||grip.far.cup;
  visit.pose=brewPose(visit.elapsed,{
    x:counter.x-kiosk.x+cup.x*.93*.79,
    y:counter.y-kiosk.y+cup.y*.93*.79,
  });
  if(instant||visit.pose.served){
    avatar.drink=drink;
    avatar.receiving=0;
    visit.served=true;
  }
  if(instant||elapsed>=brewDuration){
    locatorTime=welcomeDuration;
    visit=null;
    openCoffee();
  }
}
function anchorCoffee(dx,dy,s){
  if(!coffee.open)return;
  const x=dx+(kiosk.x+12)*s, y=dy+(kiosk.y-24)*s;
  if(x<0||x>w||y<0||y>h){coffee.close();return;}
  const width=coffee.offsetWidth,height=coffee.offsetHeight;
  const left=clamp(x-width*.5,12,w-width-12);
  const top=clamp(y-65*s-height-12,12,h-height-12);
  coffee.style.left=round(left)+"px";
  coffee.style.top=round(top)+"px";
  coffee.style.setProperty("--tip",round(clamp(x-left,24,width-24))+"px");
}
new ResizeObserver(()=>{if(coffee.open)wake()}).observe(coffee);
const finalStop = itinerary.length - 1;
function mooring(index) {
  const id = itinerary[Math.max(0, index)],
    b = builds[id];
  if (id === 3) return { x: b.x, y: b.y - 9, size: layout[3][2] };
  if (id === 2) return { x: b.x - 38, y: b.y + 65, size: 0.83 };
  // The airborne sprite stays beside the project, clear of the main sign.
  const [offset, height] = {
    0: [-110, 61],
    1: [-119, 158],
    4: [-127, 70],
  }[id];
  // Leave room on narrow screens for the full canopy.
  const span = w <= 620 ? w / (2 * scale * target.z) : 1e4;
  return { x: b.x + Math.max(offset, 36 - span), y: b.y - height, size: 0.46 };
}
function drawAirship(g, x, y, size, angle = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(size, size);
  g.drawImage(balloonArt, -80, -214, 160, 224);
  g.restore();
}
function renderBalloon() {
  const f = flight,
    phase = f?.phase;
  const grounded = phase === "walk" || phase === "board" || phase === "exit";
  const pad =
    f?.frame.balloon ?? mooring(tourStop === finalStop ? 0 : tourStop);
  const dock=mooring(0);
  if(inView(dock.x,dock.y,60))drawSteps(C,dock);
  if (!inView(pad.x, pad.y, 240)) return;
  const air =
    grounded || (!f && (tourStop < 1 || tourStop === finalStop))
      ? 0
      : phase === "return"
        ? smooth(f.p)
        : phase === "fly" && tourStop === 1
          ? smooth(Math.min(1, f.p * 4))
          : phase === "fly" && tourStop === finalStop
            ? smooth(Math.min(1, (1 - f.p) * 4))
            : 1;
  const { x, size } = pad,
    y = pad.y + air * sin(t * 1.35) * 2.5;
  const angle =
    air *
    (sin(t * 0.94) * 0.018 +
      (phase === "fly"
        ? 0.036 * sin(2 * pi * f.p) * Math.sign(pad.x - f.from.x)
        : 0));
  if (air < 1)
    oval(
      x,
      pad.y + 1,
      19 * size,
      5 * size,
      "rgba(52,26,38," + 0.33 * (1 - air) + ")",
    );
  if (tourStop < 0 && active < 0 && !hasFlown) {
    shine(
      x,
      y - 108 * size,
      112 * size,
      118 * size,
      "#ffaf55",
      0.38 + 0.12 * sin(2 * t),
    );
  }
  C.save();
  if (visit?.phase==="walk" || phase==="walk") {
    const r=Math.hypot((player.x-x)/size,(player.y-15-y+112*size)/size);
    C.globalAlpha=.21+.79*smooth(clamp((r-67)/57,0,1));
  }
  drawAirship(C, x, y, size, angle);
  C.restore();
  const transfer = phase === "exit";
  const boarding=phase==="board";
  if (aboard || transfer || boarding) {
    C.save();
    C.translate(x, y);
    C.rotate(angle);
    const pose = boarding ? boardingPose(pad,f.p) : exitPose(pad, transfer ? 1 - f.p : 1);
    C.save();
    C.translate(pose.x - pad.x, pose.y - pad.y);
    C.scale(pose.size, pose.size);
    const transferBend = boarding ? pose.bend : transfer ? sin(pi * f.p) ** 2 : 0;
    paintTraveler(
      C,
      { ...avatar, gait: undefined, stepLength: undefined, launch: 0, run: 0, rail: boarding ? pose.rail : transfer ? 1 - smooth(Math.min(f.p * 3, 1)) : 1 },
      boarding ? pose.stride : 0,
      t,
      transferBend,
    );
    C.restore();
    // Only the wicker lip and front wall occlude the passenger.
    if (pose.behindRim) {
      C.scale(size, size);
      C.drawImage(balloonArt, 120, 384, 80, 56, -20, -22, 40, 28);
      if (!transfer || f.p < 1 / 3) {
        C.globalAlpha = boarding ? pose.rail : transfer ? 1 - smooth(f.p * 3) : 1;
        for (const side of [-1, 1]) {
          oval(side * 7, -20, 2.13, 1.96, outfit.glove);
          line(
            side * 7 - 0.66,
            -20.4,
            side * 7 + 0.66,
            -20.4,
            outfit.cuff,
            0.78,
          );
        }
      }
    }
    C.restore();
  }
  shine(
    x,
    y - 51 * size,
    25 * size,
    22 * size,
    "#ffab34",
    0.32 + 0.09 * sin(11 * t),
  );
  if (dark > 0.1)
    shine(x, y - 79 * size, 49 * size, 39 * size, "#ff7733", 0.32 * dark);
}
function padView(pad) {
  return {
    x: pad.x,
    y: pad.y - 63,
    z: Math.min(3.55, Math.min(w / 200, h / 255) / scale),
  };
}
function transition(phase, from, duration) {
  const start = { ...current };
  flight = {
    phase,
    from,
    start,
    duration,
    p: 0,
    elapsed: 0,
    frame: { camera: start, balloon: from },
  };
  panel.dataset.flight = "travel";
  wake();
}
function arrive() {
  flight = null;
  panel.dataset.flight = "stop";
  $(".mt-end button").focus({ preventScroll: true });
}
function disembark() {
  const pad = mooring(finalStop);
  aboard = false;
  player.x = pad.x + 19;
  player.y = pad.y + 6;
  turnTo(avatar, 1, 0.2);
  route = [{ x: pad.x + 43, y: pad.y + 13 }];
}
function launch(index) {
  if(index===1)hasFlown=true;
  const from = mooring(index - 1);
  open(itinerary[index], true, "", index);
  const to = mooring(index);
  aboard = true;
  seatBase = null;
  avatar.sit = sitting = 0;
  avatar.wave = false;
  turnTo(avatar, 0, 1);
  transition(
    "fly",
    from,
    1.55 + Math.min(0.95, Math.hypot(to.x - from.x, to.y - from.y) / 760),
  );
}
function advanceFlight(dt) {
  const f = flight;
  f.elapsed += dt;
  const p = (f.p = Math.min(1, f.elapsed / f.duration));
  if (reduced || !running.motion) {
    if (f.phase === "walk" || f.phase === "board") {
      route = [];
      launch(1);
    }
    if (tourStop === finalStop) {
      disembark();
      Object.assign(player, route.pop());
    }
    Object.assign(current, target);
    arrive();
    return;
  }
  if (f.phase === "walk") {
    const distance = Math.hypot(player.x - f.from.x, player.y - f.from.y);
    const closeUp = padView(f.from);
    const zoom = Math.min(
      closeUp.z,
      Math.max(0.92, Math.min(w, h) / (distance + 190) / scale),
    );
    const rate = (1 - Math.exp(-dt * 5)) * smooth(Math.min(1, f.elapsed / 0.6));
    current.x += ((player.x + f.from.x) * 0.5 - current.x) * rate;
    current.y += ((player.y + f.from.y) * 0.5 - 48 - current.y) * rate;
    current.z += (zoom - current.z) * rate;
    if (!route.length) {
      transition("board", f.from, 2.45);
    }
    return;
  }
  if (f.phase === "board") {
    const focus=padView(f.from);
    focus.x+=12;
    focus.y+=26;
    focus.z=Math.min(4.5,Math.min(w/174,h/190)/scale);
    const wide={x:f.from.x,y:f.from.y-78,z:Math.min(1.95,Math.min(w/200,h/270)/scale)};
    const near=smooth(Math.min(1,p/.58));
    const out=smooth(clamp((p-.58)/.42,0,1));
    for(const k of ["x","y","z"]){
      const v=f.start[k]+(focus[k]-f.start[k])*near;
      current[k]=v+(wide[k]-v)*out;
    }
    const turn=smooth(clamp((p-.65)/.29,0,1));
    turnTo(avatar,turn-1,turn*1.35-.35,dt);
    if (p === 1) launch(1);
    return;
  }
  if (f.phase === "exit") {
    turnTo(avatar, 1, 0.55, dt);
    if (p === 1) {
      disembark();
      transition("return", f.from, 1.35);
    }
    return;
  }
  if (f.phase === "return") {
    // The empty balloon clears the facade while the guest walks to the door.
    const u = smooth(p);
    f.frame.balloon = {
      x: f.from.x - u * ((w / (scale * target.z)) * 0.65 + 145),
      y: f.from.y - u * 340,
      size: f.from.size - 0.25 * u,
    };
    for (const axis of ["x", "y", "z"])
      current[axis] = f.start[axis] + (target[axis] - f.start[axis]) * u;
    if (!route.length) turnTo(avatar, 0, 1, dt);
    if (p === 1) arrive();
    return;
  }
  const to = mooring(tourStop);
  f.frame = flightFrame(f.start, target, f.from, to, p);
  Object.assign(current, f.frame.camera);
  turnTo(avatar, 0.24 * sin(2 * pi * p) * Math.sign(to.x - f.from.x), 1, dt);
  if (p === 1) {
    if (tourStop === finalStop) transition("exit", to, 0.87);
    else arrive();
  }
}
function nextLocation() {
  if (flight) return;
  if (tourStop < 0) {
    open(active === 2 ? 4 : (active + 1) % sites.length);
    return;
  }
  if (tourStop === finalStop) {
    close(false);
    target = {
      x: player.x,
      y: player.y - 77,
      z: Math.min(2.2, w / 300 / scale),
    };
    wake();
    return;
  }
  if (tourStop === 0) {
    stand();
    const pad = mooring(0);
    const foot=tread(pad,0);
    walkTo(foot.x+9,foot.y+9);
    route.push(foot);
    transition("walk", pad, 1);
    exitTour.focus({preventScroll:true});
  } else launch(tourStop + 1);
}
function buildingPreview(g, o, x, y, sx, sy = sx) {
  stamp(g, o, currentArt, x + o.ox * sx, y + o.oy * sy, o.w * sx, o.h * sy);
  if (o.id === 3) drawAirship(g, x + 160 * sx, y + 235 * sy, layout[3][2] * sx);
}
// One small readback per building, only on the first pointer hit. Keep alpha only.
function opaqueAt(o, x, y) {
  if (x < o.ox || y < o.oy || x >= o.ox + o.w || y >= o.oy + o.h) return false;
  if (!o.mask) {
    const w = Math.ceil(o.w),
      h = Math.ceil(o.h);
    const tmp = sheet(w, h),
      g = tmp.getContext("2d", { willReadFrequently: true });
    stamp(g, o, currentArt, 0, 0, o.w, o.h);
    const pixels = g.getImageData(0, 0, w, h).data;
    o.mask = new Uint8Array(w * h);
    for (let i = 0; i < o.mask.length; i++) o.mask[i] = pixels[4 * i + 3];
    tmp.width = tmp.height = 1;
  }
  return (
    o.mask[Math.floor(y - o.oy) * Math.ceil(o.w) + Math.floor(x - o.ox)] > 45
  );
}
function drawBench() {
  const b = benches.find((b) => b.front === 1 && b.s === 1);
  for (const o of objects)
    if (o.x === b.x && o.y === b.y)
      stamp(C, o, currentArt, o.left - b.x, o.top - b.y, o.w, o.h);
}
const radiance = new Map();
function shine(x, y, w, h, tint, alpha) {
  if (
    alpha < 0.005 ||
    (quality === 0 &&
      w < (economy ? 32 : 18) &&
      C === ctx &&
      scale * current.z < 1.1)
  )
    return;
  if (!radiance.has(tint)) {
    let a = sheet(96, 96),
      b = a.getContext("2d"),
      g = b.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (let [pos, p] of [
      [0, "ff"],
      [0.21, "b2"],
      [0.55, "43"],
      [1, "00"],
    ])
      g.addColorStop(pos, tint + p);
    b.fillStyle = g;
    b.fillRect(0, 0, 96, 96);
    radiance.set(tint, a);
  }
  C.save();
  C.globalAlpha = alpha;
  C.globalCompositeOperation = "lighter";
  C.drawImage(radiance.get(tint), x - w, y - h, w * 2, h * 2);
  C.restore();
}
function construction() {
  const hook = -43 + sin(t * 0.72) * 27,
    y = -178 + cos(t * 0.72) * 12;
  r(hook - 6, -209, 12, 8, ink);
  line(hook, -203, hook, y, ink, 1.4);
  for (let s of [-1, 1]) line(hook, y, hook + 22 * s, y + 12, ink, 1.1);
  r(hook - 30, y + 11, 60, 6, "#a1462b");
  r(hook - 30, y + 11, 60, 2, "#ff9663");
  oval(95, -238, 2.4, 2.4, "#ff5844");
  shine(95, -238, 13, 13, "#ff5741", dark * (0.5 + 0.4 * cos(t * 3)));
  place(-76, -81, () => {
    C.scale(0.86, 0.86);
    drawHuman(0, 0, builder, 0, false, true);
    for (let x of [8, 21]) line(x, 0, x, -10, "#6b4435", 3);
    r(6, -11, 19, 3, "#bd7b44");
    r(6, -12, 19, 1.4, "#ffd289");
  });
  // High steel, signal duty and a ground-level materials run.
  const [rigger, welder, runner, signal] = siteTeam;
  for (let j = 0; j < 3; j++) {
    const x = -107 + j * 42,
      y = -72 + j * 19;
    line(x, y, x, y - 14, "#d5a138", 1.9);
    oval(x, y - 14, 2, 2, "#ffcf70");
    shine(x, y - 14, 11, 11, "#ffbd54", dark * 0.7);
  }
  line(-107, -86, -23, -48, "#ffb432", 1.9);
  place(45, -104, () => {
    cube(12, 9, 0, 4, "#98643f", "#905e43", "#f3c171");
    for (let i = -8; i <= 8; i += 8)
      line(i - 9, Y(i, 9) - 4, i + 9, Y(i, -9) - 4, "#aa783f", 0.9);
  });
  place(45, -108, () => {
    C.scale(0.83, 0.83);
    rigger.dir = -1;
    rigger.wave = rigger.working;
    drawHuman(0, 0, rigger, 0, false, true);
  });
  place(63, -51, () => {
    C.scale(0.95, 0.95);
    drawHuman(0, 0, welder, 0, false, true);
    if (welder.working && sin(t * welder.tempo) > 0.35) {
      shine(11, -11, 23, 23, "#90efff", 0.98);
      for (let j = 0; j < 9; j++) {
        const f = (t * 2.7 + j * 0.37) % 1;
        line(
          11,
          -11,
          11 + f * (7 + j),
          -11 - 8 * f + f * f * 15 * cos(j * 2.1),
          "#ffdf78",
          0.84,
        );
      }
    }
  });
  const a = sin(t * 0.42);
  place(-100 + 24 * a, 32 + 11 * a, () => {
    const heading = Math.tanh(10 * cos(t * 0.42));
    turnTo(runner, heading, k * (heading + 1 - Math.abs(heading)));
    drawHuman(0, 0, runner, t * 6, false, true);
    line(-14, -12, 14, -12, "#8d5033", 5);
    line(-14, -14, 14, -14, "#e4ad6d", 2.5);
  });
  signal.wave = signal.working;
  turnTo(signal, -1, -0.38);
  drawHuman(79, 35, signal, 0, false, true);
  for (const x of [-49, 51, 106]) {
    const y = 76 - Math.abs(x) * k;
    oval(x, y, 5, 2, "#5b3739");
    poly([x - 3.7, y, x, y - 11, x + 3.7, y], "#ff7b32");
    r(x - 1.9, y - 5, 3.8, 2, "#fff4d7");
  }
  foreman.dir = -1;
  foreman.wave = foreman.working;
  place(3, -64, () => {
    C.scale(0.85, 0.85);
    drawHuman(0, 0, foreman, 0, false, true);
  });
  wall(0, 69, 55, 80, () => {
    r(22, -21, 94, 20, "#ffbe4a");
    label("DESIGN IN PROGRESS", 69, -8, 8, "#39263a");
  });
  wall(1, 69, 56, 9, () => r(6 + ((t * 22) % 95), -34, 3, 28, "#99ffd566"));
  shine(-50, -37, 74, 48, "#448dff", dark * 0.38);
}
function animateCampus() {
  for (const s of [-1, 1]) {
    const col = s < 0 ? "#62ffed" : "#d3a0ff";
    shine(75 * s, -90, 91, 99, col, 0.13 + 0.25 * dark);
    const points = [
      [39, -149],
      [57, -169],
      [84, -156],
      [103, -124],
      [83, -101],
      [60, -131],
      [125, -116],
      [84, -76],
    ];
    for (const [i, j] of [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [2, 5],
      [5, 3],
      [3, 6],
      [4, 6],
      [4, 7],
    ]) {
      const [x, y] = points[i],
        [u, v] = points[j],
        a = (t * 0.49 + i * 0.73 + j * 0.37) % 1;
      line(s * x, y, s * u, v, dark > 0.5 ? col : "#445a89", 1.3);
      oval(s * (x + (u - x) * a), y + (v - y) * a, 1.8, 1.8, "#fffedd");
    }
    points.slice(1, -1).forEach(([x, y], j) => {
      const size = 4.4 + sin(t * 2 + j * 4 + s);
      shine(s * x, y, 18, 18, col, 0.5);
      oval(s * x, y, size + 1, size + 1, "#303a5d");
      oval(s * x, y, size, size, col);
      oval(s * x - 1, y - 1, 1.6, 1.6, "#fff");
    });
  }
  shine(0, -149, 66, 66, "#5abfff", 0.13 + 0.08 * sin(t * 2));
}
let t = 0;
function atFair(x, y) {
  return (
    Math.hypot((x - fair.x) / 106, (y - fair.y + 111) / 116) < 1 ||
    (Math.abs(x - fair.x) < 130 && y > fair.y - 28 && y < fair.y + 75)
  );
}
function visitFair() {
  tour(fair.x, fair.y - 64, 455);
}
function fairClock() {
  const time = t / 6.7,
    stop = Math.floor(time);
  const phase = time - stop;
  return { stop, phase, turn: stop + easeUnit((phase - 0.33) / 0.67) };
}
function wheel() {
  const { turn, stop, phase } = fairClock(),
    center = -119,
    radius = 87;
  const point = (a, d = radius) => [
    d * sin(a) * 0.95,
    center + d * (cos(a) - 0.16 * sin(a)),
  ];
  const colors = ["#ff6551", "#51c7ba", "#efae38", "#937de9", "#ee7697"];
  oval(0, 2, 83, 22, "#41223848");
  const legs = (offset, col) => {
    for (const s of [-1, 1]) {
      const x = offset + s * 54,
        y = offset * 0.54 - 7 * s;
      line(offset, center, x, y, "#263854", 11);
      line(offset, center, x, y, col, 7.5);
      line(offset - 2, center, x - 2, y, "#fff0c1", 1.8);
      paddedRect(x - 9, y - 5, 18, 8, 2, "#394461");
    }
  };
  legs(-10, "#6b7594");
  const ring = (r, width, color, x = 0) => {
    C.beginPath();
    for (let j = 0; j <= 96; j++) {
      const [a, b] = point((pi * j) / 48, r);
      if (!j) C.moveTo(a + x, b);
      else C.lineTo(a + x, b);
    }
    C.closePath();
    C.lineWidth = width;
    C.strokeStyle = color;
    C.stroke();
  };
  ring(radius, 5, "#793f59", -6);
  ring(radius, 5.6, "#d65447");
  ring(radius - 11, 3.8, "#fcad50");
  ring(36, 2.7, "#4599a1");
  for (let i = 0; i < 10; i++) {
    const a = (pi * (i + turn)) / 5;
    const [x, y] = point(a);
    for (const s of [-1, 1]) {
      const [u, v] = point(a + (s * pi) / 10, radius - 11);
      line(x, y, u, v, "#ffd7a3", 1.85);
      line(0, center, u, v, "#375278", 2);
    }
    line(0, center, x, y, "#fdf1c8", 3);
    line(x - 7, y, x, y, "#533c55", 3);
    for (let n = 1; n < 5; n++) {
      const p = point(a, n * 17);
      oval(...p, 1.35, 1.35, "#fff7b2");
    }
  }
  for (let i = 0; i < 60; i++) {
    const a = (pi * i) / 30 + (pi * turn) / 5,
      [x, y] = point(a);
    const color = i % 3 ? "#ffcd66" : "#93ffff",
      brightness = 0.5 + 0.5 * cos(t * 3 - a * 5);
    shine(x, y, 11, 11, color, dark * (0.24 + 0.74 * brightness));
    oval(x, y, 1.55, 1.55, brightness > 0.32 ? "#fffacd" : color);
  }
  legs(6, "#378195");
  shine(4, center, 40, 40, "#ff9251", 0.62 * dark);
  oval(5, center, 15, 15, "#263650");
  oval(5, center, 13, 13, "#ff7450");
  const star = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * pi) / 5 + (turn * pi) / 5,
      d = i % 2 ? 5 : 11;
    star.push(5 + sin(a) * d, center - cos(a) * d);
  }
  poly(star, "#fff2a3");
  for (let i = 0; i < 10; i++) {
    const a = ((i + turn) * pi) / 5;
    const [x, y] = point(a);
    const n = stop - ((stop + i) % 10);
    const family = waitingFamily(n);
    place(x, y, () => {
      C.rotate(0.032 * sin(t * 2.7 + i * 2) * sin(a));
      const c = colors[i % 5];
      line(0, 0, 0, 7, "#22364e", 2.5);
      for (let d of [-1, 1]) line(d * 9, 8, d * 9, 21, "#48324a", 1.6);
      paddedRect(-10.5, 8, 21, 14, 4, "#3d4056");
      if (n !== stop || phase > 0.276) {
        family.forEach((m, j) => {
          const u = j ? 4 : -4,
            v = j ? 17 : 15;
          oval(u, v + 5, 4, 4, m.coat);
          place(u, v, () => {
            C.scale(0.52, 0.52);
            C.translate(0, 35.6);
            winterHead(m, j ? -1 : 1, 0.45, 0);
          });
          if (m.child && sin(t * 2.3 + i) > 0.1)
            line(u + 2, v + 3, u + 5 + sin(t * 12), v - 4, m.skin, 1.6);
        });
      }
      paddedRect(-12, 5, 24, 5, 2.5, c);
      paddedRect(-11, 19, 22, 9, 3, c);
      line(-10, 20, 10, 20, "#ffefcb", 1.4);
      oval(0, 23, 1.8, 1.8, "#ffe885");
      shine(0, 23, 11, 8, "#ffb34e", dark * 0.44);
      oval(0, 0, 2.7, 2.7, "#fff2bc");
    });
  }
}
function ticketHut() {
  cube(15, 13, 0, 33, "#cb4c47", "#8c3739", "#ffd49a");
  both(15, 13, 0, (n) => {
    r(3, -30, n - 6, 17, "#522841");
    r(4, -29, n - 8, 14, "#ffcd78");
    r(0, -14, n, 3, "#ffe0a2");
  });
  wall(0, 15, 13, 0, () => {
    const shift = sin(t * 1.2) * 1.8;
    oval(15 + shift, -15, 7, 4, "#19778b");
    oval(15 + shift, -22, 5, 5, "#352b3d");
    oval(14 + shift, -21, 4, 4, "#eab284");
    for (let x of [12, 15]) oval(x + shift, -21, 0.6, 0.75, ink);
    r(3, -15, 24, 2, "#f8eaca");
    r(6, -15, 5, 3, "#fff8e4");
  });
  for (let i = 0; i < 8; i++)
    box(
      i * 5 - 20,
      -17,
      5,
      34,
      32,
      5,
      "#ffce87",
      "#d87847",
      i % 2 ? "#fff2c3" : "#fd5642",
    );
  line(0, -37, 0, -59, ink, 1.4);
  poly([0, -59, 17, -55, 0, -50], "#fe6154");
  shine(-8, -17, 34, 24, "#ffad50", dark * 0.53);
}
let wheelImage,
  wheelTime = -1;
function renderWheel() {
  if (scale * current.z * ratio > 1.25 || priorArt) return wheel();
  if (!wheelImage || Math.abs(t - wheelTime) >= (economy ? 0.1 : 0.065)) {
    wheelImage ??= sheet(270, 272);
    const old = C;
    C = wheelImage.getContext("2d");
    C.clearRect(0, 0, 270, 272);
    place(135, 240, wheel);
    C = old;
    wheelTime = t;
  }
  C.drawImage(wheelImage, -135, -240);
}
function fairLife(add) {
  const { x, y } = fair;
  if (!inView(x, y, 315)) return;
  add(y, () =>
    place(x, y, () => {
      for (const s of [-1, 1]) {
        line(119 * s, 9, 119 * s, -55, "#37465c", 3);
        oval(119 * s, -56, 4, 4, "#ffe5ae");
        shine(119 * s, -56, 23, 23, "#ffb447", dark);
        garland(119 * s, -52, 55 * s, -28, 8, 8);
      }
      renderWheel();
      for (let i = 0; i < 4; i++)
        r(-24, 4 + i * 3, 48, 3, i % 2 ? "#ad734c" : "#ffd08d");
    }),
  );
  add(y + 27, () => place(x + 94, y + 27, ticketHut));
  add(y + 88, () =>
    place(x, y, () => {
      for (let i = 0; i < 5; i++) {
        const a = -11 - i * 29,
          b = 40 + i * 12;
        oval(a, b, 4, 1.7, ink);
        line(a, b, a, b - 12, "#455066", 2.5);
        if (i) garland(a, b - 12, a + 29, b - 24, 4, 3);
        oval(a, b - 12, 2.5, 2.5, "#ffd286");
      }
    }),
  );
}
function inView(x, y, margin = 220) {
  const z = current.z * scale;
  return (
    Math.abs(x - current.x) < (w * 0.5) / z + margin &&
    Math.abs(y - current.y) < (h * 0.5) / z + margin
  );
}
function tour(x, y, span = 390) {
  close(false);
  target = {
    x,
    y,
    z: clamp(
      Math.min((w - 32) / span, (h - 106) / (span * 0.7)) / scale,
      0.83,
      3.8,
    ),
  };
}
// The two wooden ribs flank the deck, so vehicles pass behind the near rib.
function bridgeRib(side) {
  const q = side * 68;
  function point(u, h = 0) {
    return [archX + u + q, lane(archX + u) + q * k - h];
  }
  const rise = (u) => 14 + 68 * (1 - (u / 132) ** 2);
  for (let i = -132; i < 132; i += 12) {
    const j = i + 12;
    line(...point(i), ...point(j), "#593f30", 6);
    line(...point(i, 2), ...point(j, 2), "#df9f60", 2);
    if ((i + 132) % 24 === 0) {
      line(...point(i, 2), ...point(i, rise(i)), "#64452f", 3.3);
      line(...point(i - 1, 2), ...point(i - 1, rise(i)), "#cb8543", 1.3);
      if (Math.abs(i) < 118) {
        const end = i + 24;
        line(...point(i, 4), ...point(end, rise(end) * 0.43), "#926039", 1.9);
      }
    }
  }
  for (const height of [0, 10]) {
    C.beginPath();
    C.moveTo(...point(-132, rise(-132) + height));
    C.quadraticCurveTo(
      ...point(0, 150 + height),
      ...point(132, rise(132) + height),
    );
    C.lineWidth = height ? 7 : 5;
    C.strokeStyle = "#533722";
    C.stroke();
    C.lineWidth = height ? 4.7 : 2.7;
    C.strokeStyle = height ? "#b97542" : "#d49754";
    C.stroke();
    if (height) {
      C.save();
      C.translate(0, -3);
      C.lineWidth = 1.6;
      C.strokeStyle = "#eeeae5";
      C.stroke();
      C.restore();
    }
  }
  for (let i = -132; i <= 132; i += 12) {
    line(...point(i, rise(i)), ...point(i, rise(i) + 10), "#80502d", 2.4);
    if ((i + 132) % 24 === 0) {
      const [x, y] = point(i, rise(i) - 4);
      oval(x, y, 1.8, 1.8, "#fcbd72");
      shine(x, y, 17, 14, "#ffaf53", dark * 0.47);
    }
  }
  for (let d of [-132, 132]) {
    const [x, y] = point(d);
    r(x - 5, y - 30, 10, 31, "#653c26");
    r(x - 4, y - 29, 3, 28, "#b47a45");
    r(x - 6, y - 32, 12, 4, "#ecedeb");
    r(x - 3, y - 40, 6, 8, "#3d3537");
    r(x - 2, y - 39, 4, 6, "#ffedab");
    shine(x, y - 35, 24, 24, "#ffba61", dark * 0.88);
  }
}
const rails = new Map();
function drawRail(side) {
  if (priorArt || scale * current.z * ratio > 1.2) return bridgeRib(side);
  let entry = rails.get(side);
  const x = archX + side * 68 - 164,
    y = lane(archX) + side * 68 * k - 196;
  if (!entry || entry.mode !== mode) {
    const bitmap = entry?.bitmap || sheet(328, 300);
    const old = C;
    C = bitmap.getContext("2d");
    C.clearRect(0, 0, 328, 300);
    place(-x, -y, () => bridgeRib(side));
    C = old;
    entry = { bitmap, mode };
    rails.set(side, entry);
  }
  C.drawImage(entry.bitmap, x, y);
}
function bridge(add) {
  if (!inView(archX, lane(archX), 360)) return;
  add(lane(archX) - 149, () => drawRail(-1));
  add(lane(archX) + 139, () => {
    for (const i of [-93, -49, 0, 49, 93]) {
      const z = 91 - 68 * (i / 132) ** 2;
      line(
        archX + i - 68,
        lane(archX + i) - 68 * k - z,
        archX + i + 68,
        lane(archX + i) + 68 * k - z,
        "#67452e",
        5,
      );
      line(
        archX + i - 68,
        lane(archX + i) - 68 * k - z - 1,
        archX + i + 68,
        lane(archX + i) + 68 * k - z - 1,
        "#e4ad78",
        1.6,
      );
    }
    drawRail(1);
  });
}
function duck(mallard, bob) {
  const cream = mallard ? "#e8e4d7" : "#ffd969";
  oval(0, 1, 9, 3, "#1b475784");
  C.translate(0, bob);
  poly([-5, -1, -11, -6, -2, -4], mallard ? "#31383b" : "#af6d29");
  oval(0, -3, 8.5, 4.6, cream);
  oval(4, -4, 4.1, 4, mallard ? "#874121" : "#edab44");
  oval(-2.2, -4.2, 5.4, 2.4, mallard ? "#8b8c81" : "#ecad4c");
  line(-5, -4, 0, -4, mallard ? "#34487c" : "#ffe580", 1.2);
  oval(5, -7, 3.5, 2, "#fff8dd");
  oval(5.5, -9.6, 4.1, 4.1, mallard ? "#105344" : "#ffdc67");
  oval(7, -10.4, 0.84, 0.9, "#152624");
  poly([9, -10, 14, -8, 12, -7, 8.7, -8], "#ff9429");
}
function flockPoint(i, n, time) {
  const y = -1110 + ((time * 12.5 + i * 555 + 633) % 2220) - n * 15;
  const x =
    creek(y) +
    Math.sin(time * 0.66 + i - n * 0.38) * 12 +
    (n ? (n % 2 ? 1 : -1) * (8 + 2 * n) : 0);
  return [x, y];
}
// Lookouts follow the actual bank, including the twists of the stream.
function visitRiverbank(site = lookouts[0]) {
  tour(creek(site.y) + site.sign * 25, site.y - 8, 292);
}
function riverWatch(add) {
  for (const [i, site] of lookouts.entries()) {
    const [x, y] = lookoutPos(site);
    if (!inView(x, y, 130)) continue;
    const dir = -site.sign;
    let delta = Infinity;
    for (let j = 0; j < 4; j++) {
      const dy = flockPoint(j, 0, t)[1] - y;
      if (Math.abs(dy) < Math.abs(delta)) delta = dy;
    }
    const interest = easeUnit((94 - Math.abs(delta)) / 65);
    const pair = riverVisitors[i];
    for (const [j, m] of pair.entries()) {
      const f = t * (0.96 + 0.12 * i) + j * 2.7;
      const step = sin(f);
      Object.assign(m, {
        x: x + dir * (j ? 20 : 5),
        y: y + (j ? 4 : -1),
        hop: 0,
        bob: 0.45 * step,
        look: dir,
        smile: 0.5 + 0.5 * interest,
        talk: interest * Math.max(0, sin(f * 9)),
        hands: {},
        stride: 0,
        lift: 0,
        prop: null,
      });
      turnTo(m, dir, 0.12 * sin(0.31 * f) + interest * delta * 0.009);
      if (m.child) {
        const point = Math.max(interest, 0.8 * Math.max(0, sin(f * 0.8)) ** 5);
        m.hands[dir] = [dir * (8 + 6 * point), -15 - 11 * point];
        m.hop = interest * Math.max(0, step) ** 5 * 2;
      } else if (i === 1 && !j) {
        const shoot = Math.max(interest, Math.max(0, cos(f * 0.46)) ** 4);
        m.prop = {
          kind: "photo",
          x: dir * 7,
          y: -21 - 11 * shoot,
          alpha: 1,
          flash: interest * Math.max(0, 1 - Math.abs(delta) / 2),
        };
        for (const hand of [-1, 1])
          m.hands[hand] = [dir * 7 + hand * 3, m.prop.y];
      } else {
        const lift = Math.max(0, sin(f * 0.83)) ** 4;
        m.hands[dir] = [dir * (7 - 3 * lift), -19 - lift * 10];
        m.prop = {
          kind: "drink",
          alpha: 1,
          x: m.hands[dir][0],
          y: m.hands[dir][1],
        };
      }
    }
    if (i === 0) {
      pair[0].prop = null;
      joinHands(...pair);
    }
    for (const m of pair) add(m.y, () => place(m.x, m.y, () => paintLocal(m)));
    add(y + 12, () =>
      place(x, y, () => {
        for (let j = 0; j < 3; j++) {
          const a = dir * (j * 30 - 26);
          line(a, 10, a, -2, "#5d4031", 3.1);
          oval(a, -2, 2, 1.45, "#effaff");
        }
        line(-26 * dir, 0, 34 * dir, 0, "#926444", 1.6);
        for (let j = 0; j < 3; j++) {
          const q = (t * 0.46 + j / 3) % 1;
          C.beginPath();
          C.ellipse(37 * dir, 8, 7 + q * 12, 3 + q * 6, 0, 0.4, 2.6);
          C.strokeStyle = "rgba(235,252,255," + (0.6 - 0.6 * q) + ")";
          C.stroke();
        }
      }),
    );
  }
}
function riverLife(add) {
  for (let i = 0; i < 4; i++)
    for (let n = 0; n < 6; n++) {
      const [x, y] = flockPoint(i, n, t);
      if (!inView(x, y, 52) || Math.abs(y - lane(x)) < 67) continue;
      const [u, v] = flockPoint(i, n, t - 0.13);
      const heading = Math.atan2((y - v) / k, x - u);
      add(y, () =>
        place(x, y, () => {
          C.save();
          C.scale(1, k);
          C.rotate(heading);
          for (let d of [-1, 1])
            for (let q = 0; q < 2; q++) {
              const f = (t * 1.05 + q * 0.5 + 0.15 * n) % 1;
              C.beginPath();
              C.moveTo(-2 - f * 11, d * (5 + f * 6));
              C.quadraticCurveTo(
                -10 - f * 13,
                d * (6 + f * 6),
                -17 - f * 13,
                d * (11 + f * 4),
              );
              C.strokeStyle = "rgba(228,253,255," + 0.68 * (1 - f) + ")";
              C.lineWidth = 1.55;
              C.stroke();
            }
          C.restore();
          const scale = n === 0 ? 1.12 : 0.72;
          C.scale(scale * (cos(heading) < 0 ? -1 : 1), scale);
          duck(n === 0, 0.65 * sin(t * 4 + n));
        }),
      );
    }
}
function findFlock() {
  let best = [0, 0],
    score = -Infinity;
  for (let i = 0; i < 4; i++) {
    const [x, y] = flockPoint(i, 0, t);
    const cost = Math.abs(y - 60) + Math.max(0, x - 915) * 0.6;
    if (-cost > score) {
      best = [x, y];
      score = -cost;
    }
  }
  tour(best[0], best[1] + 24, 358);
}
// Each front garden starts at the threshold and ends at an open gate.
const windowLife = {};
let windowEpoch = 0;
function neighbor(wide, which) {
  const resident = (windowLife[which] ??= {
    brain: mind(130 + which),
    start: -((which * 6.37) % 20),
  });
  if (which === 0 && resident.start < windowEpoch) resident.start = windowEpoch;
  if (resident.next == null || t > resident.next) {
    if (resident.next != null) resident.start = t;
    resident.next = resident.start + 17 + resident.brain.roll() * 26;
    resident.hold = 5.8 + resident.brain.roll() * 5;
  }
  const phase = ((t - resident.start) * 8) / resident.hold;
  if (phase > 8) return;
  const smooth = (z) => {
    z = clamp(z, 0, 1);
    return z * z * (3 - 2 * z);
  };
  const open = smooth(phase / 0.9) * smooth((8 - phase) / 0.9);
  const peek = smooth((phase - 0.65) / 0.95) * smooth((7.3 - phase) / 0.92);
  const W = wide ? 72 : 62,
    B = wide ? 53 : 47;
  wall(0, W, B, 6, () => {
    C.translate(2 * W * (which % 2 ? 0.7 : 0.3), -32);
    r(-7, 0, 14, 21, dark > 0.5 ? "#583932" : "#374753");
    C.save();
    C.beginPath();
    C.rect(-7, 0, 14, 21);
    C.clip();
    C.translate(sin(phase * 1.3) * 2, 19 * (1 - peek));
    const m = household[which] ?? household.at(-1);
    oval(0, 20, 7, 6, m.coat);
    place(0, 11.45, () => {
      C.scale(0.93, 0.93);
      C.translate(0, 35.6);
      winterHead(m, cos(phase) > 0.1 ? 1 : -1, 0.4, 0);
    });
    for (const d of [-1, 1]) oval(d * 4, 20, 2, 1.4, m.skin);
    C.restore();
    for (let d of [-1, 1]) {
      C.save();
      C.translate(d * 7, 0);
      C.transform(-d * cos(open * 2.35), -open * 0.34, 0, 1, 0, 0);
      r(0, 0, 7, 21, dark > 0.5 ? "#fcca83de" : "#608197ec");
      r(0, 7, 7, 1, "#574337");
      r(5.8, 0, 1.2, 21, "#574337");
      r(0, 0, 7, 1, sand);
      r(0, 20, 7, 1, sand);
      C.restore();
    }
  });
}
function vehicle(model) {
  const bus = model === 0,
    pickup = model === 1,
    camper = model === 3;
  const len = camper ? 37 : bus ? 31 : pickup ? 27 : 21,
    wd = camper ? 15 : 11;
  const paint = ["#248883ff", "#c44032ff", "#ec9f29ff", "#268c7bff"][model];
  const trim = ["#125757ff", "#893425ff", "#af641aff", "#1b6359ff"][model];
  const roof = "#fff6dcff";
  oval(0, 3, len + 11, 15, "#22273d40");
  cube(len, wd, 3, 10, paint, trim, paint);
  wall(0, len, wd, 4, (n) => r(0, -3, n, 2, roof));
  if (camper || bus) {
    cube(len - 1, wd, 12, 16, roof, "#dcdbcfff", roof);
    both(len - 1, wd, 13, (n, side) => {
      const count = side ? 1 : camper ? 3 : 5;
      for (let j = 0; j < count; j++) {
        const w = (n - 4) / count;
        r(3 + j * w, -13, w - 2, 11, "#133847ff");
        r(4 + j * w, -12, w - 5, 3, "#6b9aa3ff");
        if (camper && !side && j < 2) r(3 + j * w, -12, 6, 9, "#fbd298ff");
      }
      if (camper && !side) {
        r(35, -14, 14, 20, "#365754");
        r(36, -13, 12, 18, "#f1e7cfff");
        r(38, -12, 8, 7, "#355464");
      }
    });
    if (camper) {
      box(-27, -11, 39, 22, 28, 8, "#a16a38", "#6b4437", "#f4a246ff");
      for (let i of [-20, 5]) {
        box(i, -12, 2, 24, 36, 1.4, ink, ink, ink);
        line(i - 11, Y(i, 12) - 28, i - 11, Y(i, 12) - 36, ink, 2);
      }
      box(17, -8, 10, 16, 28, 3, "#c0c6c7", "#68665d", roof);
    }
  } else if (pickup) {
    box(-25, -9, 24, 18, 13, 1, trim, trim, "#4d3831ff");
    for (let d of [-11, 9]) box(-26, d, 26, 2, 13, 5, paint, trim, paint);
    box(0, -10, 17, 20, 13, 13, paint, trim, paint);
    poly([-8, -20, 5, -14, 5, -5, -8, -11], "#29404cff");
    poly([7, -14, 27, -24, 27, -14, 7, -5], "#2a4b58ff");
    for (let j = 0; j < 3; j++)
      box(-23, -7 + 5 * j, 19, 4, 14, 4, "#825932", "#a4784e", "#ce9960ff");
  } else {
    poly([-25, -14, -13, -23, 6, -14, 12, -2], "#2f4e62ff");
    poly([-13, -23, 6, -14, 23, -22, 4, -31], paint);
    poly([6, -14, 23, -22, 32, -7, 12, 2], "#386070ff");
    line(-5, -19, -5, -7, paint, 2);
    box(-4, -3, 8, 6, 23, 4, "#f5eede", "#cc962a", roof);
  }
  for (const u of [-len + 8, len - 8]) {
    const x = u - wd,
      y = Y(u, wd) - 3;
    oval(x, y, 5.6, 6.6, "#1b2430ff");
    oval(x, y, 3.2, 3.8, "#d1d6dcff");
    oval(x, y, 1.4, 1.7, "#505666ff");
  }
  wall(1, len, wd, 2, (n) => {
    r(0, -3, n, 2, "#b8bfbdff");
    for (let x of [1, n - 6]) r(x, -9, 5, 4, "#fff4c4ff");
    r(7, -8, n - 14, 4, "#26303aff");
  });
}
function littleCyclist(id, a) {
  const dx = -sin(a),
    dy = cos(a);
  const shirt = id ? "#fb7045" : "#39b7c8",
    frame = id ? "#2188c4" : "#e34d3b";
  const P = (u, v, z) => [u * dx - v * dy, (u * dy + v * dx) * k - z];
  const phase = (-a * 136) / 6.6;
  oval(0, 0, 14 * Math.abs(dx) + 4, 4 + Math.abs(dy) * 3, "#24223440");
  function rod(a, b, c, width = 1.6) {
    line(...P(...a), ...P(...b), c, width);
  }
  for (const wheel of [-10, 10]) {
    for (let j = 0; j < 16; j++) {
      const b = (j * pi) / 8,
        spoke = (q) => [wheel + 6.6 * cos(q), 0, 6.6 + 6.6 * sin(q)];
      rod(spoke(b), spoke(b + pi / 8), "#162436", 1.7);
      if (j % 4 === 0) rod([wheel, 0, 6.6], spoke(b + phase), "#effaff", 0.65);
    }
  }
  const crank = [0, 0, 6],
    seat = [-3, 0, 16],
    bar = [7, 0, 16];
  for (const b of [[-10, 0, 6], seat, bar]) rod(crank, b, frame, 2);
  rod(seat, bar, frame);
  rod(seat, [-10, 0, 6], frame);
  rod(bar, [10, 0, 6], frame, 2);
  rod([7, -4, 17], [7, 4, 17], ink);
  for (const d of [-1, 1]) {
    const foot = [3 * d * cos(phase), d * 2.7, 6 + 3 * d * sin(phase)];
    const knee = [3 + foot[0] * 0.4, 3 * d, 12 + foot[2] * 0.42];
    rod(seat, knee, "#293348", 3.3);
    rod(knee, foot, "#253047", 3);
    rod(foot, [foot[0] + 3, d * 2.7, foot[2]], "#f9f8ea", 2);
  }
  const shoulders = [1, 0, 24 + 0.42 * cos(phase * 2)];
  rod(seat, shoulders, shirt, 8);
  rod([-2.2, 0, 17.5], [-1.95, 0, 18.1], id ? "#fff1ca" : "#235078", 8.2);
  if (id) rod([-5, 0, 20], [-3, 0, 24], "#473e68", 5.2);
  for (const d of [-1, 1]) {
    rod(shoulders, [4, d * 4, 20], id ? "#fff5ce" : shirt, 3.4);
    rod([4, d * 4, 20], [7, d * 4, 17], shirt, 2.7);
    oval(...P(7, d * 4, 17), 1.4, 1.4, "#f6ba83");
  }
  const [hx, hy] = P(2, 0, 29 + 0.42 * cos(phase * 2));
  oval(hx, hy, 5, 5.5, id ? "#39272a" : "#894938");
  if (dy > -0.55) {
    oval(hx + dx * 1.6, hy + 1, 4, 4.2, id ? "#d39465" : "#f5c293");
    for (const d of [-1, 1])
      if (d === 1 || dy > 0.6)
        oval(hx + dx * 3 + d * dy * 1.7, hy + 0.2, 0.56, 0.81, ink);
    line(
      hx + dx * 2.7 - 0.85,
      hy + 2.9,
      hx + dx * 2.7 + 0.85,
      hy + 2.75,
      "#94433c",
      0.7,
    );
    oval(hx - dx * 1.4, hy + 1.5, 1.26, 1.35, id ? "#d39465" : "#f5c293");
  }
  oval(hx, hy - 3, 5.8, 3.6, id ? "#ffca28" : "#2750a4");
  line(hx - 4, hy - 4, hx + 2, hy - 5, "#ffffed", 1.2);
  for (const d of [-1, 1]) oval(hx + d * 2, hy - 2.6, 1.18, 0.59, "#17243588");
}
function campLife(add) {
  const { x, y } = camp;
  if (!inView(x, y)) return;
  add(y + 27, () =>
    place(x + 2, y + 26, () => {
      shine(0, -3, 96, 51, "#ff7b13", 0.26 + dark * (0.5 + 0.09 * sin(t * 9)));
      for (let i = 0; i < 8; i++) {
        const f = (t * 1.5 + i * 0.38) % 1;
        oval(
          sin(i * 3 + t * 4) * (6 - 3 * f),
          -f * 14,
          (1 - f) * 5,
          (1 - f) * 9,
          i % 2 ? "#ffd041" : "#ff6825",
        );
        oval(5 * sin(i + t + f), -f * 29, (1 - f) * 1.3, 1.3, "#ffcb52");
      }
    }),
  );
  add(y + 17, () =>
    place(x, y, () => {
      line(74, 11, 74, -54, "#6b5134", 2.5);
      garland(-48, -34, 74, -54, 10, 15);
    }),
  );
  for (let i = 0; i < 2; i++) {
    const a = cyclists[i].angle;
    const px = x + 136 * cos(a),
      py = y + 12 + 59 * sin(a);
    add(py, () => place(px, py, () => littleCyclist(i, a)));
  }
}
function beams(c) {
  if (dark < 0.01) return;
  C.save();
  C.translate(c.x, c.y);
  C.globalCompositeOperation = "screen";
  C.globalAlpha = dark;
  for (const [x, y, a, b] of c.lamps) {
    const g = C.createLinearGradient(x, y, a, b);
    g.addColorStop(0, "#ecfbff61");
    g.addColorStop(0.42, "#c2eaff22");
    g.addColorStop(1, "#d4edff00");
    C.beginPath();
    C.moveTo(x - 16, y);
    C.lineTo(x + 16, y);
    C.lineTo(a + 79, b);
    C.ellipse(a, b, 79, 36, 0, 0, pi);
    C.closePath();
    C.fillStyle = g;
    C.fill();
    shine(x, y, 50, 31, "#c6ebff", dark * 0.46);
    shine(a, b, 124, 66, "#c5efff", dark * 0.19);
  }
  C.restore();
}

function pool() {
  for (let j = 0; j < 4; j++)
    oval(0, -j, 69, 32, j === 3 ? "#ffdd9e" : "#af6f47");
  for (let j = 0; j < 4; j++)
    oval(0, -5 - j, 61, 28, j === 3 ? white : "#118890");
  oval(0, -8, 55, 25, "#0e8395");
  oval(0, -6, 52, 22, "#23bdc4");
  for (let j = 0; j < 155; j++) {
    let a = rand() * 6.28,
      d = rand();
    r(
      cos(a) * d * 49,
      sin(a) * d * 21 - 7,
      1 + rand() * 5,
      1,
      choose(["#6eebdb", "#a0f1da", "#20a4b9"]),
    );
  }
  for (let j = 0; j < 20; j++)
    oval(
      0,
      -10 - j,
      round(10 - j * 0.3),
      4,
      j % 3 === 0 ? "#ffe3a6" : "#ba7450",
    );
  oval(0, -30, 20, 8, "#9f6343");
  oval(0, -33, 22, 9, sand);
  oval(0, -33, 18, 7, "#33b4b1");
  r(-2, -49, 5, 17, sand);
}
function atRink(x, y) {
  return (
    Math.hypot((x - rink.x) / 184, (y - rink.y) / 88) < 1 ||
    (Math.abs(x-rink.x-rink.chalet.x)<59 && Math.abs(y-rink.y-rink.chalet.y+26)<53) ||
    (Math.abs(x-rink.x-rink.cocoa.x)<30 && Math.abs(y-rink.y-rink.cocoa.y+16)<28)
  );
}
function visitRink() {
  tour(rink.x-12, rink.y-31, 552);
}
function skateBadge() {
  oval(0, 0, 62, 62, "#abddec");
  poly([-31, -39, -4, -39, 0, -12, 12, 0, 36, 9, 39, 19, -34, 19], "#315472");
  for (let i = 0; i < 4; i++)
    line(-16 + i * 3, -26 + i * 7, -3 + i * 3, -30 + i * 7, "#ffecbe", 3);
  for (let x of [-21, 18]) r(x, 18, 5, 11, "#556377");
  line(-39, 29, 34, 29, "#fff", 5);
  line(34, 29, 42, 22, "#fff", 5);
}
function iceLife(add) {
  const {x,y,chalet,cocoa} = rink;
  if (!inView(x, y, 360)) return;
  add(y - 82, () =>
    place(x, y, () => {
      const [west,east]=rink.lamps;
      garland(west[0],west[1]+13,0,-100,10,12);
      garland(0,-100,east[0],east[1]+13,13,16);
      line(0, -99, 0, -79, ink, 2.4);
      for (let i = 0; i < 6; i++) {
        const f = (t * 0.24 + i / 6) % 1;
        oval(
          chalet.x+16 + f * 10 + sin(7 * f) * 3,
          chalet.y-79 - f * 42,
          2 + 6 * f,
          1 + 3 * f,
          "rgba(250,248,255," + 0.52 * (1 - f) + ")",
        );
      }
      shine(chalet.x-17,chalet.y-5,33,19,"#ffb34e",dark*.32);
    }),
  );
  add(y+cocoa.y+8, () =>
    place(x+cocoa.x, y+cocoa.y, () => {
      C.scale(.83,.83);
      stall(0, 0, .38);
    }),
  );
  add(y + 100, () => beams(rink));
  for (let i = 0; i < 10; i++) {
    const m = skaters[i],
      solo = i === 9;
    const lane = i < 5 ? 0 : i < 9 ? 1 : 2;
    const a = solo
      ? t * 1.52
      : t * [0.34, 0.42][lane] +
        ((i % 5) * 2 * pi) / (lane ? 4 : 5) +
        0.1 * sin(t * 1.05 + i);
    const radius = [143, 91, 26][lane],
      pulse = t * (2.5 + i * 0.12) + i * 2;
    const drift = solo ? 0 : sin(pulse) * 3;
    const dx = (radius + drift) * cos(a),
      dy = (radius * 0.408 + drift * k) * sin(a);
    const px = x + dx,
      py = y + dy;
    const spin = solo ? Math.max(0, sin(0.64 * t)) ** 2 : 0;
    const heading = a + spin * 2.7;
    turnTo(m, -sin(heading), 0.41 * cos(heading));
    Object.assign(m, {
      stride: 0,
      hop: 0,
      lift: 0,
      look: m.dir,
      bob: 1.15 * cos(pulse),
      smile: 0.52,
      talk: 0,
      hands: {},
    });
    for (const d of [-1, 1])
      m.hands[d] = [d * (12 + 4 * spin), -21 + sin(pulse + d) * 3 - 6 * spin];
    m.glide = sin(pulse);
    add(py, () =>
      place(px, py, () => {
        for (let j = 1; j <= 7; j++) {
          const b = a - j * 0.053,
            c = b + 0.053;
          line(
            radius * cos(b) - dx,
            radius * 0.408 * sin(b) - dy,
            radius * cos(c) - dx,
            radius * 0.408 * sin(c) - dy,
            "#ffffff8a",
            1,
          );
        }
        oval(1, 2, 8, 2, "#527c9573");
        C.save();
        C.scale(m.size, -m.size * 0.43);
        C.globalAlpha = 0.13;
        stroll(m);
        C.restore();
        C.scale(m.size, m.size);
        C.rotate(-0.16 * cos(a) + 0.045 * sin(pulse));
        stroll(m);
      }),
    );
  }
}
const fountain = sheet(320, 268);
C = fountain.getContext("2d");
C.scale(2, 2);
C.translate(80, 85);
pool();
const avatar = { ...person(outfit.shell, 0, "traveler"), side: 0, forward: 1 };

const cars = [0, 1, 2].map((n) => {
  const canvas = sheet(216, 186);
  const old = C;
  C = canvas.getContext("2d");
  C.scale(2, 2);
  C.translate(54, 58);
  C.scale(-1, 1);
  vehicle(n);
  C = old;
  return canvas;
});

let ratio = 1;
let w,
  h,
  scale,
  current = { x: 0, y: 58, z: 1 },
  target = { ...current },
  dark = 1,
  mode = "night",
  active = -1,
  focus = null,
  route = [],
  player = { x: 16, y: 58 },
  hover = -1,
  down = false;
const running = { motion: !reduced, speed: 1 };
function garland(x, y, u, v, count, depth = 11) {
  let last = [x, y];
  for (let j = 1; j <= count; j++) {
    let f = j / count,
      a = x + (u - x) * f,
      b = y + (v - y) * f + sin(pi * f) * depth;
    line(...last, a, b, "#322642");
    last = [a, b];
    if (j === count) continue;
    r(a, b, 1, 4, ink);
    let amber = j % 4 !== 2;
    r(a - 1, b + 3, 3, 4, amber ? "#ffbb58" : "#ffa381");
    shine(
      a,
      b + 5,
      16,
      16,
      amber ? "#ff7728" : "#ff4351",
      dark * (0.69 + 0.08 * sin(j + t * 3)),
    );
    r(a - 1, b + 3, 3, 3, dark > 0.4 ? "#fff4c4" : "#ffd57d");
  }
}
function facade(id, x, y) {
  place(x, y, () => {
    C.scale(layout[id][2], layout[id][2]);
    if (id === 0) {
      shine(-7, -138, 67, 61, "#ffb33a", dark * 0.26);
      const phase = t % 7;
      if (phase < 1.6) {
        C.save();
        C.beginPath();
        C.arc(-7, -138, 41, 0, 2 * pi);
        C.clip();
        const u = -80 + phase * 93;
        line(u, -180, u - 29, -96, "#ffffed66", 6);
        line(u + 8, -180, u - 21, -96, "#ffffee77", 1.5);
        C.restore();
      }
    }
    if (id === 5) {
      oval(91, -181, 2.4, 2.4, "#ff4838");
      shine(91, -181, 15, 15, "#ff5432", dark * (0.5 + 0.45 * cos(t * 3)));
    }
    if (id === 6) shine(-45, -59, 77, 47, "#ffae46", dark * 0.23);
    if (id === 1) construction();
    if (id === 2) {
      const pulse = reduced ? 0 : Math.pow(.5 + .5*cos(t*2.4),4);
      shine(-2, -144, 39, 33, "#ff6440", dark*(.17+.18*pulse));
      shine(-81, -36, 23, 27, "#ffb341", .43*dark);
      shine(-23, -9, 23, 27, "#ffb341", .43*dark);
      shine(-56, 26, 58, 23, "#ffb054", .38*dark);
    }
    if (id === 8) neighbor(false, 11);
    if (id === 3) {
      oval(0, -10, 38 + sin(t * 1.35) * 1.5, 15, "#34213235");
      shine(-92, -12, 48, 36, "#ff9730", 0.42 * dark);
    }
    if (id === 4) animateCampus();
  });
}
function stall(x, y, glow=.68) {
  place(x, y, () => {
    oval(2, 0, 36, 13, "#3b1a3b65");
    box(-19, -8, 38, 16, 0, 18, "#b43c28", "#722934", "#f4ad62");
    for (let a of [-24, 10]) {
      oval(a, -2, 5, 6, ink);
      oval(a, -2, 3, 4, "#be8273");
    }
    for (let a of [-25, 13, 24]) r(a, -42, 2, 27, "#4b2940");
    r(-15, -29, 12, 10, "#ed9551");
    r(-13, -32, 7, 3, ink);
    for (let j = 0; j < 3; j++) r(1 + j * 6, -20 + j * 3, 4, 5, white);
    for (let j = 0; j < 6; j++)
      box(
        -22 + j * 8,
        -11,
        8,
        22,
        36,
        5,
        j % 2 ? "#ef452c" : white,
        "#f5902c",
        j % 2 ? "#fe5632" : "#fff7cd",
      );
    garland(-32, -43, 15, -21, 6, 3);
    shine(0, -24, 57, 38, "#ff8634", dark * glow);
    for (let j = 0; j < 8; j++) {
      let a = (t * 0.57 + j / 8) % 1;
      r(
        -13 + sin(11 * a) * 4,
        -32 - 41 * a,
        3 + a * 5,
        3,
        "rgba(255,235,208," + (0.52 - a * 0.51) + ")",
      );
    }
  });
}
function visitStop() {
  tour(busStop.x - 10, busStop.y + 13, 249);
}
function nearStop(x, y) {
  return Math.abs(x + 107) < 10 && y > -119 && y < -64;
}
function cityBus(open, braking, loaded) {
  const jade = "#136d69ff",
    mint = "#2b9c89ff",
    ivory = "#fff2cdff",
    seal = "#142e3aff";
  oval(0, 4, 46, 16, "#1d2c3860");
  C.save();
  C.scale(-1, 1);
  cube(38, 13, 3, 33, mint, jade, ivory);
  box(-28, -8, 39, 16, 36, 2, "#b7bdaeff", "#a5aa9bff", "#e8e6d9ff");
  for (let i = 0; i < 5; i++) tile(-24 + i * 3, -6, 1.3, 12, "#8d9c9bff", 38.1);
  C.restore();
  // Front glass, destination display, two mirrors and dipped headlights.
  C.save();
  C.transform(1, k, 0, 1, -51, 25 * k);
  r(0, -35, 26, 23, seal);
  r(1, -29, 24, 16, "#326175ff");
  poly([2, -29, 20, -29, 2, -17], "#8ab5bd77");
  label("01 • CITY", 13, -30.8, 4.4, "#ffe29a");
  for (const s of [2, 17]) {
    r(s, -10, 7, 3.8, ivory);
    shine(s + 3, -8, 11, 7, "#ffcf80", dark * 0.68);
    line(s + 1, -14, s + 5, -18, seal, 0.8);
  }
  r(0, -5, 26, 2, "#254453ff");
  r(10, -8, 6, 3, "#f8ce60ff");
  C.restore();
  C.save();
  C.transform(1, -k, 0, 1, 0, 26 * k);
  r(-25, -36, 76, 25, ivory);
  r(-25, -34, 76, 20, seal);
  for (let j = 0; j < 4; j++) {
    const u = -6 + j * 14;
    r(u, -32, 12.5, 16, dark > 0.5 ? "#d39860ff" : "#68929eff");
    r(u, -32, 12.5, 3, "#fbe3af77");
    if (j === 1 || [0, 2, 3].indexOf(j) < loaded) {
      oval(u + 6, -21, 3.1, 3.8, "#463442ff");
      oval(u + 5.4, -20, 2.4, 2.6, "#d99059ff");
      oval(u + 6, -22, 3.3, 2.3, "#463442ff");
      r(u + 2, -18, 8, 2, "#394a62ff");
    }
    poly([u, -32, u + 7, -32, u, -20], "#c0f1f655");
  }
  r(-25, -12, 76, 1.4, "#ffbc4cff");
  r(-25, -5, 76, 2, jade);
  for (const u of [0, 38]) {
    oval(u, -3, 6.6, 6.5, seal);
    oval(u, -3, 3.8, 3.8, "#bcd4d6ff");
    oval(u, -3, 1.9, 1.9, "#475e64ff");
  }
  label("M  •  01", 19, -6.5, 4.8, ivory);
  r(48, -10, 3, 6, braking ? "#ff5647ff" : "#b6443bff");
  if (braking) shine(49, -7, 11, 9, "#ff4738", 0.86);
  // Door and stairs share the plane of the side wall. Leaves retract
  // inside the frame so neither panel sweeps through the front wheel.
  r(-25, -34, 18, 31, seal);
  r(-24, -32, 16, 28, "#775237ff");
  r(-23, -31, 14, 22, "#eab16aff");
  for (let i = 0; i < 3; i++) r(-24, -4.7 - i * 2.7, 16, 1.25, "#ffe4aaff");
  for (const x of [-23, -9]) line(x, -26, x, -10, "#fbca48ff", 1.3);
  const leaf = 8 * (1 - open);
  if (leaf > 0.05)
    for (const x of [-24, -8 - leaf]) {
      r(x, -33, leaf, 29, seal);
      if (leaf > 2) {
        paddedRect(x + 1, -31, leaf - 2, 21, 1, "#346276ff");
        r(x + 1, -30, leaf - 2, 3, "#abd7e2aa");
        r(x + 1, -9, leaf - 2, 3, jade);
        line(x + leaf * 0.5, -19, x + leaf * 0.5, -12, "#ffd575ff", 0.85);
      }
    }
  r(-24, -4, 16, 1.1, "#ffc54dff");
  C.restore();
  if (open > 0) shine(-11, 20, 22, 10, "#ffe395", open * (0.18 + dark * 0.4));
  line(-25, -7, -29, -10, seal, 1.5);
  paddedRect(-31, -12, 4, 6, 1.4, seal);
}
function busService(add) {
  const { bus } = traffic;
  const [x, y] = roadPoint(bus.u, 24 / (2 * k));
  if (inView(x, y, 120))
    add(y, () =>
      place(x, y, () => {
        C.scale(0.86, 0.86);
        cityBus(doors(bus), bus.braking, 6 - riders.length);
      }),
    );
  add(-66, () =>
    place(-107, -66, () => {
      oval(2, 0, 7, 2, shadow);
      line(0, 0, 0, -41, ink, 2.6);
      paddedRect(-10, -47, 20, 20, 5, "#fcf5ddff");
      paddedRect(-9, -46, 18, 18, 4, "#126ca6ff");
      paddedRect(-6, -43, 12, 10, 2, "#fcf5ddff");
      r(-4, -41, 8, 4, "#254252ff");
      for (const s of [-1, 1]) oval(s * 3, -34, 1.3, 1.7, ink);
      paddedRect(-7, -26, 14, 8, 2, "#fff3cfff");
      label("01", 0, -19.7, 6.8, ink);
    }),
  );
  for (const p of riders) {
    if (!inView(p.x, p.y, 65)) continue;
    add(p.y, () =>
      place(p.x, p.y, () => {
        const m = p.sprite;
        const stride = p.stride * 0.245 + p.id;
        Object.assign(m, {
          stride: sin(stride) * p.walk,
          lift: cos(stride) * p.walk,
          hop: 0,
          look: m.dir,
          bob: Math.abs(sin(stride)) * p.walk + 0.21 * sin(t * 2 + p.id),
          smile: 0.36,
          talk: 0,
          hands: {},
        });
        if (p.waiting && sin(t * 0.86 + p.id * 2) > 0.65) m.hands[1] = [6, -22];
        // The rider steps up into the lit interior, behind the door jamb.
        if (p.inside > 0) {
          C.beginPath();
          const inset = easeUnit(p.inside * 2.7);
          const half = 7 + 9 * (1 - inset);
          // Keep the rider behind the lintel until they clear the step.
          C.rect(
            stepPoint[0] - half - p.x,
            stepPoint[1] - 25 - p.y - 15 * (1 - inset),
            half * 2,
            60,
          );
          C.clip();
          C.translate(-3 * p.inside, -5 * p.inside);
          C.globalAlpha = 1 - p.inside;
        }
        paintLocal(m);
      }),
    );
  }
}
const showSpot = { x: -225, y: 181 };
function visitShow() {
  tour(showSpot.x, showSpot.y - 15, 255);
}
function streetShow(add) {
  const { x, y } = showSpot;
  if (!inView(x, y, 130)) return;
  const seq = Math.floor(t / 16),
    time = t % 16;
  const act = ((townSeed % 3) + seq + Math.floor(seq / 4)) % 3;
  const throwHeight = [33, 45, 38][act],
    speed = [0.82, 0.64, 0.73][act];
  const performing = easeUnit(time) * easeUnit((13 - time) / 1.5);
  const bow = easeUnit((time - 13) / 0.8) * easeUnit((15.5 - time) / 1.1);
  add(y, () =>
    place(x, y, () => {
      oval(0, 0, 28, 12, "#733349");
      oval(0, 0, 26, 10, "#e8aa58");
      oval(0, 0, 23, 9, "#a04647");
      const artist = local("#324778", 2, 0.82, "curls", "beret", "#ee553e");
      const beat = sin(t * speed * 2 * pi);
      Object.assign(artist, {
        stride: 0,
        lift: 0,
        hop: 0,
        look: 1,
        bob: performing * beat * 0.84,
        smile: 0.8,
        talk: 0,
        hands: {
          1: [13, -17 - performing * (8 + 3 * beat)],
          "-1": [-13, -17 - performing * (8 - 3 * beat)],
        },
      });
      C.save();
      C.rotate(bow * 0.39);
      paintLocal(artist);
      C.restore();
      for (let i = 0; i < 3; i++) {
        const u = (time * speed + i / 3) % 1;
        const bx =
          (i - 1) * 8 * (1 - performing) + performing * 11 * cos(u * 2 * pi);
        const by =
          -6 -
          performing * (14 + Math.abs(sin(u * 2 * pi)) * (throwHeight + i * 3));
        const color = ["#ff6045", "#60d9c8", "#ffd04a"][i];
        shine(bx, by, 11, 11, color, dark * 0.58);
        if (act === 1) {
          C.beginPath();
          C.arc(bx, by, 4, 0, pi * 2);
          C.strokeStyle = color;
          C.lineWidth = 1.6;
          C.stroke();
        } else {
          if (act === 2)
            line(
              bx,
              by,
              bx + sin(11 * t + i) * 7,
              by + cos(11 * t + i) * 7,
              "#fff3cf",
              2,
            );
          oval(bx, by, 3.3, 3.3, color);
          oval(bx - 1, by - 1, 0.9, 0.9, "#fff");
        }
      }
    }),
  );
  for (let j = 0; j < 4; j++) {
    const side = j < 2 ? -1 : 1,
      child = j === 1 || j === 2;
    const away =
      !child && j === (act === 1 ? 0 : 3)
        ? easeUnit((time - 11) / 3) * easeUnit((16 - time) / 2)
        : 0;
    const dx = side * ((child ? 13 : 29) + away * 26),
      dy = (child ? 22 : 14) + away * 11;
    const m = local(
      ["#48756b", "#ffa730", "#b45071", "#646ba9"][j],
      j + 2,
      child ? 0.54 : 0.75,
      j === 0 ? "bun" : "crop",
      child ? "pompom" : "knit",
      j % 2 ? "#b64934" : "#4391a8",
      { child },
    );
    if (away > 0.01 && time < 14) turnTo(m, side, 0.2);
    else turnTo(m, -dx, -dy);
    const cheer =
      Math.max(0, sin(t * 8 + j)) *
      (bow + performing * Math.max(0, sin(t * 2 + j)) ** 8);
    Object.assign(m, {
      stride: sin(t * 9) * away,
      lift: cos(t * 9) * away,
      hop: child ? cheer * 5 : 0,
      bob: sin(t * 2 + j) * 0.5,
      look: -side,
      talk: 0,
      smile: 0.7,
      hands: { [side]: [side * 9, -16 - 18 * cheer] },
    });
    add(y + dy, () => place(x + dx, y + dy, () => paintLocal(m)));
  }
}
// Cars travelling northeast expose the rear bodywork to the camera.
// Project ground corners before adding the height. Rotating a painted car
// instead would shear the roof, windows and wheels on a turn.
function turningCar(car, angle) {
  const H = car.model === 2 ? 27 : 22;
  const body = ["#326282","#b54e4a","#497767"][car.model];
  const roof = ["#77afd5","#f58b52","#8db9a0"][car.model];
  const u = cos(angle) + sin(angle), v = cos(angle) - sin(angle);
  const point = (side,back,height) => [side*v-back*u, k*(side*u+back*v)-height];
  function prism(width,rear,front,base,top,tail,glass) {
    const a=point(-width,rear,top),b=point(width,rear,top);
    const c=point(width,front,top),d=point(-width,front,top);
    poly([...a,...b,...point(width,rear,base),...point(-width,rear,base)],tail);
    poly([...b,...c,...point(width,front,base),...point(width,rear,base)],glass);
    poly([...a,...b,...c,...d],roof);
  }
  oval(-2,3,H*u+12*v,Math.max(6,(H*v+11*u)*k),"#171f3b48");
  prism(11,H,-H,4,14,body,body);
  prism(10,car.model===2?25:16,-13,14,24,"#213a4b","#264355");
  for(const a of [-10,2,14])
    if(a<14||car.model===2)line(...point(10,a,14),...point(10,a,24),roof,2.4);
  for(const a of [-H+7,H-7]){
    const [x,y]=point(11,a,4);
    oval(x,y,5.6*u,6.5,"#272432");
    oval(x,y,3*u,3.8,"#b7bfca");
  }
  line(...point(-11,H,5),...point(11,H,5),"#474660",2);
  line(...point(-4,H,8),...point(4,H,8),"#ffe7bb",3);
  for(const side of [-1,1]){
    line(...point(side*5,H,11),...point(side*10,H,11),car.braking?"#ff2414":"#ff4a39",4);
  }
  shine(...point(0,H,9),16,9,"#ff612f",car.braking ? .8 : .36*dark);
  shine(...point(0,-38,0),36,14,"#ffefbf",dark*.42);
}
function transit(add) {
  busService(add);
  streetShow(add);
  streetMusic(add);
  for (const car of traffic.cars) {
    if (car.bus) continue;
    const outbound = car.dir > 0;
    const {point:[x,y],turn} = drivewayPose(car);
    if (!inView(x, y, 86)) continue;
    add(y, () =>
      place(x, y, () => {
        C.scale(.76,.76);
        if (outbound) {
          turningCar(car,turn);
          if(car.wait){
            C.save();
            C.scale(1/.76,1/.76);
            driverCup(C,car);
            C.restore();
          }
        } else {
          if (car.braking) shine(26, -10, 19, 12, "#ff331e", .75);
          shine(-38, 18, 36, 14, "#ffefbf", dark*.42);
          C.drawImage(cars[car.model], -54, -58, 108, 93);
          if (car.braking) {
            const u = car.model === 2 ? 31 : 37;
            oval(u - 1, -14, 2.7, 1.9, "#ff4329");
            shine(u, -14, 11, 8, "#ff3222", 0.85);
          }
          for (const [u, v] of [
            [-30, 4],
            [-18, -2],
          ]) {
            shine(u, v, 12, 10, "#ffd472", dark * 0.75);
          }
        }
      }),
    );
  }
}
const vendors = [
  [
    "رها",
    "تصویرگر",
    2,
    "اون ساختمون با چهار تا تابلو روی پشت‌بومش رو دیدی؟ دیوارش شبیه غروب شهره.",
    "روی ساختمون بزن تا کارهای مهدی رو توی دریبل و بیهنس ببینی یا نوشته‌هاش رو توی مدیوم بخونی.",
    "#ffa345",
  ],
  [
    "نیما",
    "طراح حرکت",
    4,
    "من از موشن‌لب اومدم. اون حلقه‌های روی سقف رو دیدی؟",
    "اینجا قراره نمونه‌های موشن و ابزارهای هوش مصنوعی مهدی رو ببینی.",
    "#ad83fe",
  ],
  [
    "سارا",
    "طراح محصول",
    1,
    "بک‌تست رو می‌شناسی؟ ورودی‌اش سمت راست ساختمون کدام‌بروکره.",
    "دکمهٔ ادامه قبلاً توی منوی سه‌نقطه بود. حالا با پلی سبز کنار بک‌تست‌های تموم‌شده می‌تونی برگردی به چارت.",
    "#ff6587",
  ],
  [
    "کاوه",
    "معمار",
    3,
    "اون بالن راه‌راه رو دیدی؟ از اینجا می‌شه سوارش شد.",
    "اول می‌ریم پولکس، بعد کدام‌بروکر و محوطهٔ هوش مصنوعی. ایستگاه آخر هم راه‌های ارتباط با مهدیه.",
    "#4cd5c7",
  ],
  [
    "ترانه",
    "پژوهشگر",
    1,
    "مهدی رو جلوی کدام‌بروکر دیدی؟ هنوز داره روی طرحش کار می‌کنه.",
    "کافیه روی مهدی بزنی تا کارها و تجربه‌هاش رو ببینی.",
    "#ffbd55",
  ],
  [
    "آرین",
    "پستچی",
    2,
    "این وقت شب میدون خیلی شلوغه. من هنوز چندتا نامه دارم!",
    "برای پیام دادن به مهدی، ساختمون با نشان پاکت رو پیدا کن. ایمیل و لینکدینش همون‌جاست.",
    "#55b6fd",
  ],
];
const routines = [
  [
    "artist",
    10,
    8,
    [
      [-77, 12],
      [-82, -7],
      [-88, 9],
    ],
  ],
  [
    "dj",
    19,
    5,
    [
      [171, 191],
      [203, 202],
      [223, 204],
      [196, 209],
    ],
  ],
  [
    "researcher",
    16,
    4,
    [
      [-188, -52],
      [-229, -72],
      [-185, -53],
    ],
  ],
  [
    "architect",
    13,
    6,
    [
      [-166, 104],
      [-191, 119],
      [-172, 109],
    ],
  ],
  [
    "analyst",
    21,
    3,
    [
      [182, -48],
      [220, -65],
      [266, -84],
      [219, -64],
    ],
  ],
  [
    "post",
    28,
    2,
    [
      [107, 180],
      [67, 198],
      [8, 220],
      [62, 203],
    ],
  ],
];
// Keep the residents close to their respective doors.
for (const [i, [, , , path]] of routines.entries()) {
  const [dx, dy] = [
    [0, 0],
    [151, 10],
    [-116, -148],
    [-178, 44],
    [93, -53],
    [-58, 58],
  ][i];
  for (const p of path) {
    p[0] += dx;
    p[1] += dy;
  }
}
const citizens = vendors.map((data, i) => {
  let [role, pace, pause, path] = routines[i],
    [x, y] = path[0];
  return {
    i,
    data,
    sprite: {
      ...person(data[5], i + 1, role),
      ...[
        { hair: "#482337" },
        { hair: "#703d29" },
        { hair: "#70352b", skin: "#f6bb91" },
        { accessory: "beard" },
        { hair: "#282434" },
        { hair: "#573222" },
      ][i],
    },
    x,
    y,
    met: false,
    step: 0,
    pace,
    pause,
    path,
    rest: i * 0.75,
    next: 1,
  };
});

let friend = null,
  overPerson = null,
  replyTime = 0,
  oldView = null;
const talk = $(".mt-talk"),
  lines = $(".mt-lines"),
  choices = $(".mt-choices");
const dots = citizens.slice(0, 1).map((_, i) => {
  let b = document.createElement("button");
  b.innerHTML = "<b>•••</b>";
  b.setAttribute("aria-label", "گفت‌وگو با " + citizens[i].data[0]);
  b.onclick = () => sayHi(citizens[i]);
  $(".mt-tips").append(b);
  return b;
});
function action(text, fn) {
  let n = document.createElement("button");
  n.textContent = text;
  n.onclick = fn;
  choices.append(n);
}
function speak(text, question = "", details = false) {
  lines.replaceChildren();
  for (let message of [question, text])
    if (message) {
      let p = document.createElement("p");
      p.dir = "auto";
      p.textContent = message;
      lines.append(p);
    }
  const p = friend,
    d = p.data;
  choices.replaceChildren();
  if (!details) action("بیشتر بگو", () => speak(d[4], "بیشتر بگو", true));
  else
    action("نشونم بده", () =>
      open(d[2], true, p.i === 2 ? "backtest" : p.i === 1 ? "motion" : ""),
    );
  action("فعلاً!", goodbye);
}
function react() {
  replyTime = performance.now();
}
function frameChat() {
  target.z = clamp(1.7 / scale, 1.35, 3.3);
  let ratio = target.z * scale;
  target.x = clamp(
    friend.x + (w <= 620 ? 0 : 145 / ratio),
    -1279 + w / 2 / ratio,
    1279 - w / 2 / ratio,
  );
  target.y = friend.y - 24 + (w <= 620 ? 100 / ratio : 0);
}
function sayHi(p) {
  if (destination) stand();
  let view = oldView || { ...target };
  close(false);
  oldView = view;
  friend = p;
  cancelRoute();

  frameChat();
  talk.hidden = false;
  root.dataset.talk = "true";
  let d = p.data;
  $(".mt-talk b").textContent = d[0];
  $(".mt-talk small").textContent = d[1] + " · شخصیت مجازی";
  portrait($(".mt-talk canvas"), p.sprite);

  speak(d[3]);
  p.met = true;
  react();
  save();
}
function goodbye() {
  if (!friend) return;
  friend = null;
  talk.hidden = true;
  root.dataset.talk = "false";
  if (oldView) target = { ...oldView };
  oldView = null;
  overPerson = null;
}
$(".mt-talk header button").onclick = () => {
  goodbye();
  save();
};
let nextCitizen = 0;
$(".mt-meet").onclick = () => sayHi(citizens[nextCitizen++ % citizens.length]);
function getPerson(x, y) {
  let best = null,
    min = Infinity;
  for (let p of citizens) {
    let d = Math.hypot(x - p.x, (y - p.y + 16) * 0.8);
    if (d < min && d < clamp(17 / (current.z * scale), 12, 33)) {
      min = d;
      best = p;
    }
  }
  return best;
}
function fillCity(add, ms) {
  for (const p of citizens) {
    if (
      Math.abs(p.x - current.x) * scale * current.z > w / 2 + 40 ||
      Math.abs(p.y - current.y) * scale * current.z > h / 2 + 60
    )
      continue;
    add(p.y, () => {
      if (friend === p || p === overPerson) {
        oval(p.x, p.y, 15, 6, "#ffde87");
        oval(p.x, p.y, 12, 4, "#9f6a61");
      }
      drawHuman(p.x, p.y, p.sprite, p.step, false, true);
      if (friend === p && running.motion && ms - replyTime < 2200) {
        let u = (ms - replyTime) / 2200;
        {
          let x = p.x + 11,
            y = p.y - 19;
          line(x, y, x + 6 + sin(u * 24) * 4, y - 10, "#ffbd7d", 4);
        }
      }
    });
  }
}
const pins = sites.map(([name, a, b, d, c], i) => {
  let n = document.createElement("button");
  n.className = i === 4 ? "mt-pin campus-pin" : "mt-pin";
  n.style.setProperty("--mark", c);
  n.innerHTML = "<i></i>" + name;
  if (i === 2) {
    n.classList.add("mt-contact");
    n.setAttribute("aria-label", "Email & socials · Contact Mahdi");
    const icons = document.createElement("span");
    for (const domain of ["dribbble.com", "linkedin.com"]) {
      const icon = document.querySelector(`.mt-profiles a[href*="${domain}"] svg`);
      if (icon) icons.append(icon.cloneNode(true));
    }
    n.replaceChildren(icons, "Email & socials");
  }
  if (i === 3) {
    n.className = "mt-pin mt-tour";
    n.innerHTML = `
      <svg class="tour-balloon" aria-hidden="true" viewBox="0 0 28 32">
        <g stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
          <path fill="#fff2cf" d="M10 24C8 20 2 16 2 11a12 10 0 1 1 24 0c0 5-6 9-8 13Z"/>
          <path fill="#f05231" d="M12 24C11 20 7 15 7 10 7-2 21-2 21 10c0 5-4 10-5 14Z"/>
          <path fill="#7d3e2e" d="M10 26h8l-1 5h-6Z"/>
        </g>
        <circle cx="14" cy="11" r="4.6" fill="currentColor"/>
        <path fill="#fff8e3" d="M12.6 8.7v4.6l3.7-2.3Z"/>
      </svg>
      <span>Tour my work</span>
      <svg class="tour-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`;
    n.setAttribute("aria-label", "Tour my work by balloon");
  }
  n.onclick = () => open(i);
  $(".mt-pins").append(n);

  return n;
});
function resize() {
  if (down && (w !== root.clientWidth || h !== root.clientHeight))
    cancelGesture();
  w = root.clientWidth;
  h = root.clientHeight;
  if (!w || !h) return;
  const budget = economy ? 390000 : [620000, 1050000, 1800000][quality];
  root.dataset.render = economy || quality === 0 ? "light" : "full";
  ratio = Math.min(
    [w < 700 ? 1.35 : 1, 1.3, 1.75][quality],
    Math.max(1, devicePixelRatio),
    Math.sqrt(budget / (w * h)),
  );
  if (world.width !== round(w * ratio)) world.width = round(w * ratio);
  if (world.height !== round(h * ratio)) world.height = round(h * ratio);
  wake();
  scale = Math.max(w / 2240, h / 1630, Math.min(w / 1560, h / 1270));
  if (w < 635) scale = Math.max(scale, Math.min(0.72, w / 644, h / 1088));
  if (active >= 0 && active !== 3) look(active);
  if (friend) frameChat();
}
function toMap(x, y) {
  let s = scale * current.z;
  return [(x - w / 2) / s + current.x, (y - h / 2) / s + current.y];
}
function look(id) {
  let { x, y } = builds[id];
  if ((id === 2 || id === 3) && w <= 620) {
    // Fit the whole landmark between the toolbar and the bottom sheet.
    // The sheet height varies with text wrapping and the user's font settings.
    const top = 64,
      bottom = h - 10 - panel.offsetHeight;
    const pixelsPerUnit = Math.min(
      1.95 * scale,
      (w - 32) / 230,
      Math.max(0.56, (bottom - top - 20) / (id === 3 ? 248 : 216)),
    );
    target.z = pixelsPerUnit / scale;
    target.x = x;
    target.y =
      y - (id === 3 ? 74 : 52) + (h - top - bottom) / (2 * pixelsPerUnit);
    return;
  }
  const available = w <= 620 ? w - 24 : w - Math.min(310, w * 0.42) - 48;
  const span = id === 4 ? 323 : 276;
  target.z = Math.min(
    w <= 620 ? 1.95 : 1.75,
    available / span / scale,
    Math.max(
      0.82,
      (h - (w <= 620 ? 305 : 88)) / (id === 1 || id === 4 ? 334 : 261) / scale,
    ),
  );
  target.x = x + (w > 620 ? Math.min(166, w * 0.22) / (scale * target.z) : 0);
  target.y =
    y -
    (id === 1 ? 78 : id === 4 ? 66 : id === 3 ? 74 : 45) +
    (w <= 620 ? 80 / (scale * target.z) : 0);
}
function close(recenter = true, continueTour = false) {
  stopStroll();
  if (!continueTour) {
    leaveCoffee();
    exitTour.hidden=true;
    delete root.dataset.touring;
    if (flight?.phase === "walk") cancelRoute();
    if (aboard) {
      const pad = mooring(flight?.phase === "exit" ? finalStop : 0);
      player.x = pad.x + 5;
      player.y = pad.y + 67;
      route = [];
    }
    aboard = false;
  }
  flight = null;
  tourStop = -1;
  panel.dataset.flight = "";
  focusGroup = null;
  goodbye();

  panel.hidden = true;
  active = -1;
  if (recenter) target = { x: 0, y: 58, z: 1 };
}
function open(id, remember = true, sub = "", stop = id === 3 ? 0 : -1) {
  close(false, stop > 0);
  tourStop = stop;
  if(stop>=0){
    root.dataset.touring="true";
    exitTour.hidden=false;
  }
  panel.dataset.flight = stop >= 0 ? "stop" : "";

  active = id;
  if (id === 3) {
    nextLocation();
    return;
  }
  const s = sites[id];
  const [title, category, description] = subpages[sub] || [s[0], s[5], s[6]];
  $(".mt-copy small").textContent = category;
  $(".mt-copy h2").textContent = title;
  $(".mt-copy p").textContent = description;
  $(".mt-copy p").hidden = !description;
  $(".mt-end span").textContent =
    stop < 0
      ? String(id + 1).padStart(2, "0") + " / " + sites.length
      : "Stop " + stop + " / " + (itinerary.length - 1);
  const cta =
    stop < 0
      ? "Next"
      : stop === itinerary.length - 1
        ? "Finish tour"
        : "Fly to " + sites[itinerary[stop + 1]][0];
  $(".mt-next-label").textContent = cta;
  $(".mt-end button").setAttribute(
    "aria-label",
    stop < 0 ? "Next location" : cta,
  );
  $(".mt-profiles").hidden = id !== 2;
  const related = $(".mt-related");
  related.replaceChildren();
  const links =
    id === 1
      ? [
          ["Kodam Broker", ""],
          ["BackTest", "backtest"],
        ]
      : id === 4
        ? [
            ["AI campus", ""],
            ["Skills", "skills"],
            ["Motion", "motion"],
          ]
        : [];
  for (let [name, key] of links) {
    const b = document.createElement("button");
    b.textContent = name;
    b.setAttribute("aria-pressed", sub === key);
    b.onclick = () => {
      open(id, true, key, tourStop);
      related
        .querySelector('[aria-pressed="true"]')
        .focus({ preventScroll: true });
    };
    related.append(b);
  }
  renderBuildingShot(id);
  const link = $(".detail-link");
  link.hidden = !s[7] || !!sub;
  if (s[7]) {
    link.href = s[7];
    link.textContent = id === 0 ? "Read case study ↗" : "Visit " + s[0] + " ↗";
  }
  panel.hidden = false;
  look(id);
  panel.scrollTop = 0;
  $(".mt-close").focus({ preventScroll: true });
  if (remember) save();
}
function renderBuildingShot(id) {
  const p = $(".mt-shot canvas").getContext("2d");
  p.fillStyle =
    [
      "#a0c2db",
      "#a5c9e6",
      mode === "night" ? "#c3c6ec" : "#bae2ee",
      mode === "night" ? "#a4a1cf" : "#a8def4",
      "#c3adeb",
      "#99d3d8",
      "#ffd2b8",
      "#f6c173",
      "#a4d5e5",
      "#bde2ce",
    ][id] || "#bdd7d7";
  p.fillRect(0, 0, 360, 195);
  p.imageSmoothingEnabled = true;
  const sc =
    (id === 3
      ? 0.67
      : id === 2
        ? 0.625
        : id === 4
          ? 0.68
          : id === 1
            ? 0.6
            : id === 0 || id >= 5
              ? 0.69
              : 0.84) / layout[id][2];
  buildingPreview(
    p,
    builds[id].o,
    180 - 160 * sc,
    (id === 3
      ? 148
      : id === 2
        ? 139
        : id === 4
          ? 137
          : id === 1
            ? 145
            : id >= 5 || id === 0
              ? 139
              : 126) -
      244 * sc,
    sc,
  );
}
function save() {
  try {
    localStorage.setItem("mahdi-light", mode);
  } catch {}
}
function light(key) {
  mode = key;
  root.dataset.time = key;
  all("[data-mode]").forEach((n) =>
    n.setAttribute("aria-pressed", n.dataset.mode === key),
  );
}
async function chooseLight(key) {
  requestedTheme = key;
  if (currentArt.name === key) return;
  try {
    const art = await loadTheme(key);
    if (requestedTheme !== key) {
      if (constrained) themes.delete(key);
      return;
    }
    if (art === currentArt) return;
    priorArt = currentArt;
    currentArt = art;
    light(key);
    if (active === 2 && !panel.hidden) renderBuildingShot(active);
    save();
    previousMarker = "";
    paintAtlas();
    wake();
  } catch (e) {
    console.warn("Could not switch city lighting", e);
  }
}
all("[data-mode]").forEach(
  (n) => (n.onclick = () => chooseLight(n.dataset.mode)),
);

$(".mt-close").onclick = () => {
  close();
  save();
};
$(".mt-end button").onclick = nextLocation;
function zoom(v) {
  if(visit && visit.follow){visit.follow=false;target={...current};}
  stopStroll();
  if (active !== -1 || focusGroup) close(false);
  if (!v) close();
  else
    target.z = zoomLimit(target.z * 1.3 ** v, { width: w, height: h, scale, ceiling:Math.max(current.z,target.z) });
}
all("[data-step]").forEach((n) => (n.onclick = () => zoom(+n.dataset.step)));
function hit(x, y) {
  if (!flight && tourStop < 1) {
    const b = mooring(0),
      dx = (x - b.x) / b.size,
      dy = (y - b.y) / b.size;
    if (
      (dx / 70) ** 2 + ((dy + 133) / 72) ** 2 < 1 ||
      (dy >= -95 && dy <= 0 && Math.abs(dx) < 18 - dy * 0.27)
    )
      return 3;
  }
  return builds.findIndex((b, i) => {
    let u = round(x - b.x + 160),
      v = round(y - b.y + 244);
    return u >= 0 && v >= 0 && u < 320 && v < 350 && opaqueAt(b.o, u, v);
  });
}
function cursor(e) {
  let rect = world.getBoundingClientRect();
  return toMap(e.clientX - rect.left, e.clientY - rect.top);
}
const cancelGesture = mapGestures(world, {
  read: () => ({ ...current, width: w, height: h, scale }),
  press() {
    stopStroll();
    focusGroup = null;
    down = true;
  },
  pinch() {
    if(visit)visit.follow=false;
    if (active !== -1 || friend) close(false);
    Object.assign(target, current);
    seatHover = null;
    overPerson = null;
    hover = -1;
  },
  move(view) {
    if(visit)visit.follow=false;
    if (active !== -1 || friend) return;
    Object.assign(current, view);
    Object.assign(target, view);
    hover = -1;
    world.style.cursor = "grabbing";
    wake();
  },
  release() {
    down = false;
    world.style.cursor = "grab";
    wake();
  },
  tap(e,twice) {
    // Upgrade the original route without re-hitting animated targets or
    // sending the traveller back to the start of the first grid cell.
    if(twice && player.lastWalk && route.length){
      player.run=true;
      player.lastWalk=false;
      return;
    }
    const before=route;
    player.lastWalk=false;
    selectPoint(e);
    player.lastWalk=before!==route && route.length>0;
  },
  hover(e) {
    const point = cursor(e),
      lastCoffee = coffeeHover,
      lastSeat = seatHover,
      lastPerson = overPerson,
      lastHover = hover;
    coffeeHover = coffeeHit(...point);
    seatHover = findBench(...point);
    overPerson = getPerson(...point);
    hover = overPerson ? -1 : hit(...point);
    world.style.cursor =
      coffeeHover ||
      hover >= 0 ||
      seatHover ||
      overPerson ||
      Math.hypot(point[0] - showSpot.x, point[1] - showSpot.y + 12) < 48 ||
      nearStop(...point) ||
      nearGuitar(...point) ||
      atFair(...point) ||
      mahdiHit(...point) ||
      groupAt(...point) ||
      passingFamily(...point) ||
      Math.hypot(point[0] - camp.x, (point[1] - camp.y) * 1.7) < 159 ||
      (Math.abs(point[0] - archX) < 165 &&
        Math.abs(point[1] - lane(point[0])) < 64) ||
      nearWater(...point) ||
      atRink(...point)
        ? "pointer"
        : "grab";
    if (
      lastCoffee !== coffeeHover ||
      lastSeat !== seatHover ||
      lastPerson !== overPerson ||
      lastHover !== hover
    )
      wake();
  },
});
window.addEventListener("blur", cancelGesture);
world.onpointerleave = () => {
  coffeeHover = false;
  seatHover = null;
  hover = -1;
  overPerson = null;
};
function selectPoint(e) {
  if((visit||coffee.open)&&coffeeHit(...cursor(e)))return;
  if(visit||coffee.open)leaveCoffee();
  if(flight?.phase==="walk"||flight?.phase==="board"){
    close(false);
    target={...current};
  }
  if (active !== -1 || friend) {
    close(active !== -1);
    save();
    return;
  }
  let [x, y] = cursor(e);
  if (coffeeHit(x, y)) return visitCoffee();
  if (hit(x, y) === 3) return open(3);
  if (nearStop(x, y)) return visitStop();
  if (nearGuitar(x, y)) {
    visitMusic();
    toggleMusic(!listening);
    return;
  }
  const bench = findBench(x, y);
  if (bench) return takeSeat(bench);
  if (mahdiHit(x, y)) return showProfile();
  let p = getPerson(x, y);
  if (p) {
    sayHi(p);
    return;
  }
  const group = groupAt(x, y);
  if (group) return visitGroup(group);
  if (Math.hypot(x - showSpot.x, y - showSpot.y + 12) < 48) return visitShow();
  const pair = passingFamily(x, y);
  if (pair && !atFair(x, y)) return followFamily(pair);
  if (atFair(x, y)) return visitFair();
  let id = hit(x, y);
  if (id === 1 && x > builds[1].x + 14 && y > builds[1].y - 72)
    return open(1, true, "backtest");
  if (id === 4 && Math.abs(x - builds[4].x) < 45) return open(4);
  if (id === 4) return open(4, true, x < builds[4].x ? "skills" : "motion");
  if (Math.hypot(x - camp.x, (y - camp.y) * 1.7) < 159)
    return tour(camp.x, camp.y, 420);
  if (Math.abs(x - archX) < 165 && Math.abs(y - lane(x)) < 64)
    return tour(archX, lane(archX) - 26, 445);
  if (nearWater(x, y)) return visitRiverbank(nearWater(x, y));
  if (atRink(x, y)) return visitRink();
  if (id !== -1) open(id);
  else {
    stand();
    walkTo(x, y);
  }
}
world.addEventListener(
  "wheel",
  (e) => {
    if (!e.deltaY || friend || active !== -1) return;
    e.preventDefault();
    zoom(
      clamp(
        -e.deltaY * (e.deltaMode === 1 ? 0.06 : e.ctrlKey ? 0.026 : 0.004),
        -0.65,
        0.65,
      ),
    );
  },
  { passive: false },
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !guide.open && !portfolio.open) {
    if(visit||coffee.open)return leaveCoffee();
    if (seated || destination) stand();
    close();
    save();
  }
});
function cancelRoute() {
  // Finish a committed crossing even if a chat or bench changes the destination.
  route = route[0]?.committed ? [route[0]] : [];
}
function walkTo(x, y, walker = player) {
  const onward = walker === player && route[0]?.committed ? route[0] : null;
  const start = onward || walker;
  const across = lateral(x, y);
  if (Math.abs(across) < curb) {
    const sign = Math.sign(across) || Math.sign(lateral(start.x, start.y));
    [x, y] = roadPoint(along(x, y), sign * curb);
  }
  const inStreet = (a) => Math.abs(a * 10 - roadY / (2 * k)) < 55;
  let v = (x, y) => [round((y / k + x) / 20), round((y / k - x) / 20)],
    p = v(start.x, start.y),
    dest = v(x, y),
    q = [p],
    seen = new Map([[p.join(), null]]),
    near = p,
    dist = Infinity;
  for (let j = 0; j < q.length; j++) {
    let [a, b] = q[j],
      d = Math.hypot(a - dest[0], b - dest[1]);
    if (!inStreet(a) && d < dist) {
      near = q[j];
      dist = d;
    }
    if (d === 0) break;
    for (let [u, v] of [
      [a + 1, b],
      [a - 1, b],
      [a, b + 1],
      [a, b - 1],
      [a + 1, b + 1],
      [a - 1, b - 1],
      [a - 1, b + 1],
      [a + 1, b - 1],
    ]) {
      const key = u + "," + v;
      if (seen.has(key) || Math.abs(u - v) > 106 || Math.abs(u + v) > 182)
        continue;
      const x = (u - v) * 10,
        y = Y(u * 10, v * 10);
      if (
        (inStreet(a) || inStreet(u)) &&
        (b !== v || !crossings.some((c) => Math.abs(along(x, y) - c) <= 5))
      )
        continue;
      if (
        homes.some(
          ([a, b, s]) => Math.abs(x - a) + Math.abs(y - b) / k < 117 * s,
        )
      )
        continue;
      if (
        Math.hypot(x - showSpot.x, (y - showSpot.y - 7) * 1.6) < 42 ||
        blocksKiosk(x, y) ||
        Math.hypot(u, v) < 4.5 ||
        Math.hypot(x - fair.x, (y - fair.y - 14) * 1.9) < 123 ||
        atRink(x, y) ||
        Math.hypot(x - mahdi.x, (y - mahdi.y) / k) < 22
      )
        continue;
      if (Math.abs(x - creek(y)) < 60 && Math.abs(y - lane(x)) > 62) continue;
      if (
        layout.some(
          ([a, b, s]) => Math.abs(x - a) + Math.abs(y - b) / k < 130 * s,
        )
      )
        continue;
      q.push([u, v]);
      seen.set(key, q[j]);
    }
  }
  let path = [];
  while (near) {
    path.unshift({
      x: (near[0] - near[1]) * 10,
      y: Y(near[0] * 10, near[1] * 10),
    });
    near = seen.get(near.join());
  }
  // One uninterrupted curb-to-curb leg, routed down the stripes.
  for (let i = 1; i < path.length; i++) {
    if (Math.abs(lateral(path[i].x, path[i].y)) >= 55) continue;
    const u = crossings.find(
      (c) => Math.abs(along(path[i].x, path[i].y) - c) <= 5,
    );
    let end = i;
    while (
      end < path.length &&
      Math.abs(lateral(path[end].x, path[end].y)) < 55
    )
      end++;
    path.splice(i, end - i);
    path[i].gate = u;
  }
  if (onward) path.unshift(onward);
  if (walker === player) {
    player.run=false;
    if(path.length>1 && !onward && path[0].gate==null && path[1].gate==null){
      const [a,b]=path;
      if((a.x-start.x)*(b.x-a.x)+(a.y-start.y)*(b.y-a.y)<=0)path.shift();
    }
    route=path;
  }
  return path;
}

let destination = null,
  seated = null,
  seatHover = null,
  sitting = 0,
  seatBase = null,
  settleTime = 0;
function findBench(x, y) {
  return benches.find(
    (b) => Math.abs(x - b.x) < 20 && Math.abs(y - b.y + 8) < 14,
  );
}
function takeSeat(b, focus = false) {
  stopStroll();
  if (!focus && (seated === b || destination === b)) {
    stand();
    return;
  }
  stand();
  focusGroup = null;
  destination = b;
  const foot = { x: b.x - b.s * b.front * 8, y: b.y + k * b.front * 8 };
  // Walk around an end when approaching from behind the backrest.
  if ((player.y - b.y - k * b.s * (player.x - b.x)) * b.front < 0) {
    const d = Math.sign((player.x - b.x) * b.s + (player.y - b.y) / k) || 1;
    walkTo(b.x + b.s * d * 26, b.y + k * d * 26);
    route.push({ x: foot.x + b.s * d * 24, y: foot.y + k * d * 24 });
  } else walkTo(foot.x, foot.y);
  route.push(foot);
  if (focus) target = { x: b.x, y: b.y - 20, z: clamp(2.85 / scale, 1.2, 4) };
  statusButton("Cancel run");
}
function stand() {
  if (destination) cancelRoute();
  destination = seated = null;
  statusButton();
}
function statusButton(text) {
  const b = $("#activity");
  b.hidden = !text;
  b.textContent = text || "";
}
function seatUpdate(add, dt) {
  if (destination && !route.length) {
    seated = seatBase = destination;
    settleTime = 0;
    destination = null;

    statusButton("Stand up");
  }
  if (seated)
    turnTo(
      avatar,
      -seated.s * seated.front,
      k * seated.front,
      reduced ? undefined : dt,
    );
  settleTime += dt;
  const amount = seated ? 1 : 0;
  if (reduced || !running.motion) sitting = amount;
  else if (!seated || settleTime > 0.27)
    sitting = clamp(sitting + (seated ? dt / 0.53 : -dt / 0.43), 0, 1);
  avatar.sit = smooth(sitting);
  if (seatBase) {
    const offset = seatBase.front * 8 * (1 - avatar.sit);
    player.x = seatBase.x - seatBase.s * offset;
    player.y = seatBase.y + k * offset;
    if (!seated && !sitting) seatBase = null;
  }
  avatar.wave =
    !flight &&
    !visit &&
    !aboard &&
    !seated &&
    !route.length &&
    player.waveUntil > t + 0.1 &&
    player.waveUntil < t + 1.06;
  const bench = seatHover || destination;
  if (bench && bench !== seated && !friend && active < 0) {
    add(bench.y + 1, () => {
      oval(bench.x, bench.y + 2, 21, 6, "#ffcf704f");
      C.beginPath();
      C.ellipse(bench.x, bench.y + 2, 21, 7, 0, 0, 2 * pi);
      C.lineWidth = 1.6;
      C.strokeStyle = "#fff6c4";
      C.stroke();
    });
  }
}
$("#activity").onclick = stand;

function water() {
  C.drawImage(fountain, -80, -85, 160, 134);
  for (let j = -2; j <= 2; j++) {
    let a = j * 20,
      b = 24 + Math.abs(j) * 2;
    C.beginPath();
    C.moveTo(0, -34);
    C.quadraticCurveTo(a * 0.5, -78, a, b - 34);
    C.strokeStyle = "#c1fcff9a";
    C.lineWidth = 1.2;
    C.stroke();
    for (let n = 0; n < 10; n++) {
      let u = (n / 10 + t * 1.1 + j * 0.31 + 1) % 1;
      oval(a * u, -34 - 88 * u * (1 - u) + b * u * u, 0.88, 1.3, "#f1ffff");
    }
    let ripple = (t * 1.4 + j * 0.34 + 1) % 1;
    C.beginPath();
    C.ellipse(a, b - 34, ripple * 10, ripple * 4, 0, 0, pi * 2);
    C.strokeStyle = "rgba(210,255,255," + (0.76 - 0.72 * ripple) + ")";
    C.stroke();
  }
}
// The overview is sampled from the actual town layers, including the ice garden.
const overview = $(".village-map"),
  mini = overview.firstElementChild,
  mg = mini.getContext("2d");
const mapScale = 0.099;
function miniShape(g) {
  g.beginPath();
  g.moveTo(212, 2);
  g.lineTo(422, 141);
  g.lineTo(212, 280);
  g.lineTo(2, 141);
  g.closePath();
}
const atlas = sheet(mini.width, mini.height);
function paintAtlas() {
  const g = atlas.getContext("2d");
  g.save();
  miniShape(g);
  g.clip();
  g.translate(212, 141);
  g.scale(mapScale * 1.72, mapScale * 1.57);
  g.drawImage(currentArt.ground, -1280, -1050, 2560, 2100);

  const oldContext = C;
  C = g;
  place(fair.x, fair.y, () => {
    oval(0, -110, 87, 87, "#c64c4a");
    oval(0, -110, 69, 69, "#ffe7b5");
    for (let j = 0; j < 8; j++)
      line(
        0,
        -110,
        87 * cos((pi * j) / 4),
        -110 + 87 * sin((pi * j) / 4),
        "#c64c4a",
        7,
      );
  });
  C = oldContext;
  for (const o of objects) stamp(g, o, currentArt, o.left, o.top, o.w, o.h);
  const dock = mooring(0);
  drawAirship(g, dock.x, dock.y, dock.size);
  g.restore();
  miniShape(g);
  g.strokeStyle = "white";
  g.lineWidth = 12;
  g.stroke();
}
paintAtlas();
let previousMarker = "";
function updateMini() {
  if (w <= 700 || active !== -1 || friend) return;
  const x = round(212 + current.x * mapScale * 1.72),
    y = round(141 + current.y * mapScale * 1.57);
  const marker = x + "," + y;
  if (marker === previousMarker) return;
  previousMarker = marker;
  mg.clearRect(0, 0, 424, 282);
  mg.drawImage(atlas, 0, 0);
  mg.beginPath();
  mg.arc(x, y, 10, 0, pi * 2);
  mg.fillStyle = "#242629";
  mg.fill();
  mg.strokeStyle = "white";
  mg.lineWidth = 5;
  mg.stroke();
}
overview.onclick = (e) => {
  stopStroll();
  if (!e.detail) {
    $(".mt-index").click();
    return;
  }
  const rect = mini.getBoundingClientRect();
  const x =
      (((e.clientX - rect.left) * 424) / rect.width - 212) / (mapScale * 1.72),
    y =
      (((e.clientY - rect.top) * 282) / rect.height - 141) / (mapScale * 1.57);
  close(false);
  target = {
    x: clamp(x, -941, 941),
    y: clamp(y, -828, 828),
    z: Math.max(target.z, 1.35),
  };
};
const playerMarker = $(".mt-player");
function setHidden(el, value) {
  if (el.hidden !== value) el.hidden = value;
}
function position(el, x, y) {
  x = round(x);
  y = round(y);
  if (el.mapX !== x) {
    el.mapX = x;
    el.style.left = x + "px";
  }
  if (el.mapY !== y) {
    el.mapY = y;
    el.style.top = y + "px";
  }
}
// Use time on screen, independent of the town simulation speed.
// Only an explicit Find me replays the welcome cue.
const welcomeDuration=2.28;
let locatorTime = 0;
function drawLocator(s) {
  if (reduced || !running.motion || active !== -1 || avatar.sit>0 || locatorTime>=welcomeDuration) return;
  const phase=locatorTime/welcomeDuration;
  const r=12+14*(1-(1-phase)**3);
  C.save();
  C.translate(player.x,player.y);
  C.scale(1/s,.46/s);
  C.globalAlpha=.87*(1-phase)**2;
  C.beginPath();
  C.arc(0,0,r,0,pi*2);
  C.strokeStyle="#fff6d8";
  C.lineWidth=2.5;
  C.stroke();
  C.restore();
}
function followMarker(x,y,s) {
  const top = y - s * (34.3 - 3 * avatar.sit) - 6;
  playerMarker.classList.toggle(
    "locating",
    locatorTime < welcomeDuration && running.motion && !reduced,
  );
  setHidden(
    playerMarker,
    (active !== -1 && flight?.phase !== "walk" && flight?.phase !== "return") ||
      x < 0 ||
      x > w ||
      top < 12 ||
      top > h,
  );
  if (
    !playerMarker.hidden &&
    (playerMarker.mapX !== x || playerMarker.mapY !== top)
  ) {
    playerMarker.mapX = x;
    playerMarker.mapY = top;
    playerMarker.style.transform = "translate3d("+(x-4.5)+"px,"+(top-9)+"px,0)";
  }
}
const soundButton = $("#guitar-sound");
const music = $("#square-audio");
let listening = false;
function toggleMusic(on) {
  listening = on;
  soundButton.setAttribute("aria-pressed", String(on));
  soundButton.title = on ? "Mute street guitar" : "Listen to street guitar";
  if (on) {
    music.volume = 0;
    music.play().catch(() => {
      if (listening) toggleMusic(false);
    });
  } else music.pause();
}
soundButton.onclick = () => toggleMusic(!listening);
document.addEventListener("visibilitychange", () => {
  render.last = 0;
  wake();
  if (document.hidden) {
    cancelGesture();
    music.pause();
  } else if (listening) toggleMusic(true);
});
function hearSquare(dt) {
  if (!listening) return;
  const dist = Math.hypot(current.x - musician.x, (current.y - musician.y) / k);
  const volume =
    running.motion && !guide.open && !portfolio.open
      ? 0.64 * (1 - easeUnit(dist / 600))
      : 0;
  music.volume += (volume - music.volume) * (1 - Math.exp(-dt * 5));
}
function advancePlayer(dt) {
  if(avatar.drink?.phase==="release" && !flight && !visit && running.motion) return false;
  if (sitting > 0 && !seated) return false;
  const frameTime=dt;
  let moved = 0;
  if(!route.length)player.run=false;
  // Only sprint on the approach. Sitting, boarding and pickup have their own poses.
  const approaching=!!destination || flight?.phase==="walk" || visit?.phase==="walk";
  const strolling=!approaching && avatar.drink?.strolling;
  const walkSpeed=strolling?44:84;
  const runSpeed=138;
  const sprint=approaching || (player.run && !strolling);
  // The second tap keeps the first step. Load the legs, then push off
  // and open the stride without restarting the walking cycle.
  const launchTime=sprint ? Math.min(.36,(player.sprintTime||0)+dt) : 0;
  const drive=smooth(clamp((launchTime-.06)/.27,0,1));
  const baseSpeed=walkSpeed+(runSpeed-walkSpeed)*drive;
  const acceleration=strolling?245:365+145*drive;
  const braking=strolling?255:460;
  // Carry the unused portion of a frame into the next segment. A grid
  // corner must not introduce a one-frame pause or reset the walking cycle.
  while (dt > 0 && route.length) {
    const a = route[0],
      x = a.x - player.x,
      y = a.y - player.y;
    const len = Math.hypot(x, y);
    if (len < 0.001) {
      route.shift();
      continue;
    }
    const spatial=Math.hypot(x,y/k)/len;
    // Use projected ground distance for both cadence and speed.
    const remain=route.length<=4?route.reduce((sum,b,i)=>{
      const prev=route[i-1]||player;
      return sum+Math.hypot(b.x-prev.x,(b.y-prev.y)/k);
    },0):Infinity;
    const speed0=player.speed||0;
    // Retargeting a run with a single tap should ease back into a walk.
    const cruise=strolling?baseSpeed:Math.max(baseSpeed,speed0-dt*braking);
    const desired=Math.min(cruise,Math.sqrt(2*braking*remain)+3);
    let speed=Math.min(desired,speed0+dt*acceleration)/spatial;
    if(strolling) speed=Math.min(speed,walkSpeed/spatial);
    if (a.gate != null) {
      const clear = traffic.request(a.gate);
      if (!a.committed && !clear && running.motion) {
        turnTo(avatar, x, y, dt);
        break;
      }
      a.committed = true;
      speed = running.motion ? Math.max(speed, baseSpeed/spatial) : Infinity;
    } else if (route[1]?.gate != null && len < 17)
      traffic.request(route[1].gate);
    const segment = Math.min(dt, len / speed);
    turnTo(avatar, x, y, segment);
    const distance = speed === Infinity ? len : Math.min(len, speed * segment);
    moved += distance*spatial;
    player.speed=isFinite(speed)?speed*spatial:0;
    player.x += (x * distance) / len;
    player.y += (y * distance) / len;
    dt -= segment;
    if (len - distance < 0.001) route.shift();
  }
  if(!moved)player.speed=0;
  player.sprintTime=moved ? launchTime : 0;
  const load=smooth(Math.min(launchTime/.095,1));
  const push=1-smooth(clamp((launchTime-.095)/.265,0,1));
  avatar.launch=moved && sprint && running.motion && !reduced
    ? load*push*Math.min(1,player.speed/30)
    : (avatar.launch||0)*Math.exp(-frameTime*24);
  // Relax the running pose as actual ground speed drops near the goal.
  const targetRun=strolling?0:clamp((player.speed-walkSpeed)/(runSpeed-walkSpeed),0,1);
  avatar.run=Math.max(targetRun,(avatar.run||0)*Math.exp(-frameTime*12));
  const amplitude=moved?Math.min(1,player.speed/27):0;
  avatar.gait=(avatar.gait||0)+(amplitude-(avatar.gait||0))*(1-Math.exp(-frameTime*19));
  if(!moved && avatar.gait<.008){avatar.gait=0;player.step=0;}
  // Match the foot's planted travel to the actual ground distance per step.
  const stride=strolling ? 10.6 : 16;
  const length=stride+(24-stride)*avatar.run;
  avatar.stepLength=length;
  const walkCadence=strolling ? 4.5 : 5.35;
  const cadenceLimit=walkCadence+(5.9-walkCadence)*avatar.run;
  player.step=((player.step||0)+Math.min(moved/length,frameTime*cadenceLimit)*Math.PI)%(Math.PI*2);
  return moved > 0;
}
let frameId = 0;
function wake() {
  if (!frameId && !document.hidden && root.isConnected)
    frameId = requestAnimationFrame(render);
}
// Require sustained load before changing resolution. Slow recovery avoids
// repeated reallocations on devices that hover near a performance threshold.
let samples = 0,
  cost = 0,
  elapsed = 0,
  fastWindows = 0;
function monitorFrame(work, interval) {
  if (interval <= 0) return;
  interval = Math.min(interval, 250);
  samples++;
  cost += work;
  elapsed += interval;
  if (
    samples === 6 &&
    (cost > 6 * 55 || elapsed > 6 * 90) &&
    (quality > 0 || !economy)
  ) {
    quality = 0;
    economy = true;
    resize();
    samples = cost = elapsed = fastWindows = 0;
    return;
  }
  if (samples < 36) return;
  if (cost / samples > 26 || elapsed / samples > 42) {
    fastWindows = 0;
    if (quality > 0) {
      quality--;
      resize();
    } else if (!economy && (elapsed / samples > 48 || cost / samples > 35)) {
      economy = true;
      resize();
    }
  } else if (economy && cost / samples < 14 && elapsed / samples < 36) {
    if (++fastWindows >= 8) {
      economy = false;
      resize();
      fastWindows = 0;
    }
  } else if (
    !economy &&
    !constrained &&
    quality < 2 &&
    cost / samples < 11 &&
    elapsed / samples < 36
  ) {
    if (++fastWindows >= 6) {
      quality++;
      resize();
      fastWindows = 0;
    }
  } else fastWindows = 0;
  samples = cost = elapsed = 0;
}
// Reuse a pixel-aligned copy only while the camera is stationary.
let groundCache, groundKey;
function drawGround(s, dx, dy) {
  const key = groundKey;
  if (
    priorArt ||
    !key ||
    key.s !== s ||
    key.dx !== dx ||
    key.dy !== dy ||
    key.art !== currentArt ||
    key.ratio !== ratio ||
    key.w !== w ||
    key.h !== h
  ) {
    groundKey = { s, dx, dy, art: currentArt, ratio, w, h, valid: false };
    if (priorArt) {
      C.drawImage(priorArt.ground, -1280, -1050, 2560, 2100);
      C.globalAlpha = mode === "night" ? dark : 1 - dark;
    }
    C.drawImage(currentArt.ground, -1280, -1050, 2560, 2100);
    C.globalAlpha = 1;
    return;
  }
  if (!key.valid) {
    groundCache ??= sheet(world.width, world.height);
    if (groundCache.width !== world.width) groundCache.width = world.width;
    if (groundCache.height !== world.height) groundCache.height = world.height;
    const g = groundCache.getContext("2d", { alpha: false });
    g.setTransform(s * ratio, 0, 0, s * ratio, dx * ratio, dy * ratio);
    g.drawImage(currentArt.ground, -1280, -1050, 2560, 2100);
    key.valid = true;
  }
  C.save();
  C.setTransform(1, 0, 0, 1, 0, 0);
  C.drawImage(groundCache, 0, 0);
  C.restore();
}
const dynamicDraws = [];
function render(ms) {
  frameId = 0;
  if (
    !root.isConnected ||
    document.hidden ||
    !scale ||
    portfolio.open ||
    guide.open
  ) {
    if (listening) music.volume = 0;
    render.last = 0;
    return;
  }

  const changing =
    visit || flight ||
    down ||
    route.length ||
    Math.abs(current.z - target.z) > 0.002 ||
    Math.abs(current.x - target.x) > 0.5 ||
    Math.abs(current.y - target.y) > 0.5;
  const interval = render.last ? ms - render.last : 0;
  if (interval > 0 && interval < (changing && quality > 0 ? 14 : 31)) {
    wake();
    return;
  }
  const began = performance.now();
  frameNumber++;
  const dt = Math.max(0, Math.min(0.12, interval * 0.001));
  render.last = ms;
  const dtTown = running.motion ? dt * running.speed : 0;
  const steps = Math.max(1, Math.ceil(Math.max(dt, dtTown) / 0.05));
  let walking = false;
  for (let i = 0; i < steps; i++) {
    t += dtTown / steps;
    walking = advancePlayer(dt / steps);
    if (dtTown || !render.initialized) advanceTown(dtTown / steps);
    render.initialized = true;
  }
  advanceDrink(dtTown,walking);
  if (focusGroup) frameGroup(focusGroup);
  let rate =
    reduced || !running.motion ? 1 : 1 - Math.exp(-dt * (down ? 32 : 8));
  if(visit)advanceCoffee(dt);
  if(flight)advanceFlight(dt);
  else
    for (let v of ["x", "y", "z"]) {
      current[v] += (target[v] - current[v]) * rate;
      if (Math.abs(target[v] - current[v]) < (v === "z" ? 0.00005 : 0.015))
        current[v] = target[v];
    }
  dark += ((mode === "night" ? 1 : 0) - dark) * rate;
  if (priorArt && Math.abs(dark - (mode === "night" ? 1 : 0)) < 0.004) {
    dark = mode === "night" ? 1 : 0;
    if (constrained) themes.delete(priorArt.name);
    priorArt = null;
    wheelTime = -1;
  }
  let s = scale * current.z,
    dx = round(w / 2 - current.x * s),
    dy = round(h / 2 - current.y * s);
  C = ctx;
  C.imageSmoothingEnabled = true;
  C.imageSmoothingQuality = "low";
  current.x = clamp(
    current.x,
    -Math.max(0, 1278 - w / 2 / s),
    Math.max(0, 1278 - w / 2 / s),
  );
  dx = w / 2 - current.x * s;
  current.y = clamp(
    current.y,
    -Math.max(0, 1049 - h / 2 / s),
    Math.max(0, 1049 - h / 2 / s),
  );
  dy = h / 2 - current.y * s;
  C.setTransform(s * ratio, 0, 0, s * ratio, dx * ratio, dy * ratio);
  drawGround(s, dx, dy);
  const queue = dynamicDraws;
  queue.length = 0;
  function add(y, f) {
    queue.push({ depth: y, draw: f });
  }
  if (inView(0, 0, 110))
    add(7, () => {
      C.save();
      C.scale(0.83, 0.83);
      water();
      C.restore();
      shine(0, -14, 97, 46, "#19d7fa", 0.41 * dark);
      shine(0, -40, 34, 32, "#4fdcfd", 0.6 * dark);
    });

  if(inView(kiosk.x,kiosk.y,260))
    place(kiosk.x,kiosk.y,()=>paintDriveway(C,dark));
  if (inView(kiosk.x, kiosk.y, 122))
    add(kiosk.y + 12, () =>
      place(kiosk.x, kiosk.y, () => {
        shine(9, -18, 83, 52, "#ffa33d", .34 * dark);
        paintKiosk(C, reduced ? 0 : t, dark, coffeeHover, visit?.pose);
      }),
    );
  if (inView(-329, 61, 110))
    add(61, () =>
      place(-329, 61, () => {
        C.scale(0.7, 0.7);
        stall(0, 0);
      }),
    );
  if (inView(-145, -241, 110))
    add(-241, () =>
      place(-145, -241, () => {
        C.scale(0.65, 0.65);
        stall(0, 0);
      }),
    );
  iceLife(add);
  bridge(add);
  riverLife(add);
  riverWatch(add);
  campLife(add);
  fairLife(add);
  drawBins(add);
  if (!flight && !avatar.drink?.strolling && route.length) {
    const end = route.at(-1);
    oval(end.x, end.y, 9, 4, "#fff1c8");
    oval(end.x, end.y, 5, 2, "#f65022");
  }

  transit(add);
  streetLife(add);
  neighborhood(add);
  fillCity(add, ms);
  seatUpdate(add, dt);
  if (walking || route.length || active !== -1) locatorTime = welcomeDuration;
  else if (running.motion && !guide.open && !portfolio.open)
    locatorTime = Math.min(welcomeDuration, locatorTime + dt);
  if (!aboard && flight?.phase!=="board" && inView(player.x, player.y, 80))
    add(
      flight?.phase === "walk" && route.length <= 3
        ? Math.max(player.y + 1, builds[3].y + 28)
        : (Math.hypot(counter.x-player.x,counter.y-player.y)<19 ? kiosk.y+14 : player.y+1),
      () => {
        drawLocator(s);
        drawHuman(
          player.x,
          player.y,
          avatar,
          avatar.gait ? player.step : 0,
          true,
        );
      },
    );
  queue.sort((a, b) => a.depth - b.depth);
  // Merge the already sorted scenery with the visible moving actors.
  const left = -dx / s,
    top = -dy / s,
    right = (w - dx) / s,
    bottom = (h - dy) / s;
  let next = 0;
  for (const o of objects) {
    if (o.right < left || o.bottom < top || o.left > right || o.top > bottom)
      continue;
    while (next < queue.length && queue[next].depth < o.depth)
      queue[next++].draw();
    o.draw();
  }
  while (next < queue.length) queue[next++].draw();
  renderBalloon();
  if (dark > 0.001) {
    for (let [x, y] of lights) {
      if (
        Math.abs(x - current.x) * s > w * 0.5 + 85 * s ||
        Math.abs(y - current.y) * s > h * 0.5 + 90 * s
      )
        continue;
      shine(x, y, 39, 39, "#ffab56", dark * 0.52);
      shine(x, y, 16, 16, "#ffdf8a", dark * 0.74);
      r(x - 2, y - 2, 4, 5, "#fff8b6");
    }
    if (quality > 0) {
      C.save();
      C.setTransform(ratio, 0, 0, ratio, 0, 0);
      C.globalAlpha = dark;
      let horizon = C.createLinearGradient(0, 0, w * 0.5, h);
      horizon.addColorStop(0, "#ffeecc13");
      horizon.addColorStop(0.45, "#e84d810c");
      horizon.addColorStop(0.68, "#6132a00c");
      horizon.addColorStop(1, "#11264e20");
      r(0, 0, w, h, horizon);
      C.restore();
    }
  }
  for (let i = 0; i < 5; i++) {
    let x = ((t * 46 + 33 * i) % 2300) - 1200,
      y = -220 + sin(i * 4.2) * 23 + Math.sin(t * 0.8) * 11 + t * 0 + 0.21 * x;
    for (let q of [-1, 1])
      line(x, y, x + q * 7, y + sin(t * 8 + i) * 4 - 2, "#352c2d", 2);
  }
  anchorCoffee(dx,dy,s);
  followMarker(player.x * s + dx, player.y * s + dy, s);
  hearSquare(dt);
  updateMini();
  pins.forEach((n, i) => {
    let b = builds[i],
      x = b.x * s + dx,
      y = (b.y - sites[i][3] * layout[i][2]) * s + dy;
    if (i === 2) {
      // Point to the envelope's wing, clear of the roof and the mobile toolbar.
      const edge = w > 700 ? 74 : 6;
      const width = w <= 380 ? 124 : 144;
      const seal = (b.o.top + 34) * s + dy;
      const top = w > 700 ? 22 : 79;
      const center = Math.max(top, seal);
      // On short screens the toolbar can cover the envelope. Follow the eave instead.
      const offset = 73 * s + 10 + Math.min(38 * s, (center - seal) * 1.5);
      const flip = x + offset + width > w - 6;
      const anchor = x + (flip ? -offset : offset);
      setHidden(n, !!focusGroup || !!friend || active !== -1 ||
        x < edge || x > w || (flip && anchor < edge + width) ||
        b.o.bottom * s + dy < top + 12 || center > h - (w > 700 ? 65 : 110));
      if (!n.hidden) {
        n.classList.toggle("flip", flip);
        n.classList.toggle("over", hover === i);
        position(n, anchor, center);
      }
      return;
    }
    if (i === 3) {
      // Keep the tour available after panning and after the first flight.
      // Dock it beside the controls when the balloon is out of view.
      const anchored = w > 700 && x > 160 && x < w - 100 &&
        y > 124 && y < h - 86 && (x < w - 295 || y < h - 245);
      setHidden(n, !!focusGroup || !!friend || active !== -1 || !!visit || coffee.open);
      if (!n.hidden) {
        n.classList.toggle("edge", !anchored);
        n.classList.toggle("over", hover === i);
        if (anchored) position(n, x, y);
        else if (n.mapX != null) {
          n.style.left = n.style.top = "";
          n.mapX = n.mapY = null;
        }
      }
      return;
    }
    let width = i === 1 ? 56 : i === 4 ? 48 : 40;
    if (i === 0 && x < 245 + width && y < 105 && y > -10)
      y = (b.y + 84) * s + dy;
    if (i === 1 && y < 95 && y > -20) y = (b.y + 83) * s + dy;
    setHidden(
      n,
      !!focusGroup ||
        !!friend ||
        active !== -1 ||
        x < width ||
        x > w - width ||
        y < 29 ||
        y > h - 9 ||
        (y < 80 && x < 245 + width) ||
        (i >= 5 && current.z < 1.16 && (x < 110 || x > w - 110 || y < 90)) ||
        (y > h - 68 && (x < 275 + width || x > w - 272)),
    );
    if (!n.hidden) {
      position(n, x, y);
      n.classList.toggle("over", hover === i);
    }
  });
  dots.forEach((b, i) => {
    let p = citizens[i],
      x = p.x * s + dx,
      y = (p.y - 53 + sin(2 * t + i) * 2) * s + dy;
    setHidden(
      b,
      !!focusGroup ||
        !!friend ||
        active !== -1 ||
        x < 24 ||
        x > w - 24 ||
        y < 72 ||
        y > h - 80 ||
        (w < 490 && y < 94),
    );
    if (!b.hidden) {
      b.classList.toggle(
        "near",
        overPerson === p || Math.hypot(p.x - player.x, p.y - player.y) < 50,
      );
      position(b, x, y + 9);
      if (b.firstChild.textContent !== (p.met ? "♥" : "•••"))
        b.firstChild.textContent = p.met ? "♥" : "•••";
    }
  });

  monitorFrame(performance.now() - began, interval);
  if (running.motion || visit || flight || down || route.length || priorArt) wake();
  else {
    render.last = 0;
    if (listening) music.volume = 0;
  }
}

// Body joints are local to the hips, with feet resting on y=0.
// Heading in ground coordinates, with the vertical perspective removed.
// Turn by the shortest arc and retain the last pose when at rest.
function turnTo(m, dx, dy, dt) {
  if (Math.abs(dx) + Math.abs(dy) < 0.00001) return;
  const angle = Math.atan2(dx, dy / k),
    prev = m.heading ?? angle;
  const delta = Math.atan2(sin(angle - prev), cos(angle - prev));
  m.heading =
    dt == null || Math.abs(delta) < 0.002
      ? angle
      : prev + delta * (1 - Math.exp(-11 * dt));
  m.forward = cos(m.heading);
  m.side = sin(m.heading);
  m.dir = m.side < 0 ? -1 : 1;
}
function sideOfHead(m, depth, winter = false) {
  const { hair, skin, role, accessory, style } = m;
  if (depth > 0.56) return false;
  const back = depth < -0.28;
  oval(0, -0.8, 5.75, 6.6, hair);
  if (!back) {
    oval(2, 0.3, 3.8, 5.5, skin);
    oval(5.5, 0.9, 1.15, 0.85, skin);
    oval(-0.6, -2.4, 3.58, 4.1, hair);
    oval(4, -0.23, 0.56, 0.81, ink);
    line(3.1, -1.9, 4.9, -1.7, hair, 0.76);
    if (accessory === "glasses" || role === "researcher") {
      line(0, -1, 5, -1, ink, 0.74);
      line(5, -1, 5, 0.9, ink, 0.74);
    }
    line(4, 3.17, 5.2, 3, "#843932", 0.78);
    if (accessory === "beard") poly([1, 1, 3, 4, 5.3, 3.5, 4, 6, 1, 5], hair);
  } else {
    oval(0, 2, 5.3, 4.4, hair);
    if (depth > -0.84) oval(4.85, 1.15, 1.04, 2, skin);
  }
  oval(back ? -5.1 : -0.4, 0.74, 1.24, 1.6, skin);
  if (style === "waves" || ["researcher", "artist", "analyst"].includes(role)) {
    oval(back ? 0 : -3, 3, back ? 6 : 3.3, 7.85, hair);
  }
  if (style === "bun" || role === "artist")
    oval(back ? -1 : -5, -4, 3.7, 3.7, hair);
  if (style === "curls")
    for (let j = 0; j < 7; j++)
      oval(4.9 * cos(j * 0.51), -2 - 4.1 * sin(j * 0.51), 2.2, 2, hair);
  if (style === "braids")
    for (const a of [-1, 1])
      if (back || a < 0)
        for (let i = 0; i < 5; i++)
          oval(a * (4.4 + 0.22 * i), 2 + i * 2, 1.8, 2.1, hair);
  if (!winter && ["engineer", "crew", "post"].includes(role)) {
    const c =
      role === "crew" ? "#ffc139" : role === "post" ? m.coat : "#fff7dd";
    oval(0, -4, 6, 3.9, c);
    line(-5.6, -3, back ? 5.6 : 7, -3, c, 2);
    line(-1, -7, -0.4, -3.6, "#fff9c9", 1.3);
  }
  return true;
}
function person(coat, variant, role = "guest") {
  return {
    coat,
    variant,
    role,
    skin: ["#e3a476", "#ac6649", "#ffd5a1", "#d1855c", "#f2bb8a", "#965538"][
      variant % 6
    ],
    hair: [
      "#372432",
      "#332531",
      "#582f23",
      "#2a2230",
      "#c18454",
      "#1c1926",
      "#75534b",
      "#4f393c",
    ][variant % 8],
    dir: 1,
  };
}
function portrait(canvas, model) {
  const old = C;
  C = canvas.getContext("2d");
  C.setTransform(1, 0, 0, 1, 0, 0);
  C.clearRect(0, 0, canvas.width, canvas.height);
  C.scale(canvas.width / 22, canvas.height / 22);
  C.translate(11, 46);
  if (model === avatar) paintTraveler(C, { forward: 1, side: 0 });
  else figure({ ...model, forward: 1, side: 0, dir: 1, watch: false }, 0);
  C = old;
}
const face = document.querySelector(".mt-bio img");
const faceShape = new Path2D(
  "M315 431 Q262 237 338 216 C312 44 642 27 685 176 Q755 235 705 431 Q772 416 712 556 L689 576 Q650 731 512 747 Q374 736 335 571 Q291 561 282 477 Q275 414 315 431Z",
);
function head(m) {
  basicHead(m);
  const { role, variant: v } = m;
  if (role === "designer") return;
  const front = (m.forward ?? 1) > 0.56;
  if (front) {
    oval(-1.9, -34.2, 1.08, 0.54, "#f26e5d60");
    oval(4, -34.2, 0.9, 0.52, "#f26e5d60");
    if (role !== "crew" && role !== "engineer") {
      C.beginPath();
      C.moveTo(0.12, -33.16);
      C.quadraticCurveTo(1.48, -31.56, 2.88, -33.15);
      C.strokeStyle = role === "architect" ? "#fbe2c0" : "#632e34";
      C.lineWidth = 0.6;
      C.stroke();
    }
  }
  if (role === "dj") {
    C.beginPath();
    C.arc(0, -37, 5.91, pi, 2 * pi);
    C.strokeStyle = "#342a49";
    C.lineWidth = 1.53;
    C.stroke();
    for (const d of [-1, 1])
      if (d < 0 || front || m.forward < -0.28) {
        oval(d * 5.19, -36.4, 2.19, 3.2, "#342a49");
        oval(d * 5.37, -36.5, 1.28, 2.07, "#c0aaff");
        oval(d * 5.5, -36.53, 0.61, 1.27, "#6649bc");
      }
  }
  if (role === "artist") {
    line(-7.3, -41, -2.8, -42.6, "#d44e46", 1.3);
    line(-6.8, -40.3, -3, -44.7, "#ffdd72", 0.9);
  }
  if (role === "researcher") {
    oval(-3, -40.5, 3.8, 2.4, m.hair);
    line(-5.92, -37.32, -3.69, -39.76, "#ffca70", 1.14);
    oval(-5, -33, 1, 0.97, "#ffeaaa");
  }
  if (role === "analyst") {
    line(-5.3, -38.7, -2.25, -40, "#ffc54c", 0.92);
    line(-5.3, -37.4, -2.25, -38.7, "#ffdd84", 0.65);
    oval(-4, -34, 0.84, 1, "#fff2c0");
  }
  if (role === "post") {
    line(-5.2, -39.4, 5.6, -39.4, "#223764", 1.33);
    if (front) {
      r(-1.8, -42.35, 4.3, 2.42, "#fff5ce");
      poly([-1.8, -42.35, 0.35, -40.94, 2.5, -42.35], "#ca7643");
    }
  }
  if (role === "crew" || role === "engineer") {
    line(-5.7, -38.15, 5.73, -38.15, "#34254045", 1.24);
    line(-3.8, -41.24, -2.7, -42.12, "#fffad5bb", 1.08);
    if (v === 2) {
      paddedRect(-5.7, -38.4, 11.86, 5.54, 1.65, "#25253b");
      paddedRect(-4.2, -37.47, 9.3, 3.55, 1, "#32688b");
      line(-2.2, -34.6, -0.62, -36.87, "#a3ebff", 1.1);
    }
    if (v === 4 || v === 1)
      oval(-5.26, -35.7, 1.93, 2.7, v === 4 ? "#233654" : "#ba4934");
    if (v === 3 || v === 5) r(-1.4, -41.8, 3.4, 2.26, m.coat);
  }
}
function basicHead(m) {
  const { skin, hair, role, variant: v } = m;
  if (role === "designer" && face.naturalWidth) {
    C.save();
    C.translate(-8.5, -50.5);
    C.scale(17 / 465, 23 / 666);
    C.translate(-280, -82);
    C.clip(faceShape);
    C.drawImage(face, 0, 0);
    C.restore();
    return;
  }
  if ((m.forward ?? 1) <= 0.56) {
    place(0, -36, () => sideOfHead(m, m.forward));
    return;
  }
  const helmet = role === "crew" || role === "engineer",
    cap = role === "post",
    long =
      ["artist", "researcher", "analyst"].includes(role) ||
      (role === "guest" && v % 3 === 2);
  if (long) {
    oval(-2, -34, 6, 8, hair);
    oval(-6, -32, 2.4, 6, hair);
  }
  if (role === "artist") oval(-5, -41, 3.8, 3.6, hair);
  oval(0, -36, 5.3, 6.6, hair);
  oval(0.7, -35.6, 4.7, 5.8, skin);
  oval(-4, -35.5, 1.3, 1.6, skin);
  oval(5, -35, 0.88, 1, skin);
  if (v % 2 || long)
    poly([-5, -36, -5, -40, -1, -43, 3, -42, 5, -39, 1, -40, -3, -37], hair);
  else {
    oval(-1, -40, 5, 2.7, hair);
    oval(3, -40, 2.6, 2, hair);
  }
  if (
    role === "architect" ||
    role === "engineer" ||
    (role === "guest" && v % 4 === 0)
  )
    poly([-3.8, -35, -1, -32, 4, -33, 5, -35, 4, -30, 1, -29, -3, -31], hair);
  for (let a of [-0.9, 3.35]) {
    oval(a, -35.8, 0.52, 0.73, "#342530");
    line(a - 0.8, -37.4, a + 0.68, -37.5 + (m.watch ? 0.6 : 0), hair, 0.6);
    if (
      ["researcher", "architect", "artist"].includes(role) ||
      (role === "guest" && v % 4 === 1)
    ) {
      C.beginPath();
      C.arc(a, -35.6, 1.65, 0, pi * 2);
      C.strokeStyle = "#2e2933";
      C.lineWidth = 0.66;
      C.stroke();
    }
  }
  if (helmet) line(0.6, -32.8, 2.4, -32.9, "#ebbaa2", 0.65);
  if (helmet || cap) {
    let color = helmet ? (role === "crew" ? "#ffc139" : "#fff7dd") : m.coat;
    oval(0, -40, 5.9, 3.65, color);
    line(-5.4, -38.7, cap || helmet ? 7 : 5, -38.7, color, 2);
    if (helmet) line(0, -43.1, 1, -39.4, "#fff9c9", 1.3);
  }
}
function figure(m, step, bend = 0) {
  const { coat, role, skin, variant: v } = m,
    swing = step ? sin(step) * (m.gait ?? 1) : 0;
  const pants = ["#33354c", "#323444", "#304971", "#4c3841", "#513f48"][v % 5],
    shoe = v % 2 ? "#27202b" : "#fff3db";
  C.scale(m.dir || 1, 1);
  const sit = m.sit || 0,
    lateral = Math.abs(m.side ?? 1),
    depth = m.forward ?? 0,
    rear = depth < -0.28;
  let rise = Math.abs(swing) - sit * 4.1 - bend * 5.2,
    hip = -15 - rise;
  for (const side of [-1, 1]) {
    let stride = swing * side,
      foot = (2.7 - lateral) * side + stride * 5.2 * lateral,
      fy =
        -1.7 +
        depth * (stride * 3 + sit * 7.25) -
        (step ? Math.max(0, -side * cos(step)) * 3 * (m.gait ?? 1) : 0);
    let knee = foot * 0.48 + side * 1.25 + 1.2,
      ky = (hip + fy) * 0.49;
    knee += sit * 12 * lateral + bend * (side * 2 + 3.1);
    ky -= bend * (4 + side);
    fy -= bend * (3 + side * 2);
    ky += sit * (depth * 5 - 4);
    foot += sit * 15.4 * lateral;
    line(side * 2.7, hip, knee, ky, pants, 4.9);
    line(knee, ky, foot, fy, pants, 3.9);
    line(
      foot,
      fy + 0.83,
      foot + 2.7 * lateral,
      fy + 1.19 + depth * 0.45,
      "#251d36",
      3.96,
    );
    line(
      foot - 0.5,
      fy,
      foot + 0.7 + 2 * lateral,
      fy + 0.4 + 0.45 * depth,
      shoe,
      3.85,
    );
  }
  C.translate(0, -rise + (step ? 0 : 0.32 * sin(t * 2 + v)));
  const drink =
    role === "architect" && !step ? Math.max(0, sin(t * 1.45)) ** 5 : 0;
  const hands = [
    [-7 + 4 * swing * lateral, -16 + depth * swing * 2],
    [7 - 4 * swing * lateral, -16 - depth * swing * 2],
  ];
  if (role === "designer" || role === "artist") {
    hands[0] = [1, -22 + sin(6 * t)];
    hands[1] = [8, -20];
  }
  if (role === "researcher" || role === "analyst" || role === "engineer")
    hands[1] = [6, -22];
  if (role === "architect") hands[1] = [8 - 3 * drink, -18 - 10 * drink];
  if (role === "dj" && !step) hands[0] = [-6, -35 + sin(5 * t) * 0.5];
  const lift =
    role === "crew" && !m.working ? 0 : (1 + cos((m.tempo || 5) * t)) * 0.5;
  if (bend) {
    hands[0][0] -= bend * 4;
    hands[1][0] += bend * 4;
    for (const hand of hands) hand[1] -= bend * 8;
  }
  if (sit) {
    hands[0] = [-7 + 9 * sit, -16 + sit];
    hands[1] = [7 + 2 * sit, -16 + sit];
    C.translate(-1.3 * sit, 0);
  }
  if (role === "crew") hands[1] = [10 - 2 * lift, -17 - 7 * lift];
  if (role === "engineer" && m.wave) hands[0] = [-10 + sin(7 * t) * 2, -34];
  else if (m.wave) hands[1] = [10 + sin(9 * t) * 3, -35];
  const work = role === "engineer" || role === "crew";
  const sleeveColor = work
    ? ["#583346", "#473352", "#233d61", "#634432", "#622c33", "#1e4354"][v]
    : role === "artist"
      ? "#ffedca"
      : role === "post"
        ? "#234574"
        : coat;
  const arm = (side) => {
    const [x, y] = hands[side === 1 ? 1 : 0],
      elbow = side * 8.4 + (x - side * 7) * 0.4,
      ey = (y - 26) / 2 + 3.3;
    line(side * 4.5, -26, elbow, ey, sleeveColor, 4.64);
    line(side * 4.5 - 0.56, -26, elbow - 0.56, ey - 0.5, "#ffffff38", 1.04);
    line(elbow, ey, x, y, role === "designer" ? skin : sleeveColor, 3.87);
    if (work)
      line(elbow, ey, (elbow + x) * 0.5, (ey + y) * 0.5, "#ffca60", 4.13);
    oval(x, y, 1.94, 2.1, work ? "#392d37" : skin);
  };
  arm(1);
  C.fillStyle = coat;
  C.beginPath();
  C.roundRect(-6.3, -29, 12.6, 16.3, [5, 5, 2, 2]);
  C.fill();
  poly([-6, -25, -2, -14, 6, -16, 6, -13, -6, -13], "#211b352b");
  if (!rear && (role === "architect" || role === "researcher")) {
    poly([-3, -29, 0, -18, 3, -29], "#f9edd8");
    line(0, -23, 0, -14, "#432332", 0.65);
  }
  if (role === "crew" || role === "engineer") {
    for (let a of [-3, 3])
      line(
        a,
        -27,
        v === 3 || v === 1 ? -a : a,
        -16,
        v === 2 ? "#baffee" : "#fff078",
        1.88,
      );
    r(-6, -15.9, 12, 2.4, "#412d35");
    paddedRect(v % 2 ? -6 : 1, -16.3, 4.92, 4.69, 0.75, "#854328");
    r(-1, -15.84, 2.56, 1.76, "#ffdf95");
    r(-6, -19, 12, 2, "#fff4c9");
  }
  if (role === "artist") {
    poly([-3, -28, 3, -28, 6, -13, -6, -13], "#22526d");
    for (const [a, b, c] of [
      [-2, -18, "#ff8065"],
      [2, -15, "#fff284"],
      [1, -22, "#6de5d7"],
    ])
      oval(a, b, 1.01, 1.06, c);
  }
  if (role === "researcher") {
    poly([-5, -27, -7, -10, 7, -10, 5, -27, 0, -18], coat);
    line(-5, -17, 5, -17, "#88264b", 1.73);
    r(-1, -18, 2.4, 2.3, "#ffe7a4");
  }
  if (role === "analyst") {
    for (let i = 0; i < 3; i++)
      line(-5, -21 + i * 3, 5, -21 + i * 3, "#fff6d8", 1.46);
    line(-5, -26, 5, -15, "#733953", 1.5);
    paddedRect(1, -18, 7.8, 6, 1.45, "#62354e");
  }
  if (role === "dj") {
    paddedRect(-7, -31, 14, 5.92, 2.6, "#6043a5");
    line(-5, -14, 5, -14, "#55408f", 2.4);
    if (!rear) {
      poly(
        [1, -25, -2.5, -20, 0, -20, -1.2, -16, 3.1, -21, 0.6, -21],
        "#fff4be",
      );
    }
  }
  if (role === "architect") {
    for (const d of [-1, 1]) poly([d * 4, -28, d * 5, -24, 0, -18], "#226268");
    if (!rear) r(1.72, -23, 3.35, 1.07, "#f6edd4");
  }
  if (role === "post") {
    line(-5, -28, 6, -16, "#5a3524", 2);
    r(0, -18, 9, 8, "#914624");
    r(1, -18, 8, 4, "#e19a53");
    r(3, -17, 4, 2, "#fff9e2");
  }
  if (role === "guest" && !rear) {
    if (v % 4 === 0) {
      poly([-4, -28, 0, -18, 4, -28], "#f8f2e7");
      line(-1, -18, -1, -14, "#432d48", 1);
    } else if (v % 4 === 1) {
      r(-5, -24, 11, 2.1, "#ffffff99");
      line(-5, -28, 6, -14, "#302a42", 1.5);
      oval(4, -17, 3.8, 3, "#342c42");
    } else if (v % 4 === 2) {
      line(-5, -27, 4, -26, "#ffe5b6", 3);
      line(-3, -27, -4, -18, "#ffe5b6", 2);
    } else {
      line(0, -27, 0, -14, "#fffeefbb", 1);
      r(2, -24, 3, 2, "#f8eee3");
    }
  }
  r(-2.6, -33, 5.2, 5.6, role === "designer" ? "#b47a55" : skin);
  place(0, 0, () => {
    C.translate(m.watch ? 0.85 : 0, role === "dj" ? sin(6 * t) * 0.8 : 0);
    head(m);
  });
  if (
    !rear &&
    ["designer", "artist", "engineer", "researcher"].includes(role)
  ) {
    const tablet = role === "designer";
    poly([-2, -25, 11, -27, 9, -18, 0, -16], tablet ? "#59637e" : "#fcf2d8");
    poly(
      [-0.4, -24, 10, -25.5, 8, -19, 1, -17.5],
      tablet ? "#263047" : "#eee5d9",
    );
    line(2, -20, 7, -23, tablet ? "#76decf" : "#4183b5", 1.2);
    if (tablet) r(6, -22, 2, 2, "#ffa55c");
  }
  arm(-1);
  if (rear) return;
  if (role === "designer" || role === "artist")
    line(-2, -25 + sin(t * 6), 4 + sin(t * 3), -21 + sin(t * 6), white, 1.15);
  const [x, y] = hands[1];
  if (role === "analyst") {
    r(x - 1, y - 4, 4, 6, "#392843");
    r(x, y - 3, 2.6, 4, "#a4f5ff");
  }
  if (role === "architect") {
    r(x - 1, y - 4, 4.8, 6, "#fffcdd");
    r(x - 1.6, y - 4, 6, 1.2, "#613b36");
  }
  if (role === "crew") {
    let end = x + 6 - 5 * lift,
      tip = y + 2 - 9 * lift;
    line(x, y, end, tip, "#78493a", 1.7);
    line(end - 1.6, tip - 1.5, end + 1.6, tip + 1.5, "#404459", 3);
  }
}
function drawHuman(x, y, model, step, main, special = false) {
  place(x, y, () => {
    let size =
      model.role === "designer" ? 1.07 : main ? 0.93 : special ? 0.87 : 0.81;
    size *= model.role === "designer" ? 0.91 : 0.79;
    C.scale(size, size);
    const seatDepth = model.sit || 0;
    C.save();
    C.translate(
      15.4 * seatDepth * (model.side || 0),
      7.25 * seatDepth * (model.forward || 0),
    );
    oval(3, -0.4, 10, 3.3, "#25143255");
    oval(0, -0.7, 6, 1.9, "#281d3a66");
    C.restore();
    if (main) paintTraveler(C, model, step, t);
    else figure(model, step);
  });
}
const designer = person("#262534", 0, "designer");
const builder = person("#ee762e", 0, "crew"),
  foreman = person("#52959a", 5, "engineer");
const siteTeam = [
  person("#f58829", 3, "engineer"),
  person("#518dcc", 2, "crew"),
  person("#f6ac33", 1, "crew"),
  person("#d86326", 4, "engineer"),
];
const mahdi = { x: layout[1][0] - 16, y: layout[1][1] + 74 };
const mahdiHit = (x, y) =>
  Math.abs(x - mahdi.x) < 17 && y > mahdi.y - 55 && y < mahdi.y + 6;
// Neighbours share a walk but keep their own stride, proportions and gestures.
const costumes = residentPainter({ line, oval, poly, box: paddedRect });
const local = (coat, variant, size, style, accessory, scarf, options = {}) => ({
  ...person(coat, variant),
  wear: wardrobe(coat, variant, accessory, options),
  size,
  style,
  accessory,
  scarf,
  ...options,
});
const household = [...homes, null].map((_, i) =>
  local(
    ["#48756b", "#b45071", "#875f38", "#5a629a"][i % 4],
    i + 4,
    0.85,
    ["curls", "crop", "bun", "waves", "braids"][i % 5],
    ["glasses", "beard", "none", "glasses", "none", "none"][i % 6],
    "#f6b166",
  ),
);
const skaters = Array.from({ length: 10 }, (_, i) =>
  local(
    [
      "#f44e48",
      "#217274",
      "#8b4db2",
      "#423d60",
      "#ef9331",
      "#df548b",
      "#2c68b8",
      "#bb5a37",
      "#158477",
      "#fffbec",
    ][i],
    i,
    [2, 6, 8].includes(i) ? 0.53 : 0.72,
    ["waves", "crop", "braids", "bun"][i % 4],
    ["pompom", "knit", "earmuffs", "beret"][i % 4],
    ["#fff1c8", "#f7a849", "#e35742", "#246989"][i % 4],
    {
      child: [2, 6, 8].includes(i),
      cut: [
        "varsity",
        "anorak",
        "nordic",
        "flight",
        "hiker",
        "mariner",
        "alpine",
        "varsity",
        "duffle",
        "anorak",
      ][i],
    },
  ),
);
const riverVisitors = [
  [
    local("#1f7183", 4, 0.77, "bun", "knit", "#f8b150"),
    local("#eb5f4e", 2, 0.54, "braids", "pompom", "#ffe889", { child: true }),
  ],
  [
    local("#954d6a", 3, 0.76, "crop", "beret", "#eea54a"),
    local("#408788", 1, 0.71, "waves", "earmuffs", "#ffb456"),
  ],
  [local("#c57839", 6, 0.76, "crop", "knit", "#495773")],
];
const fairFamilies = Array.from({ length: 22 }, (_, i) => {
  const palette = [
    "#f47748",
    "#237982",
    "#714bb9",
    "#ebad31",
    "#5994db",
    "#d34355",
    "#40496d",
  ];
  return [
    local(
      palette[i % 7],
      i,
      0.76 + 0.025 * (i % 3),
      ["waves", "crop", "bun", "curls"][i % 4],
      ["beret", "beard", "glasses"][i % 3],
      palette[(i + 2) % 7],
      { long: i % 3 === 0 },
    ),
    local(
      palette[(i + 3) % 7],
      i + 2,
      0.5 + 0.03 * (i % 4),
      i % 2 ? "braids" : "crop",
      ["pompom", "earmuffs", "knit"][i % 3],
      palette[(i + 5) % 7],
      { child: true },
    ),
  ];
});
function waitingFamily(id) {
  return fairFamilies[(id + fairFamilies.length) % fairFamilies.length];
}
// The same people get out, walk through town and rejoin the line. The final
// route sample is exactly the first point in the queue, at the same time.
const familyRoutes = [
  [
    [558, 579],
    [568, 637],
    [427, 704],
    [282, 661],
    [93, 558],
    [78, 401],
    [176, 332],
  ],
  [
    [586, 573],
    [619, 618],
    [454, 676],
    [313, 641],
    [154, 574],
    [112, 428],
    [176, 332],
  ],
  [
    [566, 597],
    [535, 632],
    [423, 664],
    [280, 625],
    [177, 548],
    [153, 416],
    [176, 332],
  ],
].map((stops) =>
  footRoute([
    [fair.x + 10, fair.y + 13],
    ...stops,
    [248, 366],
    [287, 479],
    [fair.x - 131, fair.y + 77],
  ]),
);
const walkingFamilies = [];
function familyWalks(bodies, dt) {
  walkingFamilies.length = 0;
  const { stop, phase } = fairClock(),
    count = fairFamilies.length;
  for (let i = 0; i < count - 9; i++) {
    const id = stop + i,
      pair = waitingFamily(id);
    const queued = i <= 4;
    let px,
      py,
      vx,
      vy,
      gait,
      fade = 1;
    if (queued) {
      const move = easeUnit((phase - 0.05 - 0.009 * i) / 0.235);
      if (!i && move >= 1) continue;
      const slot = i - move;
      px = fair.x - 15 - 29 * slot + Math.min(0, slot) * 14;
      py = fair.y + 29 + 12 * slot;
      vx = 0.98;
      vy = -0.4;
      gait = 4 * move * (1 - move);
      if (!i) fade = 1 - easeUnit((move - 0.83) / 0.17);
    } else {
      const path = familyRoutes[(id + count * 3) % familyRoutes.length];
      const elapsed = count - 10 - i + phase;
      const duration = count - 14;
      const f = clamp(elapsed / duration, 0, 1);
      const z = 1 - f;
      // Symmetric speed ramp at the gate and the tail of the queue.
      const ramp = 0.022;
      const u =
        (f < ramp
          ? (f * f) / (2 * ramp)
          : z < ramp
            ? 1 - ramp - (z * z) / (2 * ramp)
            : f - ramp * 0.5) /
        (1 - ramp);
      const s = u * path.total;
      const a = path.sample(Math.max(0, s - 9)),
        b = path.sample(Math.min(path.total, s + 9));
      const d = Math.hypot(b.x - a.x, (b.y - a.y) / k) || 1;
      vx = (b.x - a.x) / d;
      vy = (b.y - a.y) / d;
      const sample = path.sample(s);
      px = sample.x;
      py = sample.y;
      gait = Math.min(1, f / ramp, z / ramp);
      fade = easeUnit(elapsed * 8);
      if (elapsed < 0.09) pair.walkBody = null;
    }
    for (const [j, m] of pair.entries()) {
      const bounce = sin(t * (1.9 + 0.08 * (id % 5)) + id * 6.37 + j);
      const glancing = easeUnit((bounce - 0.1) / 0.6) * (1 - gait);
      const step = t * (j ? 8.7 : 6.4) + id + j;
      const stride = gait * sin(step);
      const across = j ? 1 : -1;
      Object.assign(m, {
        x: px + across * 6.6,
        y: py + across * 1.04,
        bob: 0.34 * bounce + Math.abs(stride),
        stride,
        lift: gait * cos(step),
        hop: j ? Math.max(0, bounce) ** 9 * (queued ? 3 : 1.75) : 0,
        smile: 0.81,
        talk: j ? 0 : Math.max(0, bounce) ** 5,
        hands: {},
        look: j ? -1 : 1,
      });
      turnTo(
        m,
        vx * (1 - glancing) + glancing * (j ? -1 : 1),
        vy * (1 - glancing) + glancing * (j ? -0.04 : 0.18),
        dt,
      );
      if (j && (queued || sin(t * 0.6 + id) > 0.62)) {
        const wave = easeUnit((bounce + 0.16) / 0.68);
        m.hands[1] = [
          8 + wave * (2 + sin(t * 10 + id) * 3),
          -16 - wave * (16 + bounce * 3),
        ];
      }
      if (!j && id % 3 === 0) m.hands[-1] = [-7, -23];
    }
    joinHands(...pair);
    pair.fade = fade;
    pair.tripId = id;
    walkingFamilies.push(pair);
    bodies.push(walkingBody(pair, pair, queued ? 0 : 0.32));
  }
}
function followFamily(pair = waitingFamily(fairClock().stop + 6)) {
  close(false);
  focusGroup = { family: pair, id: pair.tripId };
  target.z = clamp(
    Math.min((w - 52) / 337, (h - 112) / 235) / scale,
    1.15,
    3.8,
  );
  frameGroup(focusGroup);
}
const groups = [
  {
    name: "Family walk",
    description: "Spot two children and their parents by the square.",
    kind: "family",
    duration: 10.4,
    rest: 5,
    offset: 1.9,
    path: [
      [115, 98],
      [154, 151],
      [177, 201],
      [176, 241],
    ],
    members: [
      local("#305476", 2, 0.88, "crop", "beard", "#e9ac45", {
        pants: "#4d3e40",
      }),
      local("#e44d62", 4, 0.58, "braids", "pompom", "#ffe6af", { child: true }),
      local("#d89b55", 3, 0.82, "waves", "beret", "#862849", { long: true }),
      local("#24a59a", 2, 0.61, "crop", "pompom", "#f0b12b", {
        child: true,
        balloon: true,
      }),
    ],
  },
  {
    name: "Four friends",
    description: "Join four friends as they stop for a group selfie.",
    kind: "friends",
    duration: 8.3,
    rest: 6.5,
    offset: 9,
    path: [
      [-94, 154],
      [-127, 195],
      [-157, 239],
      [-155, 244],
    ],
    members: [
      local("#e05c37", 1, 0.82, "curls", "camera", "#f8b451"),
      local("#6362bb", 2, 0.79, "bun", "glasses", "#ffd7b3", { long: true }),
      local("#24887c", 5, 0.88, "crop", "knit", "#f8ad39", {
        pants: "#283b54",
      }),
      local("#f3d9ac", 3, 0.81, "waves", "earmuffs", "#cf4267", { long: true }),
    ],
  },
  {
    name: "A walk for two",
    description: "Watch a couple stroll hand in hand by the fountain.",
    kind: "pair",
    duration: 11,
    rest: 4.7,
    offset: 1.2,
    path: [
      [-111, -39],
      [-64, -79],
      [68, -79],
      [110, -40],
    ],
    members: [
      local("#417485", 3, 0.89, "curls", "glasses", "#f8b45d"),
      local("#ac3751", 2, 0.81, "waves", "beret", "#f5d69f", { long: true }),
    ],
  },
  {
    name: "Coffee for two",
    description: "Walk along the eastern path with two coffee lovers.",
    kind: "coffee",
    duration: 10.7,
    rest: 6,
    offset: 6.4,
    path: [
      [568, 176],
      [593, 143],
      [642, 115],
      [686, 63],
    ],
    members: [
      local("#7d659c", 1, 0.8, "bun", "coffee", "#edbea3", { long: true }),
      local("#b45e34", 4, 0.86, "crop", "knit", "#253b54", { coffee: true }),
    ],
  },
];
// A route is measured in ground coordinates. Each walker has a private clock
// so a conversation doesn't advance the walker along an invisible timeline.
function footRoute(points) {
  let total = 0;
  const stripes = [];
  const segments = points.slice(1).map(([x, y], i) => {
    const [a, b] = points[i],
      dx = x - a,
      dy = (y - b) / k,
      length = Math.hypot(dx, dy);
    const start = total;
    total += length;
    if (lateral(a, b) * lateral(x, y) < 0) {
      const u = crossings.find(
        (c) =>
          Math.abs(c - along(a, b)) < 0.01 && Math.abs(c - along(x, y)) < 0.01,
      );
      if (u == null)
        throw new Error("Missing zebra crossing for route " + [a, b, x, y]);
      stripes.push({ u, start, end: total });
    }
    return { start, a, b, ux: dx / length, uy: dy / length };
  });
  return {
    points,
    total,
    stripes,
    sample(s) {
      const seg = segments.findLast((z) => s >= z.start) || segments[0];
      const d = s - seg.start;
      return {
        x: seg.a + d * seg.ux,
        y: seg.b + d * seg.uy * k,
        ux: seg.ux,
        uy: seg.uy,
      };
    },
  };
}
// Pick a destination using local knowledge, recent visits and personal preferences.
// The random stream belongs to one resident. Rendering, zooming and changing
// the lighting never consume decisions.
function mind(id) {
  return {
    seed: (Math.imul(id + 17, 2654435761) ^ townSeed) >>> 0,
    likes: ["art", "nature", "sports", "coffee", "shops", "books"][id % 6],
    sociability: 0.36 + ((id * 17) % 19) * 0.027,
    visited: [],
    familiar: new Map(),
    lastActivity: "",
    nextBreak: 7 + ((id * 11) % 23),
    roll() {
      this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
      return this.seed / 4294967296;
    },
    pick(choices) {
      return choices[Math.floor(this.roll() * choices.length)];
    },
  };
}
const townSeed = Math.floor(Math.random() * 4294967296);
const graph = new Map();
const keyOf = (point) => point.join(",");
function connectPaths(points) {
  for (const [i, point] of points.entries()) {
    if (!graph.has(keyOf(point))) graph.set(keyOf(point), new Map());
    const next = graph.get(keyOf(point));
    for (const n of [points[i - 1], points[i + 1]])
      if (n) next.set(keyOf(n), n);
  }
}
for (const points of [...Object.values(walks), ...links]) connectPaths(points);
// Cross the square using the outer promenade, leaving the fountain free.
connectPaths([
  [-184, 15],
  [-109, 57],
  [-7, 71],
  [91, 62],
  [175, 20],
  [174, -17],
]);
connectPaths([
  [-184, 15],
  [-160, -43],
  [-91, -62],
  [0, -68],
  [78, -68],
  [174, -17],
]);
const roadsides = [
  -1190, -930, -720, -548, -405, -310, -215, -105, -10, 152, 299, 391, 478, 635,
  770, 1055, 1140,
];
const avenues = [-1, 1].map((side) =>
  roadsides.flatMap((u) => {
    if(side===-1&&u===-930) return [roadPoint(-1020,-84),roadPoint(-950,-138),roadPoint(-847,-177)];
    if(side===-1&&u===-720) return [roadPoint(-778,-171),roadPoint(-729,-151),roadPoint(-663,-103),roadPoint(-613,-curb)];
    return [roadPoint(u, side * curb)];
  }),
);
avenues.forEach(connectPaths);
for (const u of crossings)
  connectPaths([roadPoint(u, -curb), roadPoint(u, curb)]);
connectPaths([[-160, -43], roadPoint(-215, curb)]);
connectPaths([[525, -182], roadPoint(478, curb)]);
connectPaths([[708, -449], roadPoint(635, curb)]);
const isCurb = ([x, y]) =>
  Math.abs(Math.abs(lateral(x, y)) - curb) < 0.01 &&
  crossings.some((u) => Math.abs(u - along(x, y)) < 0.01);
const landmarks = [
  [-340, 356, "sports"],
  [-642, 560, "sports"],
  [555, -621, "nature"],
  [617, -615, "nature"],
  [-746, -607, "nature"],
  [645, 116, "nature"],
  [694, 425, "nature"],
  [-125, -689, "nature"],
  [-91, -258, "art"],
  [309, -455, "art"],
  [406, 220, "art"],
  [-155, 244, "art"],
  [-295, 40, "coffee"],
  [-57, 393, "books"],
  [78, -68, "coffee"],
  [525, -182, "coffee"],
  [-537, 245, "shops"],
  [-715, 62, "shops"],
  [-523, -415, "books"],
  [-58, 745, "books"],
];
function destinationKind([x, y]) {
  const match = landmarks.find(([u, v]) => Math.hypot(u - x, (v - y) / k) < 64);
  return match?.[2];
}
function nextTrip(p, from) {
  const brain = p.mind;
  const queue = [{ point: from, path: [from], length: 0 }],
    seen = new Set([keyOf(from)]);
  const options = [];
  for (const node of queue) {
    for (const [key, point] of graph.get(keyOf(node.point)) || []) {
      if (seen.has(key)) continue;
      seen.add(key);
      const length =
        node.length +
        Math.hypot(point[0] - node.point[0], (point[1] - node.point[1]) / k);
      const path = [...node.path, point];
      if (length < 890) queue.push({ point, path, length });
      if (
        isCurb(point) ||
        length < 116 ||
        Math.abs(point[0]) > 1170 ||
        Math.abs(point[1]) > 930
      )
        continue;
      const kind = destinationKind(point);
      const busy = pedestrians.filter((q) => q !== p && q.goal === key).length;
      const score =
        brain.roll() * 3 +
        (kind === brain.likes ? 1.9 : kind ? 0.45 : 0) -
        (brain.visited.includes(key) ? 5 : 0) -
        busy * 2.1 -
        Math.abs(length - 540) / 610;
      options.push({ score, key, path, kind });
    }
  }
  const trip = options.sort((a, b) => b.score - a.score)[0];
  if (!trip) return false;
  p.goal = trip.key;
  brain.visited = [trip.key, ...brain.visited.slice(0, 4)];
  p.track = footRoute(trip.path);
  p.s = 0;
  p.dir = 1;
  p.speed = p.pace * (0.85 + 0.28 * brain.roll());
  return true;
}
const occupations = {
  art: ["photo", "sketch", "look"],
  nature: ["photo", "look", "stretch"],
  sports: ["cheer", "stretch", "look"],
  coffee: ["drink", "text", "look"],
  books: ["read", "sketch", "text"],
  shops: ["text", "look", "drink"],
};
function takeBreak(p, where, stop) {
  const brain = p.mind;
  const favorite = occupations[brain.likes];
  const options = [
    ...(occupations[where] || favorite),
    ...favorite,
    "text",
    "look",
  ];
  p.activity = brain.pick(options.filter((a) => a !== brain.lastActivity));
  brain.lastActivity = p.activity;
  p.turn = (stop ? 3.4 : 2.1) + brain.roll() * 3.8;
  p.stay = p.turn;
  brain.nextBreak = t + p.turn + 12 + brain.roll() * 27;
}
function idleGesture(p) {
  const m = p.sprite;
  const age = p.stay - p.turn;
  const alpha = easeUnit(age / 0.55) * easeUnit(p.turn / 0.55);
  const reach = (d, x, y) => {
    m.hands[d] = [d * (7.7 + (x - 7.7) * alpha), -15.5 + (y + 15.5) * alpha];
  };
  const face = m.look;
  switch (p.activity) {
    case "photo":
    case "sketch":
    case "text":
    case "read": {
      const photo = p.activity === "photo",
        book = p.activity === "read" || p.activity === "sketch";
      const x = face * (photo ? 7 : 4),
        y = photo ? -32 : -22;
      for (const d of [-1, 1]) reach(d, d * x + (book ? 5 : 3), y);
      m.prop = {
        kind: p.activity,
        alpha,
        x,
        y,
        flash: photo ? Math.max(0, 1 - Math.abs(age - 1.6) / 0.14) : 0,
      };
      break;
    }
    case "drink": {
      const sip = Math.max(0, Math.sin(age * 1.63)) ** 2;
      reach(face, 8 - 5 * sip, -19 - 10 * sip);
      const [x, y] = m.hands[face];
      m.prop = { kind: "drink", alpha, x, y };
      break;
    }
    case "cheer":
    case "stretch": {
      for (const d of [-1, 1])
        reach(
          d,
          10 + sin(age * 3),
          -37 + (p.activity === "cheer" ? sin(age * 7) * 4 : 0),
        );
      m.smile = 0.84;
      break;
    }
    default:
      if (age > 1.3) m.look = -m.look;
      reach(-face, 5, -20);
  }
}
function drawProp({ kind, x, y, alpha, flash }) {
  place(x, y, () => {
    C.globalAlpha *= alpha;
    if (kind === "drink") {
      paddedRect(-2.6, -4, 5.2, 6, 1, "#fff4d6");
      r(-2.6, -2.5, 5.2, 2.4, "#9f4f28");
      r(-3, -4.8, 6, 1.3, "#47343a");
    } else if (kind === "photo") {
      paddedRect(-4.9, -3.3, 9.8, 6.6, 1.1, "#253343");
      oval(0, 0, 2.67, 2.67, "#e2dac7");
      oval(0, 0, 1.95, 1.95, "#334d65");
      if (flash) shine(3, -2, 18, 18, "#ffffdc", 0.95 * flash);
    } else if (kind === "text") {
      paddedRect(-2.2, -4.5, 4.4, 8.2, 0.9, "#272036");
      r(-1.6, -3.6, 3.2, 6.2, "#b6f3f5");
    } else {
      poly([-6, -5, 0, -3, 6, -5, 6, 3, 0, 5, -6, 3], "#723838");
      poly([-5.6, -5, 0, -3.7, 5.6, -5, 5.6, 1.8, 0, 3, -5.6, 1.8], "#fff4d7");
      line(0, -3.5, 0, 3, "#a59777", 0.52);
      if (kind === "sketch") line(3, 1, 6, -4 + sin(t * 9), "#29424d", 1.3);
    }
  });
}

function makeWalkers() {
  const list = [];
  const palette = [
    "#397e7d",
    "#bc5243",
    "#5c578f",
    "#c08139",
    "#4274a1",
    "#8a4a61",
    "#508051",
    "#d78466",
    "#31495e",
    "#a97493",
  ];
  function put(track, fraction, dir, speed, side) {
    const i = list.length;
    const sprite = local(
      palette[i % 10],
      (i * 5 + 2) % 19,
      0.7 + (i % 4) * 0.03,
      ["bun", "crop", "curls", "waves", "crop"][i % 5],
      [
        "glasses",
        "beard",
        "knit",
        "earmuffs",
        "camera",
        "beret",
        "glasses",
        "knit",
      ][i % 8],
      ["#eed8aa", "#edac48", "#583452", "#a7364b", "#f39163"][i % 5],
      { long: i % 5 === 3 || i % 5 === 0 },
    );
    list.push({
      i,
      track,
      s: track.total * fraction,
      dir,
      speed,
      side,
      sprite,
      step: i * 1.14,
      mind: mind(i),
      pace: speed,
      turn: 0,
      sway: dir * side,
      gait: 1,
      contact: null,
      ready: 0,

      ...track.sample(track.total * fraction),
    });
  }
  for (const [name, left, right] of [
    ["balloon", 0.26, 0.55],
    ["ridge", 0.17, 0.71],
    ["atelier", 0.35, 0.8],
    ["garden", 0.18, 0.69],
    ["valley", 0.53, 0.81],
    ["south", 0.11, 0.83],
    ["park", 0.28, 0.6],
    ["woodland", 0.09, 0.92],
    ["east", 0.61, 0.78],
    ["shops", 0.33, 0.75],
  ]) {
    const track = footRoute(walks[name]);
    put(track, name === "shops" ? 0.08 : left, 1, 25 + (list.length % 8), 5.6);
    put(track, right, -1, 22 + (list.length % 9), 5.6);
  }
  // Opposite pavements of the main avenue, with room for traffic.
  for (const [j, avenue] of avenues.entries()) {
    const sign = j === 0 ? -1 : 1,
      track = footRoute(avenue);
    put(track, sign === 1 ? 0.37 : 0.11, 1, 31, 2.4);
    put(track, sign === 1 ? 0.91 : 0.58, -1, 27, 2.4);
  }
  // Residents starting on opposite sides have errands across the avenue.
  for (const [i, u] of crossings.entries()) {
    const side = i === 2 ? 1 : -1;
    const points = [
      roadPoint(u - 105, side * curb),
      roadPoint(u, side * curb),
      roadPoint(u, -side * curb),
      roadPoint(i === 0 ? -405 : i === 1 ? 152 : 391, -side * curb),
    ];
    const track = footRoute(points);
    put(track, [0.07, 0.23, 0.12][i], 1, 29 - i, 4);
  }
  // Two regulars cross the plaza on their way between the shops and café.
  for (const [i, points] of [
    [
      [-295, 40],
      [-167, 20],
      [-126, 29],
      [-89, 14],
      [-85, -30],
      [-42, -65],
      [78, -68],
    ],
    [
      [-256, 126],
      [-109, 57],
      [-88, 12],
      [-91, -62],
      [0, -68],
      [174, -17],
    ],
  ].entries()) {
    put(footRoute(points), i ? 0.84 : 0.29, i ? -1 : 1, 26 + 3 * i, 2);
    list.at(-1).regular = true;
  }
  return list;
}
const pedestrians = makeWalkers();
function travel(p, dt) {
  let { track, contact } = p;
  const elapsed = contact ? t - contact.start : 0;
  const chatting = contact?.chat && elapsed < contact.duration;
  if (contact && elapsed > contact.duration + 0.45) p.contact = null;
  p.turn = Math.max(0, p.turn - dt);
  if (
    !p.contact &&
    !p.turn &&
    !track.stripes.some((c) => p.s > c.start - 45 && p.s < c.end + 20) &&
    t > p.mind.nextBreak &&
    Math.min(p.s, track.total - p.s) > 45
  ) {
    takeBreak(p, destinationKind([p.x, p.y]), false);
  }
  const crossing = track.stripes.find(
    (c) =>
      (p.s >= c.start - 0.01 && p.s <= c.end + 0.01) ||
      (p.dir === 1
        ? p.s < c.start && c.start - p.s < 29
        : p.s > c.end && p.s - c.end < 29),
  );
  const dist = crossing
    ? p.dir > 0
      ? crossing.start - p.s
      : p.s - crossing.end
    : Infinity;
  const waiting = crossing && dist >= 0 && !traffic.request(crossing.u);
  if (crossing && dist < 0) traffic.request(crossing.u);
  p.crossing = crossing;
  const targetGait = waiting
    ? Math.min(1, Math.sqrt(Math.max(0, dist) / 12))
    : chatting || p.turn > 0
      ? 0
      : Math.min(1, 0.15 + (p.dir > 0 ? track.total - p.s : p.s) / 10);
  p.gait += (targetGait - p.gait) * (1 - Math.exp(-dt * 9));
  const move = Math.min(
    waiting ? Math.max(0, dist) : Infinity,
    p.gait * p.speed * dt,
  );
  p.s = clamp(p.s + move * p.dir, 0, track.total);
  if (waiting && move >= dist) {
    p.s = p.dir > 0 ? crossing.start : crossing.end;
    p.gait = 0;
  }
  if ((p.s === 0 && p.dir < 0) || (p.s === track.total && p.dir > 0)) {
    const at = p.dir === 1 ? track.points.at(-1) : track.points[0];
    if (p.regular) {
      p.dir *= -1;
      p.speed = p.pace * (0.85 + 0.29 * p.mind.roll());
    } else if (!nextTrip(p, at)) p.dir *= -1;
    track = p.track;
    takeBreak(p, destinationKind(at), true);
    p.gait = 0;
  }
  p.step += move * 0.221;
  const { x, y, ux, uy } = track.sample(p.s);
  p.sway += (p.side * p.dir - p.sway) * (1 - Math.exp(-dt * 3));
  const a = track.sample(Math.max(0, p.s - 11)),
    b = track.sample(Math.min(track.total, p.s + 11));
  const angle = Math.atan2((b.y - a.y) / k, b.x - a.x);
  const smooth = 1 - Math.exp(-dt * 7);
  p.shiftX =
    (p.shiftX || 0) + (-sin(angle) * p.sway - (p.shiftX || 0)) * smooth;
  p.shiftY = (p.shiftY || 0) + (cos(angle) * p.sway - (p.shiftY || 0)) * smooth;
  if (chatting) {
    const dx = contact.initialGap;
    const pose =
      easeUnit(elapsed / 0.55) * easeUnit((contact.duration - elapsed) / 0.5);
    p.talkShift =
      Math.sign(dx || 1) * Math.max(0, 21 - Math.abs(dx)) * 0.5 * pose;
  } else p.talkShift = 0;
  p.x = x + p.shiftX + p.talkShift;
  p.y = y + p.shiftY * k;
  p.vx = p.dir * ux * p.speed * p.gait;
  p.vy = p.dir * uy * p.speed * p.gait;
  if (Math.abs(ux) > 0.15) p.facing = Math.sign(ux) * p.dir;
  else if (!p.facing) p.facing = p.dir;
}
// Only approaching people can greet. Both keep walking during a passing wave.
function encounters() {
  for (const a of pedestrians) {
    if (a.crossing || a.ready > t || a.turn || a.gait < 0.68) continue;
    for (const b of pedestrians) {
      if (b.crossing || a.i >= b.i || b.ready > t || b.turn || b.gait < 0.68)
        continue;
      const dx = b.x - a.x,
        dy = (b.y - a.y) / k;
      if (Math.abs(dx) > 40 || Math.abs(dy) > 40 || Math.hypot(dx, dy) > 40)
        continue;
      if (dx * (a.vx - b.vx) + dy * (a.vy - b.vy) < 270) continue;
      const last = a.mind.familiar.get(b.i);
      a.ready = b.ready = t + 5;
      if (last && t - last.time < 33) break;
      const affinity =
        (a.mind.sociability + b.mind.sociability) * 0.5 +
        (a.mind.likes === b.mind.likes ? 0.14 : 0) +
        (last?.visits ? 0.12 : 0);
      if (a.mind.roll() > affinity + 0.14) break;
      const chat = a.mind.roll() < affinity * 0.82;
      const duration = chat ? 3.9 + b.mind.roll() * 3.5 : 1.04;
      const memory = { time: t, visits: (last?.visits || 0) + 1 };
      a.mind.familiar.set(b.i, memory);
      b.mind.familiar.set(a.i, memory);
      for (const p of [a, b]) {
        p.contact = {
          other: p === a ? b : a,
          initialGap: (p === a ? -1 : 1) * (dx || 1),
          start: t,
          chat,
          duration,
          delay: p === a ? 0 : 0.24,
        };
        p.ready = t + duration + 9;
      }
      break;
    }
  }
}
// Yield early on crossing paths, then enforce a minimum separation. A linked
// family moves as a single body so the hand joints stay together.
function spaceWalkers(bodies, dt) {
  const people = [];
  for (const body of bodies) {
    const decay = Math.exp(
      -dt *
        Math.min(2.2, 38 / Math.max(1, Math.hypot(body.ox || 0, body.oy || 0))),
    );
    body.ox = (body.ox || 0) * decay;
    body.oy = (body.oy || 0) * decay;
    // A group occupies one continuous envelope, including gaps between linked arms.
    let left = Infinity,
      top = Infinity,
      right = -Infinity,
      bottom = -Infinity;
    for (const p of body.points) {
      left = Math.min(p.x, left);
      right = Math.max(p.x, right);
      top = Math.min(top, p.y / k);
      bottom = Math.max(bottom, p.y / k);
    }
    const x = (left + right) * 0.5,
      y = (top + bottom) * 0.5;
    const vx = dt && body.prevX != null ? (x - body.prevX) / dt : 0;
    const vy = dt && body.prevY != null ? (y - body.prevY) / dt : 0;
    body.prevX = x;
    body.prevY = y;
    people.push({
      body,
      x,
      y,
      vx,
      vy,
      halfX: (right - left) * 0.5,
      halfY: (bottom - top) * 0.5,
    });
  }
  const pairs = [];
  for (let i = 0; i < people.length; i++) {
    const a = people[i];
    for (let j = 0; j < i; j++) {
      const b = people[j];

      const dx = b.x - a.x,
        dy = b.y - a.y;
      const width = a.halfX + b.halfX,
        height = a.halfY + b.halfY;
      const actualX = dx + b.body.ox - a.body.ox,
        actualY = dy + b.body.oy - a.body.oy;
      if (Math.abs(actualX) > 110 + width || Math.abs(actualY) > 110 + height)
        continue;
      const total = a.body.yield + b.body.yield;
      if (!total) continue;
      const ra = a.body.yield / total,
        rb = 1 - ra;
      const push = (x, y) => {
        a.body.ox -= ra * x;
        a.body.oy -= ra * y;
        b.body.ox += rb * x;
        b.body.oy += rb * y;
      };
      pairs.push({ a, b, dx, dy, push, width, height });
      const ux = a.vx - b.vx,
        uy = a.vy - b.vy,
        speed = Math.hypot(ux, uy);
      if (speed < 1) continue;
      const time = (actualX * ux + actualY * uy) / (speed * speed);
      if (time < -0.18 || time > 1.45) continue;
      const nx = -uy / speed,
        ny = ux / speed;
      const side =
        nx * (dx + b.body.ox - a.body.ox) + ny * (dy + b.body.oy - a.body.oy);
      const clearance = 21 + width * Math.abs(nx) + height * Math.abs(ny);
      if (Math.abs(side) < clearance) {
        const amount =
          Math.min(8, clearance - Math.abs(side)) *
          Math.sign(side || 1) *
          (1 - Math.exp(-dt * 11)) *
          easeUnit((1.45 - time) / 0.86);
        push(nx * amount, ny * amount);
      }
    }
  }
  // Solve the curb and personal space constraints together. Sidesteps
  // on the crossing are limited to the painted area.
  const roadBodies = [];
  for (const body of bodies) {
    const p = body.points[0];
    if (!p.track?.stripes || Math.abs(lateral(p.x, p.y)) > 96) continue;
    const center = p.track.sample(p.s),
      v = lateral(center.x, center.y);
    const edge = p.crossing;
    const inside = edge && p.s > edge.start && p.s < edge.end;
    roadBodies.push({
      body,
      v,
      u0: along(p.x, p.y),
      v0: lateral(p.x, p.y),
      gate: inside ? edge.u : null,
    });
  }
  for (let pass = 0; pass < 24; pass++) {
    for (const { body, v, u0, v0, gate } of roadBodies) {
      let du = (body.ox - body.oy) / 2,
        dv = (body.ox + body.oy) / 2;
      if (gate != null) {
        du = clamp(du, gate - u0 - 11.8, gate - u0 + 11.8);
        dv = clamp(dv, v - v0 - 5, v - v0 + 5);
      } else if (v > 0) dv = Math.max(dv, 56 - v0);
      else dv = Math.min(dv, -56 - v0);
      body.ox = du + dv;
      body.oy = dv - du;
    }
    let clear = true;
    for (const { a, b, dx, dy, push, width, height } of pairs) {
      const x = dx + b.body.ox - a.body.ox,
        y = dy + b.body.oy - a.body.oy;
      const ex = x - clamp(x, -width, width),
        ey = y - clamp(y, -height, height),
        d = Math.hypot(ex, ey);
      if (pass === 0 && d < 21 && (width || height)) {
        // Slide around the end of a row instead of backing up ahead of it.
        if (Math.abs(x) < width + 6 && Math.abs(y) > height)
          push(Math.sign(x || 1) * dt * 52, 0);
        else if (Math.abs(y) < height + 6 && Math.abs(x) > width)
          push(0, Math.sign(y || 1) * dt * 44);
      }
      if (d >= 16.5) continue;
      clear = false;
      if (d > 0.0001) push(ex * (16.51 / d - 1), ey * (16.51 / d - 1));
      else if (width - Math.abs(x) < height - Math.abs(y))
        push(Math.sign(x || 1) * (width + 16.51) - x, 0);
      else push(0, Math.sign(y || 1) * (height + 16.51) - y);
    }
    if (clear) break;
  }
  for (const body of bodies)
    for (const p of body.points) {
      p.x += body.ox;
      p.y += body.oy * k;
    }
}
function walkingBody(actor, points, weight) {
  const body = (actor.walkBody ??= {});
  body.points = points;
  body.yield = weight;
  return body;
}
const playerAnchor = {};
const riderModels = [
  local("#cb6339", 2, 0.73, "bun", "glasses", "#fed484"),
  local("#3b5487", 6, 0.76, "crop", "knit", "#f8b745"),
  local("#996083", 1, 0.71, "waves", "beret", "#fdd68e", { long: true }),
  local("#417d86", 4, 0.77, "curls", "beard", "#efb565"),
  local("#b44942", 8, 0.72, "waves", "earmuffs", "#fff4d8", { long: true }),
  local("#826449", 3, 0.74, "crop", "camera", "#90bd8b"),
];
let riders = [];
function stationLife(bodies, dt) {
  riders = passengerPoses(traffic.bus);
  for (const p of riders) {
    const m = (p.sprite = riderModels[p.id]);
    const waiting = p.waiting || (!p.walk && p.boarding);
    turnTo(
      m,
      waiting ? (sin(t * 0.72 + p.id) > 0.63 ? -0.42 : 1) : p.dx,
      waiting ? -0.52 : p.dy,
      dt,
    );
    const fixed = p.waiting || p.boarding || (p.y < -38 && p.x < -145);
    if (fixed && m.walkBody) m.walkBody.ox = m.walkBody.oy = 0;
    bodies.push(walkingBody(m, [p], fixed ? 0 : 0.65));
  }
}
const musician = { x: -111, y: 0 };
const guitarCase = { x: -106, y: 12 };
const recital = { last: -100, tips: 0 };
function nearGuitar(x, y) {
  return Math.hypot(x - musician.x, y - musician.y + 13) < 24;
}
function visitMusic() {
  tour(musician.x + 15, musician.y - 8, 238);
}
function guitar(beat, skin) {
  C.save();
  C.translate(-3, -19);
  C.rotate(-0.29);
  for (const [a, b, c] of [
    [0.9, 0.8, "#633824ff"],
    [0, 0, "#ffdd9cff"],
    [-0.6, -0.6, "#d57c33ff"],
  ]) {
    oval(-3, b, 6.6 + a, 7 + a, c);
    oval(4, b, 5.1 + a, 5 + a, c);
  }
  line(4, 0, 20, 0, "#553124ff", 3.1);
  line(17, 0, 21, 0, "#ac5b2bff", 4);
  for (let i = 8; i < 17; i += 2) line(i, -1.1, i, 1.1, "#eebabaff", 0.42);
  oval(1, 0, 3.3, 3.3, "#ffda80ff");
  oval(1, 0, 2.4, 2.4, "#462432ff");
  line(-5, -2, -5, 2, "#573123ff", 1.3);
  for (const d of [-1, 1]) {
    line(-5, d * 0.48, 20, d * 0.48, "#ffeed0bb", 0.32);
    for (let i = 18; i <= 21; i += 1.6) oval(i, d * 2, 0.52, 0.7, ivoryGuitar);
  }
  oval(14 + sin(t * 2.5), 1, 2.2, 2, skin);
  line(-7, -5, 0, beat * 2.9, "#333c5cff", 3.7);
  oval(0, beat * 2.9, 2, 2, skin);
  C.restore();
}
const ivoryGuitar = "#fff6d9ff";
function streetMusic(add) {
  const { x, y } = musician;
  if (!inView(x, y, 100)) return;
  add(y, () =>
    place(x, y, () => {
      const beat = sin(t * 3.2 * pi),
        age = t - recital.last;
      const nod = easeUnit((age - 1.6) / 0.32) * easeUnit((2.3 - age) / 0.36);
      oval(0, 1, 25, 10, "#653638ff");
      oval(0, 0, 24, 9, "#c96948ff");
      oval(0, 0, 21, 7, "#813e43ff");
      box(-18, 1, 11, 8, 0, 12, "#4f3d37ff", "#292733ff", "#966441ff");
      oval(-19, -8, 3.6, 4.2, "#282335ff");
      oval(-19, -8, 2, 2, "#776468ff");
      const artist = local("#333c5cff", 4, 0.94, "curls", "beret", "#eea13cff");
      Object.assign(artist, {
        stride: 0,
        lift: 0,
        hop: 0,
        look: 1,
        forward: 1,
        side: 0.1,
        bob: 0.7 * beat - 1.65 * nod,
        smile: 0.5 + 0.5 * nod,
        talk: 0,
        hands: { 1: [10, -22], "-1": [-4, -20] },
      });
      C.save();
      paintLocal(artist);
      guitar(beat, artist.skin);
      C.restore();
      for (let i = 0; i < 2; i++) {
        const n = (t / 2.5 + i * 0.5) % 1;
        C.save();
        C.globalAlpha = 0.9 * sin(n * pi);
        const u = 14 + n * 9 + 2 * sin(7 * n),
          v = -29 - n * 22;
        oval(u, v, 2, 1.4, ivoryGuitar);
        line(u + 1.6, v, u + 1.6, v - 6, ivoryGuitar, 1.1);
        line(u + 1.6, v - 6, u + 4.4, v - 5, ivoryGuitar, 1.35);
        C.restore();
      }
    }),
  );
  add(guitarCase.y, () =>
    place(guitarCase.x, guitarCase.y, () => {
      C.rotate(-0.14);
      oval(1, 1, 15, 4, shadow);
      for (const [a, b, c] of [
        [0, 0, "#432d2aff"],
        [0, -1, "#d99d57ff"],
        [-1, -1, "#653442ff"],
      ]) {
        paddedRect(-6, b - 3 - a, 19, 6 + 2 * a, 2, c);
        oval(-6, b, 8 + a, 4.7 + a, c);
      }
      for (let i = 0; i < Math.min(7, 2 + recital.tips); i++)
        oval(-8 + ((i * 7) % 15), (i % 3) - 2, 1.55, 0.91, "#ffda6dff");
    }),
  );
}
function listenToGuitar(p) {
  if (
    p.contact ||
    p.turn ||
    p.crossing ||
    t - recital.last < 9 ||
    t < (p.nextSong || 0)
  )
    return;
  const d = Math.hypot(p.x - guitarCase.x, (p.y - guitarCase.y) / k);
  if (d > 21 || p.x < -99) return;
  p.nextSong = t + 18;
  if (recital.tips && t - recital.last < 21 && p.mind.roll() < 0.39) return;
  p.turn = p.stay = 2.8 + p.mind.roll() * 0.85;
  p.activity = "tip";
  p.ready = t + p.turn + 2;
  p.facing = -1;
  recital.last = t;
}
function tipping(p, add) {
  const m = p.sprite,
    age = p.stay - p.turn;
  const reach = easeUnit((age - 0.7) / 0.5) * easeUnit((1.91 - age) / 0.52);
  m.hands[-1] = [-7 - 6 * reach, -15 - 6 * reach];
  m.smile = 0.87;
  m.bob -= 1.5 * reach;
  if (age < 1.17 || age > 1.76) return;
  const f = (age - 1.17) / 0.59;
  const x = p.x - 12 * m.size,
    y = p.y - 19 * m.size;
  add(100, () =>
    place(
      x + (guitarCase.x - x) * f,
      y + (guitarCase.y - 1 - y) * f - 9 * sin(pi * f),
      () => {
        shine(0, 0, 7, 7, "#ffb326", 0.65);
        oval(0, 0, 1.9, 0.6 + 1.4 * Math.abs(cos(3 * pi * f)), "#ffbf35ff");
        line(-0.7, -0.6, 0.6, -0.6, ivoryGuitar, 0.75);
      },
    ),
  );
}
const cyclists = [0, 1].map((i) => ({
  brain: mind(144 + i),
  angle: i * 1.52,
  speed: 0.53,
  change: i + 1,
}));
function updateRoles(dt) {
  for (const [i, m] of [builder, foreman, designer, ...siteTeam].entries()) {
    const brain = (m.mind ??= mind(152 + i));
    if (!m.until || t >= m.until) {
      m.working = !m.working;
      m.until =
        t + 1.1 + brain.roll() * (m === foreman && m.working ? 0.8 : 5.7);
      m.tempo = 4.5 + brain.roll() * 1.8;
    }
  }
  for (const [i, b] of cyclists.entries()) {
    if (t > b.change) {
      b.change = t + 2 + b.brain.roll() * 5;
      b.target = 0.34 + 0.4 * b.brain.roll();
    }
    const ahead = cyclists[1 - i];
    const gap = (((ahead.angle - b.angle) % (2 * pi)) + 2 * pi) % (2 * pi);
    const pace = Math.min(b.target ?? 0.53, Math.max(0, (gap - 0.56) * 1.25));
    b.speed += (pace - b.speed) * (1 - Math.exp(-dt * 2.9));
    b.angle += Math.min(Math.max(0, gap - 0.52), dt * b.speed);
  }
}
function advanceTown(dt) {
  if (dt > 0) updateRoles(dt);
  const bodies = [];
  for (const group of groups) {
    arrange(group, dt);
    bodies.push(walkingBody(group, group.members, 0.22));
  }
  for (const p of citizens) {
    // Movement and chat hit-testing share the final location. Restore the
    // underlying route before taking the next step so detours don't accumulate.
    p.x -= p.walkBody?.ox || 0;
    p.y -= (p.walkBody?.oy || 0) * k;
    if (p === friend) {
      turnTo(p.sprite, player.x - p.x, player.y - p.y, dt);
      p.step = 0;
      p.sprite.wave = false;
    } else if (dt > 0) updateCitizen(p, dt);
    bodies.push(walkingBody(p, [p], p === friend ? 0 : 0.6));
  }
  for (const p of pedestrians) {
    if (dt > 0) listenToGuitar(p);
    travel(p, dt);
    if (p.turn && p.activity === "tip") {
      turnTo(p.sprite, musician.x - p.x, musician.y - p.y, dt);
      if (p.stay - p.turn >= 1.76 && recital.paid !== recital.last) {
        recital.tips++;
        recital.paid = recital.last;
      }
      bodies.push(walkingBody(p, [p], 0.2));
      continue;
    }
    const target = p.contact?.other;
    if (target) turnTo(p.sprite, target.x - p.x, target.y - p.y, dt);
    else if (p.turn > 0) turnTo(p.sprite, p.facing, 0.39, dt);
    else turnTo(p.sprite, p.vx, p.vy * k, dt);
    bodies.push(walkingBody(p, [p], 1));
  }
  if (dt > 0) encounters();
  // People on their own also acknowledge familiar residents and passing parties.
  if (dt > 0) {
    const neighbours = [
      ...citizens,
      ...groups.flatMap((g) => g.members),
      ...(aboard ? [] : [player]),
    ];
    for (const p of pedestrians) {
      if (p.crossing || p.contact || p.turn || t < p.ready) continue;
      const person = neighbours.find((m) => {
        const dx = m.x - p.x,
          dy = (m.y - p.y) / k;
        return dx * dx + dy * dy < 43 * 43 && dx * p.vx + dy * p.vy > 280;
      });
      if (!person) continue;
      p.ready = t + 8;
      if (p.mind.roll() > p.mind.sociability) continue;
      p.contact = {
        other: person,
        chat: false,
        start: t,
        duration: 1.04,
        delay: 0,
      };
      person.waveUntil = t + 1.29;
    }
  }
  playerAnchor.x = player.x;
  playerAnchor.y = player.y;
  if (!aboard) bodies.push(walkingBody(playerAnchor, [playerAnchor], 0));
  bodies.push(walkingBody(mahdi, [mahdi], 0));
  traffic.step(dt);
  stationLife(bodies, dt);
  bodies.push(
    walkingBody(musician, [musician], 0),
    walkingBody(guitarCase, [guitarCase], 0),
  );
  familyWalks(bodies, dt);
  spaceWalkers(bodies, dt);
}
function passingLocal(p, add) {
  const { sprite: m, x, y, step, gait, contact } = p;
  if (!inView(x, y, 70)) return;
  Object.assign(m, {
    stride: sin(step) * gait,
    lift: cos(step) * gait,
    hop: 0,
    dir: p.facing,
    look: p.facing,
    smile: 0.12,
    talk: 0,
    hands: {},
    bob: Math.abs(sin(step)) * gait + 0.2 * sin(t * 2 + p.i),
  });
  m.prop = null;
  if (p.turn > 0 && !contact) {
    if (p.activity === "tip") tipping(p, add);
    else idleGesture(p);
  }
  let voice = 0;
  if (contact) {
    const { other, delay, start, duration, chat } = contact;
    const time = t - start,
      age = time - delay;
    const facing = Math.sign(other.x - x) || p.facing;
    const wave = easeUnit(age / 0.27) * easeUnit((1.1 - age) / 0.32);
    const attention =
      easeUnit(time / 0.17) * easeUnit((duration - time) / 0.32);
    const beat = Math.max(0, time - 1.08) / 1.22;
    const speaking =
      chat &&
      time > 1.08 &&
      time < duration - 0.32 &&
      Math.floor(beat) % 2 === Number(delay > 0);
    voice = speaking ? Math.sin((beat % 1) * pi) ** 0.55 : 0;
    m.smile = 0.82 * attention;
    if (attention > 0.2) m.look = facing;
    if (chat && attention > 0.3) m.dir = facing;
    const nod =
      chat && !speaking ? Math.max(0, sin(age * 5)) ** 4 * attention : 0;
    m.bob -= nod * 0.85;
    m.talk = voice * (0.58 + 0.42 * sin(age * 16));
    const arm = chat ? facing : p.facing;
    const gesture = voice * (0.8 + 0.2 * sin(age * 8));
    m.hands[arm] = [
      arm * (7.6 + wave * (3.4 + sin(age * 14) * 2.65) + gesture * 5.2),
      -16 - wave * 19 - gesture * 8.6,
    ];
  }
  add(y, () => place(x, y, () => paintLocal(m)));
  if (voice > 0.04)
    add(y + 4, () =>
      place(x, y - 48 * m.size, () => {
        const size = 0.6 + 0.4 * voice;
        C.scale(size, size);
        C.globalAlpha = voice;
        paddedRect(-8, -9, 16, 8, 4, "#fff9ee");
        poly([-3, -2, 0, 1.3, 1, -2], "#fff9ee");
        for (let j = -1; j < 2; j++)
          oval(j * 3.3, -5 - 0.55 * sin(t * 11 - j), 0.94, 0.94, "#624b46");
      }),
    );
}
function streetLife(add) {
  for (const p of pedestrians) passingLocal(p, add);
}

let focusGroup = null;
const easeUnit = (x) => {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
};
const outings = {
  family: [
    [115, 98],
    [176, 241],
    [322, 241],
    [322, 374],
    [245, 410],
    [245, 512],
    [114, 574],
    [-91, 574],
  ],
  friends: [
    [-94, 154],
    [-155, 244],
    [-192, 290],
    [-192, 330],
    [-185, 372],
    [-215, 386],
  ],
  pair: [
    [-111, -39],
    [110, -40],
    [174, -17],
    [270, -62],
    [366, -107],
  ],
  coffee: [
    [568, 176],
    [686, 63],
    [711, 30],
    [645, 116],
    [568, 176],
    [555, 207],
    [661, 257],
    [694, 425],
  ],
};
// Parties decide together when to move on. Each member has independent
// interests, a speaking turn and a chance to suggest the next stop.
function groupPose(group) {
  const { kind, members } = group,
    stops = outings[kind];
  if (!group.trip) {
    const idx = groups.indexOf(group);
    members.forEach((m, j) => (m.mind = mind(50 + idx * 8 + j)));
    group.trip = {
      start: -group.offset,
      from: 0,
      to: 1,
      leader: 0,
      rest: group.rest,
      duration: group.duration,
      path: group.path,
      activity: kind === "friends" ? "selfie" : "talk",
      speaker: idx % members.length,
      nextLine: t + 1.6,
    };
  }
  const trip = group.trip;
  if (t > trip.nextLine) {
    const mind = members[trip.speaker].mind;
    trip.speaker =
      (trip.speaker + 1 + Math.floor(mind.roll() * (members.length - 1))) %
      members.length;
    trip.nextLine = t + 1.35 + mind.roll() * 2.2;
  }
  if (t - trip.start >= trip.duration + trip.rest) {
    const from = trip.to;
    const leader = (trip.leader + 1) % members.length,
      brain = members[leader].mind;
    const choices = [from - 1, from + 1].filter((i) => stops[i]);
    const to =
      choices.length === 1
        ? choices[0]
        : brain.roll() < 0.81
          ? choices.find((i) => i !== trip.from)
          : trip.from;
    const [x, y] = stops[from],
      [u, v] = stops[to];
    const duration = Math.max(
      3,
      Math.hypot(u - x, (v - y) / k) / (22 + brain.roll() * 8),
    );
    const activity = brain.pick(
      (kind === "friends"
        ? ["selfie", "wave", "talk", "look"]
        : ["wave", "talk", "look"]
      ).filter((a) => a !== trip.activity),
    );
    const path =
      Math.max(from, to) === 1
        ? to === 1
          ? group.path
          : [...group.path].reverse()
        : [
            [x, y],
            [x + (u - x) * 0.33, y + (v - y) * 0.33],
            [x + (u - x) * 0.67, y + (v - y) * 0.67],
            [u, v],
          ];
    Object.assign(trip, {
      from,
      to,
      leader,
      duration,
      path,
      activity,
      start: t,
      rest: activity === "selfie" ? 6.5 : 2.6 + brain.roll() * 4.1,
    });
  }
  const { path, duration, rest } = trip;
  const phase = t - trip.start,
    wait = phase - duration,
    dir =
      Math.sign(path[3][0] - path[0][0]) || Math.sign(path[3][1] - path[0][1]);
  const sec = Math.min(duration, phase),
    ramp = 0.82;
  const dist =
    sec < ramp
      ? (sec * sec) / (2 * ramp)
      : sec > duration - ramp
        ? duration - ramp - (duration - sec) ** 2 / (2 * ramp)
        : sec - ramp / 2;
  const u = dist / (duration - ramp),
    v = 1 - u;
  const pos = (i) =>
    v ** 3 * path[0][i] +
    3 * v * v * u * path[1][i] +
    3 * v * u * u * path[2][i] +
    u ** 3 * path[3][i];
  const walk = clamp(Math.min(sec, duration - sec) / ramp, 0, 1);
  const pause = easeUnit((wait + 0.45) / 1.1) * easeUnit((rest - wait) / 0.8);
  return { x: pos(0), y: pos(1), dir, walk, dist, pause, wait };
}
function visitCrossing() {
  const score = (u) => {
    const gate = traffic.gates.find((g) => g.u === u);
    if (gate.active) return 0;
    let eta = Infinity;
    for (const p of pedestrians)
      for (const edge of p.track.stripes) {
        if (edge.u !== u) continue;
        const d = p.dir > 0 ? edge.start - p.s : p.s - edge.end;
        if (d > 0) eta = Math.min(eta, d / p.speed + p.turn);
      }
    return eta;
  };
  const u = [...crossings].sort((a, b) => score(a) - score(b))[0];
  tour(u, lane(u) - 16, 410);
}
function frameGroup(group) {
  if (group.family) {
    const { stop, phase } = fairClock();
    if (stop > group.id || (stop === group.id && phase > 0.23))
      return visitFair();
    const [a, b] = group.family;
    target.x = (a.x + b.x) * 0.5;
    target.y = (a.y + b.y) * 0.5 - 20;
    return;
  }
  const pos = group.track ? group : groupPose(group);
  if (!group.track) {
    pos.x += group.walkBody?.ox || 0;
    pos.y += (group.walkBody?.oy || 0) * k;
  }
  if (group.track && group.contact?.chat) {
    target.x = (pos.x + group.contact.other.x) / 2;
    target.y = (pos.y + group.contact.other.y) / 2 - 18;
    return;
  }
  target.x = pos.x;
  target.y = pos.y - 19;
}
function visitGroup(group) {
  close(false);
  focusGroup = group;
  target.z = clamp(Math.min((w - 54) / 168, (h - 145) / 125) / scale, 1.2, 4.2);
  frameGroup(group);
}
function findEncounter() {
  // Choose an actual ongoing or imminent encounter without resetting the town.
  const chats = pedestrians.filter(
    (p) => p.contact?.chat && t - p.contact.start < p.contact.duration - 1.6,
  );
  if (chats.length)
    return chats.sort((a, b) => b.contact.start - a.contact.start)[0];
  const options = [];
  for (const a of pedestrians)
    for (const b of pedestrians) {
      if (a === b || a.turn || b.turn) continue;
      const dx = b.x - a.x,
        dy = (b.y - a.y) / k,
        ux = a.vx - b.vx,
        uy = a.vy - b.vy;
      const eta = (dx * ux + dy * uy) / (ux * ux + uy * uy || 1);
      if (
        eta > 0 &&
        eta < 16 &&
        Math.hypot(dx - eta * ux, dy - eta * uy) < 34 &&
        Math.max(a.ready, b.ready) < t + eta
      )
        options.push({ a, eta });
    }
  return options.sort((a, b) => a.eta - b.eta)[0]?.a || pedestrians[0];
}
function passingFamily(x, y) {
  return walkingFamilies.find((p) =>
    p.some(
      (m) => Math.abs(x - m.x) < 8 && y < m.y + 4 && y > m.y - 42 * m.size,
    ),
  );
}
function groupAt(x, y) {
  const passerby = pedestrians.find(
    (p) => Math.abs(p.x - x) < 9 && y > p.y - 34 && y < p.y + 3,
  );
  if (passerby) return passerby;
  return groups.find((group) =>
    group.members.some(
      (m) => Math.abs(x - m.x) < 10 && y >= m.y - 46 * m.size && y <= m.y + 3,
    ),
  );
}
function paddedRect(x, y, w, h, radius, color) {
  C.fillStyle = color;
  C.beginPath();
  C.roundRect(x, y, w, h, radius);
  C.fill();
}
function winterHead(m, look, smile, talk) {
  const { skin, hair, style, accessory, scarf, variant } = m;
  C.save();
  C.translate(0.6 * look, -35.6);
  C.rotate(look * 0.05 + talk * 0.045);
  if (m.child) C.scale(1.13, 1.13);
  C.scale((look || 1) * m.wear.faceWidth, 1);
  if (!sideOfHead(m, m.forward ?? 1, true)) {
    if (style === "waves") {
      oval(-0.6, 0.6, 6.8, 8.5, hair);
      for (let i = 0; i < 4; i++)
        oval(-5.4 + 0.52 * sin(i * 3), i * 2.7, 2.4, 3.8, hair);
      oval(4.5, 5, 1.8, 4.6, hair);
    }
    if (style === "bun") oval(-4.4, -5.7, 3.7, 3.65, hair);
    if (style === "braids")
      for (let d of [-1, 1]) {
        for (let i = 0; i < 4; i++)
          oval(d * (5 + i * 0.47), 2 + i * 2.2, 1.85, 2.2, hair);
        oval(d * 6.7, 8, 1.65, 1.2, m.coat);
      }
    oval(0, -1, 5.75, 6.65, hair);
    oval(0.68, 0.35, 5.1, 5.85, skin);
    oval(-4.5, 0.9, 1.36, 1.7, skin);
    oval(-4.81, 0.94, 0.68, 0.89, "#9f473b57");
    line(1.42, 0.65, 1.74, 1.46, "#9f473b4b", 0.73);
    if (style === "curls") {
      for (let j = 0; j < 9; j++)
        oval(5 * cos(j * 0.42), -2 - 4.3 * sin(j * 0.42), 2.18, 2.21, hair);
    } else {
      oval(-1, -4.7, 5.1, 2.65, hair);
      oval(-3.85, -2.7, 1.8, 3.5, hair);
      if (style !== "crop") {
        C.save();
        C.rotate(-0.53);
        oval(0.8, -3.8, 5.4, 1.93, hair);
        C.restore();
      }
    }
    if (style === "bun") line(-6.1, -4.7, -3.9, -6.7, scarf, 1.42);
    if (style === "waves") line(-5.51, -3.1, -4.03, -4.41, m.wear.accent, 1.18);
    if (accessory === "beard") {
      poly([-4, 1, -1, 3, 3, 3, 5, 1, 4.6, 5, 1, 7, -2.7, 5.6], hair);
    }
    const blink = sin(t * 1.72 + variant * 3 + m.size * 17) > 0.997;
    for (let px of [-0.9, 3.4]) {
      line(px - 0.9, -1.7, px + 0.75, -1.8 - talk * 0.4, hair, 0.58);
      if (blink) line(px - 0.7, -0.12, px + 0.7, -0.12, ink, 0.65);
      else {
        oval(px, 0.02, 0.66, 0.94, "#281f2e");
        oval(px - 0.18, -0.34, 0.235, 0.25, "#fffbe9");
      }
      if (accessory === "glasses") {
        C.beginPath();
        C.arc(px, 0, 1.83, 0, pi * 2);
        C.strokeStyle = "#23283b";
        C.lineWidth = 0.72;
        C.stroke();
      }
    }
    if (accessory === "glasses") line(0.9, -0.35, 1.55, -0.35, "#23283b", 0.62);
    oval(-2, 1.95, 1.36, 0.71, "#e9756466");
    oval(4, 1.8, 0.85, 0.67, "#e9756477");
    if (m.wear.freckles)
      for (const x of [-2.5, -1.3, 3.8, 4.7])
        oval(x, 1.75 + cos(x * 5) * 0.24, 0.23, 0.22, "#8d433a");
    if (style === "bun" || style === "waves")
      oval(-4.6, 2.1, 0.64, 0.78, "#ffdf89");
    if (talk > 0.42) oval(1.5, 3.15, 1.06, 0.78, "#743e38");
    else {
      C.beginPath();
      C.moveTo(0.1, 2.83);
      C.quadraticCurveTo(1.2, 3.55 + smile, 2.93, 2.6);
      C.strokeStyle = accessory === "beard" ? "#f6cbb0" : "#803f3e";
      C.lineWidth = 0.65;
      C.stroke();
    }
  }
  if (accessory === "pompom" || accessory === "knit") {
    oval(-0.3, -5.2, 6.2, 4.45, m.wear.hat || scarf);
    if (m.wear.stripe) line(-5, -6.7, 4.5, -6.7, m.wear.accent, 1.26);
    paddedRect(-6.75, -5.2, 13, 2.8, 1.3, scarf);
    for (let j = -5; j < 6; j += 2) line(j, -4.6, j, -3, "#4c253333", 0.52);
    paddedRect(-4.5, -5, 2.5, 2, 0.4, "#fff1c8");
    if (accessory === "pompom") oval(-1, -10, 2.82, 2.82, "#fff4dd");
  }
  if (accessory === "beret") {
    C.rotate(0.16);
    oval(-1.6, -5.73, 7.1, 3.57, scarf);
    line(-5.1, -3.7, 4.6, -3.7, scarf, 2);
    line(-4.7, -3.3, 4.32, -3.3, "#20213b54", 1.3);
    oval(-4.35, -5.7, 1.13, 1.1, "#ffdf89");
    line(-2.31, -8.6, -2.75, -9.6, scarf, 1.2);
  }
  if (accessory === "earmuffs") {
    C.beginPath();
    C.arc(0, -1, 5.95, pi, 2 * pi);
    C.strokeStyle = scarf;
    C.lineWidth = 1.48;
    C.stroke();
    if (Math.abs(m.forward ?? 1) > 0.56) oval(5.35, 0.8, 1.7, 3.2, scarf);
    oval(-5.2, 0.95, 2.5, 3.4, scarf);
    oval(-5.7, 0.45, 1.23, 1.95, m.wear.accent);
  }
  C.restore();
}
// Cache the pose, not the position. Pedestrians still move every frame.
// Only recurring models get a surface. Stagger updates across frames.
const poses = new WeakMap();
let poseIndex = 0,
  frameNumber = 0;
function stroll(m) {
  if (C !== ctx || scale * current.z * ratio > 1.3 || m.prop || m.balloon)
    return drawPose(m);
  const tiny =
    quality === 0 &&
    scale * current.z * ratio * m.size < 0.59 &&
    !m.phone &&
    !m.coffee &&
    !m.accessory?.includes("camera");
  const paint = tiny ? distantPose : drawPose;
  let pose = poses.get(m);
  if (!pose) {
    poses.set(m, { index: poseIndex++ });
    return paint(m);
  }
  const cadence = economy ? 4 : quality === 0 ? 3 : 2;
  if (!pose.image && (frameNumber + pose.index) % cadence !== 0)
    return paint(m);
  if (
    !pose.image ||
    ((frameNumber + pose.index) % cadence === 0 && pose.last !== frameNumber) ||
    t - pose.time > 0.17
  ) {
    pose.image ??= sheet(60, 66);
    const old = C;
    C = pose.image.getContext("2d");
    C.clearRect(0, 0, 60, 66);
    place(30, 55, () => paint(m));
    C = old;
    pose.last = frameNumber;
    pose.time = t;
  }
  C.drawImage(pose.image, -30, -55);
}
// At less than 27 physical pixels, seams and individual facial features
// fall below a pixel. Preserve orientation, clothing and articulated limbs.
function distantPose(m) {
  const { coat, skin, hair, scarf, style, accessory, dir, stride, bob } = m;
  const side = m.side ?? 0,
    depth = m.forward ?? 1,
    hip = (m.child ? -13 : -15) - bob;
  const cy = -35.6 - bob + (m.child ? 1.5 : 0);
  for (const d of [-1, 1]) {
    const slide = m.glide == null ? 0 : Math.max(0, d * m.glide);
    const x =
      d * (3.25 - Math.abs(side) * 1.5 + stride * 5.45 * side) +
      slide * (d * 5 - 6 * side);
    const y =
      -1.42 -
      3.15 * Math.max(0, d * m.lift) +
      depth * d * stride * 3.1 -
      slide * 1.8;
    line(d * 2.7, hip, x, y, m.wear.pants, 4.4);
    line(x - 1, y, x + side * 2.85, y + depth, m.wear.shoe, 3.3);
    if (m.glide != null) line(x - 3.5, y + 1.5, x + 3.5, y + 1.5, "#fff", 1);
    const [hx, hy] = m.hands[d] || [
      d * (7.7 - stride * 3.2 * side) - d * 1.8 * Math.abs(side),
      -15.5 - depth * d * stride * 2.5,
    ];
    line(d * 5, cy + 10, hx, hy - bob, m.wear.sleeve, 4.7);
    oval(hx, hy - bob, 1.9, 1.9, skin);
  }
  const width = 6.5 * m.wear.build;
  paddedRect(-width, cy + 6, 2 * width, m.long ? 21 : 17, 3.8, coat);
  if (m.wear.cut === "cape")
    poly(
      [-5, cy + 10, -10, cy + 21, 0, cy + 25, 10, cy + 21, 5, cy + 10],
      coat,
    );
  if (["nordic", "mariner", "anorak"].includes(m.wear.cut))
    line(-5, cy + 15, 5, cy + 15, "#ffedcd", 2.4);
  if (m.wear.satchel) line(-5, cy + 10, 5, cy + 21, m.wear.lining, 2.6);
  if (depth < -0.28 && m.wear.pack) paddedRect(-4, cy + 10, 8, 11, 2, scarf);
  line(-4.8, cy + 8, 4.8, cy + 8, scarf, 4);
  const x = side * 0.8;
  oval(
    x,
    cy - 1,
    m.child || style === "curls" ? 7 : 6.1,
    style === "waves" ? 9 : 7.3,
    hair,
  );
  if (style === "bun") oval(x - 4, cy - 6, 3.6, 3.6, hair);
  if (depth >= -0.28) {
    oval(x + side * 1.4, cy + 1, 4.95, 5.25, skin);
    r(x + side * 3 - 1, cy, 1.5, 1.5, "#372a32");
  }
  if (accessory === "knit" || accessory === "pompom" || accessory === "beret") {
    oval(x, cy - 5, 6.6, 4.4, scarf);
    if (accessory === "pompom") oval(x, cy - 10, 2.7, 2.7, "#fff4dd");
  }
}
function drawPose(m) {
  const {
    coat,
    skin,
    scarf,
    accessory,
    wear: { pants, shoe },
    stride,
    dir,
    bob,
    look,
    talk,
  } = m;
  const side = m.side ?? 0,
    depth = m.forward ?? 1,
    rear = depth < -0.28;
  const base = m.child ? -13 : -15,
    hip = base - bob;
  for (const d of [-1, 1]) {
    const push = m.glide == null ? 0 : Math.max(0, d * m.glide);
    const foot =
        d * (3.25 - Math.abs(side) * 1.5 + stride * 5.45 * side) +
        push * (d * 5 - 6 * side),
      lift = Math.max(0, d * m.lift) + push * 0.57;
    if (m.glide != null) {
      const blade = 3.4 * side;
      line(
        foot - blade,
        -push * 1.8,
        foot + blade + side,
        -push * 1.8 + depth * 1.5,
        "#344452",
        1.6,
      );
      line(
        foot - blade,
        1 - push * 1.8,
        foot + blade + side,
        1 - push * 1.8 + depth * 1.5,
        "#ffffff",
        0.8,
      );
    }
    const knee = foot * 0.43 + side * (1.15 + lift * 2.4) + d * 1.42;
    const fy = -1.42 - 3.15 * lift + depth * d * stride * 3.1;
    line(d * 2.86, hip, knee, hip * 0.53 - 1.6 * lift, pants, 4.92);
    line(knee, hip * 0.53 - 1.6 * lift, foot, fy, pants, 3.92);
    if (m.glide == null && shoe !== "#fff1d2") {
      const by = hip * 0.53 - 1.6 * lift;
      line(
        0.35 * knee + 0.65 * foot,
        0.35 * by + 0.65 * fy,
        foot,
        fy,
        shoe,
        4.25,
      );
    }
    const toe = foot + side * 2.85,
      ty = fy + 0.74 * depth;
    line(foot, fy + 0.46, toe, ty + 0.46, "#18172e", 4.1);
    line(foot, fy, toe, ty, shoe, 4.14);
    line(
      foot - 0.62 * side - 1.42 * depth,
      fy + 1.49,
      toe + side * 0.9 + 1.42 * depth,
      ty + 1.49,
      shoe === "#fff1d2" ? m.wear.lining : "#faf1dc",
      0.95,
    );
    line(foot - 0.85, fy - 0.68, foot + 0.68, fy - 0.79, "#fff4d67a", 0.64);
  }
  C.translate(0, -bob);
  if (m.child) C.translate(0, 1.5);
  const hem = m.long ? -8 : m.child ? -12 : -13;
  costumes.jacket(m, side, rear, hem, t);
  if (!rear && accessory === "camera") {
    line(-5, -27, 3, -17, "#29253b", 1.62);
    paddedRect(0, -21, 8.5, 6, 1.3, "#232734");
    oval(4, -18, 2.5, 2.5, "#dbd3bd");
    oval(4, -18, 1.81, 1.81, "#35455d");
  }
  winterHead(m, Math.abs(side) > 0.18 ? Math.sign(side) : look, m.smile, talk);
  for (const d of [-1, 1]) {
    let [x, y] = m.hands[d] || [
      d * (7.7 - stride * 3.2 * side) - d * 1.8 * Math.abs(side),
      -15.5 - depth * d * stride * 2.5,
    ];
    const elbow = (x + d * 5.2) * 0.5 + d * 1.75,
      ey = (-25 + y) * 0.5 + 2.03;
    costumes.sleeve(m, d, x, y, elbow, ey);
    if (m.balloon && d === 1) {
      const bx = x + 9 + 4 * sin(t * 1.8),
        by = y - 44 + sin(t * 2.17) * 2;
      C.beginPath();
      C.moveTo(x, y);
      C.quadraticCurveTo(x + 2, by + 19, bx, by);
      C.strokeStyle = "#655264";
      C.lineWidth = 0.96;
      C.stroke();
      poly([bx, by - 1, bx - 2, by + 2, bx + 2, by + 2], "#cf304a");
      oval(bx, by - 9, 8.82, 10.8, "#f34754");
      oval(bx - 3, by - 13, 1.97, 3.18, "#ffbeaf");
    }
    if (d === -1 && m.phone > 0.08) {
      C.save();
      C.translate(x, y);
      C.rotate(-0.18);
      paddedRect(-2.2, -6.8, 4.41, 7.72, 0.88, "#172039");
      r(-1.52, -6, 3.04, 5.68, "#bfd9e7");
      if (m.flash > 0) shine(-0.6, -5.2, 14, 14, "#fff5bf", m.flash);
      C.restore();
    }
    if ((accessory === "coffee" && d === -1) || (m.coffee && d === 1)) {
      paddedRect(x - 2.37, y - 4.1, 4.74, 5.74, 0.94, "#fff5db");
      r(x - 2.46, y - 2.51, 4.92, 2.24, "#b77644");
      r(x - 2.86, y - 4.71, 5.72, 1.31, "#462e2b");
    }
  }
}
function joinHands(a, b) {
  // Shared world position, converted back into each independently bobbing body.
  const x = (a.x * b.size + b.x * a.size) / (a.size + b.size);
  const y = (a.y + b.y) * 0.5 - 16 * (a.size + b.size) * 0.5;
  for (const m of [a, b])
    m.hands[m === a ? 1 : -1] = [
      (x - m.x) / m.size,
      (y - m.y + m.hop) / m.size + m.bob - (m.child ? 1.5 : 0),
    ];
}
function arrange(group, dt) {
  const { kind, members } = group;
  const { x, y, dir, walk, dist, pause, wait } = groupPose(group);
  const travelX = x - (group.prevX ?? x),
    travelY = y - (group.prevY ?? y);
  group.prevX = x;
  group.prevY = y;
  const family = kind === "family",
    friends = kind === "friends";
  const speaker = group.trip.speaker;
  const selfie =
    friends && group.trip.activity === "selfie"
      ? easeUnit((wait - 0.62) / 1.07) *
        easeUnit((group.trip.rest - wait - 0.4) / 1.31)
      : 0;
  for (const [i, m] of members.entries()) {
    const step = dist * (m.child ? 7.8 : 5.1 + i * 0.23) + i * 1.86;
    const chatter = i === speaker ? 0.5 + 0.5 * sin(t * 12) : 0;
    const inward = i < members.length / 2 ? 1 : -1;
    const skip = m.balloon ? Math.max(0, sin(step * 0.55)) ** 2 * walk : 0;
    const stride = sin(step) * walk;
    let dx, dy;
    if (friends) {
      dx = [-24, -8, 8, 24][i] + sin(t * 1.8 + i) * 1.5 * walk;
      dy =
        [2, -7, -3, 6][i] * dir * walk +
        walk * 2.7 * sin(step * 0.48) +
        (1 - walk) * [3, -2, -2, 3][i];
    } else if (family) {
      dx =
        [-23, -8, 7.3, 25][i] + (i === 3 ? walk * (3 + 3 * sin(t * 2.35)) : 0);
      dy =
        [-1, 1, -1, 3][i] +
        (i === 3 ? dir * walk * (5 + 4 * sin(t * 2.35)) : 0);
    } else {
      dx = i === 0 ? -8.8 : 8.8;
      dy = (i === 0 ? -1.35 : 1.35) * dir * walk;
    }
    Object.assign(m, {
      x: x + dx,
      y: y + dy,
      dir,
      stride,
      hop: skip * 3.4,
      lift: cos(step) * walk,
      bob: Math.abs(stride) * 0.97 + 0.28 * sin(t * 2 + i),
      hands: {},
      talk: chatter,
      smile: pause * 0.64 + 0.17,
      look: pause > 0.25 || sin(t * 1.4 + i * 0.2) > 0.45 ? inward : dir,
    });
    if (selfie > 0.2) turnTo(m, -0.25, 1, dt);
    else if (pause > 0.2) turnTo(m, inward, -dy * 0.046, dt);
    else turnTo(m, travelX, travelY, dt);
    if (m.balloon) m.hands[1] = [10, -21 - 2 * sin(t * 3)];
    if (friends) {
      const gesture = chatter * (1 - selfie);
      m.hands[inward] = [inward * (7.5 + 3 * gesture), -16 - 9 * gesture];
      if (i === 0) {
        m.phone = selfie;
        m.hands[-1] = [-8 - 10 * selfie, -17 - 16 * selfie];
        m.flash = Math.max(0, 1 - Math.abs(wait - 3.4) / 0.23);
      } else if (i === 3)
        m.hands[1] = [8 + selfie * (4 + sin(t * 7) * 2), -16 - selfie * 19];
      if (selfie > 0.5) m.look = -1;
    }
    if (group.trip.activity === "wave" && pause > 0 && i === 0) {
      const amount = pause * easeUnit((2.42 - wait) / 0.69);
      m.hands[-1] = [-8 - amount * (3 + 2 * sin(9 * t)), -16 - 18 * amount];
    }
    if (group.trip.activity === "look" && pause > 0.5) m.look = dir;
    if (kind === "coffee") {
      const sip = pause * Math.max(0, sin(t * 1.65 + pi * i)) ** 3;
      m.hands[-inward] = [-inward * (8 - 4 * sip), -19 - sip * 10];
    }
  }
  for (const [i, m] of members.entries()) {
    if (
      m.waveUntil > t &&
      (i === 0 || i === members.length - 1) &&
      !m.balloon &&
      !selfie &&
      kind !== "coffee"
    ) {
      const d = i === 0 ? -1 : 1;
      const a =
        easeUnit((1.1 - m.waveUntil + t) / 0.28) *
        easeUnit((m.waveUntil - t) / 0.32);
      m.hands[d] = [d * (8 + a * (3 + sin(t * 12) * 2)), -16 - a * 19];
    }
  }
  if (family || kind === "pair") joinHands(members[0], members[1]);
  if (family) joinHands(members[1], members[2]);
}
function paintLocal(m) {
  C.scale(m.size, m.size);
  oval(2, 0, 10, 3.3, "#1d213849");
  oval(0, 0, 6, 1.8, "#1a14283b");
  C.translate(0, -m.hop / m.size);
  stroll(m);
  if (m.prop) drawProp(m.prop);
}
function neighborhood(add) {
  for (const pair of walkingFamilies)
    for (const m of pair)
      if (inView(m.x, m.y, 65))
        add(m.y, () =>
          place(m.x, m.y, () => {
            C.globalAlpha = pair.fade;
            paintLocal(m);
          }),
        );
  designer.watch =
    !aboard && Math.hypot(player.x - mahdi.x, player.y - mahdi.y) < 68;
  designer.wave = designer.watch && !designer.working;
  designer.dir = designer.watch && player.x < mahdi.x ? -1 : 1;
  if (inView(mahdi.x, mahdi.y, 80))
    add(mahdi.y, () => drawHuman(mahdi.x, mahdi.y, designer, 0, false, true));
  for (const group of groups) {
    for (const m of group.members)
      if (inView(m.x, m.y, 76))
        add(m.y, () => place(m.x, m.y, () => paintLocal(m)));
  }
}
function groupIcon(g, group) {
  const old = C;
  C = g;
  C.save();
  C.beginPath();
  C.arc(68, 68, 62, 0, 2 * pi);
  C.clip();
  r(
    0,
    0,
    136,
    136,
    group.kind === "family"
      ? "#d6ecdf"
      : group.kind === "friends"
        ? "#e8e0f7"
        : "#fce4c5",
  );
  const count = group.members.length;
  C.translate(68, count === 2 ? 141 : 111);
  const zoom = count === 2 ? 3.13 : 1.85;
  C.scale(zoom, zoom);
  group.members.forEach((m, i) =>
    place((i - (count - 1) / 2) * 15, 0, () =>
      paintLocal({
        ...m,
        forward: 1,
        side: 0,
        dir: 1,
        look: i < count / 2 ? 1 : -1,
        bob: 0,
        hop: 0,
        lift: 0,
        stride: 0,
        hands: {},
        smile: 0.6,
        talk: 0,
        phone: 0,
      }),
    ),
  );
  C.restore();
  C = old;
}

function updateCitizen(p, dt) {
  let m = p.sprite;
  let dx = player.x - p.x,
    dy = player.y - p.y;
  m.watch = !aboard && Math.hypot(dx, dy) < 20;
  p.step = 0;
  if (m.watch) {
    turnTo(m, dx, dy, dt);
    return;
  }
  m.wave = p.waveUntil > t + 0.1 && p.waveUntil < t + 1.06;
  if (p.rest > 0) {
    if (p.lookAround && t > p.lookAround) {
      p.lookAround = null;
      p.glance = -m.dir;
    }
    if (p.glance) turnTo(m, p.glance, 0.3, dt);
    m.wave ||=
      p.hello > t &&
      pedestrians.some((q) => Math.hypot(q.x - p.x, (q.y - p.y) / k) < 64);
    p.rest -= dt;
    m.gait = 0;
    return;
  }
  let [a, b] = p.path[p.next],
    x = a - p.x,
    y = b - p.y,
    d = Math.hypot(x, y);
  if (d < 1) {
    const brain = (p.mind ??= mind(100 + p.i));
    const candidates = p.path.map((_, i) => i).filter((i) => i !== p.next);
    p.next = brain.pick(candidates);
    p.glance = 0;
    p.rest = p.pause * (0.38 + brain.roll() * 1.14);
    p.pace = routines[p.i][1] * (0.81 + 0.4 * brain.roll());
    p.hello = brain.roll() < brain.sociability ? t + 1.26 : 0;
    p.lookAround = t + p.rest * (0.36 + brain.roll() * 0.34);
    return;
  }
  // Let residents accelerate out of a conversation and settle into a stop.
  m.gait =
    (m.gait || 0) +
    (Math.min(1, Math.sqrt(d / 16)) - (m.gait || 0)) * (1 - Math.exp(-7 * dt));
  let speed = Math.min(d, p.pace * dt * m.gait);
  turnTo(m, x, y, dt);
  p.x += (speed * x) / d;
  p.y += (speed * y) / d;
  p.cycle = (p.cycle ?? p.i) + speed * 0.26;
  p.step = p.cycle;
}
const portfolio = document.querySelector("#portfolio"),
  sections = [...portfolio.querySelectorAll("[aria-controls]")];
function showSection(id) {
  for (const b of sections) {
    const key = b.getAttribute("aria-controls");
    b.setAttribute("aria-pressed", key === id);
    document.getElementById(key).hidden = key !== id;
  }
  portfolio.scrollTop = 0;
}
function showProfile(id = "work") {
  close(false);
  showSection(id);
  portfolio.showModal();
}
sections.forEach(
  (b) => (b.onclick = () => showSection(b.getAttribute("aria-controls"))),
);
document.getElementById("dismiss").onclick = () => portfolio.close();
portfolio.onclick = (e) => {
  if (e.target === portfolio) {
    const r = portfolio.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      portfolio.close();
  }
};
$(".mt-bio").onclick = $(".mt-work").onclick = () => showProfile();
$(".mt-career").onclick = () => showProfile("career");
function setMotion(on) {
  running.motion = on;
  let button = $("#pause");
  button.textContent = on ? "Ⅱ" : "▶";
  button.title = on ? "Pause city motion" : "Play city motion";
  button.setAttribute("aria-label", button.title);
}
setMotion(!reduced);
$("#pause").onclick = () => setMotion(!running.motion);
const guide = document.querySelector("#guide"),
  tabs = [...guide.querySelectorAll("[data-list]")];
function guidePage(page) {
  for (const b of tabs) b.setAttribute("aria-pressed", b.dataset.list === page);
  const list = guide.querySelector(".destinations");
  list.replaceChildren();
  const rows = {
    explore: [
      [
        "Kodam Broker",
        "Meet Mahdi outside his current project.",
        1,
        () => open(1),
      ],
      [
        "BackTest",
        "Inside Kodam Broker · Trading tools",
        1,
        () => open(1, true, "backtest"),
      ],
      [
        "AI campus",
        "Explore the Skills and Motion buildings.",
        4,
        () => open(4),
      ],
      [
        "Balloon tour",
        "Explore my work and meet me at the final stop.",
        3,
        () => open(3),
      ],
      [
        "Contact Mahdi",
        "Résumé, experience, email and social links.",
        2,
        () => open(2),
      ],
      ["Coffee to go", "Run to the coffee stand beside Chocologo.", -21, visitCoffee],
    ],
    work: [0, 5, 6, 7, 8, 9].map((i) => [
      sites[i][0],
      sites[i][5],
      i,
      () => open(i),
    ]),
    life: [
      [
        "Meet Mahdi",
        "Find him with his stylus outside Kodam Broker.",
        1,
        () => {
          target = {
            x: mahdi.x + 20,
            y: mahdi.y - 70,
            z: clamp(2 / scale, 1.1, 2.55),
          };
        },
      ],
      [
        "Street life",
        "Follow a passerby and see who they meet.",
        -13,
        () => visitGroup(findEncounter()),
      ],
      [
        "Bus stop",
        "See the next arrival and the boarding queue.",
        -18,
        visitStop,
      ],
      [
        "Street guitar",
        "Listen to the guitarist and watch passersby tip.",
        -19,
        () => {
          visitMusic();
          toggleMusic(true);
        },
      ],
      [
        "Find me",
        "Find the cream beanie and orange jacket.",
        -20,
        () => {
          tour(player.x, player.y - 15, 170);
          locatorTime = 0;
        },
      ],
      [
        "Crosswalk",
        "Watch traffic yield to people crossing the avenue.",
        -17,
        visitCrossing,
      ],
      [
        "Ferris wheel",
        "Join the families by the illuminated wheel.",
        -14,
        visitFair,
      ],
      [
        "Walk to the fair",
        "Follow a child and parent from town to their gondola.",
        -16,
        () => followFamily(),
      ],
      [
        "Street show",
        "Catch a juggling act near the balloon field.",
        -15,
        visitShow,
      ],
      ...groups.map((group, i) => [
        group.name,
        group.description,
        -9 - i,
        () => visitGroup(group),
      ]),
      [
        "Winter park",
        "Watch the skaters and stop for hot cocoa.",
        -3,
        visitRink,
      ],
      ["Riverside", "Join the duck watchers by the water.", -4, visitRiverbank],
      [
        "Forest camp",
        "Watch two boys cycle around the campsite.",
        -5,
        () => tour(camp.x, camp.y, 420),
      ],
      [
        "Timber bridge",
        "See the wooden arches above the river.",
        -6,
        () => tour(archX, lane(archX) - 30, 450),
      ],
      ["River ducks", "Find the flock swimming downstream.", -7, findFlock],
      [
        "Front gardens",
        "Stop by a cottage and watch the windows.",
        -8,
        () => {
          windowEpoch = t;
          delete windowLife[0];
          tour(homes[0][0] - 30, homes[0][1], 250);
        },
      ],
      [
        "Sit on a bench",
        "Take a break by the fountain.",
        -1,
        () =>
          takeSeat(
            benches
              .filter((b) => Math.abs(b.x) === seatX && b.y === seatY)
              .sort((a, b) => b.x - a.x)[0],
            true,
          ),
      ],
      [
        "Meet a local",
        "Choose a short conversation with a resident.",
        -2,
        () => $(".mt-meet").click(),
      ],
      [
        "Skills",
        "Visit the mint building on the AI campus.",
        4,
        () => open(4, true, "skills"),
      ],
      [
        "Motion",
        "Visit the violet building on the AI campus.",
        4,
        () => open(4, true, "motion"),
      ],
    ],
  }[page];
  for (const [i, [name, description, id, go]] of rows.entries()) {
    const b = document.createElement("button");
    b.style.setProperty("--i", i);
    b.innerHTML =
      '<canvas aria-hidden="true" width="136" height="136"></canvas><span><b>' +
      name +
      "</b><small>" +
      description +
      '</small></span><i aria-hidden="true">↗</i>';
    b.onclick = () => {
      guide.close();
      close(false);
      go();
    };
    const canvas = b.firstChild,
      g = canvas.getContext("2d");
    if (id === -21) {
      g.fillStyle = "#ffdfb6";
      g.fillRect(0, 0, 136, 136);
      g.translate(68, 109);
      paintKiosk(g, 0, 0, false);
    } else if (name === "Meet Mahdi") {
      g.fillStyle = "#dceafe";
      g.beginPath();
      g.arc(68, 68, 61, 0, 2 * pi);
      g.fill();
      if (face.naturalWidth) {
        g.save();
        g.clip();
        g.drawImage(face, 7, 7, 122, 122);
        g.restore();
      }
    } else if (id === -18 || id === -19 || id === -20) {
      const ctx = C;
      C = g;
      g.save();
      oval(
        68,
        68,
        63,
        63,
        id === -18 ? "#fbe2acff" : id === -19 ? "#aadbd3ff" : "#ffc5aaff",
      );
      if (id === -18) {
        g.translate(68, 85);
        cityBus(0, false, 3);
      } else if (id === -19) {
        g.translate(76, 58);
        g.rotate(-0.63);
        g.scale(3.1, 3.1);
        g.translate(-2, 19);
        guitar(0.4, "#ffe7baff");
      } else portrait(canvas, avatar);
      g.restore();
      C = ctx;
    } else if (id === -17) {
      g.save();
      g.beginPath();
      g.arc(68, 68, 61, 0, 2 * pi);
      g.clip();
      g.fillStyle = "#8db0a0";
      g.fillRect(0, 0, 136, 136);
      g.translate(68, 68);
      g.rotate(-0.43);
      g.fillStyle = "#42536b";
      g.fillRect(-75, -41, 150, 82);
      g.fillStyle = "#ffedb2";
      for (const x of [-60, -32, 23, 51]) g.fillRect(x, -1, 14, 2);
      g.fillStyle = "#fffcf2";
      for (let i = -35; i <= 35; i += 10) g.fillRect(-14, i - 3, 28, 6);
      g.restore();
    } else if (id === -16) {
      groupIcon(g, { kind: "family", members: fairFamilies[1] });
    } else if (id === -15) {
      const ctx = C;
      C = g;
      g.save();
      oval(68, 68, 64, 64, "#fbdca5");
      for (let j = 0; j < 3; j++) {
        const x = 28 + j * 40,
          y = j === 1 ? 34 : 66;
        oval(x, y, 15, 15, ["#fd6446", "#48a79d", "#ffb433"][j]);
        oval(x - 5, y - 6, 4, 4, "#fff9cf");
      }
      paddedRect(33, 97, 70, 10, 5, "#293854");
      paddedRect(44, 69, 48, 31, 5, "#293854");
      r(44, 88, 48, 8, "#ef5443");
      g.restore();
      C = ctx;
    } else if (id === -14) {
      const ctx = C;
      C = g;
      g.save();
      oval(68, 68, 64, 64, "#253d5b");
      g.translate(68, 121);
      g.scale(0.49, 0.49);
      wheel();
      g.restore();
      C = ctx;
    } else if (id === -13) {
      groupIcon(g, {
        kind: "family",
        members: [pedestrians[0].sprite, pedestrians[1].sprite],
      });
    } else if (id <= -9) {
      groupIcon(g, groups[-id - 9]);
    } else if (name === "BackTest") {
      g.fillStyle = "#223345";
      g.beginPath();
      g.roundRect(11, 14, 114, 106, 22);
      g.fill();
      for (let j = 0; j < 7; j++) {
        g.fillStyle = j % 3 === 2 ? "#ff8b67" : "#70e1b4";
        const y = 76 - 6 * j + Math.sin(j * 4) * 10;
        g.fillRect(29 + 13 * j, y - 9, 2, 38);
        g.fillRect(26 + 13 * j, y, 8, 19);
      }
    } else if (id <= -5) {
      const old = C;
      C = g;
      g.beginPath();
      g.arc(68, 68, 62, 0, 2 * pi);
      g.clip();
      g.fillStyle = ["#cedac8", "#efe1c9", "#b8daef", "#e7dfd4"][-id - 5];
      g.fillRect(0, 0, 136, 136);
      g.translate(68, 84);
      if (id === -5) {
        g.scale(1.33, 1.33);
        vehicle(3);
      } else if (id === -6) {
        g.scale(0.43, 0.43);
        g.translate(-archX - 68, -lane(archX));
        bridgeRib(1);
      } else if (id === -7) {
        g.scale(4, 4);
        duck(true, 0);
      } else {
        g.scale(0.49, 0.49);
        const o = objects.find((o) => o.cottage === 0);
        g.scale(1 / homes[0][2], 1 / homes[0][2]);
        stamp(g, o, currentArt, -94 + o.ox, -137 + o.oy, o.w, o.h);
      }
      C = old;
    } else if (id === -3 || id === -4) {
      const old = C;
      C = g;
      C.translate(68, 68);
      if (id === -3) skateBadge();
      else {
        oval(0, 0, 62, 62, "#9ed0e7");
        C.scale(3.9, 3.9);
        duck(true, 0);
      }
      C = old;
    } else if (id >= 0) {
      buildingPreview(g, builds[id].o, 0, 0, 136 / 320, 136 / 350);
    } else if (id === -2) portrait(canvas, citizens[0].sprite);
    else {
      const old = C;
      C = g;
      C.translate(72, 92);
      C.scale(3.2, 3.2);
      drawBench();
      C = old;
    }
    list.append(b);
  }
}
tabs.forEach((b) => (b.onclick = () => guidePage(b.dataset.list)));
$(".mt-index").onclick = () => {
  close(false);
  guidePage("explore");
  guide.showModal();
  guide.scrollTop = 0;
};
guide.querySelector(".dismiss").onclick = () => guide.close();
guide.onclick = (e) => {
  if (e.target === guide) {
    let b = guide.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      guide.close();
  }
};

for (const dialog of [guide, portfolio, coffee])
  dialog.addEventListener("close", () => {
    render.last = 0;
    wake();
  });
for (const event of [
  "pointerdown",
  "pointerup",
  "pointerleave",
  "wheel",
  "click",
  "keydown",
  "pointercancel",
])
  document.addEventListener(event, wake, { passive: true, capture: true });
new ResizeObserver(resize).observe(root);
resize();
light(startMode);
dark = startMode === "night" ? 1 : 0;
wake();
