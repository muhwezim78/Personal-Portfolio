// Toon-shaded building blocks. Shading is a three-step ramp, so every surface
// is made of flat bands of solid colour.
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const C = {
  petrol: "#0b3d49", deep: "#072c35", slate: "#2c5964", steel: "#8fa9b0", mist: "#dce9eb",
  white: "#f7fafa", teal: "#19a396", aqua: "#7fd3c8", lime: "#c4ee2f", amber: "#f5b52e",
  coral: "#ee6a4d", skin: "#7a4a32", skinDark: "#6b3f2a", ink: "#10262c", wood: "#c98f58", leaf: "#2f9c6a",
};

const ramp = new T.DataTexture(new Uint8Array([150, 208, 255]), 3, 1, T.RedFormat);
ramp.minFilter = ramp.magFilter = T.NearestFilter;
ramp.needsUpdate = true;

const cache = new Map();
export function mat(color, flat = false) {
  const k = color + flat;
  if (!cache.has(k)) cache.set(k, flat
    ? new T.MeshBasicMaterial({ color })
    : new T.MeshToonMaterial({ color, gradientMap: ramp }));
  return cache.get(k);
}
function mesh(geo, color, pos = [0, 0, 0], flat) {
  const m = new T.Mesh(geo, mat(color, flat));
  m.position.set(...pos);
  m.castShadow = !flat;
  m.receiveShadow = !flat;
  return m;
}
export const group = (...kids) => { const g = new T.Group(); g.add(...kids.flat(Infinity)); return g; };
export const at = (o, x = 0, y = 0, z = 0, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; };
export const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };

export const box = (w, h, d, c, p, r = 0.05, flat) =>
  mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c, p, flat);
export const cyl = (r1, r2, h, c, p, seg = 48, flat) => mesh(new T.CylinderGeometry(r1, r2, h, seg), c, p, flat);
export const ball = (r, c, p, flat) => mesh(new T.SphereGeometry(r, 48, 32), c, p, flat);
export const cap = (r, h, c, p) => mesh(new T.CapsuleGeometry(r, h, 10, 28), c, p);
export const ring = (r, t, c, p, arc = Math.PI * 2, flat) => mesh(new T.TorusGeometry(r, t, 14, 56, arc), c, p, flat);
export const dome = (r, c, p, part = Math.PI / 2) => mesh(new T.SphereGeometry(r, 48, 24, 0, Math.PI * 2, 0, part), c, p);
export const curve = (pts) => new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, "catmullrom", 0.5);
export const cable = (pts, c, r = 0.05) => mesh(new T.TubeGeometry(curve(pts), 90, r, 10), c);
export function rod(a, b, r, c) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A);
  const m = cyl(r, r, d.length(), c, [0, 0, 0], 12);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  return m;
}
export function plate(shape, depth, c, p, bevel = 0.05) {
  const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 28 });
  g.center();
  return mesh(g, c, p);
}

/* ---------- people ---------- */
export function person(o = {}) {
  const { shirt = C.teal, vest = C.lime, trousers = C.petrol, skin = C.skin, helmet = true, headset = false, pack = true,
    left = [0, 0, -0.35], right = [0, 0, 0.35] } = o;
  const g = new T.Group();
  for (const s of [-1, 1]) {
    g.add(cap(0.17, 0.26, trousers, [s * 0.2, 0.38, 0]), box(0.34, 0.2, 0.5, C.ink, [s * 0.21, 0.1, 0.06], 0.09));
  }
  g.add(cyl(0.36, 0.44, 0.72, shirt, [0, 0.93, 0]), ball(0.36, shirt, [0, 1.27, 0]));
  if (vest) {
    g.add(cyl(0.4, 0.475, 0.66, vest, [0, 0.95, 0]));
    g.add(cyl(0.452, 0.462, 0.1, C.mist, [0, 0.86, 0]));
    g.add(box(0.15, 0.6, 0.06, shirt, [0, 0.97, 0.405], 0.02));
    g.add(rot(box(0.12, 0.42, 0.1, vest, [-0.2, 1.36, 0.25], 0.04), -0.75, 0, -0.2), rot(box(0.12, 0.42, 0.1, vest, [0.2, 1.36, 0.25], 0.04), -0.75, 0, 0.2));
  }
  if (pack) g.add(box(0.62, 0.72, 0.3, C.ink, [0, 1.05, -0.52], 0.13), box(0.4, 0.28, 0.12, C.slate, [0, 0.92, -0.68], 0.06));

  const arm = (s, r) => {
    const a = group(cap(0.13, 0.16, shirt, [0, -0.13, 0]), cap(0.105, 0.2, skin, [0, -0.36, 0]), ball(0.14, skin, [0, -0.56, 0]));
    a.position.set(s * 0.42, 1.28, 0);
    a.rotation.set(...r);
    return a;
  };
  const armL = arm(-1, left), armR = arm(1, right);

  const head = new T.Group();
  const skull = ball(0.66, skin); skull.scale.set(1.04, 0.95, 0.98);
  head.add(skull);
  for (const s of [-1, 1]) {
    head.add(ball(0.13, skin, [s * 0.68, -0.08, 0]));
    const eye = ball(0.1, C.ink, [s * 0.235, -0.05, 0.585]); eye.scale.set(0.82, 1.2, 0.5); eye.castShadow = false;
    head.add(eye, ball(0.033, "#ffffff", [s * 0.235 + 0.03, 0, 0.64], true));
    head.add(rot(cap(0.026, 0.12, C.ink, [s * 0.24, 0.15, 0.62]), 0.1, 0, Math.PI / 2 + s * 0.1));
  }
  const nose = ball(0.075, C.skinDark, [0, -0.16, 0.65]); nose.scale.set(1.15, 0.8, 0.7);
  head.add(nose, rot(ring(0.13, 0.022, C.ink, [0, -0.25, 0.595], Math.PI * 0.8), 0.25, 0, Math.PI * 1.1));
  if (helmet) {
    const hat = new T.Group();
    const shell = dome(0.76, C.white, [0, 0.05, 0]); shell.scale.set(1, 0.92, 1.06);
    const ridge = rot(ring(0.745, 0.075, C.white, [0, 0.06, 0], Math.PI), 0, Math.PI / 2, 0); ridge.scale.set(1.05, 0.95, 1);
    const peak = cyl(0.79, 0.81, 0.06, C.white, [0, 0.06, 0.07]); peak.scale.z = 1.13;
    hat.add(shell, ridge, peak, cyl(0.68, 0.66, 0.08, C.amber, [0, 0, 0]));
    hat.position.set(0, 0.2, -0.04); hat.rotation.x = -0.2;
    head.add(hat, rot(ring(0.67, 0.028, C.mist, [0, 0.1, 0.03], Math.PI), 0.12, 0, Math.PI));
  } else {
    const hair = dome(0.7, o.hair || C.ink, [0, 0.03, -0.04], Math.PI * 0.4); hair.rotation.x = -0.42;
    head.add(hair);
  }
  if (headset) {
    head.add(ring(0.74, 0.05, C.ink, [0, 0, -0.02], Math.PI));
    for (const s of [-1, 1]) head.add(rot(cyl(0.2, 0.2, 0.16, C.lime, [s * 0.74, -0.06, 0]), 0, 0, Math.PI / 2));
    head.add(cable([[-0.74, -0.2, 0.05], [-0.6, -0.42, 0.4], [-0.25, -0.44, 0.66]], C.ink, 0.028), ball(0.06, C.ink, [-0.22, -0.43, 0.67]));
  }
  head.position.y = 2.02;
  g.add(armL, armR, head);
  g.userData = { head, armL, armR };
  return g;
}

/* ---------- equipment ---------- */
export function dish(c = C.white) {
  const d = new T.Group();
  const pts = []; for (let i = 0; i <= 16; i++) { const r = (i / 16) * 0.6; pts.push(new T.Vector2(r, r * r * 0.55)); }
  const m = new T.MeshToonMaterial({ color: c, gradientMap: ramp, side: T.DoubleSide });
  const bowl = new T.Mesh(new T.LatheGeometry(pts, 48), m); bowl.castShadow = true;
  d.add(bowl, rot(ring(0.6, 0.035, c, [0, 0.2, 0]), Math.PI / 2), cyl(0.035, 0.035, 0.42, C.steel, [0, 0.21, 0]), cyl(0.12, 0.12, 0.12, C.teal, [0, 0.45, 0]), box(0.24, 0.26, 0.24, C.slate, [0, -0.13, 0]));
  d.rotation.x = Math.PI / 2;
  return group(d);
}
export function tower(h = 5.2) {
  const g = new T.Group(), b = 0.62, t = 0.24, lv = 6;
  const w = (y) => b + (t - b) * (y / h);
  const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (const [x, z] of corners) g.add(rod([x * b, 0, z * b], [x * t, h, z * t], 0.06, C.white), box(0.34, 0.14, 0.34, C.steel, [x * b, 0.07, z * b]));
  for (let i = 0; i < lv; i++) {
    const y0 = (i / lv) * h, y1 = ((i + 1) / lv) * h, a = w(y0), c = w(y1), col = i % 2 ? C.white : C.coral;
    corners.forEach(([x, z], k) => {
      const [x2, z2] = corners[(k + 1) % 4];
      g.add(rod([x * a, y0, z * a], [x2 * c, y1, z2 * c], 0.032, col), rod([x * c, y1, z * c], [x2 * c, y1, z2 * c], 0.036, col));
    });
  }
  g.add(cyl(0.05, 0.05, 0.9, C.steel, [0, h + 0.4, 0]), ball(0.1, C.coral, [0, h + 0.9, 0]));
  return g;
}
export function rack(h = 2.4, units = 6) {
  const g = group(box(1.25, h, 1.1, C.steel, [0, h / 2, 0], 0.09), box(1.05, h - 0.2, 0.06, C.deep, [0, h / 2, 0.55], 0.03));
  const leds = [];
  const u = (h - 0.36) / units;
  for (let i = 0; i < units; i++) {
    const y = 0.18 + u * (i + 0.5);
    g.add(box(0.94, u * 0.76, 0.08, i % 3 === 2 ? C.teal : C.slate, [0, y, 0.6], 0.03));
    for (let k = 0; k < 3; k++) { const l = ball(0.038, k === 1 ? C.amber : C.lime, [-0.35 + k * 0.13, y, 0.65], true); g.add(l); leds.push(l); }
    g.add(box(0.28, 0.05, 0.02, C.mist, [0.25, y, 0.65], 0.01));
  }
  g.userData.leds = leds;
  return g;
}
export function router(c = C.white) {
  const g = group(box(1.5, 0.36, 0.95, c, [0, 0.24, 0], 0.12), box(1.3, 0.14, 0.05, C.petrol, [0, 0.23, 0.475], 0.02));
  for (let i = 0; i < 5; i++) g.add(ball(0.035, i === 4 ? C.amber : C.lime, [-0.48 + i * 0.24, 0.23, 0.51], true));
  for (const x of [-0.55, 0.55]) g.add(rot(cap(0.055, 0.72, C.steel, [x * 1.08, 0.78, -0.38]), 0, 0, -x * 0.25));
  return g;
}
export function wifi(c = C.lime, s = 1) {
  const g = group(ball(0.09, c, [0, 0, 0]));
  for (let i = 1; i < 4; i++) g.add(rot(ring(0.23 * i, 0.055, c, [0, 0, 0], Math.PI / 2), 0, 0, Math.PI / 4));
  g.scale.setScalar(s);
  return g;
}
export function phone(screen = C.teal, ...content) {
  return group(box(1.02, 1.9, 0.16, C.white, [0, 0, 0], 0.08), box(0.88, 1.68, 0.03, screen, [0, 0, 0.08], 0.015, true), content);
}
export function shield(c = C.teal, s = 1) {
  const p = new T.Shape(); p.moveTo(0, 0.7); p.quadraticCurveTo(0.3, 0.5, 0.58, 0.48); p.quadraticCurveTo(0.62, -0.35, 0, -0.75); p.quadraticCurveTo(-0.62, -0.35, -0.58, 0.48); p.quadraticCurveTo(-0.3, 0.5, 0, 0.7);
  const g = group(plate(p, 0.16, c), rod([-0.24, 0, 0.17], [-0.05, -0.2, 0.17], 0.065, C.white), rod([-0.05, -0.2, 0.17], [0.27, 0.2, 0.17], 0.065, C.white));
  g.scale.setScalar(s); return g;
}
export function coin(r = 0.42) {
  return group(rot(cyl(r, r, 0.14, C.amber), Math.PI / 2), ring(r * 0.78, 0.03, "#fbd77f", [0, 0, 0.07]), box(r * 0.22, r * 0.85, 0.06, "#fbd77f", [0, 0, 0.07], 0.03));
}
export function padlock(c = C.lime) {
  return group(rot(ring(0.24, 0.07, C.steel, [0, 0.33, 0], Math.PI)), box(0.09, 0.2, 0.09, C.steel, [-0.24, 0.26, 0]), box(0.09, 0.2, 0.09, C.steel, [0.24, 0.26, 0]), box(0.78, 0.62, 0.32, c, [0, -0.08, 0], 0.11), ball(0.085, C.ink, [0, -0.03, 0.15]), box(0.07, 0.2, 0.05, C.ink, [0, -0.15, 0.15], 0.02));
}
export function screenOn(w, h, bars, c = C.petrol) {
  const g = group(box(w, h, 0.1, C.ink, [0, 0, 0], 0.05), box(w - 0.12, h - 0.12, 0.03, c, [0, 0, 0.05], 0.01, true));
  const bw = (w - 0.4) / bars.length;
  bars.forEach((b, i) => g.add(box(bw * 0.62, b * (h - 0.4), 0.02, i % 3 === 2 ? C.lime : C.aqua, [-w / 2 + 0.2 + bw * (i + 0.5), -h / 2 + 0.18 + (b * (h - 0.4)) / 2, 0.075], 0.008, true)));
  return g;
}
export function laptop() {
  return group(box(1.2, 0.08, 0.8, C.steel, [0, 0.04, 0], 0.035), box(1.02, 0.02, 0.46, C.slate, [0, 0.085, -0.08], 0.01), at(rot(screenOn(1.2, 0.8, [0.3, 0.6, 0.45, 0.9]), -0.22), 0, 0.47, -0.46));
}
export function shop(c = C.coral) {
  const g = group(box(2.1, 1.7, 1.6, C.white, [0, 0.85, 0], 0.06), box(2.35, 0.16, 1.85, C.steel, [0, 1.76, 0], 0.06), box(1.2, 0.72, 0.06, C.deep, [-0.28, 1.0, 0.79], 0.03), box(1.34, 0.12, 0.34, C.wood, [-0.28, 0.6, 0.92], 0.04), box(0.44, 1.14, 0.06, C.teal, [0.72, 0.6, 0.8], 0.03), ball(0.04, C.amber, [0.58, 0.6, 0.85]));
  for (let i = 0; i < 6; i++) g.add(rot(box(0.375, 0.07, 0.62, i % 2 ? C.white : c, [-0.94 + i * 0.375, 1.52, 1.02], 0.03), 0.42));
  return g;
}
export function tree(s = 1) {
  const g = group(cyl(0.09, 0.12, 0.6, C.wood, [0, 0.3, 0]), ball(0.46, C.leaf, [0, 0.95, 0]), ball(0.32, C.leaf, [0.28, 0.72, 0.1]), ball(0.3, C.leaf, [-0.28, 0.76, 0.05]));
  g.scale.setScalar(s); return g;
}
export const base = (r = 1.7, c = C.aqua) => group(cyl(r, r, 0.16, c, [0, -0.08, 0], 96), cyl(r * 0.96, r * 0.9, 0.16, C.teal, [0, -0.23, 0], 96));
export const slab = (w, d, c = C.aqua) => group(box(w, 0.24, d, c, [0, -0.12, 0], 0.11), box(w * 0.97, 0.3, d * 0.97, C.teal, [0, -0.34, 0], 0.12));
export { T };
