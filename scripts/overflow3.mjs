import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";
const BASE = process.env.BASE_URL || "http://127.0.0.1:4173";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const out = [];
const say = (s) => out.push(s);

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});

for (const vp of [
  { w: 390, h: 844 },
  { w: 320, h: 640 },
  { w: 768, h: 1024 },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3200);

  const res = await page.evaluate(() => {
    const doc = document.documentElement;
    const cw = doc.clientWidth;
    const base = doc.scrollWidth;
    const report = { cw, base, culprits: [] };

    if (base <= cw) return report;

    // Binary-search the DOM: find deepest elements whose own box overflows.
    const all = Array.from(document.querySelectorAll("body *"));
    const hits = [];
    for (const el of all) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.right <= cw + 0.5 && r.left >= -0.5) continue;
      const st = getComputedStyle(el);
      if (st.position === "fixed" || st.visibility === "hidden" || st.display === "none") continue;
      hits.push({
        tag: el.tagName.toLowerCase(),
        cls: String(el.className || "").slice(0, 54),
        l: Math.round(r.left * 10) / 10,
        r: Math.round(r.right * 10) / 10,
        w: Math.round(r.width * 10) / 10,
        ov: st.overflowX,
        depth: (() => { let d = 0, n = el; while ((n = n.parentElement)) d++; return d; })(),
      });
    }
    // Deepest first = the real cause.
    hits.sort((a, b) => b.depth - a.depth);
    report.culprits = hits.slice(0, 14);
    return report;
  });

  say(`\n### ${vp.w}x${vp.h}  clientW=${res.cw} scrollW=${res.base}  over=${res.base - res.cw}`);
  for (const c of res.culprits) {
    say(`  d${c.depth} <${c.tag} class="${c.cls}"> L${c.l} R${c.r} W${c.w} ov=${c.ov}`);
  }
  await ctx.close();
}

await browser.close();
writeFileSync("overflow-report.txt", out.join("\n"), "utf8");
