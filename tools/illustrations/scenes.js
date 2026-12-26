import { T, C, at, rot, box, ball, base, cable, coin, cyl, dish, group, laptop, padlock, person, phone, plate, rack, ring, rod, router, screenOn, shield, shop, slab, tower, tree, wifi, cap } from "./kit.js";
import { hero } from "./hero-scene.js";

const W = 0.35; // turn that faces the camera
const note = (c) => group(rot(ball(0.2, c, [-0.28, -0.35, 0]), 0, 0, 0.3), rot(ball(0.2, c, [0.32, -0.25, 0]), 0, 0, 0.3), rod([-0.12, -0.35, 0], [-0.12, 0.4, 0], 0.05, c), rod([0.48, -0.25, 0], [0.48, 0.5, 0], 0.05, c), rot(box(0.68, 0.17, 0.1, c, [0.18, 0.45, 0], 0.04), 0, 0, 0.165));
const play = (c, s = 1) => { const p = new T.Shape(); p.moveTo(-0.25, 0.3); p.lineTo(0.32, 0); p.lineTo(-0.25, -0.3); p.closePath(); const m = plate(p, 0.08, c, [0, 0, 0], 0.04); m.scale.setScalar(s); return m; };
const customer = (o) => person({ vest: null, helmet: false, pack: false, shirt: C.amber, trousers: C.slate, skin: "#8a5638", ...o });

export const scenes = {
  hero: [1240, 1080, hero],

  /* how a hotspot sale travels */
  "flow-pay": [560, 520, () => {
    const p = customer({ right: [-1.5, 0, -0.2], left: [0, 0, -0.3] });
    p.add(at(phone(C.lime), 0.3, 1.5, 0.72, -0.2, 0.36));
    return group(base(1.6), at(p, -0.35, 0, 0, W), at(coin(0.34), 1.0, 1.3, 0.3, W), at(coin(0.26), 1.2, 2.1, 0, W));
  }],
  "flow-collect": [560, 520, () => group(base(1.6), at(rot(phone(C.amber, box(0.6, 0.2, 0.03, C.ink, [0, 0.45, 0.1], 0.01, true), box(0.6, 0.12, 0.03, "#ffffff", [0, 0.15, 0.1], 0.01, true), box(0.6, 0.12, 0.03, "#ffffff", [0, -0.05, 0.1], 0.01, true)), -0.08, W), -0.55, 1.05, 0, W, 1.1), at(shield(C.teal, 0.95), 0.75, 0.85, 0.55, W), group([0, 1, 2].map((i) => at(rot(coin(0.32), -Math.PI / 2), 0.45, 0.08 + i * 0.15, -0.75))))],
  "flow-billing": [560, 520, () => group(base(1.6), at(rack(2.5, 7), -0.45, 0, -0.35, W * 0.6), at(box(0.85, 1.05, 0.06, C.white, [0, 0, 0], 0.03), 0.95, 0.75, 0.6, W), at(group(box(0.55, 0.1, 0.03, C.petrol, [0, 0.3, 0]), box(0.55, 0.06, 0.03, C.steel, [0, 0.1, 0]), box(0.55, 0.06, 0.03, C.steel, [0, -0.04, 0]), box(0.55, 0.16, 0.03, C.lime, [0, -0.28, 0])), 0.965, 0.75, 0.64, W))],
  "flow-auth": [560, 520, () => {
    const m = person({ left: [-0.95, 0, -0.1], right: [-0.95, 0, 0.1] });
    m.add(at(padlock(), 0, 0.98, 0.78, 0, 0.95));
    return group(base(1.6), at(m, 0, 0, 0, W));
  }],
  "flow-tunnel": [560, 520, () => {
    const pipe = new T.Mesh(new T.CylinderGeometry(0.72, 0.72, 1.5, 64, 1, true), new T.MeshToonMaterial({ color: C.teal, side: T.DoubleSide }));
    pipe.rotation.z = Math.PI / 2; pipe.castShadow = true;
    const rings = [-0.75, 0.75].map((x) => rot(ring(0.72, 0.1, C.amber, [x, 0, 0]), 0, Math.PI / 2));
    return group(base(1.6), at(group(pipe, rings), -0.25, 0.85, -0.1, -0.55), cable([[-1.45, 0.75, -0.8], [-0.3, 0.8, -0.1], [1.0, 0.7, 0.7]], C.ink, 0.07), rot(box(0.3, 0.3, 0.3, C.lime, [0.95, 0.72, 0.66], 0.07), 0, -0.55), at(padlock(C.lime), -0.3, 1.95, 0, W, 0.72));
  }],
  "flow-online": [560, 520, () => {
    const p = customer({ right: [-0.2, 0, 2.2], left: [-1.45, 0, 0.2] });
    p.add(at(phone(C.teal), -0.32, 1.5, 0.72, 0.2, 0.36));
    return group(base(1.6), at(p, -0.45, 0, 0.1, W), at(router(), 0.85, 0, -0.3, W, 0.78), at(wifi(C.lime, 0.95), 0.85, 1.35, -0.3, W));
  }],

  /* projects */
  quicknet: [900, 620, () => group(slab(4.6, 2.6), at(router(), -1.15, 0, 0.1, W, 1.15), at(wifi(C.lime, 1.05), -1.15, 1.65, 0, W), at(rot(phone(C.petrol, box(0.62, 0.36, 0.03, C.lime, [0, 0.5, 0.1], 0.01, true), box(0.62, 0.14, 0.03, C.aqua, [0, 0.12, 0.1], 0.01, true), box(0.62, 0.14, 0.03, C.aqua, [0, -0.1, 0.1], 0.01, true), box(0.62, 0.2, 0.03, C.amber, [0, -0.5, 0.1], 0.01, true)), 0, W), 1.05, 1.15, 0, W, 1.2), cable([[-0.3, 0.1, 0.55], [0.2, 0.07, 0.95], [1.0, 0.07, 0.75], [1.1, 0.1, 0.2]], C.ink, 0.05))],
  tfoms: [900, 620, () => {
    const van = group(box(2.5, 1.15, 1.25, C.white, [-0.2, 0.95, 0], 0.2), box(0.95, 0.75, 1.22, C.white, [1.3, 0.75, 0], 0.18), rot(box(0.1, 0.55, 1.02, C.deep, [1.18, 1.22, 0], 0.03), 0, 0, 0.5), box(2.52, 0.2, 1.28, C.lime, [-0.2, 0.75, 0], 0.05), box(0.5, 0.38, 0.05, C.deep, [0.72, 1.22, 0.62], 0.02));
    for (const x of [-0.9, 1.15]) for (const z of [-0.58, 0.58]) van.add(rot(cyl(0.32, 0.32, 0.24, C.ink, [x, 0.32, z]), Math.PI / 2), rot(cyl(0.14, 0.14, 0.27, C.steel, [x, 0.32, z]), Math.PI / 2));
    for (const z of [-0.18, 0.18]) van.add(rod([-1.3, 1.68, z], [0.9, 1.68, z], 0.04, C.coral)); for (let i = 0; i < 6; i++) van.add(rod([-1.15 + i * 0.38, 1.68, -0.18], [-1.15 + i * 0.38, 1.68, 0.18], 0.03, C.coral));
    const pin = group(ball(0.36, C.coral, [0, 0.62, 0]), rot(cyl(0.3, 0.02, 0.55, C.coral, [0, 0.27, 0])), ball(0.16, C.white, [0, 0.62, 0.26]));
    const m = person({ left: [-1.15, 0, 0.3], right: [-0.7, 0, 0.1] });
    m.add(at(rot(group(box(0.62, 0.8, 0.05, C.wood), box(0.52, 0.64, 0.03, C.white, [0, -0.03, -0.035]), box(0.22, 0.1, 0.09, C.steel, [0, 0.38, 0])), -0.5), 0, 1.12, 0.68));
    return group(slab(5.6, 3), at(van, -0.85, 0, -0.35, -0.12), at(m, 1.75, 0, 0.45, W, 0.95), at(pin, -2.15, 0, 0.95, W, 0.9));
  }],
  blox: [900, 620, () => {
    const hp = group(ring(0.95, 0.12, C.petrol, [0, 0, 0], Math.PI), [-1, 1].map((s) => group(rot(cyl(0.42, 0.42, 0.3, C.lime, [s * 0.95, -0.1, 0]), 0, 0, Math.PI / 2), rot(cyl(0.34, 0.34, 0.24, C.ink, [s * 0.8, -0.1, 0]), 0, 0, Math.PI / 2))));
    const eq = [0.35, 0.7, 0.5, 0.95, 0.6].map((v, i) => box(0.09, v * 0.55, 0.03, C.lime, [-0.28 + i * 0.14, -0.5 + v * 0.27, 0.1], 0.01, true));
    return group(slab(4.4, 2.4), at(rot(phone(C.petrol, box(0.6, 0.6, 0.03, C.coral, [0, 0.42, 0.1], 0.01, true), eq), 0, W), -0.45, 1.25, 0, W, 1.3), at(hp, 1.25, 0.72, 0.25, W, 0.85), at(note(C.amber), -1.65, 1.3, 0.2, W, 0.95));
  }],
  player: [900, 620, () => group(slab(4.4, 2.4), at(group(box(2.6, 1.6, 0.16, C.ink, [0, 0, 0], 0.08), box(2.42, 1.42, 0.03, C.teal, [0, 0, 0.08], 0.01, true), at(play(C.white, 1.1), 0.05, 0.12, 0.12), box(2.0, 0.07, 0.03, C.petrol, [0, -0.5, 0.1], 0.01, true), box(1.1, 0.07, 0.03, C.lime, [-0.45, -0.5, 0.12], 0.01, true), ball(0.09, C.lime, [0.1, -0.5, 0.13], true)), -0.15, 1.02, -0.1, W, 1.1), at(group(cap(0.17, 0.3, C.coral, [0, 0.95, 0]), rot(ring(0.28, 0.04, C.petrol, [0, 0.82, 0], Math.PI), 0, 0, Math.PI), cyl(0.04, 0.04, 0.42, C.petrol, [0, 0.38, 0]), cyl(0.28, 0.3, 0.1, C.petrol, [0, 0.1, 0])), 1.65, 0, 0.45, W, 1.15))],
  toss: [900, 620, () => group(slab(4.4, 2.4), at(screenOn(2.3, 1.5, [0.35, 0.55, 0.45, 0.75, 0.6, 0.95]), -0.45, 1.15, -0.2, W, 1.05), at(group(cyl(0.09, 0.09, 0.4, C.steel, [0, 0.2, 0]), cyl(0.5, 0.52, 0.09, C.steel, [0, 0.05, 0])), -0.45, 0, -0.2), at(shield(C.coral, 0.9), 1.4, 0.8, 0.35, W), at(group(ring(0.36, 0.07, C.petrol), rod([0.26, -0.26, 0], [0.62, -0.62, 0], 0.075, C.amber)), -1.6, 1.0, 0.65, W))],

  planner: [900, 620, () => {
    // Floor plan with coverage zones: strong, good and weak signal as flat rings
    const zone = (x, z, r) => [cyl(r, r, 0.02, C.coral, [x, 0.13, z]), cyl(r * 0.72, r * 0.72, 0.02, C.amber, [x, 0.145, z]), cyl(r * 0.42, r * 0.42, 0.02, C.lime, [x, 0.16, z])];
    const ap = (x, z) => group(cyl(0.05, 0.05, 0.9, C.steel, [x, 0.6, z]), cyl(0.3, 0.3, 0.12, C.white, [x, 1.08, z]), ball(0.05, C.lime, [x, 1.0, z + 0.29], true), at(wifi(C.petrol, 0.62), x, 1.35, z, W));
    const wall = (w, d, x, z) => box(w, 0.42, d, C.white, [x, 0.33, z], 0.03);
    const m = person({ left: [-1.0, 0, 0.1], right: [-0.4, 0, 0.9] });
    m.add(at(rot(box(0.7, 0.5, 0.05, C.petrol), -0.5), -0.1, 1.12, 0.66));
    return group(slab(5.6, 3.6), box(4.0, 0.12, 3.0, C.mist, [-0.6, 0.06, 0], 0.03), zone(-1.55, -0.45, 0.88), zone(0.35, 0.35, 0.95), wall(4, 0.1, -0.6, -1.45), wall(0.1, 2.9, -2.55, 0), wall(0.1, 1.3, -0.6, -0.8), wall(0.1, 1.2, 1.35, -0.85), ap(-1.55, -0.45), ap(0.35, 0.35), at(m, 2.05, 0, 0.7, W, 0.85));
  }],
  "terraconnect-app": [900, 620, () => {
    const p = phone(C.petrol, box(0.66, 0.3, 0.03, C.lime, [0, 0.55, 0.1], 0.01, true), [0, 1, 2].map((i) => [box(0.66, 0.2, 0.03, C.slate, [0, 0.18 - i * 0.28, 0.1], 0.01, true), ball(0.045, i === 2 ? C.amber : C.lime, [-0.23, 0.18 - i * 0.28, 0.12], true)]));
    const link = (z, x) => cable([[-0.9, 0.08, 0.2], [0, 0.07, z * 0.7], [x, 0.12, z]], C.ink, 0.045);
    return group(slab(5, 3), at(p, -1.35, 1.2, 0, W, 1.25), link(-0.8, 0.9), link(0.65, 0.8), at(router(), 1.25, 0, -0.8, W, 0.85), at(router(C.steel), 1.15, 0, 0.7, W, 0.85), at(padlock(C.lime), -0.1, 0.5, 0.75, W, 0.75));
  }],
  "radius-parse": [900, 620, () => {
    // A packet as a row of fields under a magnifier
    const cols = [C.coral, C.amber, C.petrol, C.petrol, C.white, C.white, C.lime, C.white];
    const bytes = cols.map((c, i) => box(0.46, 0.46, 0.46, c, [-1.75 + i * 0.5, 0.25, 0.35], 0.07));
    const row2 = [C.white, C.white, C.teal, C.white, C.white, C.white].map((c, i) => box(0.46, 0.46, 0.46, c, [-1.25 + i * 0.5, 0.25, -0.45], 0.07));
    const glass = group(ring(0.62, 0.1, C.petrol), rod([0.45, -0.45, 0], [1.0, -1.0, 0], 0.11, C.amber));
    return group(slab(4.8, 2.6), bytes, row2, at(glass, 0.35, 1.35, 0.75, W), at(shield(C.teal, 0.72), -1.5, 1.35, -0.1, W));
  }],
  voip: [900, 620, () => {
    const handset = group(rot(cap(0.13, 0.95, C.petrol), 0, 0, Math.PI / 2), box(0.38, 0.34, 0.36, C.petrol, [-0.62, -0.14, 0], 0.12), box(0.38, 0.34, 0.36, C.petrol, [0.62, -0.14, 0], 0.12));
    const desk = group(rot(box(1.5, 0.24, 1.25, C.white, [0, 0.3, 0], 0.09), 0.28), at(rot(handset, 0.28), -0, 0.72, -0.32));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) desk.add(rot(box(0.2, 0.09, 0.15, r === 2 && c === 2 ? C.lime : C.slate, [-0.3 + c * 0.3, 0.42 - r * 0.062, 0.02 + r * 0.21], 0.03), 0.28));
    const cloud = group(ball(0.5, C.white, [0, 0.12, 0]), ball(0.36, C.white, [-0.5, 0, 0]), ball(0.4, C.white, [0.5, 0, 0]), box(1.3, 0.4, 0.55, C.white, [0, -0.15, 0], 0.19));
    const call = (x, c) => at(group(rot(phone(C.teal, box(0.5, 0.5, 0.03, c, [0, 0.2, 0.1], 0.01, true)), 0)), x, 0.72, 0.75, W, 0.72);
    return group(slab(5, 3), at(desk, -1.35, 0, 0.35, W, 1.05), at(cloud, 0.25, 2.1, -0.65, W, 0.95), at(rack(1.35, 4), 0.25, 0, -0.75, W * 0.5, 0.95), call(0.95, C.lime), call(1.85, C.amber));
  }],
  gprime: [900, 620, () => {
    const pos = group(box(1.3, 0.5, 1.9, C.petrol, [0, 0.28, 0], 0.14), rot(box(1.05, 0.08, 0.75, C.lime, [0, 0.58, -0.45], 0.03), 0.12), box(0.42, 0.06, 0.42, C.ink, [0.33, 0.55, 0.62], 0.1), rot(ring(0.12, 0.02, C.aqua, [0.33, 0.6, 0.62]), Math.PI / 2), rot(ring(0.06, 0.02, C.aqua, [0.33, 0.6, 0.62]), Math.PI / 2));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) pos.add(box(0.22, 0.08, 0.18, C.white, [-0.42 + c * 0.29, 0.56, 0.2 + r * 0.25], 0.03));
    const card = group(box(1.25, 0.8, 0.06, C.coral, [0, 0, 0], 0.03), box(0.24, 0.19, 0.03, C.amber, [-0.38, 0.06, 0.04], 0.01), box(0.5, 0.06, 0.02, C.white, [-0.25, -0.22, 0.04], 0.01));
    const qr = []; const bits = ["11101", "10110", "11011", "01101", "10111"]; bits.forEach((b, y) => [...b].forEach((v, x) => v === "1" && qr.push(box(0.12, 0.12, 0.03, C.petrol, [-0.26 + x * 0.13, 0.46 - y * 0.13, 0.11], 0.005, true))));
    return group(slab(4.8, 2.8), at(pos, -0.55, 0, 0.1, 0.5, 1.1), at(rot(card, 0, 0, 0.2), -1.35, 1.75, 0.1, W), at(rot(wifi(C.petrol, 0.75), 0, 0, 0), -0.25, 1.45, 0.1, W), at(phone("#ffffff", box(0.78, 0.78, 0.02, C.mist, [0, 0.2, 0.09], 0.01, true), qr, box(0.6, 0.2, 0.03, C.lime, [0, -0.5, 0.1], 0.01, true)), 1.5, 1.05, 0.1, W, 1.08));
  }],
  ondaro: [900, 620, () => {
    const wheel = (x) => group(rot(ring(0.4, 0.11, C.ink), 0, 0, 0), rot(cyl(0.1, 0.1, 0.16, C.steel), Math.PI / 2), rod([-0.32, 0, 0], [0.32, 0, 0], 0.025, C.steel), rod([0, -0.32, 0], [0, 0.32, 0], 0.025, C.steel)).translateX(x).translateY(0.5);
    const bike = group(wheel(-0.95), wheel(0.95), box(0.62, 0.42, 0.34, C.steel, [0, 0.6, 0], 0.1), rot(box(0.85, 0.36, 0.42, C.coral, [0.3, 1.02, 0], 0.16), 0, 0, 0.1), box(1.15, 0.17, 0.42, C.ink, [-0.58, 1.02, 0], 0.08), rod([0.95, 0.5, 0.14], [0.62, 1.4, 0.14], 0.045, C.steel), rod([0.95, 0.5, -0.14], [0.62, 1.4, -0.14], 0.045, C.steel), rod([0.58, 1.42, -0.42], [0.58, 1.42, 0.42], 0.045, C.ink), ball(0.16, C.amber, [0.85, 1.2, 0]), rod([-0.95, 0.5, 0.16], [0, 0.55, 0.16], 0.04, C.steel), rod([-0.95, 0.4, 0.24], [-0.1, 0.42, 0.24], 0.07, C.mist));
    const rider = at(person({ pack: false, shirt: C.petrol, left: [-1.25, 0, 0.12], right: [-1.25, 0, -0.12] }), -0.15, 0.58, 0, Math.PI / 2, 0.78);
    const pin = (c) => group(ball(0.36, c, [0, 0.62, 0]), cyl(0.3, 0.02, 0.55, c, [0, 0.27, 0]), ball(0.16, C.white, [0, 0.62, 0.26]));
    const dashes = [-2, -1, 0, 1, 2].map((i) => box(0.5, 0.02, 0.09, C.mist, [i * 1.05, 0.035, 0.35], 0.008));
    return group(slab(5.6, 3), box(5.3, 0.03, 1.4, C.slate, [0, 0.01, 0.35], 0.01), dashes, at(group(bike, rider), -0.1, 0.03, 0.3, -0.35, 1.05), at(pin(C.teal), -2.2, 0, -0.85, W, 0.95), at(pin(C.coral), 2.15, 0, -0.8, W, 1.1), at(tree(0.95), 1.05, 0, -1.05));
  }],
  terraoutings: [900, 620, () => {
    const a = customer({ right: [-0.2, 0, 2.2], left: [0, 0, -0.35] });
    const b = customer({ shirt: C.coral, skin: "#6b3f2a", trousers: C.petrol, left: [-0.2, 0, -2.2] });
    const cloth = group(box(2.2, 0.05, 1.3, C.coral, [0, 0.02, 0], 0.02), [0, 1, 2].map((i) => box(0.3, 0.02, 1.3, C.white, [-0.72 + i * 0.72, 0.05, 0], 0.008)));
    const basket = group(box(0.62, 0.4, 0.46, C.wood, [0, 0.24, 0], 0.08), rot(ring(0.25, 0.04, C.wood, [0, 0.42, 0], Math.PI), 0, 0, 0));
    const gift = group(box(0.5, 0.46, 0.5, C.teal, [0, 0.27, 0], 0.05), box(0.12, 0.48, 0.52, C.lime, [0, 0.27, 0], 0.02), box(0.52, 0.48, 0.12, C.lime, [0, 0.27, 0], 0.02), rot(ring(0.1, 0.035, C.lime, [-0.09, 0.58, 0]), 0, 0, 0), ring(0.1, 0.035, C.lime, [0.09, 0.58, 0]));
    const jar = group([0, 1, 2, 3].map((i) => at(rot(coin(0.26), -Math.PI / 2), 0, 0.07 + i * 0.15, 0)));
    return group(slab(5.4, 3.2), at(a, -1.0, 0, -0.45, W, 0.88), at(b, 0.45, 0, -0.55, W, 0.88), at(cloth, 0, 0, 0.85), at(basket, -0.35, 0.05, 0.85), at(gift, 0.5, 0.05, 0.8), at(jar, 1.75, 0, 0.55), at(tree(1.5), 1.95, 0, -0.85), at(tree(1.05), -2.2, 0, -0.75));
  }],

  /* experience, about, contact, not found */
  noc: [1000, 760, () => {
    const m = person({ helmet: false, headset: true, pack: false, left: [-1.05, 0, 0.1], right: [-1.05, 0, -0.1] });
    const desk = group(box(3.6, 0.12, 1.15, C.wood, [0, 0.95, 0]), [-1.6, 1.6].map((x) => box(0.12, 0.92, 0.95, C.petrol, [x, 0.46, 0])), box(0.95, 0.05, 0.32, C.white, [0, 1.04, -0.1]), box(0.24, 0.26, 0.24, C.coral, [1.3, 1.14, 0.1], 0.08));
    const wall = group(at(screenOn(1.55, 0.95, [0.4, 0.6, 0.5, 0.8, 0.7, 0.9]), -1.7, 0, 0.12, 0.2), screenOn(1.7, 0.95, [0.7, 0.5, 0.85, 0.6, 0.95, 0.4], C.deep), at(screenOn(1.55, 0.95, [0.9, 0.7, 0.75, 0.5, 0.65, 0.85]), 1.7, 0, 0.12, -0.2));
    return group(slab(6.2, 4), at(wall, -0.2, 2.75, -1.5), at(group(cyl(0.07, 0.07, 2.4, C.steel, [-1.7, 1.2, 0]), cyl(0.07, 0.07, 2.4, C.steel, [1.7, 1.2, 0])), -0.2, 0, -1.55), at(m, -0.2, 0.12, -0.3, 0.15, 1.05), at(desk, -0.2, 0, 0.75), at(rack(2.1, 6), 2.45, 0, -1.0, -0.1, 0.95));
  }],
  field: [1000, 760, () => {
    const m = person({ right: [-2.2, 0, 0.35], left: [-0.7, 0, -0.15] });
    const tw = at(tower(4.2), 1.35, 0, -0.75); tw.add(at(dish(), -0.35, 3.5, 0.35, -0.55, 0.95), at(dish(), 0.42, 2.55, 0.3, 0.8, 0.75));
    return group(slab(5.6, 3.6), tw, at(m, -0.55, 0, 0.45, 0.6, 1.1), at(group(box(0.9, 0.42, 0.5, C.coral, [0, 0.21, 0], 0.08), rot(ring(0.17, 0.035, C.ink, [0, 0.42, 0], Math.PI))), -1.95, 0, 0.85, 0.3), at(tree(1.15), -2.2, 0, -0.95), at(tree(0.8), 2.4, 0, 0.85));
  }],
  contact: [900, 860, () => {
    const m = person({ helmet: true, right: [-0.2, 0, 2.2], left: [-0.9, 0, 0.1] });
    m.add(at(phone(C.lime), -0.38, 1.05, 0.66, 0.1, 0.34));
    return group(base(1.9), at(m, 0, 0, 0, W, 1.3));
  }],
  lost: [900, 700, () => {
    const m = person({ left: [-0.9, 0, 0.15], right: [-0.9, 0, -0.15] });
    m.userData.head.rotation.x = 0.08;
    return group(slab(5.2, 2.8), at(m, 0, 0, -0.1, W, 1.1), cable([[-2.4, 0.08, 0.9], [-1.6, 0.08, 0.6], [-0.9, 0.5, 0.75], [-0.35, 1.05, 0.95]], C.ink, 0.07), cable([[2.4, 0.08, 0.5], [1.7, 0.08, 0.9], [1.2, 0.35, 0.8], [0.95, 0.85, 0.6]], C.ink, 0.07), ball(0.1, C.amber, [-0.32, 1.1, 0.97]), ball(0.1, C.amber, [0.94, 0.9, 0.59]));
  }],

  /* research */
  "r-cgnat": [560, 440, () => group(slab(3.6, 2.2), at(router(), 0.75, 0, 0, W, 0.75), [0, 1, 2].map((i) => group(at(group(box(0.55, 0.42, 0.5, C.white, [0, 0.21, 0], 0.04), rot(cyl(0.02, 0.5, 0.32, C.coral, [0, 0.57, 0], 4), 0, Math.PI / 4)), -1.15, 0, -0.72 + i * 0.72), cable([[-0.85, 0.06, -0.72 + i * 0.72], [-0.2, 0.06, (-0.72 + i * 0.72) * 0.6], [0.3, 0.12, 0.05]], C.ink, 0.035))))],
  "r-security": [560, 440, () => group(slab(3.6, 2.2), at(rack(1.7, 5), -0.55, 0, -0.2, W * 0.6), at(shield(C.coral, 0.95), 0.75, 0.82, 0.45, W))],
  "r-embedded": [560, 440, () => {
    const g = group(slab(3.6, 2.2), box(2.5, 0.12, 1.5, C.leaf, [0, 0.12, 0]), box(0.8, 0.2, 0.8, C.ink, [-0.1, 0.27, 0]), box(0.5, 0.03, 0.5, C.steel, [-0.1, 0.38, 0], 0.01), box(0.36, 0.26, 0.46, C.steel, [-1.05, 0.3, 0.1]), box(0.42, 0.2, 0.42, C.amber, [0.8, 0.27, 0.35]), cyl(0.13, 0.13, 0.34, C.coral, [0.85, 0.34, -0.35]));
    for (let i = 0; i < 11; i++) for (const z of [-0.65, 0.65]) g.add(box(0.09, 0.16, 0.09, C.amber, [-1.0 + i * 0.2, 0.24, z], 0.02));
    return g;
  }],
  "r-momo": [560, 440, () => group(slab(3.6, 2.2), at(phone(C.amber, box(0.55, 0.3, 0.03, C.ink, [0, 0.35, 0.1], 0.01, true), box(0.55, 0.12, 0.03, "#ffffff", [0, -0.05, 0.1], 0.01, true)), -0.4, 0.98, -0.1, W, 1.02), group([0, 1, 2, 3].map((i) => at(rot(coin(0.33), -Math.PI / 2), 0.7, 0.08 + i * 0.15, 0.4))), at(coin(0.33), 1.15, 0.36, -0.35, W))],
};
