// Favorites: files and folders kept for quick access, in shared("explorer.favorites") = [{ machine, path, dir }], newest
// first (Herdr keeps shared values across restarts). Pure, no Herdr imports.
import { baseName, parentOf } from "./names.js";

const list = (l) => (Array.isArray(l) ? l.filter((f) => typeof f?.path === "string") : []);
const same = (f, machine, path) => (f.machine ?? null) === (machine ?? null) && f.path === path;

export const isFavorite = (l, machine, path) => list(l).some((f) => same(f, machine, path));

// Adds the path, or removes it when it is a favorite already.
export function toggleFavorite(l, machine, path, dir) {
  const all = list(l);
  return isFavorite(all, machine, path) ? all.filter((f) => !same(f, machine, path)) : [{ machine: machine ?? null, path, dir: dir === true }, ...all];
}

// The favorites of one machine (null: this computer), as the Favorites popup lists them.
export const favoritesOn = (l, machine) => list(l).filter((f) => (f.machine ?? null) === (machine ?? null));

// The shared("explorer.goto") request that shows a favorite in a tree: a folder becomes the root, a file opens in its folder.
export function favoriteGoto(f, id, tree) {
  return { id, machine: f.machine ?? null, path: f.dir ? f.path : parentOf(f.path), file: f.dir ? null : baseName(f.path), tree, jump: true };
}
