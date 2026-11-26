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
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3200);

const res = await page.evaluate(() => {
  const box = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return {
      sel,
      l: +r.left.toFixed(1),
      r: +r.right.toFixed(1),
      w: +r.width.toFixed(1),
      pad: st.paddingInline || st.paddingLeft + " " + st.paddingRight,
      mar: st.marginInline || st.marginLeft + " " + st.marginRight,
      disp: st.display,
      gtc: st.gridTemplateColumns,
      ov: st.overflowX,
      box: st.boxSizing,
      minW: st.minWidth,
      wCss: st.width,
    };
  };
  const sels = [
    "#timeline",
    "#timeline > .wrap",
    "#timeline .timeline__list",
    "#timeline .tl-row",
    "#timeline .tl-row__card-wrap",
    "#timeline .tl-row__card",
    "#timeline .timeline__legend",
  ];
  return sels.map(box).filter(Boolean);
});
for (const b of res) say(JSON.stringify(b));
await browser.close();
writeFileSync("overflow-detail.txt", out.join("\n"), "utf8");
