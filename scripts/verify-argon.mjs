/**
 * Argon Comprehensive End-to-End QA Harness
 * Tests production build on preview server across 6 viewports, all 3D interactions,
 * all interactive flows, artwork resolution constraints, reduced-motion, and no-WebGL fallback.
 */
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://127.0.0.1:4173";
const OUT = "shots";
mkdirSync(OUT, { recursive: true });

const CHROME =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const VIEWPORTS = [
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "390x844", width: 390, height: 844 },
  { name: "360x800", width: 360, height: 800 },
];

const report = [];
const issues = [];
const log = (line = "") => {
  console.log(line);
  report.push(line);
};

const browser = await chromium.launch({
  executablePath: CHROME,
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--hide-scrollbars",
    "--force-color-profile=srgb",
  ],
});

async function newPage(width, height, reducedMotion = "no-preference") {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion,
    hasTouch: width < 900,
    isMobile: false,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") issues.push(`[console ${width}x${height}] ${m.text()}`);
  });
  page.on("pageerror", (e) => issues.push(`[pageerror ${width}x${height}] ${e.message}`));
  page.on("requestfailed", (r) => {
    const url = r.url();
    if (url.startsWith("data:")) return;
    issues.push(`[requestfailed ${width}x${height}] ${url} — ${r.failure()?.errorText}`);
  });
  return { ctx, page };
}

async function sampleCanvas(page, selector) {
  const loc = page.locator(selector).first();
  const count = await loc.count();
  if (!count) return { found: false };
  const box = await loc.boundingBox();
  if (!box || !box.width || !box.height) return { found: true, w: 0, h: 0, nonBlackPct: 0, huePct: 0 };
  const pngBuf = await loc.screenshot();
  const dataUri = `data:image/png;base64,${pngBuf.toString("base64")}`;
  return page.evaluate(async (uri) => {
    const img = new Image();
    img.src = uri;
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });
    const tmp = document.createElement("canvas");
    tmp.width = img.width;
    tmp.height = img.height;
    const g = tmp.getContext("2d");
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, tmp.width, tmp.height).data;
    let nonBlack = 0;
    let hue = 0;
    let total = 0;
    for (let i = 0; i < d.length; i += 4 * 31) {
      const r = d[i];
      const gg = d[i + 1];
      const b = d[i + 2];
      total += 1;
      if (r + gg + b > 26) nonBlack += 1;
      if (Math.max(r, gg, b) - Math.min(r, gg, b) > 12) hue += 1;
    }
    return {
      found: true,
      w: tmp.width,
      h: tmp.height,
      nonBlackPct: +((nonBlack / total) * 100).toFixed(1),
      huePct: +((hue / total) * 100).toFixed(1),
    };
  }, dataUri);
}

/* ── 1. Multi-Viewport Layout & Overflow Audit ──────────────────────────── */
log("=== 1. MULTI-VIEWPORT SWEEP ===");
for (const vp of VIEWPORTS) {
  const { ctx, page } = await newPage(vp.width, vp.height);
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(2900);

  let worstScrollW = 0;
  const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= totalH; y += Math.max(400, vp.height * 0.85)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(260);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > worstScrollW) worstScrollW = sw;
  }
  const cw = await page.evaluate(() => document.documentElement.clientWidth);
  const over = worstScrollW - cw;
  log(`  ${vp.name}: clientW=${cw} worstScrollW=${worstScrollW} over=${over} totalH=${totalH}`);
  if (over > 0) issues.push(`[overflow-x] ${vp.name} overflowed by ${over}px`);

  // Check images after scrolling through the whole page
  const imgAudit = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    const broken = [];
    const oversized = [];
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      if (!img.complete || img.naturalWidth === 0) {
        broken.push(img.getAttribute("src"));
      }
      if (r.width > 300) {
        oversized.push(`${img.getAttribute("src")}(${Math.round(r.width)}px)`);
      }
    }
    return { total: imgs.length, broken, oversized };
  });
  log(`    images: total=${imgAudit.total} broken=${imgAudit.broken.length} oversized=${imgAudit.oversized.length}`);
  if (imgAudit.broken.length) issues.push(`[broken-img ${vp.name}] ${imgAudit.broken.join(", ")}`);
  if (imgAudit.oversized.length) issues.push(`[oversized-img ${vp.name}] ${imgAudit.oversized.join(", ")}`);

  if (vp.name === "1440x900") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/qa-desktop-hero.png` });
  } else if (vp.name === "390x844") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/qa-mobile-hero.png` });
  } else if (vp.name === "768x1024") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/qa-tablet-hero.png` });
  }

  await ctx.close();
}

/* ── 2. Full Desktop Section Visuals + 3D & Interactive Flows ───────────── */
log("\n=== 2. 3D, INTERACTIONS & SECTION SCREENSHOTS (1440x900) ===");
{
  const { ctx, page } = await newPage(1440, 900);
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(3200);

  // Check zero leftover placeholder/false strings
  const textCheck = await page.evaluate(() => {
    const body = document.body.innerText;
    return {
      hasEditablePlaceholder: /Editable placeholder/i.test(body),
      hasNoOfficialClaim: /No official artwork, logo or promotional material/i.test(body),
      hasNotOutYet: /not even out yet/i.test(body),
    };
  });
  log(`  stale copy check: ${JSON.stringify(textCheck)}`);
  if (textCheck.hasEditablePlaceholder) issues.push("[copy] Editable placeholder text still present");
  if (textCheck.hasNoOfficialClaim) issues.push("[copy] Contradictory no-official-artwork string still present");
  if (textCheck.hasNotOutYet) issues.push("[copy] Stale 'not even out yet' text still present");

  // 3D Check 1: Hero Canvas + Scroll
  const heroPx = await sampleCanvas(page, ".hero-canvas canvas");
  log(`  Hero 3D canvas: ${JSON.stringify(heroPx)}`);
  if (!heroPx.found || heroPx.nonBlackPct < 5) {
    issues.push(`[3D-hero] Hero canvas failed to render visible scene (${JSON.stringify(heroPx)})`);
  }

  // 3D Check 2: Leonida World Explorer + Location Camera Transitions + Postcards
  await page.locator("#welcome").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const mapPx = await sampleCanvas(page, ".map-canvas canvas");
  log(`  Leonida Map 3D canvas: ${JSON.stringify(mapPx)}`);
  if (!mapPx.found || mapPx.nonBlackPct < 3) {
    issues.push(`[3D-map] Leonida map canvas failed to render (${JSON.stringify(mapPx)})`);
  }
  await page.screenshot({ path: `${OUT}/qa-desktop-welcome.png` });

  // Switch region via tab + postcard click
  await page.locator("#tab-leonida-keys").click();
  await page.waitForTimeout(600);
  const panelTitle = await page.locator(".welcome__panel-name").innerText();
  log(`  Explorer tab click -> ${panelTitle}`);
  if (!panelTitle.includes("LEONIDA KEYS")) issues.push("[explorer] Tab selection did not update region panel");

  await page.locator(".postcard-deck").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/qa-desktop-postcards.png` });
  await page.locator(".postcard").nth(2).locator("button").click(); // Grassrivers
  await page.waitForTimeout(500);
  const afterPostcard = await page.locator(".welcome__panel-name").innerText();
  log(`  Postcard click -> ${afterPostcard}`);
  if (!afterPostcard.includes("GRASSRIVERS")) issues.push("[explorer] Postcard click did not select Grassrivers");

  // Characters & Supporting Cast
  await page.locator("#duo").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/qa-desktop-duo.png` });
  await page.locator("#cast").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/qa-desktop-cast.png` });
  await page.locator(".cast__toggle").first().click();
  await page.waitForTimeout(250);
  const castDetailCount = await page.locator(".cast__detail").count();
  log(`  Supporting cast expand count: ${castDetailCount}`);
  if (castDetailCount !== 1) issues.push("[cast] Supporting cast quote expand failed");

  // 3D Check 3: Vehicles 3D Supercar + Doors + Rotation + Cover Mosaic
  await page.locator("#vehicles").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const carPx = await sampleCanvas(page, ".vehicle-canvas canvas");
  log(`  Supercar 3D canvas: ${JSON.stringify(carPx)}`);
  if (!carPx.found || carPx.nonBlackPct < 3) {
    issues.push(`[3D-car] Supercar canvas failed to render (${JSON.stringify(carPx)})`);
  }
  const doorPressed0 = await page.locator(".vehicles__door-btn").getAttribute("aria-pressed");
  await page.locator(".vehicles__door-btn").click();
  await page.waitForTimeout(450);
  const doorPressed1 = await page.locator(".vehicles__door-btn").getAttribute("aria-pressed");
  await page.locator(".vehicles__door-btn").click(); // re-open scissor doors for screenshot showcase
  await page.waitForTimeout(650);
  await page.locator(".vehicles__preset-btn").nth(0).click(); // 3/4 exterior
  await page.waitForTimeout(550);
  const presetNote = await page.locator(".vehicles__preset-note").innerText();
  log(`  Supercar doors toggle: ${doorPressed0} -> ${doorPressed1} | preset: ${presetNote.slice(0, 45)}`);
  if (doorPressed0 === doorPressed1) issues.push("[3D-car] Scissor doors toggle did not change state");
  await page.screenshot({ path: `${OUT}/qa-desktop-vehicles.png` });

  // Cover mosaic lightbox check
  await page.locator(".mosaic__full-btn").click();
  await page.waitForTimeout(300);
  const lbCount = await page.locator(".art-lightbox").count();
  log(`  Lightbox opened: ${lbCount}`);
  if (lbCount !== 1) issues.push("[mosaic] Native cover lightbox did not open");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);

  // Timeline
  await page.locator("#timeline").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/qa-desktop-timeline.png` });

  // The Leonida Dispatch
  await page.locator("#dispatch").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const articleCount = await page.locator(".dispatch__card").count();
  log(`  Dispatch articles count: ${articleCount}`);
  if (articleCount < 4) issues.push(`[dispatch] Expected >= 4 articles, got ${articleCount}`);
  await page.screenshot({ path: `${OUT}/qa-desktop-dispatch.png` });

  await page.locator(".dispatch__read-btn").first().click();
  await page.waitForTimeout(350);
  const modalTitle0 = await page.locator("#dispatch-reader-title").innerText();
  await page.screenshot({ path: `${OUT}/qa-desktop-dispatch-modal.png` });
  await page.locator(".dispatch-modal__pager button").nth(1).click();
  await page.waitForTimeout(250);
  const modalTitle1 = await page.locator("#dispatch-reader-title").innerText();
  log(`  Dispatch modal pager: "${modalTitle0.slice(0, 28)}" -> "${modalTitle1.slice(0, 28)}"`);
  if (modalTitle0 === modalTitle1) issues.push("[dispatch] Next article button did not switch articles");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);

  // Hype & Arrival Meter
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2600);
  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const h0 = await page.locator(".hype__value").innerText();
  await page.locator(".hype__cta").click();
  await page.locator(".hype__cta").click();
  await page.waitForTimeout(700);
  const h2 = await page.locator(".hype__value").innerText();
  await page.screenshot({ path: `${OUT}/qa-desktop-hype.png` });

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2600);
  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const hReload = await page.locator(".hype__value").innerText();
  log(`  Hype meter: start=${h0} after2=${h2} reload=${hReload}`);
  if (h2 === h0 || hReload !== h2) issues.push(`[hype] Persistence failed: ${h0} -> ${h2} -> ${hReload}`);

  for (let i = 0; i < 8; i++) {
    await page.locator(".hype__cta").click({ force: true });
    await page.waitForTimeout(35);
  }
  await page.waitForTimeout(300);
  const hMax = await page.locator(".hype__value").innerText();
  const celebCount = await page.locator(".hype-celebrate").count();
  log(`  Hype max clamp: val=${hMax} celebration=${celebCount}`);
  if (parseInt(hMax, 10) !== 100) issues.push(`[hype] Did not clamp at 100 (${hMax})`);
  if (celebCount > 0) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
  }
  await page.locator(".hype__reset").click();
  await page.waitForTimeout(400);

  // Quiz (10 questions end-to-end)
  await page.locator("#quiz").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/qa-desktop-quiz.png` });
  const q1Text = await page.locator(".quiz__question").innerText();
  const correctIndices = [1, 0, 2, 1, 2, 2, 0, 1, 2, 1];
  for (let i = 0; i < 10; i++) {
    await page.locator(".quiz__option").nth(correctIndices[i]).click();
    await page.waitForTimeout(200);
    const fb = await page.locator(".quiz__feedback.is-open").count();
    if (fb === 0) issues.push(`[quiz] Feedback did not open on Q${i + 1}`);
    await page.locator(".quiz__next").click();
    await page.waitForTimeout(220);
  }
  const rankLabel = await page.locator(".quiz__rank").innerText();
  const frac = await page.locator(".quiz__results-fraction").innerText();
  const postcardImg = await page.locator(".quiz__results-postcard img").count();
  log(`  Quiz 10/10 result: "${rankLabel}" (${frac}) postcardImg=${postcardImg}`);
  if (!rankLabel.includes("VICE CITY ARCHIVIST") || postcardImg !== 1) {
    issues.push(`[quiz] Unexpected result rank="${rankLabel}" or missing postcard`);
  }
  await page.screenshot({ path: `${OUT}/qa-desktop-quiz-results.png` });
  await page.locator(".quiz__results-actions button").click();
  await page.waitForTimeout(350);
  const qRestart = await page.locator(".quiz__question").innerText();
  if (qRestart !== q1Text) issues.push("[quiz] Restart did not return to Q1");

  // Fan Corner local note persistence
  await page.locator("#fan").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.locator("#fan-local-note").fill("Cruising the Keys highway past dusk.");
  await page.locator(".fan__save-btn").click();
  await page.waitForTimeout(300);
  const noteShown = await page.locator(".fan__note-body").innerText();
  log(`  Fan note saved: "${noteShown.replace(/\s+/g, " ")}"`);
  if (!noteShown.includes("Cruising the Keys")) issues.push("[fan] Local note save failed");
  await page.screenshot({ path: `${OUT}/qa-desktop-fan.png` });
  await page.locator(".fan__reset-btn").click();
  await page.waitForTimeout(250);

  // Footer
  await page.locator("#footer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/qa-desktop-footer.png` });

  await ctx.close();
}

/* ── 3. Mobile Menu & Mobile Vehicles View ──────────────────────────────── */
log("\n=== 3. MOBILE MENU & LAYOUT (390x844) ===");
{
  const { ctx, page } = await newPage(390, 844);
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2900);

  await page.locator(".nav__toggle").click();
  await page.waitForTimeout(550);
  const menuOpen = await page.locator(".nav-index.is-open").count();
  const menuLinks = await page.locator(".nav-index__link").count();
  log(`  Mobile menu open=${menuOpen} links=${menuLinks}`);
  if (!menuOpen || menuLinks < 9) issues.push(`[nav] Mobile menu issue open=${menuOpen} links=${menuLinks}`);
  await page.locator(".nav-index__link").nth(3).click(); // Vehicles
  await page.waitForTimeout(1800);
  const scrolledY = await page.evaluate(() => window.scrollY);
  log(`  Mobile menu nav scrollY=${scrolledY}`);
  if (scrolledY < 500) issues.push("[nav] Mobile menu did not scroll to Vehicles");
  await page.screenshot({ path: `${OUT}/qa-mobile-vehicles.png` });
  await ctx.close();
}

/* ── 4. Reduced Motion & No-WebGL Fallbacks ─────────────────────────────── */
log("\n=== 4. REDUCED MOTION & NO-WEBGL FALLBACK ===");
{
  const { ctx, page } = await newPage(1440, 900, "reduce");
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1800);
  const hidden = await page.evaluate(() => {
    const bad = [];
    for (const el of Array.from(document.querySelectorAll("main *, footer *"))) {
      if (el.children.length > 0) continue;
      const t = (el.textContent || "").trim();
      if (!t) continue;
      if (parseFloat(getComputedStyle(el).opacity) < 0.15) {
        bad.push(`${el.tagName}.${String(el.className).slice(0, 30)}`);
      }
    }
    return bad.slice(0, 10);
  });
  const marqueeAnim = await page.evaluate(() => {
    const el = document.querySelector(".marquee__track");
    return el ? getComputedStyle(el).animationName : "missing";
  });
  log(`  Reduced motion hiddenNodes=${hidden.length} marqueeAnim=${marqueeAnim}`);
  if (hidden.length) issues.push(`[a11y] Reduced motion hidden text: ${hidden.join(", ")}`);
  if (marqueeAnim !== "none") issues.push(`[a11y] Marquee animated under reduced-motion: ${marqueeAnim}`);
  await page.screenshot({ path: `${OUT}/qa-reduced.png` });
  await ctx.close();
}

{
  const { ctx, page } = await newPage(1440, 900);
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      if (typeof type === "string" && type.includes("webgl")) return null;
      return orig.call(this, type, ...rest);
    };
  });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2600);
  const fb = await page.evaluate(() => ({
    canvases: document.querySelectorAll("canvas").length,
    fallbacks: document.querySelectorAll("[data-webgl-fallback]").length,
  }));
  log(`  No-WebGL check: canvases=${fb.canvases} fallbacks=${fb.fallbacks}`);
  if (fb.canvases !== 0 || fb.fallbacks < 3) {
    issues.push(`[no-webgl] Expected 0 canvases & >=3 fallbacks, got ${JSON.stringify(fb)}`);
  }
  await page.screenshot({ path: `${OUT}/qa-no-webgl.png` });
  await ctx.close();
}

await browser.close();

log("\n=== SUMMARY ===");
if (issues.length === 0) {
  log("ALL CHECKS PASSED WITH ZERO ISSUES.");
} else {
  for (const i of [...new Set(issues)]) log("ISSUE: " + i);
}
log(`TOTAL UNIQUE ISSUES: ${new Set(issues).size}`);
writeFileSync("argon-qa-results.txt", report.join("\n"), "utf8");
if (issues.length > 0) process.exitCode = 1;
