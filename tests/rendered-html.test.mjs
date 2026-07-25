import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the spring coffee experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>春咖咖 · 把合作变成一段可体验的提案<\/title>/i,
  );
  assert.match(html, /拖动门头，进入提案/);
  assert.match(html, /真实空间，是合作的第一份材料/);
  assert.match(html, /把这杯，/);
  assert.match(html, /拆开来看/);
  assert.match(html, /合作方案，/);
  assert.match(html, /不放在最后/);
  assert.match(html, /支创意团队/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
