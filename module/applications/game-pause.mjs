export default class TitdGamePause extends foundry.applications.ui.GamePause {
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    context.icon = "systems/titd/ui/pause.png";
    context.spin = false;
    return context;
  }
}
