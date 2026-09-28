import { TitdActorSheet } from "./actor-sheet.mjs";
import { contentEnabled } from "../helpers/content.mjs";

export class TitdNPCSheet extends TitdActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor", "npc"],
      width: 480,
      height: 640,
    });
  }

  async getData() {
    const context = await super.getData();
    const { category, outlook } = this.actor.system;
    context.isTribal = category === "tribal";
    context.isFallen = category === "fallen";
    context.isOther = !context.isTribal && !context.isFallen;
    context.tribeOptions = Object.fromEntries(
      CONFIG.TITD.npcTribes.map((key) => [key, CONFIG.TITD.tribes[key]]),
    );
    context.outlookOptions = Object.fromEntries(
      Object.entries(CONFIG.TITD.outlooks).filter(
        ([key]) =>
          key !== "lilith" ||
          outlook === key ||
          contentEnabled("childrenOfLilith"),
      ),
    );
    return context;
  }
}
