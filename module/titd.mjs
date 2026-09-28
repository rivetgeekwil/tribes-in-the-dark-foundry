import * as models from "./data/_module.mjs";
import { TitdActor, TitdItem } from "./documents/_module.mjs";

import { TitdFallenSheet } from "./sheets/fallen-sheet.mjs";
import { TitdCellSheet } from "./sheets/cell-sheet.mjs";
import { TitdFactionSheet } from "./sheets/faction-sheet.mjs";
import { TitdNPCSheet } from "./sheets/npc-sheet.mjs";
import { TitdClockSheet } from "./sheets/clock-sheet.mjs";

import { TitdItemSheet } from "./sheets/item-sheet.mjs";
import { TitdPlaybookSheet } from "./sheets/playbook-sheet.mjs";
import { TitdOutlookSheet } from "./sheets/outlook-sheet.mjs";

import TitdRollerApp from "./applications/roll.mjs";
import TitdGamePause from "./applications/game-pause.mjs";
import { preprocessChatMessage, renderChatMessage } from "./applications/chat-portraits.mjs";
import { preloadHandlebarsTemplates } from "./helpers/templates.mjs";
import { registerHandlebarsHelpers } from "./helpers/handlebars-helpers.mjs";
import { registerContentSettings } from "./helpers/content.mjs";
import { registerRuleSettings } from "./helpers/rules.mjs";
import { registerLinkHooks } from "./helpers/links.mjs";
import { TITD } from "./helpers/config.mjs";

Hooks.once("init", async function () {
  console.log("Tribes in the Dark | Initializing system");

  game.titd = {
    TitdActor,
    TitdItem,
    TitdRollerApp,
    roll: (options = {}) => new TitdRollerApp(options).render(true),
  };

  CONFIG.TITD = TITD;
  CONFIG.ui.pause = TitdGamePause;

  registerContentSettings();
  registerRuleSettings();

  CONFIG.Actor.documentClass = TitdActor;
  CONFIG.Actor.dataModels = {
    fallen: models.FallenData,
    cell: models.CellData,
    faction: models.FactionData,
    npc: models.NpcData,
    clock: models.ClockData,
  };

  CONFIG.Item.documentClass = TitdItem;
  CONFIG.Item.dataModels = {
    playbook: models.PlaybookData,
    outlook: models.OutlookData,
    trait: models.TraitData,
    ability: models.AbilityData,
    gear: models.GearData,
    upgrade: models.UpgradeData,
    cadre: models.CadreData,
    boon: models.BoonData,
    ritual: models.RitualData,
  };

  const Actors = foundry.documents.collections.Actors;
  const Items = foundry.documents.collections.Items;

  Actors.unregisterSheet("core", foundry.appv1.sheets.ActorSheet);
  Actors.registerSheet("titd", TitdFallenSheet, { types: ["fallen"], makeDefault: true });
  Actors.registerSheet("titd", TitdCellSheet, { types: ["cell"], makeDefault: true });
  Actors.registerSheet("titd", TitdFactionSheet, { types: ["faction"], makeDefault: true });
  Actors.registerSheet("titd", TitdNPCSheet, { types: ["npc"], makeDefault: true });
  Actors.registerSheet("titd", TitdClockSheet, { types: ["clock"], makeDefault: true });

  Items.unregisterSheet("core", foundry.appv1.sheets.ItemSheet);
  Items.registerSheet("titd", TitdItemSheet, { makeDefault: true });
  Items.registerSheet("titd", TitdPlaybookSheet, { types: ["playbook"], makeDefault: true });
  Items.registerSheet("titd", TitdOutlookSheet, { types: ["outlook"], makeDefault: true });

  registerHandlebarsHelpers();
  return preloadHandlebarsTemplates();
});

Hooks.once("ready", () => {
  const modes = game.settings.get("core", "collectionSortingModes") ?? {};
  if (!("titd.rules" in modes)) {
    game.settings.set("core", "collectionSortingModes", { ...modes, "titd.rules": "m" });
  }
});

registerLinkHooks();

Hooks.on("preCreateChatMessage", preprocessChatMessage);
Hooks.on("renderChatMessageHTML", renderChatMessage);

Hooks.on("renderActorDirectory", (app, html) => {
  const root = html instanceof HTMLElement ? html : html[0];
  for (const li of root.querySelectorAll("li.directory-item[data-entry-id]")) {
    if (game.actors.get(li.dataset.entryId)?.type === "clock") li.classList.add("titd-clock");
  }
});

Hooks.on("renderHotbar", (app, html) => {
  if (html.querySelector(".titd-roller")) return;

  const button = document.createElement("div");
  button.classList.add("titd-roller");
  button.innerHTML = `
    <a class="titd-roller-btn" data-tooltip="${game.i18n.localize("TITD.Roll.Title")}">
      <img class="titd-roller-icon" src="systems/titd/ui/dice-white.svg" alt="Roll dice">
    </a>
  `;
  button.querySelector("a").addEventListener("click", () => {
    new TitdRollerApp().render(true);
  });
  html.prepend(button);
});
