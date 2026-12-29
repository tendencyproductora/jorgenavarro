import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { getCaptureTargets } from "./read-targets.mjs";

const ROOT = process.cwd();
const REPORT = path.join(ROOT, "reports/project-captures.json");
const CONCURRENCY = 2;

function parseArgs(argv) {
  const args = { slug: null, missingOnly: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--slug") args.slug = argv[i + 1];
    if (argv[i] === "--missing") args.missingOnly = true;
  }
  return args;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function autoScroll(page) {
  try {
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let total = 0;
        const distance = 500;
        const timer = setInterval(() => {
          window.scrollBy(0, distance);
          total += distance;
          if (total >= document.body.scrollHeight - window.innerHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 180);
      });
    });
  } catch {
    await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1200);
  }
}

async function captureOne(browser, target) {
  const dir = path.join(ROOT, "public", target.folder, target.slug);
  const coverPath = path.join(dir, "cover.webp");
  const fullPath = path.join(dir, "full.webp");
  const manualFlag = path.join(dir, ".manual");
  const result = {
    slug: target.slug,
    url: target.url,
    status: "pending",
    capturedAt: new Date().toISOString(),
    title: "",
    cover: `/${target.folder}/${target.slug}/cover.webp`,
    full: `/${target.folder}/${target.slug}/full.webp`,
    error: null,
    needsReview: false,
  };

  if (fs.existsSync(manualFlag)) {
    result.status = "skipped-manual";
    result.needsReview = false;
    return result;
  }

  ensureDir(dir);
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  try {
    const response = await page.goto(target.url, {
      waitUntil: "domcontentloaded",
      timeout: 35000,
    });
    result.title = await page.title();
    if (!response || response.status() >= 400) {
      throw new Error(`HTTP ${response ? response.status() : "sin respuesta"}`);
    }

    await page.waitForTimeout(1800);
    await autoScroll(page);
    try {
      await page.evaluate(() => window.scrollTo(0, 0));
    } catch {
      await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => {});
    }
    await page.waitForTimeout(600);

    const png = await page.screenshot({ fullPage: true, type: "png" });
    const image = sharp(png);
    const meta = await image.metadata();
    const width = Math.min(meta.width || 1440, 1440);

    await sharp(png)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(fullPath);

    await sharp(png)
      .extract({
        left: 0,
        top: 0,
        width: meta.width || 1440,
        height: Math.min(meta.height || 900, 900),
      })
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(coverPath);

    const fullStat = fs.statSync(fullPath);
    if (fullStat.size > 1_800_000) {
      await sharp(fullPath).webp({ quality: 62 }).toFile(`${fullPath}.tmp`);
      fs.renameSync(`${fullPath}.tmp`, fullPath);
    }

    result.status = "ok";
    if ((meta.height || 0) < 700) result.needsReview = true;
  } catch (error) {
    result.status = "error";
    result.error = error instanceof Error ? error.message : String(error);
    result.needsReview = true;
  } finally {
    await context.close();
  }

  return result;
}

async function runPool(items, worker) {
  const results = [];
  let index = 0;
  async function next() {
    const current = index;
    index += 1;
    if (current >= items.length) return;
    results[current] = await worker(items[current]);
    await next();
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, next));
  return results;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  let targets = getCaptureTargets();
  if (args.slug) targets = targets.filter((item) => item.slug === args.slug);
  if (args.missingOnly) {
    targets = targets.filter((item) => {
      const cover = path.join(ROOT, "public", item.folder, item.slug, "cover.webp");
      return !fs.existsSync(cover);
    });
  }

  ensureDir(path.join(ROOT, "reports"));
  const browser = await chromium.launch({ headless: true });
  const results = await runPool(targets, (target) => captureOne(browser, target));
  await browser.close();

  const previous = fs.existsSync(REPORT)
    ? JSON.parse(fs.readFileSync(REPORT, "utf8"))
    : [];
  const merged = [...previous.filter((item) => !results.some((row) => row.slug === item.slug)), ...results];
  fs.writeFileSync(REPORT, JSON.stringify(merged, null, 2));
  console.log(`Capturas procesadas: ${results.length}`);
  for (const item of results) {
    console.log(`${item.slug}: ${item.status}${item.error ? ` (${item.error})` : ""}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
