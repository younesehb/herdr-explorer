// The tab bar shows a panel button only for ids in shared "workspace.panels".
const DEFAULT_PANELS = ["files", "changes"];

// Returns the list with id included (pure, idempotent). Null or invalid input starts from the defaults.
export function withPanel(panels, id) {
  const list = Array.isArray(panels) ? panels : DEFAULT_PANELS;
  return list.includes(id) ? list : [...list, id];
}

// Removes the ids of the renamed predecessor mods from the list, each unless its layout block is still present
// (then the old mod may still be in use). `legacy` is one id or a list. Pure; returns the same reference when nothing changes.
// This is one of the two places under mods/explorer/ that name the old ids (allowed in test/clone.test.js).
export function withoutLegacy(panels, root, legacy = ["fileshare", "file-pro"]) {
  if (!Array.isArray(panels)) return panels;
  const stale = [].concat(legacy).filter((id) => panels.includes(id) && !find(root, id));
  return stale.length ? panels.filter((id) => !stale.includes(id)) : panels;
}

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

// The panel block of mod `id` in panel-body: the block with that id, else one that shows the mod under another id
// (Herdr Explorer put in the Files slot: { "id": "files", "content": { "mod": "explorer" } }).
function panelBlock(body, id) {
  return find(body, id) ?? (body?.children ?? []).find((c) => c.content?.mod === id) ?? null;
}

// Is the panel block `id` on screen? panel-body is a stack (one panel at a time) or a column (each panel toggled).
export function panelShown(root, id) {
  const panel = find(root, "panel"), body = find(root, "panel-body");
  const block = panelBlock(body, id);
  if (!panel || !block || panel.hidden) return false;
  if (body.type === "stack") return body.active === block.id;
  return (body.children ?? []).some((c) => c.id === block.id && !c.hidden);
}

// The layout commands that put the panel block `id` on screen (a clicked file link, link.js); null when the layout
// has no such block in panel-body. Pure: the caller runs them.
export function revealCommands(root, id) {
  const panel = find(root, "panel"), body = find(root, "panel-body");
  const block = panelBlock(body, id);
  if (!panel || !block) return null;
  const show = [["layout.show", { id: "panel" }]];
  if (body.type === "stack") return [["layout.select", { stack: "panel-body", child: block.id }], ...show];
  return [...(body.children ?? []).filter((c) => c.id === block.id && c.hidden).map((c) => ["layout.show", { id: c.id }]), ...show];
}
