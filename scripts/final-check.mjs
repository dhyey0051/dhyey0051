import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";
const BASE = process.env.BASE_URL || "http://127.0.0.1:4173";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const out = [];
const say = (s) => { out.push(s); };

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars"],
});

/* ── A. Overflow across viewports ──────────────────────────────────────── */
for (const vp of [
  { w: 320, h: 640 }, { w: 390, h: 844 }, { w: 430, h: 932 },
  { w: 768, h: 1024 }, { w: 1024, h: 768 }, { w: 1280, h: 800 }, { w: 1440, h: 900 },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: vp.w < 900 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);

  // Sample scrollWidth across the whole page while reveals fire.
  let worst = 0;
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += vp.h * 0.6) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(160);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > worst) worst = sw;
  }
  const cw = await page.evaluate(() => document.documentElement.clientWidth);
  const vScroll = await page.evaluate(() => {
    window.scrollTo(0, 0);
    return document.documentElement.scrollHeight > window.innerHeight;
  });
  say(`${vp.w}x${vp.h}: client=${cw} worstScrollW=${worst} over=${worst - cw} pageScrolls=${vScroll}`);
  await ctx.close();
}

/* ── B. Hype persistence, full cycle ──────────────────────────────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });

  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2800);
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2800);

  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const v0 = await page.locator(".hype__value").innerText();
  await page.locator(".hype__cta").click();
  await page.locator(".hype__cta").click();
  await page.locator(".hype__cta").click();
  await page.waitForTimeout(900);
  const v3 = await page.locator(".hype__value").innerText();
  const c0 = await page.locator(".hype__counter-value").first().innerText();

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2800);
  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const v3b = await page.locator(".hype__value").innerText();
  const c0b = await page.locator(".hype__counter-value").first().innerText();
  say(`hype persist: start=${v0} after3=${v3} counter=${c0} | reload=${v3b} counter=${c0b} ${v3 === v3b && c0 === c0b ? "OK" : "FAIL"}`);

  // Clamp + celebration
  for (let i = 0; i < 12; i++) { await page.locator(".hype__cta").click({ force: true }); await page.waitForTimeout(40); }
  await page.waitForTimeout(300);
  const vmax = await page.locator(".hype__value").innerText();
  const celeb = await page.locator(".hype-celebrate").count();
  say(`hype clamp: ${vmax} celebration=${celeb}`);
  if (celeb) { await page.keyboard.press("Escape"); await page.waitForTimeout(500); }
  const celebAfterEsc = await page.locator(".hype-celebrate").count();
  say(`celebration closes on Escape: ${celebAfterEsc === 0 ? "OK" : "FAIL"}`);

  await page.locator(".hype__reset").click();
  await page.waitForTimeout(800);
  say(`hype reset -> ${await page.locator(".hype__value").innerText()}`);

  // Quiz — answer all correctly using the config markup (data-correct attr if present)
  await page.locator("#quiz").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const hasData = await page.evaluate(() => document.querySelectorAll("[data-correct]").length);
  say(`quiz data-correct nodes: ${hasData}`);

  // Answer correctly by reading React props is not possible; instead answer every
  // option in a fresh run to see all four ranks appear across runs.
  const ranks = [];
  for (let run = 0; run < 2; run++) {
    for (let i = 0; i < 5; i++) {
      const idx = run === 0 ? 0 : 3;
      await page.locator(".quiz__option").nth(Math.min(idx, (await page.locator(".quiz__option").count()) - 1)).click();
      await page.waitForTimeout(320);
      await page.locator(".quiz__next").click();
      await page.waitForTimeout(420);
    }
    const rank = await page.locator(".quiz__rank-line").innerText().catch(() => "NONE");
    const score = await page.locator(".quiz__results-fraction").innerText().catch(() => "?");
    ranks.push(`${score.replace(/\s+/g, " ")} -> ${rank.slice(0, 40)}`);
    await page.locator(".quiz__results-actions button").click();
    await page.waitForTimeout(600);
  }
  say(`quiz ranks: ${ranks.join(" | ")}`);

  // Keyboard reachability of primary controls
  const focusable = await page.evaluate(() => {
    const sel = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';
    return document.querySelectorAll(sel).length;
  });
  say(`focusable controls: ${focusable}`);

  say(`runtime errors: ${errs.length ? errs.slice(0, 5).join(" || ") : "none"}`);
  await ctx.close();
}

/* ── C. Reduced motion + WebGL fallback ───────────────────────────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  const marquee = await page.evaluate(() => {
    const el = document.querySelector(".marquee__track");
    if (!el) return "absent";
    return getComputedStyle(el).animationName;
  });
  say(`reduced-motion marquee animation: ${marquee}`);
  await ctx.close();
}
{
  // Simulate no WebGL.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      if (typeof type === "string" && type.includes("webgl")) return null;
      return orig.call(this, type, ...rest);
    };
  });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2800);
  const fb = await page.evaluate(() => ({
    fallback: document.querySelectorAll(".hero-fallback, [data-webgl-fallback]").length,
    canvases: document.querySelectorAll("canvas").length,
    heroText: (document.querySelector("#hero h1")?.textContent || "").slice(0, 40),
  }));
  say(`no-webgl: fallbackNodes=${fb.fallback} canvases=${fb.canvases} h1="${fb.heroText}"`);
  await page.screenshot({ path: "shots/no-webgl.png", fullPage: false });
  await ctx.close();
}

await browser.close();
writeFileSync("final-report.txt", out.join("\n"), "utf8");
