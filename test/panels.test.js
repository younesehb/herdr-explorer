import { test } from "node:test";
import assert from "node:assert/strict";
import { withPanel } from "../mods/explorer/lib/panels.js";

test("null starts from the default panels", () => {
  assert.deepEqual(withPanel(null, "explorer"), ["files", "changes", "explorer"]);
  assert.deepEqual(withPanel(undefined, "explorer"), ["files", "changes", "explorer"]);
});
test("an existing list gets the id appended", () => {
  assert.deepEqual(withPanel(["files"], "explorer"), ["files", "explorer"]);
});
test("idempotent: a listed id returns the same list", () => {
  const list = ["files", "explorer"];
  assert.equal(withPanel(list, "explorer"), list);
  assert.deepEqual(withPanel(withPanel(null, "explorer"), "explorer"), ["files", "changes", "explorer"]);
});
test("does not mutate the input", () => {
  const list = ["files"];
  withPanel(list, "explorer");
  assert.deepEqual(list, ["files"]);
});
test("a non-array value falls back to the defaults", () => {
  assert.deepEqual(withPanel("files", "explorer"), ["files", "changes", "explorer"]);
});

import { panelShown } from "../mods/explorer/lib/panels.js";

const column = (children, panelHidden = false) => ({ id: "root", children: [{ id: "panel", hidden: panelHidden, children: [{ id: "panel-body", type: "column", children }] }] });
const stack = (active, children, panelHidden = false) => ({ id: "root", children: [{ id: "panel", hidden: panelHidden, children: [{ id: "panel-body", type: "stack", active, children }] }] });

test("panelShown: column shows a visible child, not a hidden one", () => {
  assert.equal(panelShown(column([{ id: "files" }, { id: "explorer" }]), "explorer"), true);
  assert.equal(panelShown(column([{ id: "explorer", hidden: true }]), "explorer"), false);
  assert.equal(panelShown(column([{ id: "files" }]), "explorer"), false);
});
test("panelShown: stack shows only the active child", () => {
  const kids = [{ id: "files" }, { id: "explorer" }];
  assert.equal(panelShown(stack("explorer", kids), "explorer"), true);
  assert.equal(panelShown(stack("files", kids), "explorer"), false);
  assert.equal(panelShown(stack("explorer", [{ id: "files" }]), "explorer"), false);
});
test("panelShown: hidden panel shows nothing", () => {
  assert.equal(panelShown(column([{ id: "explorer" }], true), "explorer"), false);
  assert.equal(panelShown(stack("explorer", [{ id: "explorer" }], true), "explorer"), false);
});
test("panelShown: missing panel, panel-body or layout", () => {
  assert.equal(panelShown({ id: "root", children: [{ id: "panel" }] }, "explorer"), false);
  assert.equal(panelShown({ id: "root", children: [] }, "explorer"), false);
  assert.equal(panelShown(null, "explorer"), false);
});

import { withoutLegacy } from "../mods/explorer/lib/panels.js";

const legacyRoot = { id: "root", children: [{ id: "panel", children: [{ id: "panel-body", type: "column", children: [{ id: "fileshare" }] }] }] };
const cleanRoot = column([{ id: "explorer" }]);

test("withoutLegacy: listed legacy id without a layout block is removed", () => {
  assert.deepEqual(withoutLegacy(["files", "fileshare", "explorer"], cleanRoot), ["files", "explorer"]);
});
test("withoutLegacy: file-pro entry without a layout block is removed, with its block it stays", () => {
  assert.deepEqual(withoutLegacy(["files", "file-pro", "explorer"], cleanRoot), ["files", "explorer"]);
  const list = ["files", "file-pro"];
  assert.equal(withoutLegacy(list, column([{ id: "file-pro" }])), list);
});
test("withoutLegacy: a legacy block in the layout keeps the entry (same reference)", () => {
  const list = ["files", "fileshare", "explorer"];
  assert.equal(withoutLegacy(list, legacyRoot), list);
});
test("withoutLegacy: absent legacy id returns the same reference", () => {
  const list = ["files", "explorer"];
  assert.equal(withoutLegacy(list, cleanRoot), list);
});
test("withoutLegacy: does not mutate the input and accepts a custom id", () => {
  const list = ["files", "old"];
  assert.deepEqual(withoutLegacy(list, cleanRoot, "old"), ["files"]);
  assert.deepEqual(list, ["files", "old"]);
});
test("withoutLegacy: a non-array value is returned unchanged", () => {
  assert.equal(withoutLegacy(null, cleanRoot), null);
});

import { revealCommands } from "../mods/explorer/lib/panels.js";

// Herdr Explorer put in the Files slot: the block keeps the id "files" and shows the explorer mod.
const slot = (extra = {}) => ({ id: "files", content: { mod: "explorer" }, ...extra });
test("a explorer block under another id counts as the panel", () => {
  assert.equal(panelShown(stack("files", [slot(), { id: "changes" }]), "explorer"), true);
  assert.equal(panelShown(stack("changes", [slot(), { id: "changes" }]), "explorer"), false);
  assert.equal(panelShown(column([slot()]), "explorer"), true);
  assert.deepEqual(revealCommands(stack("changes", [slot(), { id: "changes" }]), "explorer"),
    [["layout.select", { stack: "panel-body", child: "files" }], ["layout.show", { id: "panel" }]]);
  assert.deepEqual(revealCommands(column([slot({ hidden: true })]), "explorer"),
    [["layout.show", { id: "files" }], ["layout.show", { id: "panel" }]]);
  assert.equal(revealCommands(stack("files", [{ id: "files", content: { mod: "files" } }]), "explorer"), null);
});
