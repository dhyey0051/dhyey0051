import { chromium } from "playwright-core";
const BASE = process.env.BASE_URL || "http://127.0.0.1:5173";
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
  const base = doc.scrollWidth;
  const out = { base, clientW: doc.clientWidth, pseudoTest: null, onlyPseudo: null, top: [] };

  // Test 1: kill all pseudo-element boxes.
  const st = document.createElement("style");
  st.textContent = "*,*::before,*::after{content:none!important}";
  document.head.appendChild(st);
  out.pseudoTest = doc.scrollWidth;
  st.remove();

  // Test 2: hide top-level children of body one by one.
  const kids = Array.from(document.body.children);
  for (const k of kids) {
    const prev = k.style.display;
    k.style.display = "none";
    const w = doc.scrollWidth;
    k.style.display = prev;
    if (w < base) out.top.push(`${k.tagName}.${String(k.className).slice(0, 40)} -> ${w}`);
  }

  // Test 3: hide each direct child of #root.
  const root = document.getElementById("root");
  if (root) {
    for (const k of Array.from(root.children)) {
      for (const c of Array.from(k.children)) {
        const prev = c.style.display;
        c.style.display = "none";
        const w = doc.scrollWidth;
        c.style.display = prev;
        if (w < base) out.top.push(`#root>${c.tagName}.${String(c.className).slice(0, 44)} -> ${w}`);
      }
    }
  }
  return out;
});
console.log(JSON.stringify(r, null, 1));
await browser.close();
