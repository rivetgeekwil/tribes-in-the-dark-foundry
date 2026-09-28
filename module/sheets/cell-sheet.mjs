import { TitdActorSheet } from "./actor-sheet.mjs";
import { contentEnabled } from "../helpers/content.mjs";

export class TitdCellSheet extends TitdActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor", "cell"],
      width: 950,
      height: 900,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "focuses" }],
    });
  }

  async getData() {
    const context = await super.getData();
    this._prepareItems(context);

    context.memberActors = this.actor.cellMembers;

    return context;
  }

  _prepareItems(context) {
    const upgrades = { community: [], sanctuary: [], supply: [], vision: [] };
    const cadres = [];
    const boons = [];

    for (const i of context.items) {
      i.img = i.img || CONST.DEFAULT_TOKEN;
      switch (i.type) {
        case "upgrade":
          (upgrades[i.system.focus] ?? upgrades.community).push(i);
          break;
        case "cadre":
          cadres.push(i);
          break;
        case "boon":
          boons.push(i);
          break;
      }
    }

    for (const list of Object.values(upgrades)) {
      list.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0) || a.name.localeCompare(b.name));
      let previousGroup = "";
      for (const item of list) {
        const group = item.system.group ?? "";
        item.groupHeader = group && group !== previousGroup ? group : "";
        previousGroup = group;
      }
    }
    context.upgrades = upgrades;
    context.cadres = cadres;
    context.boons = boons.sort((a, b) => a.system.level - b.system.level);

    context.assets = this.actor.system.assets.map((a, index) => ({ ...a, index }));
    context.focusOptions = Object.entries(CONFIG.TITD.cell.focuses).map(([key, label]) => ({
      key,
      label: game.i18n.localize(label),
    }));

    context.entanglements = this.actor.system.entanglements.map((e, index) => ({ ...e, index }));
    context.entanglementKinds = Object.entries(CONFIG.TITD.cell.entanglementKinds).map(
      ([key, label]) => ({ key, label: game.i18n.localize(label) }),
    );
    context.clockSizes = Object.keys(CONFIG.TITD.clockTypes).map(Number);
  }

  async _updateEntanglement(event, changes) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.entanglements);
    if (!list[index]) return;
    list[index] = foundry.utils.mergeObject(list[index], changes);
    list[index].clock.value = Math.min(list[index].clock.value, list[index].clock.max);
    await this.actor.update({ "system.entanglements": list });
  }

  async _onEntanglementField(event) {
    const el = event.currentTarget;
    const field = el.dataset.field;
    if (field === "size") {
      return this._updateEntanglement(event, { clock: { max: Math.max(1, Number(el.value) || 6) } });
    }
    return this._updateEntanglement(event, { [field]: el.value });
  }

  async _onEntanglementDelete(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.entanglements);
    list.splice(index, 1);
    await this.actor.update({ "system.entanglements": list });
  }

  async _onEntanglementClock(event) {
    event.preventDefault();
    const step = event.currentTarget;
    const index = Number(step.parentNode.dataset.index);
    const e = this.actor.system.entanglements[index];
    if (!e) return;
    let value = Number(step.dataset.index) + 1;
    if (value === e.clock.value) value = Number(step.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.entanglements);
    list[index].clock.value = value;
    await this.actor.update({ "system.entanglements": list });
  }

  async _updateAsset(event, changes) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const assets = foundry.utils.deepClone(this.actor.system.assets);
    if (!assets[index]) return;
    assets[index] = foundry.utils.mergeObject(assets[index], changes);
    await this.actor.update({ "system.assets": assets });
  }

  async _onAssetField(event) {
    const el = event.currentTarget;
    const field = el.dataset.field;
    let value = el.value;
    if (field === "quality") value = Math.max(0, Number(value) || 0);
    const changes = { [field]: value };
    if (field === "focus") {
      const focus = this.actor.system.focuses[value];
      if (focus) changes.quality = focus.value;
    }
    return this._updateAsset(event, changes);
  }

  async _onAssetDelete(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const assets = foundry.utils.deepClone(this.actor.system.assets);
    assets.splice(index, 1);
    await this.actor.update({ "system.assets": assets });
  }

  async _onAssetSupply(event) {
    event.preventDefault();
    const step = event.currentTarget;
    const block = step.parentNode;
    const index = Number(block.dataset.index);
    const asset = this.actor.system.assets[index];
    if (!asset) return;
    let value = Number(step.dataset.index) + 1;
    if (value === asset.supply.value) value = Number(step.dataset.index);
    const assets = foundry.utils.deepClone(this.actor.system.assets);
    assets[index].supply.value = value;
    await this.actor.update({ "system.assets": assets });
  }

  activateListeners(html) {
    super.activateListeners(html);
    if (!this.isEditable) return;

    html.find(".load-outlooks").click(this._onLoadOutlooks.bind(this));
    html.find(".set-quest-load").click(this._onSetQuestLoad.bind(this));
    html.find(".resource-box").click(this._onResourceBox.bind(this));
    html.find(".add-member").click(this._onAddMember.bind(this));
    html.find(".add-contact").click(this._onAddContact.bind(this));
    html.find(".add-asset").click(async (ev) => {
      ev.preventDefault();
      await this.actor.addAsset();
    });
    html.find(".asset-field").change(this._onAssetField.bind(this));
    html.find(".asset-delete").click(this._onAssetDelete.bind(this));
    html.find(".supply-block:not(.entanglement-clock) > .supply-step").click(this._onAssetSupply.bind(this));
    html.find(".asset-supply-clear").click((ev) => this._updateAsset(ev, { supply: { value: 0 } }));
    html.find(".add-entanglement").click(async (ev) => {
      ev.preventDefault();
      await this.actor.addEntanglement();
    });
    html.find(".entanglement-field").change(this._onEntanglementField.bind(this));
    html.find(".entanglement-delete").click(this._onEntanglementDelete.bind(this));
    html.find(".entanglement-clock > .supply-step").click(this._onEntanglementClock.bind(this));
    html.find(".entanglement-clear").click((ev) =>
      this._updateEntanglement(ev, { clock: { value: 0 } }),
    );
  }

  async _onRemoveLink(event) {
    const button = event.currentTarget;
    const key = button.closest(".items-list")?.dataset.array;
    if (key !== "members") return super._onRemoveLink(event);
    const targetId = button.closest("li.item").dataset.id;
    await this.actor.removeMember(targetId);
  }

  async _onAddMember(event) {
    event.preventDefault();
    const linked = new Set(this.actor.cellMembers.map((a) => a.id));
    const candidates = game.actors
      .filter((a) => a.type === "fallen" && !linked.has(a.id))
      .sort((a, b) => a.name.localeCompare(b.name));
    if (!candidates.length) {
      return ui.notifications.info(game.i18n.localize("TITD.Cell.NoFallenToAdd"));
    }
    const picked = await this.actor.constructor.pickActors(candidates, {
      title: game.i18n.localize("TITD.Cell.MembersAdd"),
      description: game.i18n.localize("TITD.Cell.MembersPick"),
    });
    for (const id of picked?.ids ?? []) await this.actor.addLinkedActor(game.actors.get(id));
  }

  async _onAddContact(event) {
    event.preventDefault();
    const candidates = await this.actor.cellContactCandidates();
    await this.actor.pickContacts(
      {},
      {
        candidates,
        description: game.i18n.localize(
          candidates.length ? "TITD.Cell.ContactsPick" : "TITD.Cell.ContactsPickNone",
        ),
      },
    );
  }

  async _onResourceBox(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const current = this.actor.system.resources.value;
    const value = index + 1 === current ? index : index + 1;
    await this.actor.update({ "system.resources.value": value });
  }

  async _onSetQuestLoad(event) {
    event.preventDefault();
    const available = this.actor.system.resources.available;
    const members = this.actor.cellMembers.filter((a) => a.type === "fallen" && a.isOwner);
    for (const actor of members) {
      await actor.update({ "system.load.questResources": available });
    }
    this.actor._refreshMembers();
    ui.notifications.info(
      game.i18n.format("TITD.Cell.SetQuestLoadDone", { resources: available, count: members.length }),
    );
  }

  async _onLoadOutlooks(event) {
    event.preventDefault();
    const pack = game.packs.get("titd.factions");
    if (!pack) return;
    const docs = await pack.getDocuments();
    const outlooks = docs.filter((d) => d.system.isOutlook && contentEnabled(d.system.requires));

    for (const source of outlooks) {
      let actor = game.actors.find((a) => a.type === "faction" && a.name === source.name);
      if (!actor) {
        if (!game.user.hasPermission("ACTOR_CREATE")) {
          return ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.NoPermission"));
        }
        const data = source.toObject();
        data.system.status = 0;
        actor = await getDocumentClass("Actor").create(data);
      }
      const linked = this.actor.system.relatedFactions.some((f) => f.id === actor.id);
      if (!linked) await this.actor.addLinkedActor(actor);
    }
  }
}
