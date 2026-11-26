import { chromium } from "playwright-core";
const BASE = process.env.BASE_URL || "http://127.0.0.1:4173";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3200);

const r = await page.evaluate(() => {
  const doc = document.documentElement;
  const out = { base: doc.scrollWidth, divs: [], timelineHits: [] };

  const root = document.getElementById("root");
  for (const c of Array.from(root.children)) {
    const cs = getComputedStyle(c);
    out.divs.push({
      tag: c.tagName,
      cls: String(c.className || "(none)"),
      pos: cs.position,
      w: Math.round(c.getBoundingClientRect().width),
      scrollW: c.scrollWidth,
      ox: cs.overflowX,
    });
  }

  // Walk inside #root > DIV with no class
  const bare = Array.from(root.children).find((c) => c.tagName === "DIV" && !c.className);
  if (bare) {
    const walk = (el, depth) => {
      if (depth > 3) return;
      for (const k of Array.from(el.children)) {
        const b = k.getBoundingClientRect();
        if (b.right > doc.clientWidth + 1 || k.scrollWidth > doc.clientWidth + 1) {
          out.timelineHits.push({
            depth,
            tag: k.tagName,
            cls: String(k.className || "(none)").slice(0, 50),
            left: Math.round(b.left),
            right: Math.round(b.right),
            sw: k.scrollWidth,
          });
        }
        walk(k, depth + 1);
      }
    };
    walk(bare, 0);
  }

  // Timeline internals
  const tl = document.getElementById("timeline");
  if (tl) {
    out.tlScrollW = tl.scrollWidth;
    out.tlChildren = Array.from(tl.querySelectorAll("*"))
      .map((el) => {
        const b = el.getBoundingClientRect();
        return { tag: el.tagName, cls: String(el.className || "(none)").slice(0, 44), l: Math.round(b.left), r: Math.round(b.right), sw: el.scrollWidth };
      })
      .filter((x) => x.r > doc.clientWidth + 1 || x.l < -1 || x.sw > doc.clientWidth + 1)
      .slice(0, 18);
  }
  return out;
});
console.log(JSON.stringify(r, null, 1));
await browser.close();
