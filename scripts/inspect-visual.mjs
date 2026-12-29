import { chromium } from "playwright";
import fs from "node:fs";

const routes = ["/", "/habilidades", "/trabajos", "/contacto", "/cv"];
const viewports = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
  { name: "375", width: 375, height: 812 },
];

fs.mkdirSync("reports/qa", { recursive: true });

const browser = await chromium.launch({ headless: true });

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });
  for (const route of routes) {
    const slug = route === "/" ? "home" : route.slice(1);
    await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    await page.screenshot({
      path: `reports/qa/${slug}-${viewport.name}.png`,
      fullPage: false,
    });
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2000);

const info = await page.evaluate(() => {
  const photo = document.querySelector(".hero-photo");
  const img = document.querySelector(".hero-photo img");
  const h1 = document.querySelector("h1");
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return {
      x: Math.round(r.x),
      y: Math.round(r.y),
      w: Math.round(r.width),
      h: Math.round(r.height),
      opacity: s.opacity,
      fontSize: s.fontSize,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  };
  return {
    h1: h1?.innerText,
    h1Box: box(h1),
    photo: box(photo),
    img: box(img),
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    scrollWidth: document.documentElement.scrollWidth,
  };
});

console.log(JSON.stringify(info, null, 2));

const sections = [0, 900, 1800, 2700, 3600, 4500];
for (const [index, y] of sections.entries()) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `reports/qa/home-scroll-${index}.png`, fullPage: false });
}

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await mobile.waitForTimeout(1800);
const mobileOverflow = await mobile.evaluate(() => ({
  overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
  scrollWidth: document.documentElement.scrollWidth,
  h1: document.querySelector("h1")?.innerText,
  h1Size: getComputedStyle(document.querySelector("h1")).fontSize,
}));
console.log("mobile", JSON.stringify(mobileOverflow, null, 2));
await mobile.evaluate(() => window.scrollTo(0, 520));
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: "reports/qa/home-390-photo.png", fullPage: false });

await browser.close();
