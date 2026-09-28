export default class TitdChangeSettings extends foundry.appv1.api.FormApplication {
  constructor(object, options = {}) {
    super(object, options);
    this._editable = object.testUserPermission(game.user, "OWNER");
  }

  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "dialog", "sheet-settings"],
      width: 520,
      height: "auto",
    });
  }

  get isEditable() {
    return this._editable;
  }

  get template() {
    return `systems/titd/templates/settings/${this.object.type}-settings.hbs`;
  }

  get title() {
    const key = this.object.type;
    const localizeKey = key.charAt(0).toUpperCase() + key.slice(1);
    return game.i18n.localize(`TITD.${localizeKey}.Settings.Title`);
  }

  async getData(options = {}) {
    return Object.assign({ config: CONFIG.TITD }, options);
  }

  async _updateObject(event, formData) {
    const updateData = foundry.utils.expandObject(formData);
    await this.object.update(updateData);
  }
}
