// Use screen CSS pixels. The backing resolution can change mid-gesture.
export function zoomLimit(value, { width, height, scale, ceiling=3 }) {
  const minimum = Math.max(
    0.84,
    width / (2556 * scale),
    Math.min(1, height / (1460 * scale)),
  );
  return Math.max(minimum, Math.min(Math.max(3,ceiling), value));
}

function measure(points) {
  const [a, b] = points.values();
  return b
    ? {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
      }
    : a;
}

export function mapGestures(
  canvas,
  { read, move, press, release, pinch, tap, hover },
) {
  const points = new Map();
  let previous=null;
  let start,
    dragged = false,
    origin;
  const point = (e) => ({
    x: e.clientX - origin.left,
    y: e.clientY - origin.top,
  });
  function reset() {
    previous=null;
    if (!points.size) return;
    points.clear();
    release();
  }
  canvas.onpointerdown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!points.size) {
      origin = canvas.getBoundingClientRect();
      dragged = false;
      press();
    }
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId, point(e));
    if (points.size > 1) {
      // Never turn a pinch into a building click or a walk command on release.
      dragged = true;
      if (points.size === 2) pinch();
    }
    start = measure(points);
  };
  canvas.onpointermove = (e) => {
    if (!points.has(e.pointerId)) {
      if (!points.size && e.pointerType !== "touch") hover(e);
      return;
    }
    points.set(e.pointerId, point(e));
    const next = measure(points);
    if (!dragged && Math.hypot(next.x - start.x, next.y - start.y) <= 4) return;
    dragged = true;
    const view = read(),
      { width, height, scale } = view;
    const z = next.distance
      ? zoomLimit((view.z * next.distance) / start.distance, {...view,ceiling:view.z})
      : view.z;
    // Keep the same world coordinate under the moving midpoint, including
    // when the zoom limit is reached or one finger is lifted.
    const x =
      view.x +
      (start.x - width / 2) / (scale * view.z) -
      (next.x - width / 2) / (scale * z);
    const y =
      view.y +
      (start.y - height / 2) / (scale * view.z) -
      (next.y - height / 2) / (scale * z);
    const limitX = Math.max(0, 1278 - width / (2 * scale * z)),
      limitY = Math.max(0, 1049 - height / (2 * scale * z));
    move({
      x: Math.min(limitX, Math.max(-limitX, x)),
      y: Math.min(limitY, Math.max(-limitY, y)),
      z,
    });
    start = next;
  };
  function finish(e, cancelled) {
    if (!points.delete(e.pointerId)) return;
    if (points.size) {
      start = measure(points);
      return;
    }
    release();
    if(cancelled||dragged){previous=null;return;}
    const now={x:e.clientX,y:e.clientY,t:e.timeStamp,type:e.pointerType};
    const twice=!!previous && previous.type===now.type &&
      now.t-previous.t<=340 && now.t>=previous.t &&
      Math.hypot(previous.x-now.x,previous.y-now.y)<=(now.type==="touch"?24:10);
    previous=twice?null:now;
    tap(e,twice);
  }
  canvas.onpointerup = (e) => finish(e, false);
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => finish(e, true);
  return reset;
}
