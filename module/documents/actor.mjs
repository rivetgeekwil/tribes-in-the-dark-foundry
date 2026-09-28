import { ruleEnabled } from "../helpers/rules.mjs";

const INK_ART = /^(systems\/titd\/ui\/(?:factions|npcs|playbooks)\/)([^/]+\.png)$/;

const PLAYBOOK_ART = /^systems\/titd\/ui\/playbooks\/(?:ink\/)?[^/]+\.png$/;

export default class TitdActor extends Actor {
  static NO_DEFAULT_IMAGE = ["cell", "faction"];

  static CHARACTER_TYPES = ["fallen", "npc"];

  static CHARACTER_ICON = "systems/titd/ui/actors/character.svg";
  static CHARACTER_TOKEN = "systems/titd/ui/actors/character-token.svg";

  static getDefaultArtwork(actorData) {
    const artwork = super.getDefaultArtwork(actorData);
    if (this.NO_DEFAULT_IMAGE.includes(actorData?.type)) artwork.img = null;
    else if (this.CHARACTER_TYPES.includes(actorData?.type)) {
      artwork.img = this.CHARACTER_ICON;
      artwork.texture = { src: this.CHARACTER_TOKEN };
    }
    return artwork;
  }

  static migrateData(source, options) {
    if (source?.img === this.DEFAULT_ICON) {
      if (this.NO_DEFAULT_IMAGE.includes(source.type)) source.img = null;
      else if (this.CHARACTER_TYPES.includes(source.type)) source.img = this.CHARACTER_ICON;
    }
    if (typeof source?.img === "string") source.img = source.img.replace(INK_ART, "$1ink/$2");
    const texture = source?.prototypeToken?.texture;
    if (texture?.src === this.DEFAULT_ICON && this.CHARACTER_TYPES.includes(source.type)) {
      texture.src = this.CHARACTER_TOKEN;
    }
    return super.migrateData(source, options);
  }

  async _preCreate(data, options, user) {
    await super._preCreate(data, options, user);

    const prototypeToken = {
      actorLink: true,
      disposition: CONST.TOKEN_DISPOSITIONS.NEUTRAL,
    };

    if (this.type === "fallen" || this.type === "cell") {
      prototypeToken.disposition = CONST.TOKEN_DISPOSITIONS.FRIENDLY;
    } else if (this.type === "clock") {
      prototypeToken.displayName = CONST.TOKEN_DISPLAY_MODES.ALWAYS;
    }

    this.updateSource({ prototypeToken });
  }

  async _onCreate(data, options, userId) {
    super._onCreate(data, options, userId);
    if (game.user.id !== userId) return;

    if (this.type === "clock") {
      this._setClockImage();
      return;
    }

    if (this.items.size) return;

    let defaultItems = [];
    if (this.type === "fallen") {
      defaultItems = await this._getPackItems("titd.gear", (i) => i.system.type === "basic");
    } else if (this.type === "cell") {
      defaultItems = await this._getPackItems("titd.upgrades");
    }

    if (defaultItems.length) {
      await this.createEmbeddedDocuments(
        "Item",
        defaultItems.map((i) => i.toObject()),
      );
    }
  }

  async _getPackItems(packId, filter = () => true) {
    const pack = game.packs.get(packId);
    if (!pack) return [];
    const docs = await pack.getDocuments();
    return docs.filter(filter).sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
  }

  _onUpdate(changed, options, userId) {
    super._onUpdate(changed, options, userId);
    if (game.user.id !== userId) return;

    if (this.type === "clock" && changed?.system?.progress !== undefined) {
      if (!this._debouncedClockUpdate) {
        this._debouncedClockUpdate = foundry.utils.debounce(
          this._setClockImage.bind(this),
          50,
        );
      }
      this._debouncedClockUpdate();
    }

    if (this.type === "cell" && (changed?.system?.focuses || changed?.system?.tier)) {
      this._refreshMembers();
    }

    if (this.type === "faction" && changed?.system?.advancement) this._checkAdvancement();

    if (
      this.type === "fallen" &&
      !options.titdHealing &&
      changed?.system?.altHarm?.healing?.value !== undefined &&
      ruleEnabled("harm")
    ) {
      const healing = this.system.altHarm.healing;
      if (healing.value >= healing.max) this.applyHealingTicks(0);
    }
  }

  async addAsset(data = {}) {
    if (this.type !== "cell") return;
    const asset = {
      name: data.name || game.i18n.localize("TITD.Cell.Assets.DefaultName"),
      focus: data.focus ?? "",
      quality: Math.max(0, Number(data.quality) || 0),
      supply: { value: 0, max: 4 },
      notes: data.notes ?? "",
    };
    await this.update({ "system.assets": [...this.system.assets, asset] });
  }

  async addEntanglement(data = {}) {
    if (this.type !== "cell") return -1;
    const size = Math.max(1, Number(data.size) || 6);
    const entanglement = {
      name: data.name || game.i18n.localize("TITD.Cell.Entanglements.DefaultName"),
      kind: data.kind ?? "entanglement",
      clock: { value: Math.clamp(Number(data.value) || 0, 0, size), max: size },
      notes: data.notes ?? "",
    };
    const list = [...this.system.entanglements, entanglement];
    await this.update({ "system.entanglements": list });
    return list.length - 1;
  }

  async tickEntanglement(index, delta, { removeAtZero = false } = {}) {
    if (this.type !== "cell") return null;
    const list = foundry.utils.deepClone(this.system.entanglements);
    const e = list[index];
    if (!e) return null;
    e.clock.value = Math.clamp(e.clock.value + delta, 0, e.clock.max);
    if (removeAtZero && e.clock.value === 0) list.splice(index, 1);
    await this.update({ "system.entanglements": list });
    return e.clock.value === 0 && removeAtZero ? null : e;
  }

  async addProject(data = {}) {
    if (this.type !== "fallen") return -1;
    const size = Math.max(1, Number(data.size) || 8);
    const project = {
      name: data.name || game.i18n.localize("TITD.Fallen.Downtime.Projects.DefaultName"),
      clock: { value: Math.clamp(Number(data.value) || 0, 0, size), max: size },
      notes: data.notes ?? "",
    };
    const list = [...this.system.downtime.projects, project];
    await this.update({ "system.downtime.projects": list });
    return list.length - 1;
  }

  async tickProject(index, delta) {
    if (this.type !== "fallen") return null;
    const list = foundry.utils.deepClone(this.system.downtime.projects);
    const p = list[index];
    if (!p) return null;
    p.clock.value = Math.clamp(p.clock.value + delta, 0, p.clock.max);
    await this.update({ "system.downtime.projects": list });
    return { ...p, full: p.clock.value >= p.clock.max };
  }

  async gainXp(kind, amount = 1) {
    if (this.type !== "fallen" || amount <= 0) return;
    if (ruleEnabled("advancementClocks")) return this.markXpClocks(amount);
    const path =
      kind === "playbook"
        ? "system.exp"
        : kind === "synthesis"
          ? "system.synthesis.exp"
          : `system.attributes.${kind}.exp`;
    const exp = foundry.utils.getProperty(this, path);
    if (!exp) return;
    await this.update({ [`${path}.value`]: Math.min(exp.max, exp.value + amount) });
  }

  async markXpClocks(amount = 1) {
    const size = CONFIG.TITD.advancement.clockSize;
    const clocks = [...this.system.advancement.clocks];
    let left = amount;
    while (left > 0) {
      let i = clocks.findIndex((v) => v < size);
      if (i < 0) {
        clocks.push(0);
        i = clocks.length - 1;
      }
      const add = Math.min(left, size - clocks[i]);
      clocks[i] += add;
      left -= add;
    }
    await this.update({ "system.advancement.clocks": clocks });
  }

  async spendXpClocks(count) {
    const size = CONFIG.TITD.advancement.clockSize;
    const clocks = [...this.system.advancement.clocks];
    if (clocks.filter((v) => v >= size).length < count) return false;
    let left = count;
    for (let i = clocks.length - 1; i >= 0 && left > 0; i--) {
      if (clocks[i] >= size) {
        clocks[i] = 0;
        left--;
      }
    }
    while (clocks.length > CONFIG.TITD.advancement.initialClocks && clocks.at(-1) === 0) {
      clocks.pop();
    }
    await this.update({ "system.advancement.clocks": clocks });
    return true;
  }

  async applyHealingTicks(ticks) {
    const harm = this.system.altHarm;
    const max = Math.max(1, harm.healing.max);
    const permanent = Math.min(harm.healing.permanent ?? 0, max - 1);
    let value = harm.healing.value + Math.max(0, ticks);
    let reductions = 0;
    while (value >= max && reductions < 10) {
      value = value - max + permanent;
      reductions++;
    }
    const update = { "system.altHarm.healing.value": Math.max(permanent, value) };
    let fatalRecovered = "";
    if (reductions) {
      let superficial = harm.superficial.filter(Boolean);
      let lasting = harm.lasting.filter(Boolean);
      let severe = harm.severe.filter(Boolean);
      let scars = [...harm.scars];
      let fatal = harm.fatal;
      for (let i = 0; i < reductions; i++) {
        superficial = superficial.concat(lasting);
        lasting = severe;
        severe = fatal ? [fatal] : [];
        if (fatal) {
          fatalRecovered = fatal;
          scars.push("");
        }
        fatal = "";
      }
      Object.assign(update, {
        "system.altHarm.superficial": superficial,
        "system.altHarm.lasting": lasting,
        "system.altHarm.severe": severe,
        "system.altHarm.fatal": fatal,
        "system.altHarm.scars": scars,
        "system.altHarm.powered": [],
      });
    }
    await this.update(update, { titdHealing: true });
    if (!reductions) return;
    let content = game.i18n.format("TITD.Fallen.Harms.Alt.HealedMessage", { actor: this.name });
    if (fatalRecovered) {
      content += " " + game.i18n.format("TITD.Fallen.Harms.Alt.FatalRecovered", {
        actor: this.name,
        harm: fatalRecovered,
      });
    }
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content,
    });
  }

  async addStress(amount) {
    const stress = this.system.stress;
    if (!stress || amount <= 0) return false;
    const total = stress.value + amount;
    if (total < stress.max) {
      await this.update({ "system.stress.value": total });
      return false;
    }
    await this.update({ "system.stress.value": 0 });
    ui.notifications.warn(game.i18n.format("TITD.Fallen.Harms.Alt.TraumaFromStress", { actor: this.name }));
    await this.chooseTrauma();
    return true;
  }

  async chooseTrauma({ title = "TITD.Fallen.Traumas.Choose" } = {}) {
    if (this.type !== "fallen") return null;
    const currentTraumas = (this.system.trauma || []).filter(Boolean);
    const filteredTraumas = CONFIG.TITD.defaultTraumas.filter((t) => !currentTraumas.includes(t));
    const content = await foundry.applications.handlebars.renderTemplate(
      "systems/titd/templates/apps/trauma.hbs",
      { currentTraumas, filteredTraumas },
    );
    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize(title) },
      position: { width: 260 },
      content,
      render: (event, dialog) => {
        dialog.element.querySelectorAll(".trauma-option").forEach((el) => {
          el.addEventListener("click", () => el.classList.toggle("active"));
        });
      },
      ok: {
        label: game.i18n.localize("TITD.Fallen.Traumas.Add"),
        callback: (event, button) => {
          const form = button.form;
          const chosen = Array.from(form.querySelectorAll(".trauma-option.active")).map(
            (el) => el.dataset.value,
          );
          const custom = form.querySelector("input.custom-trauma")?.value?.trim();
          if (custom) chosen.push(custom);
          return chosen;
        },
      },
      rejectClose: false,
    });
    if (!result) return null;
    await this.update({ "system.trauma": result });
    return result;
  }

  async _checkAdvancement() {
    const sys = this.system;
    if (!sys.isOutlook) return;
    const filled = (sys.advancementTracks ?? []).filter(
      (t) => t.value >= t.max && t.tier > sys.tier.value,
    );
    if (!filled.length) return;
    const target = Math.min(
      Math.max(...filled.map((t) => t.tier)),
      sys.tier.max ?? 6,
    );
    if (target <= sys.tier.value) return;

    if (sys.hold !== "strong" && !sys.advanceIgnoresHold) {
      return ui.notifications.warn(
        game.i18n.format("TITD.Faction.HoldWeak", { name: this.name, tier: target }),
      );
    }
    await this.update({ "system.tier.value": target });
    ui.notifications.info(game.i18n.format("TITD.Faction.Advanced", { name: this.name, tier: target }));
    for (const cell of game.actors.filter((a) => a.type === "cell")) {
      if (cell.system.relatedFactions.some((f) => f.id === this.id)) cell.loadLinkedData?.();
    }
  }

  _onUpdateDescendantDocuments(parent, collection, documents, changes, options, userId) {
    super._onUpdateDescendantDocuments(parent, collection, documents, changes, options, userId);
    if (this.type === "fallen" && game.user.id === userId) {
      this._syncAwakenedSynthesis(documents, changes);
    }
    if (this.type !== "cell") return;
    if (documents.some((d) => d.type === "upgrade")) this._refreshMembers();
    if (game.user.id === userId) this._syncExpertUpgrades(documents, changes);
  }

  async _syncAwakenedSynthesis(documents, changes) {
    if (!CONFIG.TITD.nonTribal.includes(this.system.tribe)) return;
    const toggled = documents.find(
      (d, i) =>
        d.type === "ability" &&
        d.name === "Awakened Dreamer" &&
        changes[i]?.system?.active !== undefined,
    );
    if (!toggled) return;

    const synthesis = this.items.find((i) => i.type === "ability" && i.name === "Synthesis");
    if (toggled.system.active) {
      if (synthesis) return;
      const [doc] = await this._getPackItems("titd.abilities", (i) => i.name === "Synthesis");
      if (!doc) return;
      const data = doc.toObject();
      data.system.active = false;
      await this.createEmbeddedDocuments("Item", [data], { skipContainerLoad: true });
    } else if (synthesis && !synthesis.system.active) {
      await synthesis.delete();
    }
  }

  get cellMembers() {
    if (this.type !== "cell") return [];
    const ids = new Set((this.system.members ?? []).map((m) => m.id));
    const members = [...ids].map((id) => game.actors.get(id)).filter((a) => a);
    for (const actor of game.actors) {
      if (actor.type === "fallen" && actor.system.cell === this.id && !ids.has(actor.id)) {
        members.push(actor);
      }
    }
    return members;
  }

  _refreshMembers() {
    for (const actor of this.cellMembers) {
      actor.reset();
      actor.sheet?.render(false);
    }
  }

  async removeMember(actorId) {
    if (this.type !== "cell") return;
    const fallen = game.actors.get(actorId);
    if (fallen?.system.cell === this.id) await fallen.update({ "system.cell": null });
    const members = this.system.members.filter((m) => m.id !== actorId);
    await this.update({ "system.members": members });
  }

  async _syncExpertUpgrades(documents, changes) {
    const groups = CONFIG.TITD.cell.expertGroups ?? [];
    const toAdd = [];
    for (const [i, doc] of documents.entries()) {
      if (doc.type !== "upgrade") continue;
      if (changes?.[i]?.system?.boxes?.value === undefined) continue;
      if (!groups.includes(doc.system.group)) continue;
      if (doc.system.boxes.value < doc.system.boxes.max) continue;
      const exists = this.items.some(
        (it) => it.type === "cadre" && it.system.type === "expert" && it.name === doc.name,
      );
      if (!exists) toAdd.push(doc.name);
    }
    if (!toAdd.length) return;

    const pack = await this._getPackItems("titd.cadres", (c) => c.system.type === "expert");
    const created = [];
    for (const name of toAdd) {
      const source = pack.find((c) => c.name === name);
      const data = source
        ? source.toObject()
        : { name, type: "cadre", system: { type: "expert", specialty: name } };
      created.push(data);
    }
    await this.createEmbeddedDocuments("Item", created);
    ui.notifications.info(
      game.i18n.format("TITD.Cell.ExpertAdded", { names: created.map((c) => c.name).join(", ") }),
    );
  }

  _onCreateDescendantDocuments(parent, collection, documents, data, options, userId) {
    super._onCreateDescendantDocuments(parent, collection, documents, data, options, userId);
    if (game.user.id !== userId) return;
    if (options?.skipContainerLoad) return;

    const forLoad = CONFIG.TITD.forLoad[this.type];
    if (!forLoad) return;

    for (const dataItem of data) {
      const config = forLoad[dataItem.type];
      if (!config) continue;

      for (const i of this.items) {
        if (i.type === dataItem.type && i._id !== dataItem._id) i.delete();
      }
      this.update({ [`system.${config.key}`]: dataItem._id });
      this._loadContainer(dataItem, config);
    }
  }

  async _loadContainer(container, config) {
    const toCreate = [];

    for (const arrayKey of config.types) {
      const links = container.system?.[arrayKey] ?? [];
      for (const link of links) {
        let item = null;
        try {
          item = await fromUuid(link.uuid);
        } catch (err) {
          console.warn(`Tribes in the Dark | Could not load linked item ${link.name}`, err);
        }
        if (!item) {
          ui.notifications.warn(
            game.i18n.format("TITD.Errors.Item.NotExist", { type: link.type ?? "", item: link.name }),
          );
          continue;
        }
        const exists = this.items.find(
          (i) =>
            i.name === item.name &&
            i.type === item.type &&
            (i.type !== "ability" || i.system.type === item.system.type),
        );
        if (exists) continue;
        const itemData = item.toObject();
        if (itemData.type === "gear") itemData.system.equipped = false;
        if (itemData.type === "trait") itemData.system.active = false;
        if (itemData.type === "ability") itemData.system.active = false;
        toCreate.push(itemData);
      }
    }

    if (toCreate.length) {
      await this.createEmbeddedDocuments("Item", toCreate, { skipContainerLoad: true });
    }

    if (container.type === "playbook") {
      const updates = {};
      for (const action in this.system.actions) {
        const playbookValue = container.system.actions?.[action] ?? 0;
        if (playbookValue > this.system.actions[action].value) {
          updates[`system.actions.${action}.value`] = playbookValue;
        }
      }
      if (container.system.tribe) updates["system.tribe"] = container.system.tribe;
      const eminences = container.system.eminences ?? [];
      if (eminences.length && !eminences.includes(this.system.eminences.tribal)) {
        updates["system.eminences.tribal"] = eminences[0];
      }
      Object.assign(updates, this._playbookArtUpdates(this.items.get(container._id)?.img ?? container.img));
      if (!foundry.utils.isEmpty(updates)) await this.update(updates);
    }

    if (container.type === "outlook") {
      const eminences = container.system.eminences ?? [];
      if (eminences.length && !eminences.includes(this.system.eminences.outlook)) {
        await this.update({ "system.eminences.outlook": eminences[0] });
      }
    }

    try {
      await this.importContainerContacts(container);
    } catch (err) {
      console.warn("Tribes in the Dark | Importing allies & rivals failed", err);
    }
  }

  _playbookArtUpdates(playbookImg) {
    const { CHARACTER_ICON, CHARACTER_TOKEN, DEFAULT_ICON } = TitdActor;
    const isArt = (img) => PLAYBOOK_ART.test(img ?? "");
    const token = isArt(playbookImg) ? playbookImg.replace("/ink/", "/") : null;
    const updates = {};

    const img = token ? token.replace(INK_ART, "$1ink/$2") : CHARACTER_ICON;
    const replaceable = (current, fallback) =>
      !current || current === fallback || current === DEFAULT_ICON || isArt(current);
    if (replaceable(this.img, CHARACTER_ICON) && this.img !== img) updates.img = img;

    const src = this.prototypeToken?.texture?.src;
    const texture = token ?? CHARACTER_TOKEN;
    if (replaceable(src, CHARACTER_TOKEN) && src !== texture) updates["prototypeToken.texture.src"] = texture;
    return updates;
  }

  async importContainerContacts(container) {
    const toImport = [];
    for (const contact of container.system?.contacts ?? []) {
      if (this.system.contacts?.some((c) => c.name === contact.name)) continue;
      const contactActor = await fromUuid(contact.uuid);
      if (!contactActor) continue;
      if (contactActor.compendium) {
        const existing = game.actors.find(
          (a) => a.type === "npc" && a.name === contactActor.name,
        );
        if (existing) await this.addLinkedActor(existing, { relationship: 1 });
        else toImport.push(contactActor);
      } else {
        await this.addLinkedActor(contactActor, { relationship: 1 });
      }
    }
    if (toImport.length) await this.importActors(toImport, { relationship: 1 });
  }

  async _setClockImage() {
    const progress = this.system.progress;
    const imagePath = `systems/titd/ui/clocks/size-${progress.max}/progress-${progress.value}.svg`;

    const actorUpdates = {};
    if (this.img !== imagePath) actorUpdates.img = imagePath;
    if (this.prototypeToken.texture.src !== imagePath) {
      actorUpdates["prototypeToken.texture.src"] = imagePath;
    }
    if (!foundry.utils.isEmpty(actorUpdates)) await this.update(actorUpdates);

    for (const scene of game.scenes) {
      const updates = scene.tokens
        .filter((t) => t.actorId === this.id && t.texture.src !== imagePath)
        .map((t) => ({ _id: t.id, "texture.src": imagePath }));
      if (updates.length) await scene.updateEmbeddedDocuments("Token", updates);
    }
  }

  async addLinkedActor(actor, extra = {}) {
    if (!actor) return;

    if (actor.uuid === this.uuid) {
      return ui.notifications.error(game.i18n.localize("TITD.Errors.Actor.CantAddYourself"));
    }

    if (this.type === "cell" && actor.type === "fallen" && actor.system.cell !== this.id) {
      await actor.update({ "system.cell": this.id });
    }
    if (this.type === "fallen" && actor.type === "cell") {
      await this.update({ "system.cell": actor.id });
      return actor.addLinkedActor(this);
    }

    const localizeType = game.i18n.localize("TYPES.Actor." + actor.type);
    const supported = CONFIG.TITD.supportedLinks[this.type] ?? {};
    const key = supported[actor.type];

    if (!key) {
      return ui.notifications.error(
        game.i18n.format("TITD.Errors.Actor.NotSupported", {
          type: localizeType,
          actor: actor.name,
        }),
      );
    }

    const container = foundry.utils.deepClone(this.system[key]);
    if (container.some((existing) => existing.id === actor.id)) {
      return ui.notifications.error(game.i18n.localize("TITD.Errors.Actor.ExistsId"));
    }
    if (container.some((existing) => existing.name === actor.name)) {
      ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.ExistsName"));
    }

    if (actor.pack) {
      ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.InPack"));
      return this.importActors([actor], extra);
    }

    const link = { id: actor.id, uuid: actor.uuid, name: actor.name, ...extra };
    if (actor.type === "faction") {
      link.tier = actor.system.tier.value;
      link.status = extra.status ?? actor.system.status;
      link.isOutlook = actor.system.isOutlook;
      link.countsForCellTier = actor.system.countsForCellTier !== false;
    }
    if (actor.type === "clock") {
      link.progress = actor.system.progress;
      link.img = actor.img;
    }
    container.push(link);

    await this.update({ [`system.${key}`]: container });
  }

  async importActors(actors, extra = {}) {
    if (!game.user.hasPermission("ACTOR_CREATE")) {
      return ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.NoPermission"));
    }

    const picked = await this.constructor.pickActors(actors, {
      title: game.i18n.localize("TITD.Link.ImportActor.Title"),
      description: game.i18n.localize("TITD.Link.ImportActor.Description"),
      submit: game.i18n.localize("TITD.Link.ImportActor.Submit"),
      checked: true,
    });
    if (!picked) return;
    const selectedIds = picked.ids;

    const cls = getDocumentClass("Actor");
    for (const source of actors.filter((a) => selectedIds.includes(a.id))) {
      const data = source.toObject();
      if (data.type === "faction") data.system.status = 0;
      const created = await cls.create(data);
      await this.addLinkedActor(created, extra);
    }
  }

  static async pickActors(actors, { title, description, submit, checked = false, newLabel } = {}) {
    const content = await foundry.applications.handlebars.renderTemplate(
      "systems/titd/templates/apps/importActor.hbs",
      { actors, description, checked, newLabel },
    );
    return foundry.applications.api.DialogV2.prompt({
      window: { title },
      content,
      ok: {
        label: submit ?? game.i18n.localize("TITD.Link.Pick.Submit"),
        icon: "fas fa-check",
        callback: (event, button) => ({
          ids: Array.from(button.form.querySelectorAll('input[name="actor"]:checked')).map(
            (el) => el.value,
          ),
          newName: button.form.querySelector('input[name="newName"]')?.value.trim() ?? "",
        }),
      },
      rejectClose: false,
    });
  }

  async pickContacts(extra = {}, { candidates, description } = {}) {
    if (!candidates) {
      const linked = new Set((this.system.contacts ?? []).map((c) => c.id));
      candidates = game.actors
        .filter((a) => a.type === "npc" && !linked.has(a.id))
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    const picked = await this.constructor.pickActors(candidates, {
      title: game.i18n.localize("TITD.Contact.Add"),
      description:
        description ??
        game.i18n.localize(candidates.length ? "TITD.Contact.Pick" : "TITD.Contact.PickNone"),
      newLabel: game.i18n.localize("TITD.Contact.New"),
    });
    if (!picked) return;

    for (const id of picked.ids) {
      let actor = candidates.find((c) => c.id === id);
      if (!actor) continue;
      if (actor.pack) {
        if (!game.user.hasPermission("ACTOR_CREATE")) {
          return ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.NoPermission"));
        }
        actor = await getDocumentClass("Actor").create(actor.toObject());
      }
      await this.addLinkedActor(actor, extra);
    }

    if (picked.newName) {
      if (!game.user.hasPermission("ACTOR_CREATE")) {
        return ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.NoPermission"));
      }
      const npc = await getDocumentClass("Actor").create({ name: picked.newName, type: "npc" });
      await this.addLinkedActor(npc, extra);
      npc.sheet.render(true);
    }
  }

  async playbookContactCandidates() {
    const playbook = this.items.get(this.system.playbook);
    const linkedNames = new Set((this.system.contacts ?? []).map((c) => c.name));
    const linkedIds = new Set((this.system.contacts ?? []).map((c) => c.id));
    const candidates = [];
    for (const contact of playbook?.system?.contacts ?? []) {
      if (linkedNames.has(contact.name)) continue;
      const doc = await fromUuid(contact.uuid);
      if (!doc) continue;
      const world = doc.pack
        ? game.actors.find((a) => a.type === "npc" && a.name === doc.name)
        : doc;
      const actor = world ?? doc;
      if (linkedIds.has(actor.id) || candidates.some((c) => c.id === actor.id)) continue;
      candidates.push(actor);
    }
    return candidates;
  }

  async cellContactCandidates() {
    const linkedNames = new Set((this.system.contacts ?? []).map((c) => c.name));
    const linkedIds = new Set((this.system.contacts ?? []).map((c) => c.id));
    const byName = new Map();
    for (const actor of game.actors) {
      if (actor.type === "npc" && actor.system.cellContact) byName.set(actor.name, actor);
    }
    const packDocs = await this._getPackItems("titd.npcs", (d) => d.system.cellContact);
    for (const doc of packDocs) {
      const world = game.actors.find((a) => a.type === "npc" && a.name === doc.name);
      if (!byName.has(doc.name)) byName.set(doc.name, world ?? doc);
    }
    return [...byName.values()]
      .filter((a) => !linkedNames.has(a.name) && !linkedIds.has(a.id))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  async loadLinkedData() {
    if (!this.sheet?.isEditable) return;
    const keys = CONFIG.TITD.linkedForeign[this.type];
    if (!keys) return;

    for (const key of keys) {
      const container = foundry.utils.deepClone(this.system[key]);
      let changed = false;
      const kept = [];

      for (const link of container) {
        const data = link.uuid ? await fromUuid(link.uuid) : null;
        if (!data) {
          ui.notifications.error(
            game.i18n.format("TITD.Errors.Actor.NotExist", {
              type: "",
              actor: link.name,
            }),
          );
          changed = true;
          continue;
        }
        const updated = { ...link, name: data.name };
        if (key === "relatedFactions") {
          updated.tier = data.system.tier.value;
          updated.status = data.system.status ?? updated.status;
          updated.isOutlook = data.system.isOutlook;
          updated.countsForCellTier = data.system.countsForCellTier !== false;
        } else if (key === "goals") {
          updated.img = data.img;
          updated.progress = data.system.progress;
        }
        if (JSON.stringify(updated) !== JSON.stringify(link)) changed = true;
        kept.push(updated);
      }

      if (changed) await this.update({ [`system.${key}`]: kept });
    }
  }
}
