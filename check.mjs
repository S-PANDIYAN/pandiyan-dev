import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
const url = "http://127.0.0.1:3198";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3198"],
  { stdio: "inherit" },
);
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(4000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (let i = 0; i < 40; i++) {
    if (await fetch(url).catch(() => false)) break;
    await p.waitForTimeout(100);
  }
  for (const [width, height] of [
    [1600, 1000],
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [900, 900],
    [768, 1024],
    [430, 932],
    [390, 844],
    [375, 812],
    [320, 568],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1850);
    await p.locator(".poster").screenshot({ path: `screens/${width}.png` });
    console.log(
      width,
      await p.evaluate(() => document.documentElement.scrollWidth),
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    const issues = await p.evaluate(() => {
      const box = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const intro = box(".intro");
      const seal = document.querySelector(".seal")?.getBoundingClientRect();
      const bottom = box(".poster").bottom;
      const issues = [];
      if (
        seal &&
        intro.right > seal.left &&
        intro.bottom > seal.top &&
        intro.top < seal.bottom
      )
        issues.push("stamp overlaps intro");
      if (box(".lower").bottom > bottom) issues.push("clipped tape");
      if (box(".shuffle").bottom > bottom) issues.push("clipped shuffle");
      return issues;
    });
    assert.deepEqual(issues, [], `Poster at ${width}: ${issues.join(", ")}`);
    if (width !== 1600 && width !== 390) continue;
    const loc = (s) => p.locator(s);
    const initial = await loc(".keyboard-open").textContent();
    await loc(".shuffle").click();
    await p.waitForTimeout(850);
    assert.notEqual(await loc(".keyboard-open").textContent(), initial);
    await loc(".snapshot").nth(1).click();
    await loc("dialog[open]").waitFor();
    await p.keyboard.press("Escape");
    const photo = loc(".snapshot").nth(1);
    await photo.scrollIntoViewIfNeeded();
    const b = await photo.boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await p.mouse.down();
    await p.mouse.move(b.x + b.width / 2 - 80, b.y + b.height / 2, {
      steps: 12,
    });
    await p.mouse.up();
    await p.waitForTimeout(900);
    assert.equal(await loc("dialog[open]").count(), 0);
    assert.match(await loc(".keyboard-open").textContent(), /SciQ/);
    await loc(".keyboard-open").focus();
    await p.keyboard.press("Enter");
    await loc("dialog[open]").waitFor();
    await p.keyboard.press("Escape");
    await p.emulateMedia({ reducedMotion: "reduce" });
    if (width === 390) await loc("nav button").click();
    await loc('a[href="#about"]').click();
    const turn = loc(".ch-leaf button");
    const book = loc(".ch-book");
    await book.scrollIntoViewIfNeeded();
    await book.locator("img").evaluate((img) => img.decode());
    await book.screenshot({ path: `screens/about-${width}.png` });
    if (width === 1600)
      await p.emulateMedia({ reducedMotion: "no-preference" });
    await turn.click();
    await p.waitForTimeout(800);
    assert.equal(await turn.getAttribute("aria-expanded"), "true");
    await book.getByRole("heading", { name: /off the clock/i }).waitFor();
    await book.screenshot({ path: `screens/interests-${width}.png` });
    await turn.press("Enter");
    await p.waitForTimeout(800);
    assert.equal(await turn.getAttribute("aria-expanded"), "false");
    await p.emulateMedia({ reducedMotion: "reduce" });
    const stickers = loc(".ch-board button");
    await stickers.nth(1).press("Enter");
    assert.match(await loc("#skill-note").textContent(), /FastAPI/);
    await loc(".ch-board").scrollIntoViewIfNeeded();
    const board = await loc(".ch-board").boundingBox();
    const sticker = stickers.first();
    const start = await sticker.boundingBox();
    await p.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
    await p.mouse.down();
    await p.mouse.move(width - 1, start.y + start.height / 2, { steps: 16 });
    await p.mouse.up();
    await p.waitForTimeout(300);
    const moved = await sticker.boundingBox();
    assert.ok(
      moved.x > start.x + 30 &&
        moved.x + moved.width <= board.x + board.width + 1,
    );
    await loc(".ch-controls button").click();
    assert.ok(Math.abs((await sticker.boundingBox()).x - start.x) < 1);
    await loc("#skills").screenshot({ path: `screens/skills-${width}.png` });
    const tabs = loc(".work-filters button");
    assert.equal(await tabs.count(), 7);
    const covers = await loc(".work-grid .work-print").evaluateAll((nodes) =>
      nodes.map(
        (node) =>
          node.querySelector("image")?.getAttribute("href") ??
          node.querySelector(":scope > span")?.style.backgroundImage,
      ),
    );
    assert.equal(
      new Set(covers).size,
      8,
      "Each project has its own locally stored illustration",
    );
    for (let n = 1; n < 7; n++) {
      await tabs.nth(n).click();
      await p.waitForFunction(
        () => document.querySelectorAll(".work-card").length === 3,
      );
      assert.equal(await loc(".work-card").count(), 3);
      await loc(".work-grid").evaluate((el) =>
        el.scrollIntoView({ block: "center" }),
      );
      assert.equal(
        await loc('.work-filters button[aria-pressed="true"]').getAttribute(
          "aria-label",
        ),
        await tabs.nth(n).getAttribute("aria-label"),
      );
    }
    await tabs.first().click();
    await p.waitForFunction(
      () => document.querySelectorAll(".work-card").length === 8,
    );
    await loc("#work").screenshot({ path: `screens/projects-${width}.png` });
    await loc(".work-card").first().click();
    await loc(".work-case-print img").evaluate((img) => img.decode());
    assert.ok(await loc(".work-case-print img").getAttribute("alt"));
    await loc(".work-case article").screenshot({
      path: `screens/project-case-${width}.png`,
    });
    await loc("dialog footer button[aria-label^='Next case']").click();
    await loc(".work-case h2").waitFor();
    await loc("dialog footer .case-prev").click();
    await p.keyboard.press("Escape");
    const news = loc('#experience');
    assert.equal(await news.locator('article').count(), 5);
    await news.screenshot({path:`screens/experience-${width}.png`});
    await news.getByRole('link', {name:'Read the project case studies'}).press('Enter');
    await p.waitForURL('**/#work');
    const pins = loc('.ch-notes button');
    assert.equal(await pins.count(), 4);
    await loc('#achievements').screenshot({path:`screens/achievements-${width}.png`});
    for (const pin of await pins.all()) {
      await pin.press('Enter');
      await loc('#achievements dialog[open]').waitFor();
      assert.equal(await loc('#ch-note-title').textContent(), await pin.locator('strong').textContent());
      await p.keyboard.press('Escape');
      await loc('#achievements dialog').waitFor({state:'detached'});
      assert.ok(await pin.evaluate(el => el === document.activeElement));
    }
    assert.equal(
      await loc("#contact form").evaluate((f) => f.checkValidity()),
      false,
    );
    const card = loc('#contact form');
    const prepare = card.getByRole('button', {name:'Prepare email draft'});
    await card.getByLabel('Your name').fill('  ');
    await card.getByLabel('Your email').fill('not-an-email');
    await card.getByLabel('Message').fill('   ');
    await prepare.click();
    assert.equal(await card.locator('input:invalid, textarea:invalid').count(), 3);
    assert.equal(await card.getByRole('link').count(), 0);
    await card.getByLabel('Your name').fill('Test Visitor');
    await card.getByLabel('Your email').fill('visitor@example.com');
    const message = 'வணக்கம்!\nAI & ML: 50% + more?';
    await card.getByLabel('Message').fill(message);
    await prepare.press('Enter');
    const email = new URL(await card.getByRole('link').getAttribute('href'));
    assert.equal(email.protocol, 'mailto:');
    assert.equal(email.pathname, await loc('.ch-address a').textContent());
    assert.equal(email.searchParams.get('subject'), 'Portfolio message from Test Visitor');
    assert.equal(email.searchParams.get('body'), `${message}\r\n\r\nTest Visitor\r\nvisitor@example.com`);
    await card.locator('summary').click();
    assert.ok((await card.locator('textarea[readonly]').inputValue()).includes(message));
    await card.getByLabel('Message', {exact:true}).fill('Revised message');
    assert.equal(await card.getByRole('link').count(), 0);
    await loc('#contact').screenshot({path:`screens/contact-${width}.png`});
    await p.emulateMedia({ reducedMotion: "no-preference" });
  }
  const touch = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  await touch.goto(`${url}/#skills`);
  await touch.waitForLoadState("networkidle");
  await touch.locator(".ch-board button").last().tap();
  assert.match(await touch.locator("#skill-note").textContent(), /Docker/);
  await touch.locator(".ch-controls button").tap();
  assert.match(await touch.locator("#skill-note").textContent(), /Python/);
  for (const pin of await touch.locator('.ch-notes button').all()) {
    await pin.tap();
    await touch.getByRole('dialog').getByRole('button', {name:'Close ×'}).tap();
    await touch.locator('#achievements dialog').waitFor({state:'detached'});
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.kill();
}
