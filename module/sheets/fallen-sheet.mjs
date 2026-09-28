import { TitdActorSheet } from "./actor-sheet.mjs";
import TitdRollerApp from "../applications/roll.mjs";
import { RULES, ruleEnabled } from "../helpers/rules.mjs";
import { contentEnabled } from "../helpers/content.mjs";

export class TitdFallenSheet extends TitdActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["titd", "sheet", "actor", "fallen"],
      width: 1000,
      height: 860,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "bio" }],
    });
  }

  async getData() {
    const context = await super.getData();
    this._prepareItems(context);

    const system = this.actor.system;
    const playbook = context.playbook;
    const outlook = context.outlook;

    const tribalKeys = playbook?.system.eminences?.length
      ? playbook.system.eminences
      : Object.keys(CONFIG.TITD.tribalEminences);
    context.tribalEminenceOptions = Object.fromEntries(
      tribalKeys.map((k) => [k, CONFIG.TITD.eminences[k] ?? k]),
    );
    const outlookKeys = outlook?.system.eminences?.length
      ? outlook.system.eminences
      : Object.keys(CONFIG.TITD.outlookEminences);
    context.outlookEminenceOptions = Object.fromEntries(
      outlookKeys.map((k) => [k, CONFIG.TITD.eminences[k] ?? k]),
    );

    context.nonTribal = CONFIG.TITD.nonTribal.includes(system.tribe);
    context.awakened = this.actor.items.some(
      (i) => i.type === "ability" && i.name === "Awakened Dreamer" && i.system.active,
    );
    if (context.nonTribal) context.tribalEminenceOptions = context.outlookEminenceOptions;

    context.tribeLabel = CONFIG.TITD.tribes[system.tribe]
      ? game.i18n.localize(CONFIG.TITD.tribes[system.tribe])
      : system.tribe;

    const usesBreak = CONFIG.TITD.breakTribes.includes(system.tribe);
    context.crimeLabel = usesBreak ? "TITD.Breaks.Break" : "TITD.Crimes.Crime";
    context.crimeOptions = usesBreak ? CONFIG.TITD.breaks : CONFIG.TITD.crimes;
    context.backgroundLabel = CONFIG.TITD.nonTribal.includes(system.tribe)
      ? "TITD.Fallen.BackgroundPlain"
      : "TITD.Fallen.Background";

    const synthesisChosen = this.actor.items.some(
      (i) => i.type === "ability" && i.name === "Synthesis" && i.system.active,
    );
    context.technosmith = system.tribe === "keeper" && !synthesisChosen;

    context.playbookOptions = await this._containerOptions("playbook", "titd.playbooks", playbook);
    context.outlookOptions = await this._containerOptions("outlook", "titd.outlooks", outlook);
    context.cellActor = system.cellActor;
    context.xpTrigger = playbook?.system.exp ?? "";
    context.outlookXpTrigger = outlook?.system.exp ?? "";
    context.backgrounds = playbook?.system.backgrounds ?? [];
    context.backgroundsOpen = Boolean(this.actor.getFlag("titd", "backgroundsOpen"));

    context.questCapSet = system.load.questResources !== null;

    const invoked = new Set(system.traumaInvoked ?? []);
    context.traumas = (system.trauma ?? []).map((name) => ({ name, invoked: invoked.has(name) }));

    if (context.rules.harm) context.altHarm = this._altHarmContext(system.altHarm);

    context.rulesInPlay = Object.entries(RULES)
      .filter(([key, rule]) => rule.implemented && context.rules[key])
      .map(([, rule]) => game.i18n.localize(rule.name.replace(/\.Name$/, ".Short")));

    if (context.rules.advancementClocks) context.advancement = this._advancementContext(system);

    context.projects = system.downtime.projects.map((p, index) => ({ ...p, index }));
    context.clockSizes = Object.keys(CONFIG.TITD.clockTypes).map(Number);

    return context;
  }

  _altHarmContext(harm) {
    const powered = new Set(harm.powered ?? []);
    const discount = harm.powerDiscount ?? 0;
    const cost = (level) => Math.max(0, level - discount);
    const rows = [];
    const slotRows = (level, list, slots, label) => {
      const entries = harm[list] ?? [];
      const count = Math.max(slots, entries.length);
      for (let i = 0; i < count; i++) {
        const key = `${list}.${i}`;
        const name = entries[i] ?? "";
        const superficial = list === "superficial";
        rows.push({
          key,
          level,
          levelLabel: `TITD.Fallen.Harms.Alt.${label}`,
          first: i === 0,
          addable: superficial && i === 0,
          superficial,
          name,
          input: `system.altHarm.${list}.${i}`,
          placeholder: i === 0 ? `TITD.Fallen.Harms.Alt.${label}` : "",
          filled: Boolean(name),
          powered: Boolean(name) && powered.has(key),
          cost: cost(level),
          removable: Boolean(name) || (superficial && i > 0),
        });
      }
    };
    slotRows(1, "superficial", 1, "Superficial");
    slotRows(2, "lasting", harm.lastingSlots ?? 2, "Lasting");
    slotRows(3, "severe", harm.severeSlots ?? 1, "Severe");
    rows.push({
      key: "fatal",
      level: 4,
      levelLabel: "TITD.Fallen.Harms.Alt.Fatal",
      first: true,
      name: harm.fatal,
      input: "system.altHarm.fatal",
      placeholder: "TITD.Fallen.Harms.Alt.Fatal",
      filled: Boolean(harm.fatal),
      powered: Boolean(harm.fatal) && powered.has("fatal"),
      cost: cost(4),
      stabilize: Boolean(harm.stabilize),
      removable: Boolean(harm.fatal),
    });
    const scarsInvoked = new Set(harm.scarsInvoked ?? []);
    const scars = (harm.scars ?? []).map((name, index) => ({
      index,
      name,
      invoked: Boolean(name) && scarsInvoked.has(index),
    }));
    return {
      rows,
      scars,
      healing: harm.healing,
      discount,
      superficialCount: (harm.superficial ?? []).filter(Boolean).length,
      hasSession: (harm.powered ?? []).length > 0 || (harm.scarsInvoked ?? []).length > 0,
    };
  }

  async _containerOptions(type, packId, current) {
    const options = [];
    const offered = (requires, name) => contentEnabled(requires) || name === current?.name;
    const pack = game.packs.get(packId);
    if (pack) {
      const index = await pack.getIndex({ fields: ["system.requires"] });
      for (const entry of index.contents.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))) {
        if (!offered(entry.system?.requires, entry.name)) continue;
        options.push({ uuid: entry.uuid, name: entry.name });
      }
    }
    for (const item of game.items.filter((i) => i.type === type)) {
      if (!offered(item.system.requires, item.name)) continue;
      if (!options.some((o) => o.name === item.name)) {
        options.push({ uuid: item.uuid, name: item.name });
      }
    }
    for (const o of options) o.selected = current ? o.name === current.name : false;
    return options;
  }

  _prepareItems(context) {
    let playbook;
    let outlook;
    const abilities = [];
    const aspects = [];
    const formulas = [];
    const traits = [];
    const gearPlaybook = [];
    const gearBasic = [];
    const rituals = [];

    for (const i of context.items) {
      i.img = i.img || CONST.DEFAULT_TOKEN;

      switch (i.type) {
        case "playbook":
          if (i._id === this.actor.system.playbook) playbook = i;
          break;
        case "outlook":
          if (i._id === this.actor.system.outlook) outlook = i;
          break;
        case "ability":
          if (i.system.type === "aspect") aspects.push(i);
          else if (i.system.type === "formula") formulas.push(i);
          else abilities.push(i);
          break;
        case "trait":
          traits.push(i);
          break;
        case "gear":
          if (i.system.type === "playbook") gearPlaybook.push(i);
          else gearBasic.push(i);
          break;
        case "ritual":
          rituals.push(i);
          break;
      }
    }

    const byName = (a, b) => a.name.localeCompare(b.name);
    context.playbook = playbook;
    context.outlook = outlook;
    context.abilities = abilities.sort(byName);
    context.aspects = aspects.sort(byName);
    context.formulas = formulas.sort(byName);
    context.traits = traits.sort(byName);
    context.gearPlaybook = gearPlaybook.sort(byName);
    context.gearBasic = gearBasic.sort((a, b) => {
      const order = ["gear", "tool", "weapon", "armor"];
      const diff = order.indexOf(a.system.category) - order.indexOf(b.system.category);
      return diff !== 0 ? diff : byName(a, b);
    });
    context.rituals = rituals.sort(byName);
  }

  activateListeners(html) {
    super.activateListeners(html);
    if (!this.isEditable) return;

    html.find(".add-trauma").click(this._onAddTrauma.bind(this));
    html.find(".remove-trauma").click(this._onRemoveTrauma.bind(this));
    html.find(".invoke-trauma").click(this._onInvokeTrauma.bind(this));
    html.find(".reset-invoked").click(async (ev) => {
      ev.preventDefault();
      await this.actor.update({ "system.traumaInvoked": [] });
    });
    html.find(".eminence-use").click(this._onEminenceUse.bind(this));
    html.find(".open-rules-journal").click(this._onOpenRulesJournal.bind(this));
    html.find(".edge-change").click(async (ev) => {
      ev.preventDefault();
      const delta = Number(ev.currentTarget.dataset.delta) || 0;
      await this.actor.update({ "system.edge": Math.max(0, (this.actor.system.edge ?? 0) + delta) });
    });
    html.find(".edge-eminence").click(async (ev) => {
      ev.preventDefault();
      const uses = this.actor.system.eminences.uses;
      if (uses.value >= uses.max) {
        return ui.notifications.warn(game.i18n.localize("TITD.Roll.Bonus.NoEminenceUses"));
      }
      await this.actor.update({
        "system.eminences.uses.value": uses.value + 1,
        "system.edge": (this.actor.system.edge ?? 0) + 1,
      });
    });
    html.find(".harm-add").click(this._onHarmAdd.bind(this));
    html.find(".harm-remove").click(this._onHarmRemove.bind(this));
    html.find(".harm-invoke").click(this._onHarmInvoke.bind(this));
    html.find(".harm-power").click(this._onHarmPowerThrough.bind(this));
    html.find(".harm-stabilize").click(this._onHarmStabilize.bind(this));
    html.find(".harm-heal").click(this._onHarmHeal.bind(this));
    html.find(".harm-downtime").click(async (ev) => {
      ev.preventDefault();
      await this.actor.update({ "system.altHarm.superficial": [] });
    });
    html.find(".harm-new-session").click(async (ev) => {
      ev.preventDefault();
      await this.actor.update({ "system.altHarm.powered": [], "system.altHarm.scarsInvoked": [] });
    });
    html.find(".scar-invoke").click(this._onScarInvoke.bind(this));
    html.find(".scar-remove").click(this._onScarRemove.bind(this));
    html.find(".downtime-begin").click(this._onDowntimeBegin.bind(this));
    html.find(".downtime-extra").click(this._onDowntimeExtra.bind(this));
    html.find(".downtime-activity").click(this._onDowntimeActivity.bind(this));
    html.find(".adv-clock > .adv-step").click(this._onAdvancementStep.bind(this));
    html.find(".adv-clear").click(this._onAdvancementClear.bind(this));
    html.find(".advancement-spend").click(this._onAdvancementSpend.bind(this));
    html.find(".advancement-add").click(async (ev) => {
      ev.preventDefault();
      await this.actor.update({ "system.advancement.clocks": [...this.actor.system.advancement.clocks, 0] });
    });
    html.find(".add-project").click(async (ev) => {
      ev.preventDefault();
      await this.actor.addProject();
    });
    html.find(".project-field").change(this._onProjectField.bind(this));
    html.find(".project-roll").click(this._onProjectRoll.bind(this));
    html.find(".project-delete").click(this._onProjectDelete.bind(this));
    html.find(".project-clock > .supply-step").click(this._onProjectClock.bind(this));
    html.find(".project-clear").click((ev) => this._updateProject(ev, { clock: { value: 0 } }));
    html.find(".add-aspect").click((ev) => this._onPickAbilities(ev, "aspect"));
    html.find(".add-formula").click((ev) => this._onPickAbilities(ev, "formula"));
    html.find("select.select-container").change(this._onSelectContainer.bind(this));
    html.find("details.backgrounds-ref").on("toggle", (ev) => {
      this.actor.update({ "flags.titd.backgroundsOpen": ev.currentTarget.open }, { render: false });
    });
    html.find(".add-contact").click(async (ev) => {
      ev.preventDefault();
      const candidates = await this.actor.playbookContactCandidates();
      const playbook = this.actor.items.get(this.actor.system.playbook);
      let key = "TITD.Contact.PickPlaybook";
      if (!playbook) key = "TITD.Contact.PickNoPlaybook";
      else if (!candidates.length) key = "TITD.Contact.PickPlaybookNone";
      await this.actor.pickContacts(
        { relationship: 1 },
        { candidates, description: game.i18n.format(key, { playbook: playbook?.name ?? "" }) },
      );
    });
    html.find(".container-edit").click((ev) => {
      ev.preventDefault();
      const item = this.actor.items.get(ev.currentTarget.dataset.itemId);
      item?.sheet.render(true);
    });
    html.find(".cell-unlink").click(async (ev) => {
      ev.preventDefault();
      const cell = this.actor.system.cellActor;
      if (cell) await cell.removeMember(this.actor.id);
      else await this.actor.update({ "system.cell": null });
    });
  }

  async _onAddTrauma(event) {
    event.preventDefault();
    await this.actor.chooseTrauma();
  }

  async _onRemoveTrauma(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const traumas = [...this.actor.system.trauma];
    const [removed] = traumas.splice(index, 1);
    const invoked = (this.actor.system.traumaInvoked ?? []).filter((t) => t !== removed);
    await this.actor.update({ "system.trauma": traumas, "system.traumaInvoked": invoked });
  }

  async _onInvokeTrauma(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const name = this.actor.system.trauma[index];
    if (!name) return;
    const invoked = [...(this.actor.system.traumaInvoked ?? [])];
    if (invoked.includes(name)) {
      return ui.notifications.info(game.i18n.localize("TITD.Fallen.Traumas.Invoked"));
    }
    invoked.push(name);
    await this.actor.update({ "system.traumaInvoked": invoked });
    await this.actor.gainXp("playbook");
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: game.i18n.format("TITD.Fallen.Traumas.InvokedMessage", {
        actor: this.actor.name,
        trauma: game.i18n.has(name) ? game.i18n.localize(name) : name,
      }),
    });
  }

  async _onOpenRulesJournal(event) {
    event.preventDefault();
    const name = event.currentTarget.dataset.journal;
    let journal = game.journal.getName(name);
    if (!journal) {
      const pack = game.packs.get("titd.rules");
      const entry = pack?.index.find((e) => e.name === name);
      if (entry) journal = await pack.getDocument(entry._id);
    }
    if (!journal) return ui.notifications.warn(game.i18n.localize("TITD.Fallen.RulesRef.NoJournal"));
    journal.sheet.render(true);
  }

  _harmSlot(key) {
    const harm = this.actor.system.altHarm;
    if (key === "fatal") return { list: "fatal", index: null, name: harm.fatal, level: 4 };
    const [list, idx] = key.split(".");
    const index = Number(idx);
    const level = { superficial: 1, lasting: 2, severe: 3 }[list];
    return { list, index, name: harm[list]?.[index] ?? "", level };
  }

  async _markPlaybookXp() {
    await this.actor.gainXp("playbook");
  }

  _harmChat(key, data) {
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: game.i18n.format(`TITD.Fallen.Harms.Alt.${key}`, { actor: this.actor.name, ...data }),
    });
  }

  async _onHarmAdd(event) {
    event.preventDefault();
    const list = event.currentTarget.dataset.list;
    const entries = [...(this.actor.system.altHarm[list] ?? [])];
    if (entries.length && !entries[entries.length - 1]) return;
    entries.push("");
    await this.actor.update({ [`system.altHarm.${list}`]: entries });
  }

  async _onHarmRemove(event) {
    event.preventDefault();
    const key = event.currentTarget.dataset.key;
    const { list, index } = this._harmSlot(key);
    const update = {
      "system.altHarm.powered": (this.actor.system.altHarm.powered ?? []).filter((k) => k !== key),
    };
    if (list === "fatal") update["system.altHarm.fatal"] = "";
    else {
      const entries = [...this.actor.system.altHarm[list]];
      if (list === "superficial") entries.splice(index, 1);
      else entries[index] = "";
      update[`system.altHarm.${list}`] = entries;
    }
    await this.actor.update(update);
  }

  async _onHarmInvoke(event) {
    event.preventDefault();
    const key = event.currentTarget.dataset.key;
    const { list, index, name } = this._harmSlot(key);
    if (!name) return;
    await this._markPlaybookXp();
    if (list === "superficial") {
      const entries = [...this.actor.system.altHarm.superficial];
      entries.splice(index, 1);
      await this.actor.update({ "system.altHarm.superficial": entries });
    }
    this._harmChat("InvokedMessage", { harm: name });
  }

  async _onHarmPowerThrough(event) {
    event.preventDefault();
    const key = event.currentTarget.dataset.key;
    const harm = this.actor.system.altHarm;
    const { list, index, name, level } = this._harmSlot(key);
    if (!name) return;
    const cost = Math.max(0, level - (harm.powerDiscount ?? 0));
    await this.actor.addStress(cost);
    if (list === "superficial") {
      const entries = [...harm.superficial];
      entries.splice(index, 1);
      await this.actor.update({ "system.altHarm.superficial": entries });
    } else if (!harm.powered.includes(key)) {
      await this.actor.update({ "system.altHarm.powered": [...harm.powered, key] });
    }
    this._harmChat("PoweredMessage", { harm: name, level, cost });
  }

  async _onHarmStabilize(event) {
    event.preventDefault();
    const name = this.actor.system.altHarm.fatal;
    if (!name) return;
    await this.actor.addStress(3);
    this._harmChat("StabilizedMessage", { harm: name });
  }

  async _onHarmHeal(event) {
    event.preventDefault();
    return this._recoverDialog();
  }

  async _recoverDialog() {
    const cell = this.actor.system.cellActor;
    const sanctuary = cell?.system.focuses.sanctuary.value ?? 0;
    const tier = cell?.system.tier.value ?? 0;
    const infirmary = Boolean(
      cell?.items.some(
        (i) => i.type === "upgrade" && i.name === "Infirmary" && i.system.boxes.value > 0,
      ),
    );
    const healerExpert = cell?.items.find(
      (i) => i.type === "cadre" && i.system.type === "expert" && i.name === "Healer",
    );
    const sanctuaryTicks = cell ? (ruleEnabled("downtime") ? sanctuary + 1 : Math.max(1, sanctuary)) : 1;
    const abilityTicks = [];
    const active = (name) =>
      this.actor.items.some((i) => i.type === "ability" && i.name === name && i.system.active);
    if (active("Scrounger's Resilience")) abilityTicks.push({ name: "Scrounger's Resilience", ticks: 1 });

    const content = await foundry.applications.handlebars.renderTemplate(
      "systems/titd/templates/apps/recover.hbs",
      {
        hasCell: Boolean(cell),
        sanctuaryTicks,
        infirmary,
        healerDefault: infirmary || Boolean(healerExpert),
        healerQuality: healerExpert?.system.quality ?? tier + 1,
        healerSource: infirmary
          ? "TITD.Fallen.Harms.Alt.Recover.HealerInfirmary"
          : healerExpert
            ? "TITD.Fallen.Harms.Alt.Recover.HealerExpert"
            : "TITD.Fallen.Harms.Alt.Recover.HealerAcquired",
        abilityTicks,
      },
    );

    const total = (form) => {
      const where = form.querySelector("[name=where]");
      const option = where.selectedOptions[0];
      let ticks = Number(option?.dataset.ticks) || 0;
      for (const row of form.querySelectorAll(".row[data-when]")) {
        const applies = row.dataset.when === where.value;
        row.classList.toggle("inactive", !applies);
        if (applies) ticks += Number(row.querySelector("[data-ticks]")?.dataset.ticks) || 0;
      }
      if (form.querySelector("[name=healer]").checked) {
        ticks += Math.max(0, Number(form.querySelector("[name=healerQuality]").value) || 0);
      }
      for (const el of form.querySelectorAll(".row:not([data-when]) .fixed[data-ticks]")) {
        ticks += Number(el.dataset.ticks) || 0;
      }
      ticks += Math.max(0, Number(form.querySelector("[name=extra]").value) || 0);
      form.querySelector(".total-value").textContent = ticks;
      return ticks;
    };

    const ticks = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Harms.Alt.Heal") },
      content,
      render: (ev, dialog) => {
        const form = (dialog.element ?? dialog).querySelector(".recover-form");
        total(form);
        form.addEventListener("change", () => total(form));
        form.addEventListener("input", () => total(form));
      },
      ok: {
        label: game.i18n.localize("TITD.Fallen.Harms.Alt.HealButton"),
        callback: (ev, button) => total(button.form.querySelector(".recover-form")),
      },
      rejectClose: false,
    });
    if (ticks === null || ticks === undefined) return;
    await this.actor.applyHealingTicks(ticks);
    this._harmChat("RecoverMessage", { ticks });
  }

  async _onScarInvoke(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const harm = this.actor.system.altHarm;
    const name = harm.scars[index];
    if (!name) return;
    if (harm.scarsInvoked.includes(index)) {
      return ui.notifications.info(game.i18n.localize("TITD.Fallen.Harms.Alt.ScarInvoked"));
    }
    await this._markPlaybookXp();
    await this.actor.update({ "system.altHarm.scarsInvoked": [...harm.scarsInvoked, index] });
    this._harmChat("ScarInvokedMessage", { scar: name });
  }

  async _onScarRemove(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const harm = this.actor.system.altHarm;
    const scars = [...harm.scars];
    scars.splice(index, 1);
    const scarsInvoked = harm.scarsInvoked
      .filter((i) => i !== index)
      .map((i) => (i > index ? i - 1 : i));
    await this.actor.update({
      "system.altHarm.scars": scars,
      "system.altHarm.scarsInvoked": scarsInvoked,
    });
  }

  _downtimeChat(key, data = {}, extra = "") {
    const title = game.i18n.localize(`TITD.Fallen.Downtime.${key}`);
    const body = game.i18n.format(`TITD.Fallen.Downtime.${key}Message`, { actor: this.actor.name, ...data });
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `<div class="titd-downtime"><h3>${title}</h3>${body}${extra}</div>`,
    });
  }

  async _spendCellResources(amount = 1) {
    const cell = this.actor.system.cellActor;
    if (!cell) return false;
    const res = cell.system.resources;
    if (res.value + amount > res.max) return false;
    await cell.update({ "system.resources.value": res.value + amount });
    return true;
  }

  async _useActivity() {
    const a = this.actor.system.downtime.activities;
    if (a.value < a.max) {
      await this.actor.update({ "system.downtime.activities.value": a.value + 1 });
      return true;
    }
    const alt = ruleEnabled("downtime");
    const choice = await foundry.applications.api.DialogV2.wait({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.ExtraTitle") },
      content: `<p>${game.i18n.localize(alt ? "TITD.Fallen.Downtime.ExtraPrompt" : "TITD.Fallen.Downtime.ExtraPromptCore")}</p>`,
      buttons: [
        { action: "resource", label: game.i18n.localize("TITD.Fallen.Downtime.ExtraResource"), default: true },
        { action: "favor", label: game.i18n.localize(alt ? "TITD.Fallen.Downtime.ExtraFavor" : "TITD.Fallen.Downtime.ExtraFavorCore") },
        { action: "cancel", label: game.i18n.localize("Cancel") },
      ],
      rejectClose: false,
    });
    if (!choice || choice === "cancel") return false;
    if (choice === "resource" && !(await this._spendCellResources(1))) {
      ui.notifications.warn(game.i18n.localize("TITD.Fallen.Downtime.NoResources"));
    }
    await this.actor.update({
      "system.downtime.activities.max": a.max + 1,
      "system.downtime.activities.value": a.value + 1,
    });
    return true;
  }

  async _onDowntimeExtra(event) {
    event.preventDefault();
    const a = this.actor.system.downtime.activities;
    const alt = ruleEnabled("downtime");
    const choice = await foundry.applications.api.DialogV2.wait({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.ExtraTitle") },
      content: `<p>${game.i18n.localize(alt ? "TITD.Fallen.Downtime.ExtraPrompt" : "TITD.Fallen.Downtime.ExtraPromptCore")}</p>`,
      buttons: [
        { action: "resource", label: game.i18n.localize("TITD.Fallen.Downtime.ExtraResource"), default: true },
        { action: "favor", label: game.i18n.localize(alt ? "TITD.Fallen.Downtime.ExtraFavor" : "TITD.Fallen.Downtime.ExtraFavorCore") },
        { action: "cancel", label: game.i18n.localize("Cancel") },
      ],
      rejectClose: false,
    });
    if (!choice || choice === "cancel") return;
    if (choice === "resource" && !(await this._spendCellResources(1))) {
      ui.notifications.warn(game.i18n.localize("TITD.Fallen.Downtime.NoResources"));
    }
    await this.actor.update({ "system.downtime.activities.max": a.max + 1 });
  }

  async _onDowntimeBegin(event) {
    event.preventDefault();
    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Begin") },
      content: `<p>${game.i18n.localize("TITD.Fallen.Downtime.BeginPrompt")}</p>`,
      rejectClose: false,
    });
    if (!confirmed) return;
    const update = {
      "system.armor.special": false,
      "system.downtime.activities.value": 0,
      "system.downtime.activities.max": 2,
      "system.edge": 0,
    };
    if (ruleEnabled("harm")) update["system.altHarm.superficial"] = [];
    await this.actor.update(update);
    this._downtimeChat("Begin");
  }

  async _onDowntimeActivity(event) {
    event.preventDefault();
    const kind = event.currentTarget.dataset.kind;
    const alt = ruleEnabled("downtime");
    switch (kind) {
      case "diversion":
        return new TitdRollerApp({ actor: this.actor, type: "diversion" }).render(true);
      case "ritual":
        return this._downtimeRoll("ritual");
      case "project":
        return this._downtimeNewProject();
      case "resources":
        return this._downtimeRoll("resources");
      case "asset":
        return alt ? this._downtimeAsset() : this._downtimeRoll("asset");
      case "recover":
        return alt ? this._downtimeRecover() : this._downtimeRecoverCore();
      case "entanglement":
        return alt ? this._downtimeEntanglement() : this._downtimeRoll("entanglement");
      case "train":
        return alt ? this._downtimeTrain() : this._downtimeTrainCore();
      case "work":
        return this._downtimeWork();
      case "mission":
        return this._downtimeMission();
    }
  }

  _hasAbility(name) {
    return this.actor.items.some((i) => i.type === "ability" && i.name === name && i.system.active);
  }

  _cellUpgradeMarked(name) {
    const cell = this.actor.system.cellActor;
    return Boolean(
      cell?.items.some(
        (i) => i.type === "upgrade" && i.name === name && i.system.boxes.value > 0,
      ),
    );
  }

  async _downtimeAsset() {
    const cell = this.actor.system.cellActor;
    const focuses = Object.entries(CONFIG.TITD.cell.focuses).map(([key, label]) => ({
      key,
      label: game.i18n.localize(label),
      value: cell?.system.focuses[key]?.value ?? 0,
    }));
    const marketeer = this._hasAbility("Black Marketeer");
    const options =
      focuses
        .map((f) => `<option value="${f.key}" data-quality="${f.value}">${f.label} (${f.value})</option>`)
        .join("") +
      `<option value="">${game.i18n.localize("TITD.Fallen.Downtime.AssetManual")}</option>`;
    const content = `<div class="downtime-form">
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.AssetName")}</label>
        <input type="text" name="asset" autofocus /></div>
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.AssetFocus")}</label>
        <select name="focus">${options}</select></div>
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.AssetQuality")}</label>
        <input type="number" name="quality" value="${focuses[0]?.value ?? 0}" min="0" max="9" step="1" readonly /></div>
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.AssetCost")}</label>
        <input type="number" name="cost" value="${marketeer ? 0 : 1}" min="0" step="1" /></div>
      ${marketeer ? `<p class="hint">${game.i18n.localize("TITD.Fallen.Downtime.AssetMarketeer")}</p>` : ""}
    </div>`;
    const syncQuality = (form) => {
      const option = form.querySelector("[name=focus]").selectedOptions[0];
      const quality = form.querySelector("[name=quality]");
      if (option?.value) {
        quality.value = option.dataset.quality;
        quality.readOnly = true;
      } else {
        quality.readOnly = false;
      }
    };
    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Asset") },
      content,
      render: (ev, dialog) => {
        const form = (dialog.element ?? dialog).querySelector(".downtime-form");
        syncQuality(form);
        form.querySelector("[name=focus]").addEventListener("change", () => syncQuality(form));
      },
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Asset"),
        callback: (ev, button) => {
          const f = button.form.elements;
          const option = f.focus.selectedOptions[0];
          const manual = !option?.value;
          return {
            asset: f.asset.value.trim(),
            focus: manual
              ? game.i18n.localize("TITD.Fallen.Downtime.AssetManual")
              : (option?.textContent ?? ""),
            focusKey: option?.value ?? "",
            quality: manual
              ? Math.max(0, Number(f.quality.value) || 0)
              : Number(option?.dataset.quality) || 0,
            cost: Math.max(0, Number(f.cost.value) || 0),
          };
        },
      },
      rejectClose: false,
    });
    if (!result) return;
    if (!(await this._useActivity())) return;
    let extra = "";
    if (result.cost > 0) {
      const paid = await this._spendCellResources(result.cost);
      extra = `<p>${game.i18n.format(paid ? "TITD.Fallen.Downtime.Paid" : "TITD.Fallen.Downtime.Debt", { cost: result.cost })}</p>`;
    }
    if (cell) {
      await cell.addAsset({ name: result.asset, focus: result.focusKey, quality: result.quality });
      extra += `<p>${game.i18n.format("TITD.Fallen.Downtime.AssetRecorded", { cell: cell.name })}</p>`;
    }
    this._downtimeChat("Asset", { asset: result.asset || game.i18n.localize("TITD.Fallen.Downtime.AssetUnnamed"), focus: result.focus, quality: result.quality }, extra);
  }

  async _downtimeRecover() {
    if (!(await this._useActivity())) return;
    if (ruleEnabled("harm")) return this._recoverDialog();
    this._downtimeChat("Recover");
  }

  async _downtimeEntanglement() {
    const cell = this.actor.system.cellActor;
    const list = cell?.system.entanglements ?? [];
    if (!list.length) {
      if (!(await this._useActivity())) return;
      return this._downtimeChat("Entanglement");
    }
    const options = list
      .map((e, i) => `<option value="${i}">${e.name} (${e.clock.value}/${e.clock.max})</option>`)
      .join("");
    const index = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Entanglement") },
      content: `<div class="downtime-form">
        <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.EntanglementPick")}</label>
          <select name="entanglement">${options}</select></div>
      </div>`,
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Entanglement"),
        callback: (ev, button) => Number(button.form.elements.entanglement.value),
      },
      rejectClose: false,
    });
    if (index === null || index === undefined) return;
    if (!(await this._useActivity())) return;
    const before = list[index];
    const after = await cell.tickEntanglement(index, -1, { removeAtZero: true });
    const extra = after
      ? `<p>${game.i18n.format("TITD.Roll.Entanglement.Applied", { name: before.name, value: after.clock.value, max: after.clock.max })}</p>`
      : `<p>${game.i18n.format("TITD.Roll.Entanglement.Resolved", { name: before.name })}</p>`;
    this._downtimeChat("Entanglement", {}, extra);
  }

  async _downtimeTrain() {
    if (!(await this._useActivity())) return;
    const trainings = ["Training: Insight", "Training: Prowess", "Training: Resolve", "Training: Playbook"]
      .filter((n) => this._cellUpgradeMarked(n))
      .map((n) => n.replace("Training: ", ""));
    const mastery = this._cellUpgradeMarked("Mastery");
    let extra = "";
    if (trainings.length) {
      extra = `<p>${game.i18n.format("TITD.Fallen.Downtime.TrainUpgrades", {
        areas: trainings.join(", "),
        quality: mastery ? 4 : 3,
      })}</p>`;
    }
    this._downtimeChat("Train", {}, extra);
  }

  async _downtimeWork() {
    const actions = Object.entries(CONFIG.TITD.actions)
      .map(([key, label]) => {
        const rating = this.actor.system.actions[key]?.value ?? 0;
        return `<option value="${key}" data-rating="${rating}">${game.i18n.localize(label)} (${rating})</option>`;
      })
      .join("");
    const workshop = this._cellUpgradeMarked("Workshop");
    const marketeer = this._hasAbility("Black Marketeer");
    const content = `<div class="downtime-form">
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.WorkMode")}</label>
        <select name="mode">
          <option value="project">${game.i18n.localize("TITD.Fallen.Downtime.WorkProject")}</option>
          <option value="resource">${game.i18n.localize("TITD.Fallen.Downtime.WorkResource")}</option>
          <option value="favor">${game.i18n.localize("TITD.Fallen.Downtime.WorkFavor")}</option>
        </select></div>
      <div class="row" data-mode="project"><label>${game.i18n.localize("TITD.Fallen.Downtime.Projects.Pick")}</label>
        <select name="project">${this._projectOptions()}</select></div>
      <div class="row" data-mode="project" data-project="new"><label>${game.i18n.localize("TITD.Fallen.Downtime.Projects.Name")}</label>
        <input type="text" name="projectName" /></div>
      <div class="row" data-mode="project"><label>${game.i18n.localize("TITD.Fallen.Downtime.WorkAction")}</label>
        <select name="action">${actions}</select></div>
      <div class="row" data-mode="project"><label><input type="checkbox" name="workshop"${workshop ? " checked" : ""} /> ${game.i18n.localize("TITD.Fallen.Downtime.WorkWorkshop")}</label></div>
      <div class="row" data-mode="resource favor"><label>${game.i18n.localize("TITD.Fallen.Downtime.WorkAmount")}</label>
        <input type="number" name="amount" value="1" min="1" step="1" /></div>
      ${marketeer ? `<p class="hint" data-mode="resource">${game.i18n.localize("TITD.Fallen.Downtime.WorkMarketeer")}</p>` : ""}
    </div>`;
    const sync = (form) => {
      const mode = form.querySelector("[name=mode]").value;
      const project = form.querySelector("[name=project]").value;
      for (const row of form.querySelectorAll("[data-mode]")) {
        let active = row.dataset.mode.split(" ").includes(mode);
        if (row.dataset.project && row.dataset.project !== project) active = false;
        row.classList.toggle("inactive", !active);
      }
    };
    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Work") },
      content,
      render: (ev, dialog) => {
        const form = (dialog.element ?? dialog).querySelector(".downtime-form");
        sync(form);
        form.querySelector("[name=mode]").addEventListener("change", () => sync(form));
        form.querySelector("[name=project]").addEventListener("change", () => sync(form));
      },
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Work"),
        callback: (ev, button) => {
          const f = button.form.elements;
          const option = f.action.selectedOptions[0];
          return {
            mode: f.mode.value,
            project: f.project.value,
            projectName: f.projectName.value.trim(),
            action: option?.textContent ?? "",
            rating: Number(option?.dataset.rating) || 0,
            workshop: f.workshop.checked,
            amount: Math.max(1, Number(f.amount.value) || 1),
          };
        },
      },
      rejectClose: false,
    });
    if (!result) return;
    if (!(await this._useActivity())) return;
    if (result.mode === "project") {
      const ticks = result.rating + (result.workshop ? 1 : 0);
      const extra = await this._applyProjectTicks(
        { index: result.project, name: result.projectName, size: 8 },
        ticks,
      );
      return this._downtimeChat("WorkProject", { action: result.action, ticks }, extra);
    }
    if (result.mode === "resource") {
      const amount = result.amount + (marketeer ? 1 : 0);
      const cell = this.actor.system.cellActor;
      if (cell) {
        const res = cell.system.resources;
        await cell.update({ "system.resources.value": Math.max(0, res.value - amount) });
      }
      return this._downtimeChat("WorkResource", { amount });
    }
    this._downtimeChat("WorkFavor", { amount: result.amount });
  }

  async _downtimeMission() {
    const cell = this.actor.system.cellActor;
    const content = `<div class="downtime-form">
      <p class="hint">${game.i18n.localize("TITD.Fallen.Downtime.MissionPrompt")}</p>
      <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.MissionCost")}</label>
        <select name="cost">
          <option value="barter">${game.i18n.localize("TITD.Fallen.Downtime.MissionBarter")}</option>
          <option value="resources">${game.i18n.localize("TITD.Fallen.Downtime.MissionResources")}</option>
        </select></div>
    </div>`;
    const cost = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Mission") },
      content,
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Mission"),
        callback: (ev, button) => button.form.elements.cost.value,
      },
      rejectClose: false,
    });
    if (!cost) return;

    let paid = true;
    if (cell) {
      if (cost === "barter") {
        const barter = cell.system.barter;
        paid = barter >= 1 && (await this._spendCellResources(1));
        if (paid) await cell.update({ "system.barter": barter - 1 });
      } else {
        paid = await this._spendCellResources(3);
      }
    }
    const system = this.actor.system;
    const update = {
      "system.stress.value": 0,
      "system.downtime.activities.value": system.downtime.activities.max,
    };
    let scar = "";
    if (ruleEnabled("harm")) {
      const h = system.altHarm;
      if (h.fatal) scar = h.fatal;
      Object.assign(update, {
        "system.altHarm.superficial": [],
        "system.altHarm.lasting": [],
        "system.altHarm.severe": [],
        "system.altHarm.fatal": "",
        "system.altHarm.powered": [],
        "system.altHarm.scars": scar ? [...h.scars, ""] : h.scars,
      });
    } else {
      Object.assign(update, {
        "system.harm.lesser": [],
        "system.harm.moderate": [],
        "system.harm.severe": "",
        "system.harm.fatal": "",
        "system.recovery.lesser.value": 0,
        "system.recovery.moderate.value": 0,
        "system.recovery.severe.value": 0,
      });
    }
    await this.actor.update(update);
    let extra = paid ? "" : `<p>${game.i18n.localize("TITD.Fallen.Downtime.MissionUnpaid")}</p>`;
    if (scar) extra += `<p>${game.i18n.format("TITD.Fallen.Harms.Alt.FatalRecovered", { harm: scar })}</p>`;
    this._downtimeChat("Mission", { cost: game.i18n.localize(cost === "barter" ? "TITD.Fallen.Downtime.MissionBarter" : "TITD.Fallen.Downtime.MissionResources") }, extra);
  }

  async _downtimeTrainClocks() {
    const trainings = ["Training: Insight", "Training: Prowess", "Training: Resolve", "Training: Playbook"];
    const upgrade = trainings.some((n) => this._cellUpgradeMarked(n));
    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Train") },
      content: `<p>${game.i18n.format("TITD.Fallen.Downtime.TrainClocksPrompt", { xp: upgrade ? 2 : 1 })}</p>`,
      rejectClose: false,
    });
    if (!confirmed) return;
    if (!(await this._useActivity())) return;
    const xp = upgrade ? 2 : 1;
    await this.actor.markXpClocks(xp);
    this._downtimeChat("TrainCore", { xp, track: game.i18n.localize("TITD.Fallen.Advancement.Title") });
  }

  async _updateProject(event, changes) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.downtime.projects);
    if (!list[index]) return;
    list[index] = foundry.utils.mergeObject(list[index], changes);
    list[index].clock.value = Math.min(list[index].clock.value, list[index].clock.max);
    await this.actor.update({ "system.downtime.projects": list });
  }

  async _onProjectField(event) {
    const el = event.currentTarget;
    const field = el.dataset.field;
    if (field === "size") {
      return this._updateProject(event, { clock: { max: Math.max(1, Number(el.value) || 8) } });
    }
    return this._updateProject(event, { [field]: el.value });
  }

  async _onProjectDelete(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.downtime.projects);
    list.splice(index, 1);
    await this.actor.update({ "system.downtime.projects": list });
  }

  async _onProjectClock(event) {
    event.preventDefault();
    const step = event.currentTarget;
    const index = Number(step.parentNode.dataset.index);
    const p = this.actor.system.downtime.projects[index];
    if (!p) return;
    let value = Number(step.dataset.index) + 1;
    if (value === p.clock.value) value = Number(step.dataset.index);
    const list = foundry.utils.deepClone(this.actor.system.downtime.projects);
    list[index].clock.value = value;
    await this.actor.update({ "system.downtime.projects": list });
  }

  async _downtimeNewProject() {
    const sizes = Object.keys(CONFIG.TITD.clockTypes)
      .map((n) => `<option value="${n}"${Number(n) === 8 ? " selected" : ""}>${n}</option>`)
      .join("");
    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Projects.Add") },
      content: `<div class="downtime-form">
        <p class="hint">${game.i18n.localize("TITD.Fallen.Downtime.Projects.NewPrompt")}</p>
        <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.Projects.Name")}</label>
          <input type="text" name="name" autofocus /></div>
        <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.Projects.Size")}</label>
          <select name="size">${sizes}</select></div>
      </div>`,
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Projects.Add"),
        callback: (ev, button) => ({
          name: button.form.elements.name.value.trim(),
          size: Number(button.form.elements.size.value) || 8,
        }),
      },
      rejectClose: false,
    });
    if (!result) return;
    await this.actor.addProject(result);
  }

  async _onProjectRoll(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    if (!(await this._useActivity())) return;
    new TitdRollerApp({ actor: this.actor, type: "project", project: index }).render(true);
  }

  _projectOptions() {
    const options = this.actor.system.downtime.projects
      .map((p, i) => `<option value="${i}">${p.name} (${p.clock.value}/${p.clock.max})</option>`)
      .join("");
    return options + `<option value="new">${game.i18n.localize("TITD.Fallen.Downtime.Projects.New")}</option>`;
  }

  async _applyProjectTicks(choice, ticks) {
    let index = choice.index;
    if (choice.index === "new" || choice.index === undefined) {
      index = await this.actor.addProject({ name: choice.name, size: choice.size });
    }
    const after = await this.actor.tickProject(index, ticks);
    if (!after) return "";
    const key = after.full ? "ProjectComplete" : "ProjectTicked";
    return `<p>${game.i18n.format(`TITD.Fallen.Downtime.Projects.${key}`, {
      name: after.name,
      value: after.clock.value,
      max: after.clock.max,
      ticks,
    })}</p>`;
  }

  async _downtimeRoll(type) {
    if (!(await this._useActivity())) return;
    new TitdRollerApp({ actor: this.actor, type }).render(true);
  }

  async _downtimeRecoverCore() {
    const system = this.actor.system;
    const row = ["lesser", "moderate", "severe"].find((level) => {
      const h = system.harm[level];
      return Array.isArray(h) ? h.some(Boolean) : Boolean(h);
    });
    if (!row) {
      return ui.notifications.info(game.i18n.localize("TITD.Fallen.Downtime.RecoverNoHarm"));
    }
    if (!(await this._useActivity())) return;
    const cell = system.cellActor;
    const sanctuary = cell?.system.focuses.sanctuary.value ?? 0;
    const infirmary = this._cellUpgradeMarked("Infirmary") ? 1 : 0;
    const ticks = Math.max(1, sanctuary) + infirmary;
    const clock = system.recovery[row];
    const value = clock.value + ticks;
    const level = game.i18n.localize(`TITD.Fallen.Harms.${row.charAt(0).toUpperCase()}${row.slice(1)}`);
    if (value >= clock.max) {
      await this.actor.update({
        [`system.recovery.${row}.value`]: 0,
        [`system.harm.${row}`]: Array.isArray(system.harm[row]) ? [] : "",
      });
      return this._downtimeChat("RecoverCore", { ticks, level }, `<p>${game.i18n.format("TITD.Fallen.Downtime.RecoverCleared", { level })}</p>`);
    }
    await this.actor.update({ [`system.recovery.${row}.value`]: value });
    this._downtimeChat("RecoverCore", { ticks, level }, `<p>${game.i18n.format("TITD.Fallen.Downtime.RecoverTicked", { level, value, max: clock.max })}</p>`);
  }

  async _downtimeTrainCore() {
    if (ruleEnabled("advancementClocks")) return this._downtimeTrainClocks();
    const tracks = [
      { key: "attributes.insight.exp", label: game.i18n.localize("TITD.Attributes.Insight"), upgrade: "Training: Insight" },
      { key: "attributes.prowess.exp", label: game.i18n.localize("TITD.Attributes.Prowess"), upgrade: "Training: Prowess" },
      { key: "attributes.resolve.exp", label: game.i18n.localize("TITD.Attributes.Resolve"), upgrade: "Training: Resolve" },
      { key: "exp", label: game.i18n.localize("TITD.Fallen.Exp.Playbook"), upgrade: "Training: Playbook" },
      { key: "synthesis.exp", label: game.i18n.localize("TITD.Fallen.Synthesis.Title"), upgrade: "" },
    ];
    const options = tracks
      .map((t, i) => {
        const xp = 1 + (t.upgrade && this._cellUpgradeMarked(t.upgrade) ? 1 : 0);
        return `<option value="${i}" data-xp="${xp}">${t.label} (+${xp} XP)</option>`;
      })
      .join("");
    const index = await foundry.applications.api.DialogV2.prompt({
      window: { title: game.i18n.localize("TITD.Fallen.Downtime.Train") },
      content: `<div class="downtime-form">
        <p class="hint">${game.i18n.localize("TITD.Fallen.Downtime.TrainCorePrompt")}</p>
        <div class="row"><label>${game.i18n.localize("TITD.Fallen.Downtime.TrainTrack")}</label>
          <select name="track">${options}</select></div>
      </div>`,
      ok: {
        label: game.i18n.localize("TITD.Fallen.Downtime.Train"),
        callback: (ev, button) => Number(button.form.elements.track.value),
      },
      rejectClose: false,
    });
    if (index === null || index === undefined) return;
    const track = tracks[index];
    if (!(await this._useActivity())) return;
    const xp = 1 + (track.upgrade && this._cellUpgradeMarked(track.upgrade) ? 1 : 0);
    const exp = foundry.utils.getProperty(this.actor.system, track.key);
    await this.actor.update({ [`system.${track.key}.value`]: Math.min(exp.max, exp.value + xp) });
    this._downtimeChat("TrainCore", { xp, track: track.label });
  }

  _advancementContext(system) {
    const clocks = system.advancement.clocks.map((value, index) => ({
      index,
      value,
      max: CONFIG.TITD.advancement.clockSize,
      full: value >= CONFIG.TITD.advancement.clockSize,
    }));
    return {
      clocks,
      filled: clocks.filter((c) => c.full).length,
      allFull: clocks.length > 0 && clocks.every((c) => c.full),
    };
  }

  async _onAdvancementStep(event) {
    event.preventDefault();
    const step = event.currentTarget;
    const index = Number(step.parentNode.dataset.index);
    const clocks = [...this.actor.system.advancement.clocks];
    if (clocks[index] === undefined) return;
    let value = Number(step.dataset.index) + 1;
    if (value === clocks[index]) value = Number(step.dataset.index);
    clocks[index] = value;
    await this.actor.update({ "system.advancement.clocks": clocks });
  }

  async _onAdvancementClear(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const clocks = [...this.actor.system.advancement.clocks];
    if (clocks[index] === undefined) return;
    clocks[index] = 0;
    await this.actor.update({ "system.advancement.clocks": clocks });
  }

  async _onAdvancementSpend(event) {
    event.preventDefault();
    const system = this.actor.system;
    const filled = system.advancement.clocks.filter((v) => v >= CONFIG.TITD.advancement.clockSize).length;
    const costs = CONFIG.TITD.advancement.costs;
    const L = (k, data) => game.i18n.format(`TITD.Fallen.Advancement.${k}`, data ?? {});

    const actionOptions = Object.entries(CONFIG.TITD.actions)
      .map(([key, label]) => {
        const rating = system.actions[key].value;
        const next = rating + 1;
        const cost = next === 1 ? costs.actionFirst : next;
        const locked = next > 4 || (next === 4 && !system.mastery);
        return `<option value="${key}" data-cost="${cost}" data-next="${next}"${locked ? " disabled" : ""}>${game.i18n.localize(label)} ${rating} → ${next} (${L("Cost", { cost })})</option>`;
      })
      .join("");
    const synthNext = system.synthesis.value + 1;
    const synthCost = synthNext === 1 ? costs.synthesisFirst : costs.synthesisPerLevel * synthNext;
    const kinds = [
      { key: "action", cost: null, label: L("Options.ActionDot") },
      { key: "playbookAbility", cost: costs.playbookAbility, label: L("Options.PlaybookAbility") },
      { key: "otherAbility", cost: costs.otherAbility, label: L("Options.OtherAbility") },
      { key: "aspect", cost: costs.aspect, label: L("Options.Aspect") },
      { key: "synthesis", cost: synthCost, label: L("Options.SynthesisDot", { next: synthNext }) },
    ];
    const kindOptions = kinds
      .map((k) => `<option value="${k.key}"${k.cost !== null ? ` data-cost="${k.cost}"` : ""}>${k.label}${k.cost !== null ? ` (${L("Cost", { cost: k.cost })})` : ""}</option>`)
      .join("");
    const content = `<div class="downtime-form advancement-form">
      <p class="hint">${L("SpendPrompt", { filled })}</p>
      <div class="row"><label>${L("Advance")}</label><select name="kind">${kindOptions}</select></div>
      <div class="row" data-kind="action"><label>${L("Action")}</label><select name="action">${actionOptions}</select></div>
      <div class="row total"><label>${L("CostLabel")}</label><b class="cost-value">0</b></div>
    </div>`;

    const costOf = (form) => {
      const kind = form.querySelector("[name=kind]");
      const option = kind.selectedOptions[0];
      const actionRow = form.querySelector("[data-kind=action]");
      actionRow.classList.toggle("inactive", kind.value !== "action");
      let cost = Number(option?.dataset.cost) || 0;
      if (kind.value === "action") {
        cost = Number(form.querySelector("[name=action]").selectedOptions[0]?.dataset.cost) || 0;
      }
      const el = form.querySelector(".cost-value");
      el.textContent = cost;
      el.classList.toggle("short", cost > filled);
      return cost;
    };

    const result = await foundry.applications.api.DialogV2.prompt({
      window: { title: L("SpendTitle") },
      content,
      render: (ev, dialog) => {
        const form = (dialog.element ?? dialog).querySelector(".advancement-form");
        costOf(form);
        form.addEventListener("change", () => costOf(form));
      },
      ok: {
        label: L("Spend"),
        callback: (ev, button) => {
          const form = button.form.querySelector(".advancement-form");
          const f = button.form.elements;
          return {
            kind: f.kind.value,
            action: f.action.value,
            next: Number(f.action.selectedOptions[0]?.dataset.next) || 0,
            cost: costOf(form),
          };
        },
      },
      rejectClose: false,
    });
    if (!result) return;
    if (result.cost > filled) {
      return ui.notifications.warn(L("NotEnough", { cost: result.cost, filled }));
    }

    await this.actor.spendXpClocks(result.cost);
    const update = {};
    let what = "";
    switch (result.kind) {
      case "action": {
        const label = game.i18n.localize(CONFIG.TITD.actions[result.action]);
        update[`system.actions.${result.action}.value`] = result.next;
        what = L("AppliedAction", { action: label, rating: result.next });
        break;
      }
      case "synthesis":
        update["system.synthesis.value"] = synthNext;
        what = L("AppliedSynthesis", { rating: synthNext });
        break;
      default:
        what = kinds.find((k) => k.key === result.kind)?.label ?? "";
    }
    if (!foundry.utils.isEmpty(update)) await this.actor.update(update);
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `<div class="titd-downtime"><h3>${L("Title")}</h3><p>${L("SpentMessage", {
        actor: this.actor.name,
        cost: result.cost,
        what,
      })}</p></div>`,
    });
  }

  async _onSelectContainer(event) {
    event.preventDefault();
    const select = event.currentTarget;
    const type = select.dataset.type;
    const uuid = select.value;
    const config = CONFIG.TITD.forLoad.fallen[type];
    const current = this.actor.items.get(this.actor.system[config.key]);

    if (current?.type === type) {
      const linkedNames = new Set();
      for (const arrayKey of config.types) {
        for (const link of current.system[arrayKey] ?? []) linkedNames.add(link.name);
      }
      const toDelete = this.actor.items
        .filter((i) => i.type !== type && linkedNames.has(i.name))
        .filter((i) => !(i.name === "Synthesis" && this.actor.system.synthesis.value > 0))
        .map((i) => i.id);
      toDelete.push(current.id);
      await this.actor.deleteEmbeddedDocuments("Item", toDelete);

      const contactNames = new Set((current.system.contacts ?? []).map((c) => c.name));
      const contacts = this.actor.system.contacts.filter((c) => !contactNames.has(c.name));
      await this.actor.update({ [`system.${config.key}`]: null, "system.contacts": contacts });
    }

    if (!uuid) return;
    const source = await fromUuid(uuid);
    if (!source) return;
    await this.actor.createEmbeddedDocuments("Item", [source.toObject()]);
  }

  async _onPickAbilities(event, subtype) {
    event.preventDefault();
    const owned = new Set(
      this.actor.items
        .filter((i) => i.type === "ability" && i.system.type === subtype)
        .map((i) => i.name),
    );
    const candidates = [];
    const pack = game.packs.get("titd.abilities");
    if (pack) {
      for (const doc of await pack.getDocuments()) {
        if (doc.system.type === subtype && !owned.has(doc.name)) candidates.push(doc);
      }
    }
    for (const item of game.items) {
      if (item.type !== "ability" || item.system.type !== subtype) continue;
      if (owned.has(item.name) || candidates.some((c) => c.name === item.name)) continue;
      candidates.push(item);
    }
    candidates.sort((a, b) => a.name.localeCompare(b.name));

    const key = subtype === "aspect" ? "Aspect" : "Formula";
    const picked = await this.actor.constructor.pickActors(candidates, {
      title: game.i18n.localize(`TITD.Ability.Pick${key}Title`),
      description: game.i18n.localize(
        candidates.length ? `TITD.Ability.Pick${key}` : `TITD.Ability.Pick${key}None`,
      ),
      newLabel: game.i18n.localize(`TITD.Ability.New${key}`),
    });
    if (!picked) return;

    const toCreate = picked.ids
      .map((id) => candidates.find((c) => c.id === id))
      .filter(Boolean)
      .map((doc) => {
        const data = doc.toObject();
        data.system.active = true;
        return data;
      });
    if (picked.newName) {
      toCreate.push({
        name: picked.newName,
        type: "ability",
        system: { type: subtype, active: true },
      });
    }
    if (!toCreate.length) return;
    const created = await this.actor.createEmbeddedDocuments("Item", toCreate, {
      skipContainerLoad: true,
    });
    if (picked.newName) created.find((i) => i.name === picked.newName)?.sheet.render(true);
  }

  async _onEminenceUse(event) {
    event.preventDefault();
    const index = Number(event.currentTarget.dataset.index);
    const current = this.actor.system.eminences.uses.value;
    const value = index + 1 === current ? index : index + 1;
    await this.actor.update({ "system.eminences.uses.value": value });
  }
}
