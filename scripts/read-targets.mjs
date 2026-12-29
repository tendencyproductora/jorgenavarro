import fs from "node:fs";
import path from "node:path";

function extractObjects(source) {
  const matches = [...source.matchAll(/slug:\s*"([^"]+)"[\s\S]*?url:\s*"([^"]+)"/g)];
  return matches.map((match) => ({ slug: match[1], url: match[2] }));
}

export function getCaptureTargets() {
  const root = process.cwd();
  const projects = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
  const products = fs.readFileSync(path.join(root, "src/data/products.ts"), "utf8");
  const client = extractObjects(projects).map((item) => ({
    ...item,
    folder: "projects",
  }));
  const personal = [...products.matchAll(/id:\s*"([^"]+)"[\s\S]*?url:\s*"([^"]+)"/g)].map(
    (match) => ({
      slug: match[1],
      url: match[2],
      folder: "products",
    }),
  );
  return [...client, ...personal];
}
