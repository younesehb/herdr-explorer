<p align="center"><img src="docs/logo.svg" alt="Herdr Explorer" width="88"></p>

<h1 align="center">Herdr Explorer</h1>

<p align="center">A file explorer for the <a href="https://herdr.dev">Herdr app</a>, on your Mac and on every machine you reach over SSH.</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2ea44f"></a>
  <img alt="Herdr mod" src="https://img.shields.io/badge/Herdr-mod-5aa9f5">
  <a href="https://buymeacoffee.com/younesehb"><img alt="Buy me a coffee" src="https://img.shields.io/badge/Buy%20me%20a%20coffee-ffdd00?logo=buymeacoffee&logoColor=black"></a>
</p>

![Herdr Explorer: Cmd+click an image path in the terminal and it pops up right there](preview.png)

## Features

- **Cmd+click to preview:** click an image path in any terminal, even a remote one, and it pops up right there. PDF, Markdown and HTML open in the panel.
- **Follows your terminal:** `cd` and the tree follows, locally and over SSH.
- **Favorites:** star the folders and files you keep coming back to.
- **Go to Path:** type, paste or fuzzy-search any path.
- **Previews:** Markdown with Mermaid, PDF, code, HTML and images.
- **Edit:** quick fixes in the panel, or open in VS Code, Cursor, Zed or vi.
- **Transfers:** upload, download, copy and move between your Mac and your machines.

![Fuzzy search in Go to Path: "src ts" lists the TypeScript files below src](screenshots/fuzzy.png)

## Install

Ask your agent in Herdr:

```text
Read ~/.config/herdr-app/AGENTS.md, then add this mod: https://github.com/younesehb/herdr-explorer/tree/main
```

Needs the Herdr app on macOS (0.1.17+ for Cmd+click). SSH machines can run Linux or macOS. Manual install and everything else: [the guide](docs/GUIDE.md).

## Thanks

Herdr Explorer started from [Filer Pro](https://github.com/Srv-02/herdr-filerpro) by Srv-02. Thank you for the great base! On top of it we added the image popup on Cmd+click, Favorites, fuzzy search in Go to Path, a fix for Cmd+click when the panel sits in the Files slot, and a new name and look. It also builds on Herdr's Files mod, [herdr-files-plus](https://github.com/jjongkwann/herdr-files-plus) by jjongkwann (preview and Mermaid, with beautiful-mermaid, elkjs and entities), file-icons by cybertron288 and the Material Icon Theme. Details in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Support

If it saves you time, you can buy me a coffee:

<a href="https://buymeacoffee.com/younesehb"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## License

[MIT](LICENSE)
