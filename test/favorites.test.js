import { test } from "node:test";
import assert from "node:assert/strict";
import { isFavorite, toggleFavorite, favoritesOn, favoriteGoto } from "../mods/explorer/lib/favorites.js";

test("toggleFavorite adds newest first and removes again, per machine", () => {
  let l = toggleFavorite(undefined, null, "/Users/u/a", true);
  l = toggleFavorite(l, "studio", "/Users/u/a", false);
  assert.deepEqual(l, [{ machine: "studio", path: "/Users/u/a", dir: false }, { machine: null, path: "/Users/u/a", dir: true }]);
  assert.equal(isFavorite(l, "studio", "/Users/u/a"), true);
  assert.equal(isFavorite(l, "mini", "/Users/u/a"), false);
  assert.deepEqual(favoritesOn(l, null), [{ machine: null, path: "/Users/u/a", dir: true }]);
  assert.deepEqual(toggleFavorite(l, "studio", "/Users/u/a"), [{ machine: null, path: "/Users/u/a", dir: true }]);
  assert.deepEqual(favoritesOn([null, { machine: "x" }, "bad"], "x"), [], "broken entries are skipped");
});

test("favoriteGoto: a folder becomes the root, a file opens in its folder", () => {
  assert.deepEqual(favoriteGoto({ machine: "studio", path: "/srv/app", dir: true }, "i", "follow"), { id: "i", machine: "studio", path: "/srv/app", file: null, tree: "follow", jump: true });
  assert.deepEqual(favoriteGoto({ machine: null, path: "/srv/app/a.md", dir: false }, "i", "pinned"), { id: "i", machine: null, path: "/srv/app", file: "a.md", tree: "pinned", jump: true });
});
