import { T } from "./kit.js";

export function stage(canvas, scene, { w, h, dpr = 1, pad = 1.04, view = [5.2, 4.3, 9] }) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene();
  s.add(scene, new T.AmbientLight("#d9ecff", 1.3));
  const bb = new T.Box3().setFromObject(scene), size = bb.getSize(new T.Vector3()).length() / 2, mid = bb.getCenter(new T.Vector3());
  const sun = new T.DirectionalLight("#fffaf0", 1.95);
  sun.position.copy(mid).add(new T.Vector3(-0.45, 1.25, 0.95).normalize().multiplyScalar(size * 2));
  sun.target.position.copy(mid);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.1, far: size * 4 });
  sun.shadow.normalBias = 0.03;
  sun.shadow.bias = -0.0006;
  s.add(sun, sun.target);

  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  cam.position.copy(mid).add(new T.Vector3(...view).normalize().multiplyScalar(50));
  cam.lookAt(mid);
  cam.updateMatrixWorld();
  scene.updateMatrixWorld(true);
  const lo = new T.Vector2(1e9, 1e9), hi = new T.Vector2(-1e9, -1e9), v = new T.Vector3();
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i += 2) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse); lo.min(v); hi.max(v); }
  });
  const size2 = (nw, nh, nd) => {
    r.setPixelRatio(nd); r.setSize(nw, nh, false);
    const cx = (lo.x + hi.x) / 2, cy = (lo.y + hi.y) / 2, k = Math.max((hi.x - lo.x) / nw, (hi.y - lo.y) / nh) * pad / 2;
    Object.assign(cam, { left: cx - nw * k, right: cx + nw * k, top: cy + nh * k, bottom: cy - nh * k });
    cam.updateProjectionMatrix();
  };
  size2(w, h, dpr);
  return { render: () => r.render(s, cam), resize: size2, dispose: () => r.dispose() };
}
