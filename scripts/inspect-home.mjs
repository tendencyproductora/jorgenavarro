import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const info = await page.evaluate(() => {
  const h1 = document.querySelector("h1");
  const sheets = [...document.styleSheets].map((sheet) => {
    try {
      return { href: sheet.href, rules: sheet.cssRules.length };
    } catch {
      return { href: sheet.href, rules: "blocked" };
    }
  });
  return {
    title: document.title,
    h1: h1?.innerText,
    h1Size: h1 ? getComputedStyle(h1).fontSize : null,
    h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
    bodyBg: getComputedStyle(document.body).backgroundColor,
    cssLinks: [...document.querySelectorAll('link[rel="stylesheet"]')].map((el) => el.href),
    sheets,
  };
});

console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "reports/home-now-1440.png", fullPage: false });
await page.screenshot({ path: "reports/home-now-full.png", fullPage: true });
await browser.close();
