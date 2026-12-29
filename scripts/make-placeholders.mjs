import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { getCaptureTargets } from "./read-targets.mjs";

const ROOT = process.cwd();

async function placeholder(file, label) {
  const svg = `
    <svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="900" fill="#14150f"/>
      <rect x="0" y="0" width="1200" height="8" fill="#c9d400"/>
      <text x="60" y="430" fill="#f4f4ee" font-size="48" font-family="Arial">${label}</text>
      <text x="60" y="490" fill="#b1b1b1" font-size="24" font-family="Arial">Captura pendiente</text>
    </svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 70 }).toFile(file);
}

async function main() {
  for (const target of getCaptureTargets()) {
    const dir = path.join(ROOT, "public", target.folder, target.slug);
    fs.mkdirSync(dir, { recursive: true });
    const cover = path.join(dir, "cover.webp");
    const full = path.join(dir, "full.webp");
    if (!fs.existsSync(cover)) await placeholder(cover, target.slug);
    if (!fs.existsSync(full)) await placeholder(full, target.slug);
  }
  console.log("Placeholders listos");
}

main();
