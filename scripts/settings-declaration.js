/**
 * The module's page in the Outpost Panel, as data that Outpost draws (scripts/lib/outpost-bridge.js).
 * One button per entry in tools.js, so a new tool shows up here by itself. There are no settings to change yet.
 */
import { I18N, MACRO_FOLDER, MODULE_ID, SUPPORTED_SYSTEMS } from "./constants.js";
import { TOOLS } from "./tools.js";
import { openTool } from "./lib/launch.js";

/** Null in a game system the module does not support, which keeps it out of the panel. */
export function declaration() {
  if (!SUPPORTED_SYSTEMS.includes(game.system.id)) return null;
  return {
    schema: 1,
    id: MODULE_ID,
    title: `${I18N}.Title`,
    image: `modules/${MODULE_ID}/assets/outrider-web-tools.webp`,
    sections: [
      {
        id: "tools",
        label: `${I18N}.Panel.Tools`,
        icon: "fa-solid fa-screwdriver-wrench",
        fields: TOOLS.map((tool) => ({
          key: `launcher.${tool.id}`,
          type: "button",
          label: `${I18N}.Tools.${tool.i18n}.Name`,
          hint: `${I18N}.Tools.${tool.i18n}.Summary`,
          buttonLabel: `${I18N}.Panel.Open`,
          icon: "fa-solid fa-up-right-from-square",
          onClick: () => void openTool(tool.id),
        })),
      },
    ],
    macros: { folder: MACRO_FOLDER.id },
  };
}
