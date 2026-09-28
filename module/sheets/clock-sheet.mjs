export class TitdClockSheet extends foundry.appv1.sheets.ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor", "clock"],
      width: 300,
      height: 400,
    });
  }

  get template() {
    return "systems/titd/templates/actor/clock-sheet.hbs";
  }

  async getData() {
    const context = await super.getData();
    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    context.enrichedDescription = await TextEditor.enrichHTML(this.object.system.description, {
      async: true,
      secrets: this.actor.isOwner,
    });
    context.system = context.actor.system;
    context.flags = context.actor.flags;
    context.config = CONFIG.TITD;
    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);
    if (!this.isEditable) return;

    const tick = async (delta) => {
      const p = this.actor.system.progress;
      const value = Math.min(Math.max(p.value + delta, 0), p.max);
      await this.actor.update({ "system.progress.value": value });
    };
    html.find(".clock-img, .clock-tick").on("click", (ev) => {
      ev.preventDefault();
      tick(1);
    });
    html.find(".clock-img").on("contextmenu", (ev) => {
      ev.preventDefault();
      tick(-1);
    });
    html.find(".clock-untick").on("click", (ev) => {
      ev.preventDefault();
      tick(-1);
    });
    html.find(".clock-clear").on("click", async (ev) => {
      ev.preventDefault();
      await this.actor.update({ "system.progress.value": 0 });
    });
  }
}
