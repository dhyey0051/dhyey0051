import { chromium } from "playwright-core";
const BASE = "http://127.0.0.1:5173";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3200);

/* ── 1. Real overflow culprit, ignoring clipped marquee ─────────────────── */
const overflow = await page.evaluate(() => {
  const cw = document.documentElement.clientWidth;
  const clipped = (el) => {
    let n = el.parentElement;
    while (n && n !== document.documentElement) {
      const st = getComputedStyle(n);
      if (st.overflowX !== "visible" || st.overflow !== "visible") return true;
      n = n.parentElement;
    }
    return false;
  };
  const hits = [];
  for (const el of Array.from(document.querySelectorAll("body *"))) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.right <= cw + 1 && r.left >= -1) continue;
    if (clipped(el)) continue;
    const st = getComputedStyle(el);
    if (st.position === "fixed" || st.visibility === "hidden") continue;
    hits.push({
      tag: el.tagName.toLowerCase(),
      cls: String(el.className || "").slice(0, 50),
      left: +r.left.toFixed(1),
      right: +r.right.toFixed(1),
      w: +r.width.toFixed(1),
      ov: st.overflowX,
    });
  }
  return { cw, scrollW: document.documentElement.scrollWidth, bodyScrollW: document.body.scrollWidth, hits: hits.slice(0, 20) };
});
console.log("OVERFLOW", JSON.stringify(overflow, null, 1));

/* ── 2. Hype persistence, instrumented ──────────────────────────────────── */
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(3000);
await page.locator("#hype").scrollIntoViewIfNeeded();
await page.waitForTimeout(400);

const probe = async (tag) => {
  const s = await page.evaluate(() => ({
    ls: localStorage.getItem("leonida.hype.v1"),
    val: document.querySelector(".hype__value")?.textContent,
  }));
  console.log(tag, JSON.stringify(s));
};

await probe("after-load ");
await page.locator(".hype__cta").click();
await page.waitForTimeout(600);
await probe("after-1press");
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(3000);
await page.locator("#hype").scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await probe("after-reload");

/* ── 3. Celebration at exactly 8 presses, fresh ─────────────────────────── */
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(3000);
await page.locator("#hype").scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
for (let i = 0; i < 8; i++) {
  await page.locator(".hype__cta").click({ force: true });
  await page.waitForTimeout(60);
}
await page.waitForTimeout(400);
const celeb = await page.evaluate(() => ({
  n: document.querySelectorAll(".hype-celebrate").length,
  val: document.querySelector(".hype__value")?.textContent,
  ls: localStorage.getItem("leonida.hype.v1"),
}));
console.log("CELEBRATION", JSON.stringify(celeb));
await page.screenshot({ path: "shots/celebration.png" });

await browser.close();
