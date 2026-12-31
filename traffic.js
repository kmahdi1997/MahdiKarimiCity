// The avenue is drawn in (u,v) coordinates: u along it, v across it.
// All route gates, stop lines and vehicle footprints use the same transform.
export const slope = 0.47;
export const roadY = -186;
export const crossings = [-548, -10, 478];
export const curb = 62;
export const roadPoint = (u, v) => [u + v, roadY + slope * (v - u)];
export const lateral = (x, y) => (x + (y - roadY) / slope) / 2;
export const along = (x, y) => x - lateral(x, y);
export const stopU = -170 - 24 / (2 * slope);
// Street coordinates shared by the road painter, navigation and drivers.
export const pickupU = -811;
export const pickupSeconds = 4.2;
export function bayV(u) {
  return -24/(2*slope) - (88-24/(2*slope))*ease((166-Math.abs(u-pickupU))/135);
}
export function drivewayPose(car) {
  const u = car.u;
  if (!car.pickup) return {point:roadPoint(u, -car.dir*24/(2*slope)), turn:0};
  // Heading is tangent to the bend before projection, so the tyres track the lane.
  return {point:roadPoint(u,bayV(u)), turn:Math.atan((bayV(u+1)-bayV(u-1))/2)};
}
const brake = 21;
const accel = 15;
const halfStripe = 15;
const loop = 3000;
const vehicle = (u, dir, cruise, model, bus = false) => ({
  u,
  dir,
  cruise,
  model,
  bus,
  speed: cruise,
  braking: false,
  half: bus ? 33 : model === 1 ? 22 : 19,
});

export function createTraffic() {
  const bus = vehicle(202, -1, 48, 0, true);
  bus.dwell = 0;
  bus.served = false;
  bus.sinceStop = 90;
  bus.arrivals = 0;
  const cars = [
    bus,
    vehicle(-765, -1, 45, 1),
    vehicle(682, -1, 48, 2),
    vehicle(1250, -1, 46, 1),
    vehicle(-195, 1, 47, 0),
    vehicle(235, 1, 49, 1),
    vehicle(-1020, 1, 48, 2),
    vehicle(1020, 1, 46, 2),
    vehicle(-1390, 1, 45, 0),
  ];
  // Reserve the short slip road for one order. A car that cannot enter
  // continues on the avenue. Keep the usual following gap through the merge.
  let serving = null;
  for (const car of cars) car.orders = 0;
  const gates = crossings.map((u) => ({
    u,
    requested: false,
    active: false,
    hold: 0,
    age: 0,
    passing: new Set(),
  }));
  function request(u) {
    const gate = gates.find((g) => g.u === u);
    gate.requested = true;
    if (!gate.active) {
      gate.active = true;
      gate.age = 0;
      // Do not demand emergency braking from a vehicle already committed.
      for (const car of cars) {
        const ahead = (u - car.u) * car.dir;
        const clearance = car.half + halfStripe + 11;
        if (
          ahead > -car.half - halfStripe - 4 &&
          ahead < clearance + car.speed ** 2 / (2 * brake) - 0.001
        )
          gate.passing.add(car);
      }
    }
    if (gate.passing.size || gate.age < 0.33) return false;
    // At the kerb, make eye contact: wait for nearby traffic to settle.
    return !cars.some((car) => {
      const distance = (u - car.u) * car.dir;
      return (
        distance > 0 && distance < car.half + halfStripe + 48 && car.speed > 3
      );
    });
  }
  function step(dt) {
    if (dt <= 0) return;
    for (const g of gates) {
      if (g.requested) g.hold = 0.43;
      else g.hold = Math.max(0, g.hold - dt);
      g.requested = false;
      g.active = g.hold > 0;
      if (!g.active) g.passing.clear();
      else g.age += dt;
      for (const c of g.passing)
        if ((c.u - g.u) * c.dir > c.half + halfStripe + 4) g.passing.delete(c);
    }
    if (serving) {
      if (serving.wait > 0) {
        serving.wait = Math.max(0,serving.wait-dt);
        if (!serving.wait) {
          serving.collected = true;
          serving.orders++;
        }
      }
      if (serving.u > pickupU+166) {
        serving.pickup=false;
        serving=null;
      }
    }
    if (!serving) {
      const next = cars.find(c=>c.dir===1 && c.u>=pickupU-194 && c.u<pickupU-166);
      if (next) {
        serving = next;
        Object.assign(next,{pickup:true,wait:0,collected:false});
      }
    }
    bus.sinceStop += dt;
    if (bus.dwell > 0) {
      bus.dwell = Math.max(0, bus.dwell - dt);
      if (!bus.dwell) bus.served = true;
    }
    // Compute against one snapshot so both lanes behave the same regardless
    // of draw order. A follower reserves its own braking distance and gap.
    for (const car of cars) {
      let room = Infinity;
      for (const g of gates) {
        const d = (g.u - car.u) * car.dir;
        if (g.active && d > 0 && !g.passing.has(car))
          room = Math.min(room, d - car.half - halfStripe - 11);
      }
      if (car.bus && !car.served) room = Math.min(room, car.u - stopU);
      if (car.pickup && !car.collected) room = Math.min(room,pickupU-car.u);
      let target = car.cruise;
      if (car.pickup) {
        const d = Math.abs(car.u-pickupU);
        target = Math.min(target,27 + Math.max(0,d-120)*.4);
      }
      for (const front of cars) {
        if (front === car || car.dir !== front.dir) continue;
        const gap =
          (((front.u - car.u) * car.dir + loop) % loop) -
          car.half -
          front.half -
          13;
        if (gap > 200) continue;
        const safe = gap + front.speed ** 2 / (2 * brake);
        room = Math.min(room, safe);
        // Reduce time headway as the queue slows. For a stopped leader,
        // approach its fixed stop line without creeping indefinitely.
        if (front.speed > 0)
          target = Math.min(
            target,
            Math.max(0, front.speed + (gap - 0.94 * front.speed) * 0.72),
          );
        else target = Math.min(target, Math.max(6, car.speed));
      }
      room = Math.max(0, room);
      // Reserve stopping distance after this frame's trapezoidal travel.
      const cost = 0.5 * brake * dt;
      const safeSpeed =
        Math.sqrt(
          Math.max(0, cost * cost + 2 * brake * (room - 0.5 * dt * car.speed)),
        ) - cost;
      const next = Math.max(
        0,
        car.speed - brake * dt,
        Math.min(target, safeSpeed, car.speed + accel * dt),
      );
      car.travel = Math.min(room, dt * (car.speed + next) * 0.5);
      car.nextSpeed = next < 0.00001 ? 0 : next;
      car.braking = car.nextSpeed < car.speed - 0.01 || car.nextSpeed < 0.5;
    }
    for (const car of cars) {
      car.u += car.dir * car.travel;
      car.speed = car.nextSpeed;
      if (car.pickup && !car.collected && !car.wait && car.speed===0 && pickupU-car.u<.05) {
        car.u=pickupU;
        car.wait=pickupSeconds;
      }
      if (
        car.bus &&
        !car.served &&
        !car.dwell &&
        car.u - stopU < 0.05 &&
        car.speed === 0
      ) {
        car.u = stopU;
        car.dwell = serviceTime;
        car.arrivals++;
        car.sinceStop = 0;
      }
      if (car.dir * car.u > loop / 2) {
        car.u -= car.dir * loop;
        if (car.bus) {
          car.served = false;
        }
      }
    }
  }
  return { cars, bus, gates, request, step };
}

// Timings are relative to the instant the wheels come to a complete stop.
// Each person walks from the step into town, then returns for a later trip.
function ease(n) {
  n = Math.min(1, Math.max(0, n));
  return n * n * (3 - 2 * n);
}
export const serviceTime = 10.6;
export const busStop = { x: -170, y: roadY + 170 * slope + 24 };
export const stepPoint = [busStop.x - 14, busStop.y + 14];
const queuePoint = (i) => [-190 - i * 15, -36 + i * 7.1];
export function doors(bus) {
  return (
    ease((serviceTime - bus.dwell - 0.25) / 0.72) *
    ease((bus.dwell - 0.45) / 0.72)
  );
}
// Walk a timed path. Short ease-ins avoid skating when starting or stopping.
function sampleTrip(path, age) {
  let stride = 0;
  for (let i = 1; i < path.length; i++) {
    const [a, x, y] = path[i - 1],
      [b, u, v] = path[i];
    const distance = Math.hypot(u - x, (v - y) / slope);
    if (age < b) {
      const f = Math.max(0, (age - a) / (b - a));
      // Carry momentum through turns and ease only at genuine rests.
      const prev = path[i - 2],
        next = path[i + 1];
      const start = !prev || (prev[1] === x && prev[2] === y) ? 0.15 : 0;
      const end = !next || (next[1] === u && next[2] === v) ? 0.15 : 0;
      const area = 1 - (start + end) / 2;
      const q =
        f < start
          ? (f * f) / (2 * start * area)
          : f > 1 - end
            ? 1 - (1 - f) ** 2 / (2 * end * area)
            : (f - start / 2) / area;
      return {
        x: x + (u - x) * q,
        y: y + (v - y) * q,
        stride: stride + distance * q,
        dx: u - x,
        dy: v - y,
        walk: distance
          ? Math.min(1, start ? f / start : 1, end ? (1 - f) / end : 1)
          : 0,
      };
    }
    stride += distance;
  }
  const [, x, y] = path.at(-1);
  return { x, y, stride, dx: 1, dy: -1, walk: 0 };
}
const outingsBySeat = [
  [
    [4, -132, -16],
    [7, -91, -35],
    [9, -85, -65],
    [13, 2, -63],
    [16, 52, -60],
    [22, 52, -60],
    [30, -90, -44],
    [32, -122, -19],
    [35, -165, -21],
  ],
  [
    [5, -147, 1],
    [10, -90, 48],
    [14, -164, 77],
    [19, -248, 116],
    [25, -248, 116],
    [33, -160, 61],
    [38, -180, 18],
  ],
  [
    [4.4, -181, -3],
    [8, -192, 12],
    [13, -279, 38],
    [17, -340, 33],
    [27, -340, 33],
    [33, -239, 18],
    [39, -221, 2],
  ],
];
const trips = outingsBySeat.map((points, i) => [
  [0, ...stepPoint],
  [0.48, -178, -61],
  [1.68, -160, -42],
  [2.65, -157 - i * 5, -27],
  ...points,
  [39 + i * 3, ...queuePoint(i)],
]);
const lines = trips.map((_, i) => {
  const path = [[0, ...queuePoint(i)]];
  for (let j = 0; j < i; j++) {
    const start = 4.75 + j * 1.35 + (i - j) * 0.23;
    path.push(
      [start, ...queuePoint(i - j)],
      [start + 0.92, ...queuePoint(i - j - 1)],
    );
  }
  const start = 4.75 + i * 1.35;
  return [
    ...path,
    [start, ...queuePoint(0)],
    [start + 1.24, -179, -58],
    [start + 1.88, ...stepPoint],
  ];
});
export function passengerPoses(bus) {
  const age = bus.sinceStop;
  const poses = [];
  for (let i = 0; i < 3; i++) {
    const start = 1.05 + i * 1.04;
    const end = lines[i].at(-1)[0];
    const incoming = 3 * (bus.arrivals % 2);
    if (age < end) {
      const pose = sampleTrip(lines[i], age);
      poses.push({
        ...pose,
        id: incoming + i,
        inside: ease((age - end + 0.35) / 0.35),
        boarding: true,
        waiting: age < 4.75 + i * 0.23,
      });
    }
    if (age >= start) {
      const pose = sampleTrip(trips[i], age - start);
      poses.push({
        ...pose,
        id: 3 - incoming + i,
        inside: 1 - ease((age - start) / 0.36),
        boarding: false,
        waiting: age - start >= trips[i].at(-1)[0],
      });
    }
  }
  return poses;
}
