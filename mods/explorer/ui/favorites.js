// Favorites popup (the star in a location line): the favorites of the tree's machine, newest first. A click on a row shows
// it in the tree, × removes it. Entries come from lib/favorites.js; main.js passes the handlers.
import { div, svg } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { BASE } from "../lib/icons.js";
import { headerPath } from "../lib/navigate.js";

const ROW = 28, PADDING = 8, EMPTY = 64, MAX_ROWS = 12;

export const favoritesHeight = (n) => (n ? Math.min(n, MAX_ROWS) * ROW : EMPTY) + PADDING + 4;

// list: [{ machine, path, dir }]; handlers: { go(f), remove(f, cx) }; home: this computer's home folder (paths show as ~/…),
// null on a machine.
export function favoritesView(t, list, handlers, home) {
  const root = v_flex().id("explorer-favorites").size_full().p(4).bg(t.background).text_color(t.foreground).text_size(13).overflow_y_scroll();
  if (!list.length) {
    return root.child(div().p(8).text_size(12).text_color(t.muted)
      .child("No favorites yet. Right-click a file or folder, or the free area for this folder, then Add to Favorites."));
  }
  return root.children(list.map((f, i) => {
    const shown = home ? headerPath(f.path, home) : f.path;
    return h_flex().id(`explorer-favorite-${i}`).h(ROW).flex_none().px(8).gap(8).items_center().rounded(6).cursor_pointer()
      .hover((s) => s.bg(t.hover)).tooltip(shown).on_click(() => handlers.go(f))
      .child(svg(`${BASE}/${f.dir ? "folder" : "file"}.svg`).size(14).flex_none().text_color(t.muted))
      .child(div().flex_1().min_w(0).truncate().child(shown))
      .child(div().id(`explorer-favorite-${i}-remove`).w(18).h(18).flex_none().flex().items_center().justify_center().rounded(4)
        .text_color(t.dim).hover((s) => s.bg(t.hover).text_color(t.foreground)).tooltip("Remove from Favorites")
        .on_click((_e, cx) => { cx.stop_propagation(); handlers.remove(f, cx); }).child("×"));
  }));
}
