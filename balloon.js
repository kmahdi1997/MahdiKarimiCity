// Stop zero is the boarding platform. Passengers decide when to leave each stop.
export const itinerary = [3, 0, 1, 4, 2];
export const smooth = (p) => p * p * (3 - 2 * p);

export function flightFrame(start, end, from, to, progress) {
  const p = Math.min(1, Math.max(0, progress)),
    u = smooth(p);
  const mix = (a, b) => (u === 1 ? b : a + (b - a) * u);
  const lift = 16 * u * u * (1 - u) * (1 - u);
  return {
    camera: {
      x: mix(start.x, end.x),
      y: mix(start.y, end.y) - lift * 68,
      z: mix(start.z, end.z) * (1 - lift * 0.23),
    },
    balloon: {
      x: mix(from.x, to.x),
      y: mix(from.y, to.y) - lift * 88,
      size: mix(from.size, to.size) + 0.12 * lift,
    },
  };
}

export function exitPose(pad, progress) {
  const p = Math.min(1, Math.max(0, progress));
  const u = smooth(p);
  return {
    x: pad.x + 19 * (1 - u),
    y: pad.y + 6 * (1 - u) - 19 * 16 * p * p * (1 - p) * (1 - p),
    size: 0.93 * 0.79 * (1 - u) + pad.size * 0.89 * u,
    behindRim: p >= 0.5,
  };
}

// A single, reusable high-DPI sprite. The basket origin is at (80,214).
export function paintBalloon(g) {
  g.save();
  g.scale(2, 2);
  g.translate(80, 214);
  function path(d, fill, edge, width = 1) {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (edge) {
      g.strokeStyle = edge;
      g.lineWidth = width;
      g.stroke(p);
    }
  }
  function dot(x, y, r, c) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = c;
    g.fill();
  }
  function rect(x, y, w, h, rad, c) {
    g.beginPath();
    g.roundRect(x, y, w, h, rad);
    g.fillStyle = c;
    g.fill();
  }
  const ink = "#38233b",
    ivory = "#fff2c9";
  g.lineCap = "round";
  g.lineJoin = "round";
  for (const d of [-1, 1]) {
    path(
      "M" +
        d * 39 +
        " -92 L" +
        d * 12 +
        " -16 M" +
        d * 10 +
        " -62 L" +
        d * 15 +
        " -14",
      null,
      ink,
      1.9,
    );
  }
  // Alternate warm canvas gores and cream panels around a curved silhouette.
  const contour =
    "M0 -201 C-41 -201 -68 -174 -68 -136 C-68 -99 -35 -80 -15 -56 L15 -56 C35 -80 68 -99 68 -136 C68 -174 41 -201 0 -201Z";
  path(contour, "#c02b46", ink, 2.4);
  g.save();
  g.clip(new Path2D(contour));
  for (const [w, base, c] of [
    [61, 13, ivory],
    [49, 10, "#f04937"],
    [32, 7, "#ffdd8a"],
    [17, 4, "#fe5632"],
  ]) {
    path(
      "M0 -201 C" +
        -w * 0.8 +
        " -201 " +
        -w +
        " -168 " +
        -w +
        " -136 S" +
        -w * 0.55 +
        " -83 " +
        -base +
        " -56 H" +
        base +
        " C" +
        w * 0.55 +
        " -83 " +
        w +
        " -99 " +
        w +
        " -136 S" +
        w * 0.8 +
        " -201 0 -201",
      c,
      "#7b2c333b",
      1,
    );
  }
  path(
    "M-80 -128 Q0 -88 80 -128 L80 -113 Q0 -70 -80 -113Z",
    "#163854",
    "#ffe6aa",
    2.4,
  );
  for (let i = -5; i <= 5; i++)
    dot(i * 11, -100 - i * i * 0.39, 1.55, "#ffd578");
  const shade = g.createRadialGradient(-26, -170, 5, -12, -154, 89);
  shade.addColorStop(0, "#fff9c675");
  shade.addColorStop(0.52, "#ff9b3100");
  shade.addColorStop(1, "#59103899");
  path(contour, shade);
  g.restore();
  // Gilt monogram medallion and a small star at its crown.
  dot(0, -128, 24, ink);
  dot(0, -128, 22.7, "#ffcb71");
  dot(0, -128, 20.2, "#183453");
  path(
    "M-12 -119 V-137 H-7 L0 -128 L7 -137 H12 V-119 H7 V-130 L0 -121 L-7 -130 V-119 Z",
    ivory,
  );
  path(
    "M0 -166 L2 -160 L8 -158 L2 -156 L0 -150 L-2 -156 L-8 -158 L-2 -160 Z",
    ivory,
  );
  rect(-16, -62, 32, 8, 2, ink);
  rect(-14, -60, 28, 2, 1, "#ffbc52");
  path("M0 -47 Q-10 -51 1 -62 Q4 -55 7 -53 Q6 -48 0 -47", "#ff8b21");
  path("M0 -48 Q-5 -50 1 -56 L4 -50 Z", "#fff2b0");
  path("M-15 -19 L-13 -2 Q0 3 13 -2 L15 -19Z", "#c87539", ink, 2);
  for (const y of [-13, -9, -5])
    path("M-12 " + y + " q12 3 24 0", null, "#fcca75", 1.3);
  for (const x of [-9, 9]) rect(x - 1, -17, 2, 15, 1, "#512d37");
  rect(-18, -21, 36, 6, 2, ink);
  rect(-16, -20, 32, 2, 1, "#ffbd50");
  for (const d of [-1, 1]) dot(d * 15, -14, 3.8, "#ffdfa0");
  g.restore();
}
