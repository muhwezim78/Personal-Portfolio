// Link preview image for social sites: node share.mjs
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const art = readFileSync(new URL("../../public/img/hero.webp", import.meta.url)).toString("base64");
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@700;900&display=swap" rel="stylesheet">
<body style="margin:0;height:630px;background:#0b3d49;color:#fff;font-family:'Red Hat Display';display:grid;grid-template-columns:520px 1fr;align-items:center;padding-left:64px;box-sizing:border-box">
<div><div style="font-size:92px;font-weight:900;line-height:.98;letter-spacing:-.035em">Mark Muhwezi</div><div style="font-size:31px;font-weight:700;line-height:1.3;margin-top:26px;color:#c9dde1">Telecommunications engineer building ISP infrastructure and the software that runs it</div></div>
<img src="data:image/webp;base64,${art}" style="width:620px"></body>`, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: fileURLToPath(new URL("../../public/img/share.png", import.meta.url)) });
await b.close();
