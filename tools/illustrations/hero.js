// Live version of the hero illustration. It replaces the still image only once
// it has drawn a frame, so the page never waits for it.
import { hero } from "./hero-scene.js";
import { stage } from "./stage.js";

export function mount(holder) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const box = () => { const r = holder.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.min(devicePixelRatio || 1, 2)]; };
  const scene = hero(), [w, h, dpr] = box();
  const st = stage(canvas, scene, { w, h, dpr });
  const look = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  let on = false, raf = 0, t = 0.6, last = 0;
  const frame = (now) => {
    raf = on ? requestAnimationFrame(frame) : 0;
    t += Math.min((now - last) / 1000, 0.05); last = now;
    look.x += (aim.x - look.x) * 0.08; look.y += (aim.y - look.y) * 0.08;
    scene.userData.tick(t, look);
    st.render();
  };
  const set = (v) => { if (v === on) return; on = v; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  st.render();
  holder.append(canvas);
  holder.classList.add("is-live");
  canvas.addEventListener("webglcontextlost", () => { set(false); holder.classList.remove("is-live"); canvas.remove(); });
  addEventListener("pointermove", (e) => { const r = holder.getBoundingClientRect(); aim.x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))); aim.y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (innerHeight / 2))); }, { passive: true });
  new ResizeObserver(() => { const b = box(); if (b[0] && b[1]) { st.resize(...b); st.render(); } }).observe(holder);
  let paused = false, seen = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; set(seen && !paused); }).observe(holder);
  return { pause: (v) => { paused = v; set(seen && !paused); } };
}
