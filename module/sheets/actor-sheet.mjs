import TitdRollerApp from "../applications/roll.mjs";
import TitdChangeSettings from "../applications/sheet-settings.mjs";
import { activeRules, variantDescription } from "../helpers/rules.mjs";

export class TitdActorSheet extends foundry.appv1.sheets.ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor"],
      width: 450,
      height: 450,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "general" }],
    });
  }

  get template() {
    let sheetTemplate = `systems/titd/templates/actor/${this.actor.type}-sheet.hbs`;
    if (!game.user.isGM && this.actor.limited && this.actor.type === "faction") {
      sheetTemplate = "systems/titd/templates/actor/faction-limited-sheet.hbs";
    }
    return sheetTemplate;
  }

  async getData() {
    this.actor.loadLinkedData();
    const context = await super.getData();

    const TextEditor = foundry.applications.ux.TextEditor.implementation;
    context.enrichedDescription = await TextEditor.enrichHTML(this.object.system.description, {
      async: true,
      secrets: this.actor.isOwner,
    });

    context.system = context.actor.system;
    context.flags = context.actor.flags;
    context.config = CONFIG.TITD;
    context.isGM = game.user.isGM;
    context.rules = activeRules();

    context.items = this.actor.items
      .map((item) => {
        const data = item.toObject(false);
        for (const key of Object.keys(item.system)) {
          if (!(key in item.system.schema.fields)) data.system[key] = item.system[key];
        }
        data.displayDescription =
          "variants" in item.system.schema.fields
            ? variantDescription(item.system, context.rules)
            : item.system.description;
        return data;
      })
      .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

    return context;
  }

  _getHeaderButtons() {
    const buttons = super._getHeaderButtons();

    buttons.unshift({
      label: game.i18n.localize("TITD.Roll.Button"),
      class: "titd-dice-sheet",
      icon: "fas fa-dice",
      onclick: () => new TitdRollerApp({ actor: this.actor }).render(true),
    });

    if (!this.actor.testUserPermission(game.user, "OBSERVER")) return buttons;
    if (!CONFIG.TITD.settingsSupported.includes(this.actor.type)) return buttons;

    buttons.unshift({
      label: game.i18n.localize("TITD.Settings.HeaderButton"),
      class: "titd-settings-sheet",
      icon: "fa-solid fa-screwdriver-wrench",
      onclick: () => new TitdChangeSettings(this.actor, { system: this.actor.system }).render(true),
    });

    return buttons;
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

    html.find(".set-relationship").each(function () {
      const value = Number(this.dataset.value);
      this.classList.add(CONFIG.TITD.relationshipClasses[value] ?? "neutral");
    });

    html.find("input.show-link").each(function () {
      if (this.dataset.value === "true") this.checked = true;
    });

    const resizeAutoGrow = function () {
      if (this.offsetParent !== null) {
        this.style.height = "auto";
        this.style.height = this.scrollHeight + 5 + "px";
      }
    };
    setTimeout(() => html.find("textarea.auto-grow").each(resizeAutoGrow), 0);
    html.find("textarea.auto-grow").on("input", resizeAutoGrow);
    html.find(".sheet-tabs .item").on("click", () => {
      setTimeout(() => html.find("textarea.auto-grow").each(resizeAutoGrow), 0);
    });

    html.find(".item-name").click((ev) => {
      const li = ev.currentTarget.closest(".item");
      const summary = li?.getElementsByClassName("item-summary")[0];
      if (summary) {
        summary.style.height = summary.classList.contains("active")
          ? "0"
          : `${summary.scrollHeight}px`;
        summary.classList.toggle("active");
      }
    });

    html.on("click", "a.actor-open[data-uuid]", this._onClickLink.bind(this));
    html.on("change", ".show-link", this._onShowLinkChange.bind(this));

    html.find(".item-show").click((ev) => {
      const itemId = ev.currentTarget.closest(".item").dataset.itemId;
      const item = this.actor.items.get(itemId);
      if (item) return item.show();
    });

    if (!this.isEditable) return;

    this._addTrackClearButtons(html);
    html.on("click", "a.track-clear", this._onTrackClear.bind(this));
    html.find(".value-step-block > .value-step").click(this._onDotChange.bind(this));
    html.find(".item-checkbox").click(this._onItemCheckbox.bind(this));
    html.find(".item-create").click(this._onItemCreate.bind(this));

    html.find(".item-edit").click((ev) => {
      const li = ev.currentTarget.closest(".item");
      const item = this.actor.items.get(li.dataset.itemId);
      item?.sheet.render(true);
    });

    html.find(".item-delete").click((ev) => {
      const li = ev.currentTarget.closest(".item");
      const item = this.actor.items.get(li?.dataset.itemId);
      return item?.delete();
    });

    html.on("click", "a.actor-delete", this._onRemoveLink.bind(this));
    html.find(".rollable").click(this._onRoll.bind(this));
    html.on("click", "i.set-relationship", this._onChangeRelationship.bind(this));
    html.on("change", "select.set-status", this._onChangeStatus.bind(this));
    html.find(".toggle-box").click(this._onToggleBox.bind(this));
    html.find(".add-goal").click(this._onAddGoal.bind(this));

    if (this.actor.isOwner) {
      const handler = (ev) => this._onDragStart(ev);
      html.find("li.item").each((i, li) => {
        if (li.classList.contains("inventory-header")) return;
        li.setAttribute("draggable", true);
        li.addEventListener("dragstart", handler, false);
      });
    }
  }

  async _onClickLink(event) {
    event.preventDefault();
    const uuid = event.currentTarget.dataset.uuid;
    const content = await fromUuid(uuid);
    content?.sheet.render(true);
  }

  _onRemoveLink(event) {
    const button = event.currentTarget;
    const item = button.closest("li.item");
    const targetId = item.dataset.id;
    const block = button.closest(".items-list");
    const key = block.dataset.array;
    const newArray = this.actor.system[key].filter((link) => link.id !== targetId);
    this.actor.update({ [`system.${key}`]: newArray });
  }

  async _onItemCreate(event) {
    event.preventDefault();
    const header = event.currentTarget;
    const type = header.dataset.type;
    const system = {};
    for (const [k, v] of Object.entries(header.dataset)) {
      if (k.startsWith("system")) {
        const key = k.slice(6);
        system[key.charAt(0).toLowerCase() + key.slice(1)] = v;
      }
    }
    const itemData = {
      name: header.dataset.name || game.i18n.localize(`TYPES.Item.${type}`),
      type,
      system,
    };
    const cls = getDocumentClass("Item");
    const item = await cls.create(itemData, { parent: this.actor });
    if (header.dataset.open === "true") item?.sheet.render(true);
    return item;
  }

  _onRoll(event) {
    event.preventDefault();
    const dataset = event.currentTarget.dataset;
    new TitdRollerApp({
      type: dataset.rollType,
      actor: this.actor,
      note: dataset.rollNote,
    }).render(true);
  }

  async _onDotChange(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const index = Number(element.dataset.index);
    const parent = element.parentNode;
    const steps = parent.querySelectorAll(".value-step");
    const key = parent.dataset.key;
    const current = Number(parent.dataset.value) || 0;

    let value = index + 1;
    if (value === current) value = index;

    steps.forEach((step, i) => step.classList.toggle("active", i < value));
    parent.dataset.value = value;

    const itemId = parent.dataset.itemId;
    if (itemId) {
      const item = this.actor.items.get(itemId);
      return item?.update({ [key]: value });
    }
    await this.actor.update({ [key]: value });
  }

  _addTrackClearButtons(html) {
    const title = game.i18n.localize("TITD.Track.Clear");
    const make = (key, itemId) => {
      const a = document.createElement("a");
      a.className = "track-clear";
      a.title = title;
      a.dataset.key = key;
      if (itemId) a.dataset.itemId = itemId;
      a.innerHTML = '<i class="fas fa-rotate-left"></i>';
      return a;
    };

    html.find(".value-step-block").each((i, block) => {
      if (!block.dataset.key) return;
      if (!block.querySelector(".value-tooth, .value-box")) return;
      if (block.classList.contains("upgrade-boxes")) return;
      if (block.firstElementChild?.classList.contains("track-clear")) return;
      block.prepend(make(block.dataset.key, block.dataset.itemId));
    });

    const extra = [
      [".uses-boxes", "system.eminences.uses.value"],
      [".resource-boxes", "system.resources.value"],
    ];
    for (const [selector, key] of extra) {
      html.find(selector).each((i, block) => {
        if (block.firstElementChild?.classList.contains("track-clear")) return;
        block.prepend(make(key));
      });
    }
  }

  async _onAddGoal(event) {
    event.preventDefault();
    if (!game.user.hasPermission("ACTOR_CREATE")) {
      return ui.notifications.warn(game.i18n.localize("TITD.Errors.Actor.NoPermission"));
    }
    const sizes = [4, 6, 8, 10, 12]
      .map((n) => `<option value="${n}"${n === 4 ? " selected" : ""}>${n}</option>`)
      .join("");
    const content = `
      <div class="form-group">
        <label>${game.i18n.localize("TITD.Goal.Name")}</label>
        <div class="form-fields"><input type="text" name="name" autofocus /></div>
      </div>
      <div class="form-group">
        <label>${game.i18n.localize("TITD.Clock.Size")}</label>
        <div class="form-fields"><select name="size">${sizes}</select></div>
      </div>`;
    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Goal.Add") },
      content,
      ok: {
        label: game.i18n.localize("TITD.Goal.Create"),
        icon: "fas fa-check",
        callback: (ev, button) => ({
          name: button.form.querySelector('[name="name"]').value.trim(),
          size: Number(button.form.querySelector('[name="size"]').value) || 4,
        }),
      },
      rejectClose: false,
    });
    if (!result) return;
    const name = result.name || game.i18n.localize("TITD.Goal.DefaultName");
    const clock = await getDocumentClass("Actor").create({
      name,
      type: "clock",
      system: { progress: { value: 0, max: result.size } },
    });
    await this.actor.addLinkedActor(clock);
  }

  async _onTrackClear(event) {
    event.preventDefault();
    const { key, itemId } = event.currentTarget.dataset;
    if (!key) return;
    if (itemId) {
      const item = this.actor.items.get(itemId);
      return item?.update({ [key]: 0 });
    }
    await this.actor.update({ [key]: 0 });
  }

  async _onToggleBox(event) {
    event.preventDefault();
    const key = event.currentTarget.dataset.key;
    const current = foundry.utils.getProperty(this.actor, key);
    const updates = { [key]: !current };

    if (key === "system.armor.heavy" && !current) updates["system.armor.armor"] = true;
    if (key === "system.armor.armor" && current) updates["system.armor.heavy"] = false;

    await this.actor.update(updates);
  }

  async _onItemCheckbox(event) {
    const element = event.currentTarget;
    const key = element.dataset.key;
    const li = element.closest(".item");
    const item = this.actor.items.get(li.dataset.itemId);
    if (!item) return;
    const checked = !item.system[key];
    await item.update({ [`system.${key}`]: checked });
  }

  async _onChangeRelationship(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const currentValue = Number(element.dataset.value);
    const block = element.closest(".items-list");
    const key = block?.dataset.array ?? "contacts";
    const contacts = foundry.utils.deepClone(this.actor.system[key]);
    const index = Number(element.dataset.index);
    contacts[index].relationship = currentValue < 3 ? currentValue + 1 : 0;
    await this.actor.update({ [`system.${key}`]: contacts });
  }

  async _onChangeStatus(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const status = Number(element.value);
    const index = Number(element.dataset.index);
    const related = foundry.utils.deepClone(this.actor.system.relatedFactions);
    related[index].status = status;

    if (this.actor.type === "cell") {
      const faction = await fromUuid(related[index].uuid);
      if (faction?.type === "faction" && faction.isOwner) {
        await faction.update({ "system.status": status });
      }
    }

    await this.actor.update({ "system.relatedFactions": related });
  }

  async _onShowLinkChange(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const index = Number(element.dataset.index);
    const parent = element.closest("ol.items-list");
    const name = parent.dataset.array;
    const array = foundry.utils.deepClone(this.actor.system[name]);
    array[index].show = element.checked;
    await this.actor.update({ [`system.${name}`]: array });
  }

  async _onDropActor(event, data) {
    if (!this.isEditable) return;
    const cls = getDocumentClass("Actor");
    const sourceActor = await cls.fromDropData(data);
    return this.actor.addLinkedActor(sourceActor);
  }
}
