# Outrider's Web Tools

<div align="center">

[![Part of Outrider's Outpost](https://img.shields.io/badge/Part%20of-Outrider%27s%20Outpost-7000d6?style=for-the-badge)](https://0utrider.github.io/outpost/)
[![Available on Foundry Package Browser](https://img.shields.io/badge/Foundry-Package%20Page-7000d6?style=for-the-badge)](https://foundryvtt.com/packages/outrider-web-tools)

</div>

Opens Outrider's [Pathfinder & Starfinder Tools](https://0utrider.github.io/pathfinder/) from inside Foundry VTT, for **Pathfinder 2e** and **Starfinder 2e**. Each tool gets its own browser window, so it can sit beside your game or on a second monitor. Players can open them too.

![The Ledge LOS tool open in its own window over a Foundry scene, where an orc archer stands on a cliff above an orc fighter. The tool draws the sightlines between them and suggests lesser cover for the archer.](media/web-tools-ledge-los.webp)

## The tools

- **Ledge LOS:** works out the sightlines between a creature on a ledge and one below it, from their sizes, the ledge height and how far each stands from the edge. It suggests a cover level and leaves the ruling to the GM.
- **Challenge Calc:** adds up Challenge Points for a Pathfinder Society table and tells you whether the group plays the low or high level range. It counts pregens too.
- **Downtime Income:** calculates Pathfinder and Starfinder Society downtime income for each character, with a summary to paste into their Chronicles.

The tools are web pages, so they need an internet connection. If nothing opens, allow popups for your Foundry address in your browser.

## Opening a tool

- **From the Macros sidebar:** the first time a GM loads the world, a macro for each tool is added under **Outrider's Mods / Web Tools**. Drag one to your hotbar to keep it close.
- **From the journal:** the **Web Tools** journal, in the same folder of the Journal sidebar, describes each tool and has a button to open it. Its page is rewritten when the module updates, so keep your own notes elsewhere.
- **From the Outpost Panel:** Web Tools has a page there with a button for each tool.

## Outrider's Outpost

[Outrider's Outpost](https://github.com/0utrider/outpost) is a separate, free module that gives every Outrider module a page in one window, the Outpost Panel. To open the Web Tools page, go to **Configure Settings**, find Outrider's Web Tools and choose **Open Settings Panel**.

![The Web Tools page in the Outpost Panel, with an Open button each for Ledge LOS, Challenge Calc, and Downtime Income.](media/web-tools-outpost-panel.webp)

Without Outpost, the macros and the journal keep working, and GMs see a reminder with the link when the world loads. A later update will require Outpost, so it is worth installing now.

## Requirements

- Foundry VTT 14. On Foundry 13, stay on [version 1.0.7](https://github.com/0utrider/outrider-web-tools/releases/tag/v1.0.7).
- Pathfinder 2e or Starfinder 2e
- Outrider's Outpost (recommended)

## Install

Paste this manifest URL into **Add-on Modules → Install Module**:

```
https://github.com/0utrider/outrider-web-tools/releases/latest/download/module.json
```

## License

GPL-3.0-or-later. See [LICENSE](LICENSE).
