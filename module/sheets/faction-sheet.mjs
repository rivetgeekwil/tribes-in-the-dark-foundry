import { TitdActorSheet } from "./actor-sheet.mjs";

export class TitdFactionSheet extends TitdActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor", "faction"],
      width: 620,
      height: 720,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "general" }],
    });
  }

  async getData() {
    const context = await super.getData();

    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    context.enrichedSituation = await TextEditor.enrichHTML(this.object.system.situation, {
      async: true,
      secrets: this.actor.isOwner,
    });

    this._prepareItems(context);
    return context;
  }

  _prepareItems(context) {
    const boons = { 1: [], 2: [], 3: [], 4: [] };
    for (const i of context.items) {
      i.img = i.img || CONST.DEFAULT_TOKEN;
      if (i.type === "boon") (boons[i.system.level] ?? boons[1]).push(i);
    }
    context.boonLevels = Object.entries(boons)
      .filter(([, list]) => list.length)
      .map(([level, list]) => ({ level, boons: list }));
  }
}
