import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "reports/cv-jorge-navarro-generated.pdf");
const URL = process.env.CV_URL || "http://localhost:3000/cv";

async function waitForServer(url, attempts = 40) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return true;
    } catch {
      // retry
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

async function main() {
  let child = null;
  const ready = await waitForServer(URL, 2);
  if (!ready) {
    child = spawn("npx", ["next", "dev", "--port", "3000"], {
      cwd: ROOT,
      stdio: "ignore",
      shell: true,
    });
    const up = await waitForServer(URL);
    if (!up) throw new Error("No se pudo iniciar el servidor para generar el CV.");
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: OUT,
    format: "A4",
    printBackground: true,
    margin: { top: "14mm", right: "14mm", bottom: "14mm", left: "14mm" },
  });
  await browser.close();
  if (child) child.kill();
  console.log(`PDF generado en ${OUT} (${fs.statSync(OUT).size} bytes)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
