import { test } from "node:test";
import assert from "node:assert/strict";
import { windowFor, STEP } from "../mods/explorer/lib/linkwindow.js";

test("windowFor fits the image, never above its size, within the limits", () => {
  assert.deepEqual(windowFor(600, 400), { width: 632, height: 474 }, "a small image at its own size");
  assert.deepEqual(windowFor(4000, 2000), { width: 1100, height: 608 }, "a big one scaled down to the room");
  assert.deepEqual(windowFor(100, 50), { width: 320, height: 220 }, "at least the minimum");
  assert.deepEqual(windowFor(600, 400, STEP), { width: 782, height: 574 }, "+ grows by a step");
  assert.equal(windowFor(0, 10), null);
});
