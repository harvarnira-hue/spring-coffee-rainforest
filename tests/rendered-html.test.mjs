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
  assert.match(html, /<title>春咖咖 · 从一场雨，进入一杯咖啡<\/title>/i);
  assert.match(html, /推门入境/);
  assert.match(html, /三种雨林性格/);
  assert.match(html, /把这一杯，拆给你看/);
  assert.match(html, /72H/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
