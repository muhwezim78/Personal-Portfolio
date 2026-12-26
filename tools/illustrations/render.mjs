// npm run build            render every scene to public/img and bundle the live hero
// npm run build -- noc     render only the named scenes
import { build } from "esbuild";
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const only = process.argv.slice(2);
mkdirSync(here("../../public/img"), { recursive: true });
await build({ entryPoints: [here("hero.js")], bundle: true, minify: true, format: "esm", outfile: here("../../public/hero3d.js"), legalComments: "eof" });
const { outputFiles } = await build({ entryPoints: [here("render-page.js")], bundle: true, write: false, format: "iife" });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e.message));
page.on("console", (m) => m.type() === "error" && console.error(m.text()));
await page.addScriptTag({ content: outputFiles[0].text });
for (const n of await page.evaluate("names")) {
  if (only.length && !only.includes(n)) continue;
  const b = Buffer.from((await page.evaluate((n) => shoot(n), n)).split(",")[1], "base64");
  writeFileSync(here(`../../public/img/${n}.webp`), b);
  console.log(n, (b.length / 1024).toFixed(0) + " KB");
}
await browser.close();
