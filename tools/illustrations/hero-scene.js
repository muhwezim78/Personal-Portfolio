import { T, C, at, rot, box, ball, cable, curve, dish, group, laptop, person, rack, router, ring, shop, slab, tower, tree, wifi } from "./kit.js";

// The whole job on one plot: microwave link in, core rack, fibre out to a hotspot.
export function hero() {
  const g = new T.Group();
  g.add(slab(9.2, 7.4));
  g.add(box(8.4, 0.03, 1.15, C.slate, [0.1, 0.01, 2.55], 0.01));
  for (let i = 0; i < 7; i++) g.add(box(0.6, 0.02, 0.09, C.mist, [-3.4 + i * 1.17, 0.035, 2.55], 0.008));

  const tw = at(tower(5.3), -2.9, 0, -1.7);
  const d1 = at(dish(), 0.5, 4.5, 0.2, 1.15); const d2 = at(dish(), -0.1, 3.4, 0.62, 0.1, 0.8);
  tw.add(d1, d2, box(0.24, 0.95, 0.16, C.white, [-0.42, 4.6, 0.3], 0.05));
  g.add(tw);

  const r1 = at(rack(2.7, 7), 0.15, 0, -2.3), r2 = at(rack(2.7, 7), 1.5, 0, -2.3);
  g.add(box(3.1, 0.12, 1.6, C.mist, [0.82, 0.05, -2.2], 0.05), r1, r2);

  const sh = at(shop(), 3.1, 0, 0.35, -0.12);
  sh.add(at(router(), -0.35, 1.83, 0.1, 0, 0.8), at(wifi(C.lime, 1.25), -0.35, 2.9, 0.1));
  sh.add(box(0.07, 1.2, 0.07, C.steel, [0.8, 2.3, -0.4]), at(dish(), 0.8, 2.8, -0.3, -1.3, 0.55));
  g.add(sh);

  const mark = at(person({ right: [-0.35, 0, 2.55], left: [-0.95, 0.25, 0.1] }), -0.75, 0, 0.75, 0.42, 1.22);
  const lp = at(laptop(), -0.42, 0.93, 0.62, 0.15, 0.55); mark.add(lp);
  g.add(mark);
  const cust = at(person({ vest: null, helmet: false, pack: false, shirt: C.amber, trousers: C.slate, skin: "#8a5638", right: [-1.3, 0, -0.25] }), 1.55, 0, 1.45, 0.75, 0.8);
  cust.add(box(0.2, 0.34, 0.05, C.ink, [0.33, 1.4, 0.58], 0.02));
  g.add(cust);
  g.add(at(tree(1.2), -4.0, 0, 0.6), at(tree(0.9), 4.05, 0, -1.9), at(tree(0.75), -3.75, 0, 1.45));
  g.add(box(0.5, 0.34, 0.5, C.wood, [-2.35, 0.17, 1.05], 0.04), rot(ring(0.24, 0.07, C.lime, [-2.35, 0.41, 1.05]), Math.PI / 2));

  const runs = [
    [[-2.4, 0.06, -1.3], [-1.6, 0.06, -0.75], [-0.4, 0.06, -0.85], [0.15, 0.06, -1.65]],
    [[1.5, 0.06, -1.65], [1.55, 0.06, -0.8], [1.75, 0.06, -0.1], [2.1, 0.06, 0.1]],
  ];
  runs.forEach((p) => g.add(cable(p, C.ink, 0.06)));
  const paths = runs.map(curve);
  const air = curve([[-2.2, 4.62, -1.35], [0.8, 4.55, -0.9], [3.75, 2.92, 0.05]]);
  const packets = [];
  const add = (path, off, air) => { const m = air ? ball(0.085, C.lime, [0, 0, 0], true) : box(0.2, 0.2, 0.2, C.lime, [0, 0, 0], 0.05); m.userData = { path, off }; g.add(m); packets.push(m); };
  for (const o of [0, 0.5]) paths.forEach((p) => add(p, o));
  for (let i = 0; i < 11; i++) add(air, i / 11, true);

  const leds = [...r1.userData.leds, ...r2.userData.leds];
  g.userData.tick = (t, look = { x: 0, y: 0 }) => {
    for (const p of packets) { p.position.copy(p.userData.path.getPointAt((t * 0.12 + p.userData.off) % 1)); }
    leds.forEach((l, i) => { l.visible = Math.sin(t * 3 + i * 2.4) > -0.6; });
    const u = mark.userData;
    u.armR.rotation.z = 2.2 + Math.sin(t * 3.2) * 0.16;
    u.head.rotation.y = look.x * 0.4; u.head.rotation.x = look.y * 0.2;
    cust.userData.head.rotation.x = 0.12 + Math.sin(t * 1.3) * 0.05;
  };
  g.userData.tick(0.6);
  return g;
}
