// Herdr's terminal link handler (link_handlers in mod.json): a Ctrl/Cmd-click on an image, PDF, Markdown or HTML file
// shows it in Herdr Explorer instead of the system app, also from a terminal on another machine. An image opens in a
// window at the pointer, over the terminal (the fullscreen file view, view "file"); the other files open in the panel,
// where the panel copy that shows the clicked terminal's machine picks the click up (pollLink in main.js).
import { exec, layout, openOverlay, run, setShared } from "herdr";
import { linkTarget, wantsHome } from "./lib/linkclick.js";
import { baseName, parentOf } from "./lib/names.js";
import { revealCommands } from "./lib/panels.js";

const IMAGE = /\.(png|jpe?g|gif|webp|ico|svg)$/i;

export async function handleLink({ link, source }) {
  const home = wantsHome(link)
    ? await exec("sh", ["-c", 'printf %s "$HOME"'], { on: source?.machine ?? null }).then((r) => (r.code === 0 ? r.stdout : null), () => null)
    : null;
  const target = linkTarget(link, source, home);
  if (!target) return "pass";
  if (IMAGE.test(target.path)) {
    // A window: dragged by its header and dropped anywhere; the key keeps one image window, which opens where it was
    // last dropped (the first time at the pointer) and shows the next clicked image in its place.
    openOverlay({ mod: "explorer", kind: "window", key: "explorer-image", at: "pointer", width: 560, height: 440,
      props: { view: "file", machine: target.machine, root: parentOf(target.path), path: baseName(target.path), mode: "preview", link: true } });
    return "handled";
  }
  const reveal = revealCommands(layout(), "explorer");
  if (!reveal) return "pass"; // no Herdr Explorer panel in this layout: the usual opener
  setShared("explorer.link", { id: (Math.random().toString(36).slice(2) + "00000000").slice(0, 8), at: Date.now(), ...target });
  for (const [command, args] of reveal) run(command, args);
  return "handled";
}
