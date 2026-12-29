import { chromium } from "playwright";

const shots = [
  { path: "/", name: "home", width: 1440, height: 900 },
  { path: "/", name: "home", width: 1280, height: 800 },
  { path: "/", name: "home", width: 1024, height: 768 },
  { path: "/", name: "home", width: 768, height: 1024 },
  { path: "/", name: "home", width: 390, height: 844 },
  { path: "/", name: "home", width: 375, height: 812 },
  { path: "/habilidades", name: "habilidades", width: 1440, height: 900 },
  { path: "/habilidades", name: "habilidades", width: 390, height: 844 },
  { path: "/trabajos", name: "trabajos", width: 1440, height: 900 },
  { path: "/trabajos", name: "trabajos", width: 390, height: 844 },
  { path: "/contacto", name: "contacto", width: 1440, height: 900 },
  { path: "/contacto", name: "contacto", width: 390, height: 844 },
  { path: "/cv", name: "cv", width: 1440, height: 900 },
  { path: "/cv", name: "cv", width: 390, height: 844 },
];

const browser = await chromium.launch({ headless: true });

for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
  await page.goto(`http://localhost:3000${shot.path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  const overflow = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    h1: document.querySelector("h1")?.innerText,
  }));
  console.log(shot.name, shot.width, JSON.stringify(overflow));
  await page.screenshot({
    path: `reports/qa/${shot.name}-${shot.width}-final.png`,
    fullPage: false,
  });
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1600);
await page.evaluate(() => window.scrollTo(0, 980));
await page.waitForTimeout(800);
await page.screenshot({ path: "reports/qa/home-about-final.png" });
await page.evaluate(() => window.scrollTo(0, 4200));
await page.waitForTimeout(800);
await page.screenshot({ path: "reports/qa/home-works-final.png" });
await browser.close();
