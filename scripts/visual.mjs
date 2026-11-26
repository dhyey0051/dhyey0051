import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync } from "node:fs";
const BASE = process.env.BASE_URL || "http://127.0.0.1:4173";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
mkdirSync("shots", { recursive: true });
const out = [];
const say = (s) => { out.push(s); console.log(s); };

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});

/* ── WebGL fallback ───────────────────────────────────────────────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...r) {
      if (typeof t === "string" && t.includes("webgl")) return null;
      return orig.call(this, t, ...r);
    };
  });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);
  const fb = await page.evaluate(() => ({
    heroCanvas: document.querySelectorAll(".hero-canvas").length,
    fallback: document.querySelectorAll(".hero-canvas--fallback").length,
    mapCanvas: document.querySelectorAll(".map-canvas").length,
    mapFallback: document.querySelectorAll(".map-flat, .map-canvas--fallback").length,
    note: document.querySelector(".fallback-note")?.textContent?.slice(0, 70) || "",
  }));
  say(`NO-WEBGL: heroCanvas=${fb.heroCanvas} heroFallback=${fb.fallback} mapCanvas=${fb.mapCanvas} mapFallback=${fb.mapFallback}`);
  say(`  fallback note: "${fb.note}"`);
  await page.screenshot({ path: "shots/no-webgl-hero.png" });
  await page.evaluate(() => document.querySelector("#welcome")?.scrollIntoView());
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "shots/no-webgl-map.png" });
  await ctx.close();
}

/* ── 3D actually renders? sample canvas pixels ────────────────────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(4500);
  const px = await page.evaluate(() => {
    const c = document.querySelector(".hero-canvas canvas");
    if (!c) return { err: "no canvas" };
    const w = c.width, h = c.height;
    const tmp = document.createElement("canvas");
    tmp.width = w; tmp.height = h;
    const g = tmp.getContext("2d");
    g.drawImage(c, 0, 0);
    const d = g.getImageData(0, 0, w, h).data;
    let nonBlack = 0, hue = 0, total = 0;
    for (let i = 0; i < d.length; i += 4 * 37) {
      const r = d[i], gg = d[i + 1], b = d[i + 2];
      total++;
      if (r + gg + b > 24) nonBlack++;
      // hue leak = channels meaningfully unequal
      const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
      if (mx - mn > 14) hue++;
    }
    return { w, h, nonBlackPct: +(nonBlack / total * 100).toFixed(1), huePct: +(hue / total * 100).toFixed(2) };
  });
  say(`HERO CANVAS: ${JSON.stringify(px)}`);
  await page.screenshot({ path: "shots/final-hero.png" });

  await page.evaluate(() => document.querySelector("#welcome")?.scrollIntoView());
  await page.waitForTimeout(2500);
  const mpx = await page.evaluate(() => {
    const c = document.querySelector(".map-canvas canvas");
    if (!c) return { err: "no canvas" };
    const tmp = document.createElement("canvas");
    tmp.width = c.width; tmp.height = c.height;
    tmp.getContext("2d").drawImage(c, 0, 0);
    const d = tmp.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0, t = 0, hue = 0;
    for (let i = 0; i < d.length; i += 4 * 37) {
      t++;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (r + g + b > 24) n++;
      if (Math.max(r, g, b) - Math.min(r, g, b) > 14) hue++;
    }
    return { w: c.width, h: c.height, nonBlackPct: +(n / t * 100).toFixed(1), huePct: +(hue / t * 100).toFixed(2) };
  });
  say(`MAP CANVAS: ${JSON.stringify(mpx)}`);
  await page.screenshot({ path: "shots/final-map.png" });
  await ctx.close();
}

/* ── Section screenshots, mobile + desktop ───────────────────────────── */
for (const vp of [{ n: "d", w: 1440, h: 900 }, { n: "m", w: 390, h: 844 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: vp.w < 900 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3200);
  for (const id of ["welcome", "duo", "timeline", "hype", "quiz", "fan", "footer"]) {
    await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ block: "start" }), id);
    await page.waitForTimeout(1100);
    await page.screenshot({ path: `shots/${vp.n}-${id}.png` });
  }
  await ctx.close();
}

await browser.close();
writeFileSync("visual-report.txt", out.join("\n"), "utf8");
