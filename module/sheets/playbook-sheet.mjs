import { TitdItemSheet } from "./item-sheet.mjs";

export class TitdPlaybookSheet extends TitdItemSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      width: 640,
      height: 640,
      dragDrop: [{ dragSelector: ".item", dropSelector: ".playbook" }],
    });
  }

  async getData() {
    const context = await super.getData();
    context.tribalEminenceOptions = Object.entries(CONFIG.TITD.tribalEminences).map(
      ([key, label]) => ({ key, label, checked: this.item.system.eminences.includes(key) }),
    );
    return context;
  }

  async _onDrop(event) {
    super._onDrop(event);
    if (!this.isEditable) return;
    const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
    if (data.type === "Item") this.item.addLinkedItem(data);
    else if (data.type === "Actor") this.item.addLinkedActor(data);
  }
}
