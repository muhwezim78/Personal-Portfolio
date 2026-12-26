import { scenes } from "./scenes.js";
import { stage } from "./stage.js";
window.names = Object.keys(scenes);
window.shoot = (n) => {
  const [w, h, make] = scenes[n], c = document.createElement("canvas");
  const st = stage(c, make(), { w, h, dpr: 2 });
  st.render();
  const o = document.createElement("canvas"); o.width = w; o.height = h; // downsample 2x for clean edges
  const x = o.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, w, h);
  st.dispose();
  return o.toDataURL("image/webp", 0.9);
};
