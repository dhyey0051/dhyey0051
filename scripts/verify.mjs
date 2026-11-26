/**
 * Playwright verification harness.
 * Uses the system Chrome via playwright-core — no browser download needed.
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://127.0.0.1:5173";
const OUT = "shots";
mkdirSync(OUT, { recursive: true });

const CHROME =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small", width: 320, height: 640 },
];

const issues = [];
const log = (...a) => console.log(...a);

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
    if (m.type() === "error") issues.push(`[console] ${m.text()}`);
  });
  page.on("pageerror", (e) => issues.push(`[pageerror] ${e.message}`));
  page.on("requestfailed", (r) => {
    const url = r.url();
    if (url.startsWith("data:")) return;
    issues.push(`[404] ${url} — ${r.failure()?.errorText}`);
  });
  return { ctx, page };
}

async function settle(page, ms = 2600) {
  // Wait for the loader to finish, then let entrance transitions complete.
  await page.waitForTimeout(ms);
}

async function measure(page, label) {
  const data = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth - doc.clientWidth;
    // Any element wider than the viewport?
    const offenders = [];
    for (const el of Array.from(document.querySelectorAll("body *"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > doc.clientWidth + 1.5 || r.left < -1.5) {
        const style = getComputedStyle(el);
        if (style.position === "fixed" || style.visibility === "hidden") continue;
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className && String(el.className).slice(0, 60)) || "",
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    }
    return { overflowX, offenders: offenders.slice(0, 12), offendersTotal: offenders.length };
  });
  if (data.overflowX > 0) issues.push(`[overflow-x ${label}] ${data.overflowX}px`);
  if (data.offendersTotal > 0) {
    issues.push(
      `[off-viewport ${label}] ${data.offendersTotal} elements: ` +
        data.offenders.map((o) => `${o.tag}.${o.cls}(${o.left}..${o.right})`).join(", "),
    );
  }
  return data;
}

async function sectionHeights(page, label) {
  const rows = await page.evaluate(() => {
    const out = [];
    for (const sec of Array.from(document.querySelectorAll("main > section"))) {
      const r = sec.getBoundingClientRect();
      out.push({ id: sec.id, h: Math.round(r.height) });
    }
    return out;
  });
  log(`  ${label} sections: ${rows.map((r) => `${r.id}=${r.h}`).join(" ")}`);
  return rows;
}

/* ── Main sweep ─────────────────────────────────────────────────────────── */

for (const vp of VIEWPORTS) {
  log(`\n=== ${vp.name} ${vp.width}x${vp.height} ===`);
  const { ctx, page } = await newPage(vp.width, vp.height);

  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settle(page, vp.width < 500 ? 3200 : 3000);

  await page.screenshot({ path: `${OUT}/${vp.name}-hero.png` });
  await measure(page, vp.name);
  await sectionHeights(page, vp.name);

  // Full page in slices so each screenshot is readable.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = vp.height;
  const slices = Math.min(6, Math.ceil(total / vh));
  for (let i = 1; i < slices; i++) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), i * vh * 0.92);
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/${vp.name}-p${i}.png` });
  }

  await ctx.close();
}

/* ── Functional tests (desktop) ─────────────────────────────────────────── */

log("\n=== FUNCTIONAL ===");
{
  const { ctx, page } = await newPage(1440, 900);
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await settle(page, 3000);

  // Navigation
  const navLinks = await page.locator(".nav__link").count();
  log(`  nav desktop links: ${navLinks}`);

  // Hype meter
  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const before = await page.locator(".hype__value").innerText();
  await page.locator(".hype__cta").click();
  await page.waitForTimeout(900);
  const after = await page.locator(".hype__value").innerText();
  log(`  hype: ${before} -> ${after}`);
  if (before === after) issues.push("[hype] value did not change on click");

  const counterBefore = await page.locator(".hype__counter-value").first().innerText();
  log(`  hype counter: ${counterBefore}`);
  if (counterBefore.trim() === "0") issues.push("[hype] counter did not increment");

  // Clamp test: click 20 times, must stop at 100
  for (let i = 0; i < 20; i++) {
    await page.locator(".hype__cta").click({ force: true });
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(1200);
  const maxed = await page.locator(".hype__value").innerText();
  log(`  hype after 21 presses: ${maxed}`);
  if (parseInt(maxed, 10) !== 100) issues.push(`[hype] did not clamp at 100 (got ${maxed})`);

  const celebrate = await page.locator(".hype-celebrate").count();
  log(`  celebration visible: ${celebrate}`);
  if (celebrate > 0) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
  }

  // Persistence
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);
  await page.locator("#hype").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const persisted = await page.locator(".hype__value").innerText();
  log(`  hype persisted after reload: ${persisted}`);
  if (parseInt(persisted, 10) !== 100) issues.push(`[hype] did not persist (got ${persisted})`);

  // Reset
  await page.locator(".hype__reset").click();
  await page.waitForTimeout(800);
  const afterReset = await page.locator(".hype__value").innerText();
  log(`  hype after reset: ${afterReset}`);
  if (parseInt(afterReset, 10) !== 0) issues.push(`[hype] reset failed (got ${afterReset})`);

  // Quiz
  await page.locator("#quiz").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const q1 = await page.locator(".quiz__question").innerText();
  log(`  quiz q1: ${q1.slice(0, 60)}`);
  log(`  quiz options: ${await page.locator(".quiz__option").count()}`);

  // Answer all five correctly by reading content config ids from the DOM state.
  // We answer every question by picking the option marked correct after clicking.
  for (let i = 0; i < 5; i++) {
    // Pick the first option; then check feedback appeared.
    await page.locator(".quiz__option").first().click();
    await page.waitForTimeout(450);
    const fb = await page.locator(".quiz__feedback.is-open").count();
    if (fb === 0) issues.push(`[quiz] no feedback after answering q${i + 1}`);
    const disabled = await page.locator(".quiz__option").first().isDisabled();
    if (!disabled) issues.push(`[quiz] options not locked after answering q${i + 1}`);
    await page.locator(".quiz__next").click();
    await page.waitForTimeout(520);
  }
  const resultsVisible = await page.locator(".quiz__results").count();
  log(`  quiz results visible: ${resultsVisible}`);
  if (resultsVisible === 0) issues.push("[quiz] results screen did not appear after 5 answers");
  const rank = await page.locator(".quiz__rank").innerText().catch(() => "n/a");
  log(`  quiz rank: ${rank}`);
  await page.screenshot({ path: `${OUT}/quiz-results.png` });

  await page.locator(".quiz__results-actions button").click();
  await page.waitForTimeout(600);
  const backToQ1 = await page.locator(".quiz__question").innerText();
  log(`  play again returns to q1: ${backToQ1.slice(0, 40)}`);
  if (backToQ1 !== q1) issues.push("[quiz] play again did not reset to question 1");

  await ctx.close();
}

/* ── Mobile menu + reduced motion ───────────────────────────────────────── */

log("\n=== MOBILE MENU ===");
{
  const { ctx, page } = await newPage(390, 844);
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await settle(page, 3000);

  await page.locator(".nav__toggle").click();
  await page.waitForTimeout(700);
  const menuOpen = await page.locator(".nav-index.is-open").count();
  log(`  menu opened: ${menuOpen}`);
  if (!menuOpen) issues.push("[nav] mobile menu did not open");
  await page.screenshot({ path: `${OUT}/mobile-menu.png` });

  const linkCount = await page.locator(".nav-index__link").count();
  log(`  menu links: ${linkCount}`);

  await page.locator(".nav-index__link").nth(2).click();
  await page.waitForTimeout(1400);
  const menuClosed = await page.locator(".nav-index.is-open").count();
  log(`  menu closed after navigation: ${menuClosed === 0}`);
  if (menuClosed !== 0) issues.push("[nav] menu did not close after nav click");

  const scrolled = await page.evaluate(() => window.scrollY);
  log(`  scrolled to: ${scrolled}`);
  if (scrolled < 100) issues.push("[nav] menu link did not scroll the page");

  await ctx.close();
}

log("\n=== REDUCED MOTION ===");
{
  const { ctx, page } = await newPage(1440, 900, "reduce");
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);

  const hidden = await page.evaluate(() => {
    const bad = [];
    for (const el of Array.from(document.querySelectorAll("main *, footer *"))) {
      if (el.children.length > 0) continue;
      const text = (el.textContent || "").trim();
      if (!text) continue;
      const st = getComputedStyle(el);
      const opacity = parseFloat(st.opacity);
      if (opacity < 0.15) {
        bad.push(`${el.tagName}.${String(el.className).slice(0, 40)} op=${opacity}`);
      }
    }
    return bad.slice(0, 10);
  });
  log(`  near-invisible text nodes under reduced motion: ${hidden.length}`);
  if (hidden.length) issues.push(`[a11y] reduced-motion hidden text: ${hidden.join(" | ")}`);
  await page.screenshot({ path: `${OUT}/reduced.png` });
  await ctx.close();
}

/* ── Report ─────────────────────────────────────────────────────────────── */

await browser.close();

log("\n=== ISSUES ===");
if (issues.length === 0) {
  log("  none");
} else {
  for (const i of [...new Set(issues)]) log("  • " + i);
}
log(`\nTOTAL: ${new Set(issues).size}`);
