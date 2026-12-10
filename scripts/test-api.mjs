/* BetterGov.PH Design System API Integration Test Suite */
import assert from "node:assert/strict";
import { createServer } from "../server/index.mjs";

const server = createServer();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  // 1. Health
  let r = await fetch(`${base}/api/v1/health`);
  assert.equal(r.status, 200);
  const health = await r.json();
  assert.equal(health.status, "ok");

  // 2. OpenAPI 3.1
  r = await fetch(`${base}/api/v1/openapi.json`);
  assert.equal(r.status, 200);
  const oapi = await r.json();
  assert.equal(oapi.openapi, "3.1.0");

  // 3. Guides list + tag filter + single slug + 404
  r = await fetch(`${base}/api/v1/guides`);
  assert.equal(r.status, 200);
  const allGuides = await r.json();
  assert.ok(allGuides.count >= 14, `Expected >= 14 guides, got ${allGuides.count}`);

  r = await fetch(`${base}/api/v1/guides?tag=figma`);
  const figmaGuides = await r.json();
  assert.ok(figmaGuides.count > 0 && figmaGuides.guides.every((g) => g.tags.includes("figma")));

  r = await fetch(`${base}/api/v1/guides/connect-figma-mcp`);
  assert.equal(r.status, 200);
  const mcpGuide = await r.json();
  assert.equal(mcpGuide.slug, "connect-figma-mcp");

  r = await fetch(`${base}/api/v1/guides/does-not-exist`);
  assert.equal(r.status, 404);

  // 4. Tokens
  r = await fetch(`${base}/api/v1/tokens`);
  assert.equal(r.status, 200);
  const tokens = await r.json();
  assert.ok(tokens && typeof tokens === "object");

  // 5. Roadmap GET + PUT roundtrip (restores original)
  r = await fetch(`${base}/api/v1/roadmap`);
  assert.equal(r.status, 200);
  const origRoadmap = await r.json();
  assert.equal(origRoadmap.items.length, 8);

  r = await fetch(`${base}/api/v1/roadmap`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: origRoadmap.items })
  });
  assert.equal(r.status, 200);

  // 6. Goals GET
  r = await fetch(`${base}/api/v1/goals`);
  assert.equal(r.status, 200);
  const goals = await r.json();
  assert.ok(goals.problem && Array.isArray(goals.outcomes));

  // 7. Skills JSON + raw Markdown export
  r = await fetch(`${base}/api/v1/skills`);
  assert.equal(r.status, 200);
  const skills = await r.json();
  assert.equal(skills.skills.length, 3);

  r = await fetch(`${base}/api/v1/skills/token-review?format=markdown`);
  assert.equal(r.status, 200);
  assert.ok((r.headers.get("content-type") || "").includes("text/markdown"));
  const md = await r.text();
  assert.ok(md.includes("name: bettergov-token-review"));

  // 8. MCP Context bundle
  r = await fetch(`${base}/api/v1/mcp/context`);
  assert.equal(r.status, 200);
  const ctx = await r.json();
  assert.ok(ctx.mcpConfig && ctx.skills.length === 3);

  // 9. Static Docs Root
  r = await fetch(`${base}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("BetterGov"));

  console.log("ALL 13 API INTEGRATION TESTS PASSED 100%");
} finally {
  server.close();
}
