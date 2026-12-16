// Run with: node --test
import assert from "node:assert/strict";
import { test } from "node:test";

test("the saved settings apply after a reload", async () => {
  const hooks = {};
  const saved = { enabled: false, labelPosition: "below", fontSize: 20 };
  globalThis.window = globalThis;
  globalThis.Hooks = {
    once: (name, fn) => (hooks[name] = fn),
    on: (name, fn) => (hooks[name] = fn),
  };
  globalThis.game = {
    settings: { register() {}, get: (_module, key) => saved[key] },
  };

  await import("../scripts/token-distance-display.js");
  hooks.ready();

  const module = globalThis.tokenDistanceDisplay;
  assert.equal(module.isEnabled, false);
  assert.equal(module.labelPosition, "below");
  assert.equal(module.fontSize, 20);
});
