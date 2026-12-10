/* BetterGov.PH Static API Generator for GitHub Pages
 * Mirrors api/data/* + tokens/tokens.json into docs/api/v1/*.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "api", "data");
const OUT_DIR = path.join(ROOT, "docs", "api", "v1");

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const file of ["guides.json", "skills.json", "roadmap.json", "goals.json", "mcp-context.json", "openapi.json"]) {
  fs.copyFileSync(path.join(DATA_DIR, file), path.join(OUT_DIR, file));
}

const tokensSrc = path.join(ROOT, "tokens", "tokens.json");
if (fs.existsSync(tokensSrc)) {
  fs.copyFileSync(tokensSrc, path.join(OUT_DIR, "tokens.json"));
}

fs.writeFileSync(
  path.join(OUT_DIR, "health.json"),
  JSON.stringify({ status: "ok", mode: "static-edge", version: "1.1.0", service: "bettergov-design-system-api" }, null, 2) + "\n"
);

console.log(`Generated static API endpoints in ${OUT_DIR}`);
