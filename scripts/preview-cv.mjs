import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.goto("http://localhost:3000/cv", { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });
await page.screenshot({ path: "reports/cv-print.png", fullPage: true });
const links = await page.$$eval("a", (anchors) => anchors.map((anchor) => anchor.href));
console.log(links.filter((href) => href.includes("jorgenavarro") || href.includes("localhost")).join("\n"));
await browser.close();
