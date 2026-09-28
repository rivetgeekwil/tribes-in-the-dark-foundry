export class TitdItemSheet extends foundry.appv1.sheets.ItemSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "item"],
      width: 560,
      height: 560,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "general" }],
    });
  }

  get template() {
    return `systems/titd/templates/item/${this.item.type}-sheet.hbs`;
  }

  async getData() {
    this.item.loadLinkedData?.();
    const context = await super.getData();

    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    context.enrichedDescription = await TextEditor.enrichHTML(this.object.system.description, {
      async: true,
    });

    context.rollData = this.object?.parent?.getRollData?.() ?? {};
    context.system = context.item.system;
    context.flags = context.item.flags;
    context.config = CONFIG.TITD;

    if (this.item.type === "cadre") {
      context.cadreTypeOptions = Object.entries(CONFIG.TITD.cadre.cadreTypes).map(
        ([key, label]) => ({
          key,
          label,
          checked: this.item.system.cadreTypes.includes(key),
        }),
      );
    }

    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find(".value-step-block").each(function () {
      const value = Number(this.dataset.value);
      $(this)
        .find(".value-step")
        .each(function (i) {
          if (i + 1 <= value) $(this).addClass("active");
        });
    });

    if (!this.isEditable) return;

    html.find(".link-delete").click(this._onRemoveLink.bind(this));
    html.find(".value-step-block > .value-step").click(this._onDotChange.bind(this));
    html.find(".cadre-type-toggle").change(this._onCadreTypeToggle.bind(this));
    html.find(".background-add").click(this._onBackgroundAdd.bind(this));
    html.find(".background-delete").click(this._onBackgroundDelete.bind(this));
    html.find(".eminence-toggle").change(this._onEminenceToggle.bind(this));
  }

  _onRemoveLink(event) {
    const button = event.currentTarget;
    const link = button.parentNode.querySelector(".content-link");
    const targetId = link.dataset.id;
    const block = button.closest(".linked-items");
    const key = block.dataset.array;
    const newArray = this.item.system[key].filter((l) => l.id !== targetId);
    this.item.update({ [`system.${key}`]: newArray });
  }

  async _onDotChange(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const index = Number(element.dataset.index);
    const parent = element.parentNode;
    const key = parent.dataset.key;
    const current = Number(parent.dataset.value) || 0;
    let value = index + 1;
    if (value === current) value = index;
    await this.item.update({ [key]: value });
  }

  async _onCadreTypeToggle(event) {
    const key = event.currentTarget.dataset.key;
    const types = new Set(this.item.system.cadreTypes);
    if (event.currentTarget.checked) types.add(key);
    else types.delete(key);
    await this.item.update({ "system.cadreTypes": Array.from(types) });
  }

  async _onBackgroundAdd(event) {
    event.preventDefault();
    const backgrounds = foundry.utils.deepClone(this.item.system.backgrounds);
    backgrounds.push({ name: "", bonuses: "", ability: "", description: "" });
    await this.item.update({ "system.backgrounds": backgrounds });
  }

  async _onBackgroundDelete(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const backgrounds = foundry.utils.deepClone(this.item.system.backgrounds);
    backgrounds.splice(index, 1);
    await this.item.update({ "system.backgrounds": backgrounds });
  }

  async _onEminenceToggle(event) {
    const key = event.currentTarget.dataset.key;
    const set = new Set(this.item.system.eminences);
    if (event.currentTarget.checked) set.add(key);
    else set.delete(key);
    await this.item.update({ "system.eminences": Array.from(set) });
  }
}
