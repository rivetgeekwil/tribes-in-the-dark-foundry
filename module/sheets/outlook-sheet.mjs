import { TitdItemSheet } from "./item-sheet.mjs";

export class TitdOutlookSheet extends TitdItemSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      dragDrop: [{ dragSelector: ".item", dropSelector: ".outlook" }],
    });
  }

  async getData() {
    const context = await super.getData();
    context.outlookEminenceOptions = Object.entries(CONFIG.TITD.outlookEminences).map(
      ([key, label]) => ({ key, label, checked: this.item.system.eminences.includes(key) }),
    );
    return context;
  }

  async _onDrop(event) {
    super._onDrop(event);
    if (!this.isEditable) return;
    const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
    if (data.type === "Item") this.item.addLinkedItem(data);
  }
}
