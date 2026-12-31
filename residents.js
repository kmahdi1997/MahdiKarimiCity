// Costumes are determined by the resident, never by the animation frame
// or which people happen to be visible. Keep the same outfit in portraits.
const cuts = [
  "alpine",
  "varsity",
  "duffle",
  "flight",
  "nordic",
  "hiker",
  "mariner",
  "anorak",
];
const fabric = [
  "#283754",
  "#492f46",
  "#255253",
  "#603743",
  "#31436a",
  "#683e2e",
  "#423853",
  "#22435c",
];
const trim = [
  "#ffe9b7",
  "#9bdcd7",
  "#ffd070",
  "#f5dbc0",
  "#ffab91",
  "#f0eee3",
  "#cdbbff",
  "#b6dfaf",
];
const boots = [
  "#613b35",
  "#282743",
  "#963f36",
  "#553645",
  "#232940",
  "#ac6332",
];
const pale = "#fff1d2",
  dark = "#18193055",
  seam = "#20183842";
export function wardrobe(coat, variant, accessory, options = {}) {
  const key = (parseInt(coat.slice(1, 7), 16) ^ ((variant + 1) * 13771)) >>> 0;
  let cut =
    options.cut ??
    (options.long
      ? ["trench", "pea", "cape"][(key >> 5) % 3]
      : cuts[(key >> 3) % cuts.length]);
  const lining = fabric[(key >> 9) % 8];
  const accent = trim[(key >> 13) % 8];
  const athletic = cut === "varsity" || cut === "anorak";
  const sleeve =
    cut === "varsity"
      ? pale
      : cut === "hiker"
        ? lining
        : cut === "cape"
          ? accent
          : coat;
  return {
    cut,
    lining,
    accent,
    sleeve,
    pants: options.pants ?? fabric[(key >> 16) % 8],
    shoe: athletic ? pale : boots[(key >> 6) % boots.length],
    glove:
      options.child || cut === "alpine" || cut === "nordic" ? lining : null,
    build: [0.91, 1, 1.08, 1.15, 0.96][(key >> 7) % 5],
    pack:
      accessory === "camera" ||
      cut === "hiker" ||
      (options.child && key % 3 === 0),
    satchel:
      !options.child &&
      accessory !== "camera" &&
      (cut === "trench" || (cut === "mariner" && key % 2 === 1)),
    faceWidth: [0.94, 1, 1.06, 1.12][(key >> 12) % 4],
    freckles: key % 5 === 1,
    hat: key % 3 === 1 ? lining : null,
    stripe: (key >> 4) % 2,
  };
}

export function residentPainter({ line, oval, poly, box }) {
  function jacket(m, side, back, hem, time) {
    const { coat, scarf, wear: w } = m;
    const { cut, lining, accent, build, pack, satchel } = w;
    const a = 6.55 * build,
      z = back ? 0 : side * 3.6;
    if (pack && !back && Math.abs(side) > 0.42)
      box(-side * 6.6 - 3, -26, 6, 12, 2.6, lining);
    box(-a, -29, 2 * a, hem + 29, 3.8, coat);
    if (m.long) poly([-a, -22, -a - 2, hem, a + 2, hem, a, -22], coat);
    if (cut === "cape") {
      poly([-a + 2, -28, -10, -15, 0, -10, 10, -15, a - 2, -28], coat);
      for (const d of [-1, 1]) {
        line(d * 8, -16, 0, -12, accent, 1.55);
        line(d * 7, -18, 0, -14.5, pale, 0.67);
      }
    } else if (cut === "trench" || cut === "pea") {
      if (!back) {
        poly([-5, -27, z, -19, 5, -27], lining);
        for (const d of [-1, 1]) {
          poly([d * 5, -27, d * 4, -24, d * 5.5, -23, z, -18], accent);
          for (let y = -20; y < hem - 1; y += 3.8)
            oval(z * 0.75 + d * 1.86, y, 0.66, 0.68, pale);
        }
      }
      if (cut === "trench") {
        line(-a, -18, a, -18, lining, 2.25);
        if (!back) box(z - 1.6, -19.3, 3.2, 2.65, 0.5, "#f5c376");
        else line(0, -18, 2, -12, lining, 1.9);
      } else if (back) line(0, -26, 0, hem - 1, seam, 0.9);
    } else if (cut === "nordic" || cut === "mariner") {
      for (let y = -23; y < hem - 2; y += cut === "nordic" ? 6 : 3.7)
        line(-a + 0.55, y, a - 0.55, y, pale, cut === "mariner" ? 1.65 : 0.86);
      if (cut === "nordic")
        for (let x = -4; x < 5; x += 4) {
          poly([x, -22, x + 1.9, -20, x, -18, x - 1.9, -20], accent);
          oval(x, -20, 0.6, 0.62, lining);
        }
    } else if (cut === "flight") {
      if (!back) {
        line(-3, -26, 2 + z * 0.55, hem - 2, pale, 1.08);
        poly([z, -21, -6, -26, -4, -28, 4, -28, 6, -26], pale);
        poly([z, -23, -3, -28, 4, -28], lining);
      } else line(-5, -23, 5, -23, seam, 1.2);
      line(-5, hem - 1.4, 5, hem - 1.4, pale, 2.3);
    } else if (cut === "varsity") {
      if (!back)
        for (let y = -24; y < hem - 2; y += 3) oval(z, y, 0.52, 0.52, pale);
      const x = back ? 0 : z * 0.5 - 2.6;
      poly([x - 2, -24, x + 2, -24, x + 2, -21, x, -19.6, x - 2, -21], pale);
      line(x, -23, x, -21.6, coat, 1);
      line(-5.3, hem - 1.6, 5.3, hem - 1.6, lining, 2.4);
      line(-5.3, hem - 1.6, 5.3, hem - 1.6, pale, 0.73);
    } else if (cut === "duffle") {
      for (let d of [-1, 1]) box(d * 3.7 - 1.5, hem - 5, 3.1, 3.5, 0.6, seam);
      if (!back)
        for (let y = -24; y < hem - 4; y += 3.1) {
          line(z - 2.4, y, z + 2.4, y, lining, 1.15);
          line(z - 0.6, y - 0.45, z + 0.74, y + 0.37, pale, 1.15);
        }
    } else {
      if (cut === "anorak") {
        poly([-a, -26, a, -26, a, -22, z, -19, -a, -22], lining);
        line(-a, -22, z, -19, pale, 1.1);
        line(a, -22, z, -19, pale, 1.1);
        if (!back) box(-4, -18.5, 8, 3, 1, seam);
      } else {
        box(-a, -28, 2 * a, 6, 2, lining);
        for (let y = -21; y < hem - 1; y += 3.1) {
          line(1 - a, y, a - 1, y, seam, 1.15);
          line(1 - a, y + 0.7, a - 1, y + 0.7, "#fff8d932", 0.72);
        }
        if (!back) box(z * 0.45 + 1, -25, 2.5, 1.45, 0.5, accent);
      }
      if (!back) line(z, -26, z, hem - 1, pale, 0.74);
    }
    poly(
      [-a, -24, 1 - a, hem - 4, a - 1, hem - 2, a - 2, hem, -a + 1, hem],
      "#190f352b",
    );
    if (satchel) {
      line(-5, -27, 5, -15, lining, 1.55);
      box(1, -18, 8.5, 6.6, 1.9, lining);
      box(1, -18, 8.5, 3, 1.4, "#b46337");
      box(4.5, -16, 1.5, 1.7, 0.45, "#ffd28c");
    }
    if (pack) {
      if (back) {
        box(-5, -25, 10, 12, 3, lining);
        box(-4, -20, 8, 5, 1.8, scarf);
        line(-2.6, -19, 2.6, -19, pale, 0.69);
        box(-1.3, -23.3, 2.6, 2.15, 0.42, accent);
      } else
        for (let d of [-1, 1])
          line(d * 4.4, -27, d * 3.95 + z * 0.38, -19, lining, 1.55);
    }
    if (cut === "duffle" || cut === "anorak") {
      box(-7.3, -31, 14.6, back ? 8 : 5, 3, cut === "duffle" ? pale : lining);
      if (back) line(-4.3, -25.5, 4.3, -25.5, seam, 1.4);
    }
    if (
      !back &&
      ["trench", "mariner", "nordic", "cape", "alpine"].includes(cut)
    ) {
      const end = -3 + z * 0.66 + Math.sin(time * 3 + m.variant) * 0.82;
      line(-3 + z * 0.7, -27, end, -18, scarf, 3.4);
      line(end - 1, -19, end + 1, -19.3, pale, 1);
    }
    if (cut !== "flight") {
      box(-6.7, -30, 13.4, 4.25, 2, scarf);
      line(-5, -26.4, 4, -26.4, seam, 0.84);
      line(-4.5, -28, 1, -28.6, "#fff6d260", 0.84);
    }
  }
  function sleeve(m, d, x, y, ex, ey) {
    const { sleeve, cut, glove, accent, build } = m.wear;
    const sx = d * 4.86 * build;
    line(sx, -24.83, ex, ey + 0.25, "#2817305c", 5.45);
    line(ex, ey + 0.25, x, y, "#2817305c", 4.94);
    line(sx, -25, ex, ey, sleeve, 4.85);
    line(ex, ey, x, y, sleeve, 4.26);
    line(sx - 0.72, -25.4, ex - 0.73, ey - 0.52, "#fffdf331", 1.14);
    if (cut === "varsity" || cut === "mariner" || cut === "anorak")
      line(
        0.58 * sx + 0.42 * ex,
        -14.5 + 0.42 * ey,
        0.46 * sx + 0.54 * ex,
        -11.5 + 0.54 * ey,
        cut === "varsity" ? m.coat : accent,
        3.82,
      );
    const dist = Math.hypot(ex - x, ey - y) || 1;
    const nx = (ex - x) / dist,
      ny = (ey - y) / dist;
    const u = x + nx * 2.35,
      v = y + ny * 2.35;
    line(
      u - ny * 1.66,
      v + nx * 1.66,
      u + ny * 1.66,
      v - nx * 1.66,
      cut === "flight" ? pale : dark,
      1.42,
    );
    oval(x, y, 1.94, 2.03, glove || m.skin);
    oval(x - d * 1.35, y - 0.4, 0.95, 1.1, glove || m.skin);
  }
  return { jacket, sleeve };
}
