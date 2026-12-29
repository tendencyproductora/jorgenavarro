import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const outDir = path.join(process.cwd(), "reports/screenshots");
fs.mkdirSync(outDir, { recursive: true });

const pages = ["/", "/habilidades", "/trabajos", "/contacto", "/cv", "/ruta-inexistente"];
const widths = [375, 390, 768, 1024, 1440, 1920];

const browser = await chromium.launch({ headless: true });

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: width < 800 ? 812 : 900 } });
  for (const route of pages) {
    await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(900);
    const name = `${route === "/" ? "home" : route.replace("/", "")}-${width}.png`;
    await page.screenshot({ path: path.join(outDir, name), fullPage: width >= 1024 });
  }
  await page.close();
}

await browser.close();
console.log("Capturas del sitio listas");
