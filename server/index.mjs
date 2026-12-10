/* BetterGov.PH Design System Production REST API Server
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "api", "data");
const DOCS_DIR = path.join(ROOT, "docs");
const TOKENS_JSON = path.join(ROOT, "tokens", "tokens.json");
const MAX_BODY_BYTES = 64 * 1024;
const STARTED_AT = Date.now();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8"
};

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function writeJsonAtomic(filePath, data) {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n", "utf-8");
  fs.renameSync(tmp, filePath);
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cache-Control": status === 200 ? "public, max-age=60" : "no-store"
  });
  res.end(body);
}

function sendText(res, status, contentType, text) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Access-Control-Allow-Origin": "*",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(text);
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf-8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function requireWriteAuth(req) {
  const expectedKey = process.env.BETTERGOV_API_KEY;
  if (!expectedKey) return true;
  const auth = req.headers.authorization || "";
  return auth === `Bearer ${expectedKey}`;
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization"
      });
      res.end();
      return;
    }

    // 1. Health & OpenAPI
    if (req.method === "GET" && pathname === "/api/v1/health") {
      return sendJson(res, 200, {
        status: "ok",
        service: "bettergov-design-system-api",
        version: "1.1.0",
        uptimeSeconds: Math.floor((Date.now() - STARTED_AT) / 1000),
        timestamp: new Date().toISOString()
      });
    }

    if (req.method === "GET" && (pathname === "/api/v1/openapi.json" || pathname === "/api/v1/openapi")) {
      return sendJson(res, 200, readJson(path.join(DATA_DIR, "openapi.json")));
    }

    // 2. Guides Library API
    if (req.method === "GET" && (pathname === "/api/v1/guides" || pathname === "/api/v1/guides.json")) {
      const data = readJson(path.join(DATA_DIR, "guides.json"));
      const tag = (url.searchParams.get("tag") || "").toLowerCase().trim();
      const q = (url.searchParams.get("q") || "").toLowerCase().trim();
      let guides = data.guides;
      if (tag && tag !== "all") {
        guides = guides.filter((g) => g.tags.includes(tag));
      }
      if (q) {
        guides = guides.filter(
          (g) => g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
        );
      }
      return sendJson(res, 200, { version: data.version, count: guides.length, guides });
    }

    if (req.method === "GET" && pathname.startsWith("/api/v1/guides/")) {
      const slug = decodeURIComponent(pathname.slice("/api/v1/guides/".length));
      const data = readJson(path.join(DATA_DIR, "guides.json"));
      const found = data.guides.find((g) => g.slug === slug);
      if (!found) return sendJson(res, 404, { error: "Guide not found", slug });
      return sendJson(res, 200, found);
    }

    // 3. Design Tokens API
    if (req.method === "GET" && (pathname === "/api/v1/tokens" || pathname === "/api/v1/tokens.json")) {
      const tokens = fs.existsSync(TOKENS_JSON) ? readJson(TOKENS_JSON) : { error: "tokens.json missing" };
      return sendJson(res, 200, tokens);
    }

    // 4. AI-Ready Roadmap API (GET & PUT)
    if (pathname === "/api/v1/roadmap" || pathname === "/api/v1/roadmap.json") {
      const rmPath = path.join(DATA_DIR, "roadmap.json");
      if (req.method === "GET") {
        return sendJson(res, 200, readJson(rmPath));
      }
      if (req.method === "PUT") {
        if (!requireWriteAuth(req)) return sendJson(res, 401, { error: "Unauthorized" });
        try {
          const body = await readRequestBody(req);
          if (!Array.isArray(body.items)) return sendJson(res, 400, { error: "items array is required" });
          const allowed = new Set(["verified", "progress", "gap"]);
          const sanitized = body.items.map((it, idx) => ({
            id: String(it.id || `item-${idx}`),
            order: Number(it.order || idx + 1),
            title: String(it.title || ""),
            detail: String(it.detail || ""),
            status: allowed.has(it.status) ? it.status : "progress"
          }));
          const updated = { version: "1.1.0", updatedAt: new Date().toISOString(), items: sanitized };
          writeJsonAtomic(rmPath, updated);
          return sendJson(res, 200, updated);
        } catch (err) {
          return sendJson(res, err.message === "PAYLOAD_TOO_LARGE" ? 413 : 400, { error: err.message });
        }
      }
    }

    // 5. Design System Goals API (GET & PUT)
    if (pathname === "/api/v1/goals" || pathname === "/api/v1/goals.json") {
      const gPath = path.join(DATA_DIR, "goals.json");
      if (req.method === "GET") {
        return sendJson(res, 200, readJson(gPath));
      }
      if (req.method === "PUT") {
        if (!requireWriteAuth(req)) return sendJson(res, 401, { error: "Unauthorized" });
        try {
          const body = await readRequestBody(req);
          const current = readJson(gPath);
          const updated = {
            ...current,
            problem: typeof body.problem === "string" ? body.problem : current.problem,
            evidenceStatus: ["verified", "hypothesis"].includes(body.evidenceStatus) ? body.evidenceStatus : current.evidenceStatus,
            updatedAt: new Date().toISOString()
          };
          writeJsonAtomic(gPath, updated);
          return sendJson(res, 200, updated);
        } catch (err) {
          return sendJson(res, err.message === "PAYLOAD_TOO_LARGE" ? 413 : 400, { error: err.message });
        }
      }
    }

    // 6. Reusable AI Skills API
    if (req.method === "GET" && (pathname === "/api/v1/skills" || pathname === "/api/v1/skills.json")) {
      return sendJson(res, 200, readJson(path.join(DATA_DIR, "skills.json")));
    }

    if (req.method === "GET" && pathname.startsWith("/api/v1/skills/")) {
      const id = decodeURIComponent(pathname.slice("/api/v1/skills/".length));
      const data = readJson(path.join(DATA_DIR, "skills.json"));
      const found = data.skills.find((s) => s.id === id);
      if (!found) return sendJson(res, 404, { error: "Skill not found", id });
      if (url.searchParams.get("format") === "markdown") {
        return sendText(res, 200, "text/markdown; charset=utf-8", found.markdown);
      }
      return sendJson(res, 200, found);
    }

    // 7. Unified MCP & AI Context Bundle API
    if (req.method === "GET" && (pathname === "/api/v1/mcp/context" || pathname === "/api/v1/mcp-context.json")) {
      const ctx = readJson(path.join(DATA_DIR, "mcp-context.json"));
      const skills = readJson(path.join(DATA_DIR, "skills.json")).skills.map(({ id, name, title, filename }) => ({ id, name, title, filename }));
      return sendJson(res, 200, { ...ctx, skills });
    }

    if (pathname.startsWith("/api/")) {
      return sendJson(res, 404, { error: "Endpoint not found", path: pathname });
    }

    // 8. Static Docs & Citizen Portal Hosting (Same-Origin Production Serving)
    const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    let filePath = path.resolve(DOCS_DIR, relPath);
    if (!filePath.startsWith(DOCS_DIR)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8787);
  const host = process.env.HOST || "0.0.0.0";
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`BetterGov.PH Design System & API listening on http://${host}:${port}`);
  });
  process.on("SIGTERM", () => server.close(() => process.exit(0)));
  process.on("SIGINT", () => server.close(() => process.exit(0)));
}
