import { activeRules, ruleEnabled } from "../helpers/rules.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class TitdRollerApp extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    ...super.DEFAULT_OPTIONS,
    id: "titd-rolls",
    classes: ["titd-rolls"],
    tag: "form",
    position: { width: 520 },
    form: {
      handler: this.#onSubmit,
      closeOnSubmit: true,
    },
  };

  static PARTS = {
    form: { template: "systems/titd/templates/apps/rollDialog.hbs" },
  };

  constructor(options = {}) {
    super(options);
    this.actor =
      options.actor ??
      game.user.character ??
      (canvas.ready ? canvas.tokens.controlled[0]?.actor : null) ??
      null;
    this.rollConfig = foundry.utils.deepClone(CONFIG.TITD.rolls);
    for (const [type, keys] of Object.entries(this.rollConfig.ruleTypes ?? {})) {
      if (!keys.some((k) => ruleEnabled(k))) delete this.rollConfig.type[type];
    }
    for (const [type, keys] of Object.entries(this.rollConfig.hiddenTypes ?? {})) {
      if (keys.some((k) => ruleEnabled(k))) delete this.rollConfig.type[type];
    }
  }

  get title() {
    return game.i18n.localize("TITD.Roll.Title");
  }

  get cell() {
    if (!this.actor) return null;
    if (this.actor.type === "cell") return this.actor;
    return this.actor.system.cellActor ?? null;
  }

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    context.config = CONFIG.TITD;
    context.rollConfig = this.rollConfig;
    context.rules = activeRules();
    const defaults = context.rollConfig.defaults;

    const custom = { ...this.options };
    if (ruleEnabled("challenge")) {
      if (custom.type === "action") custom.type = "challenge";
      if (custom.type === "resistance") custom.type = "push";
      context.rollConfig.rollAs = { ...context.rollConfig.rollAs, action: "TITD.Roll.Type.Challenge" };
    }
    if (custom.type) defaults.type = custom.type;
    if (custom.type === "challenge" && custom.note && this.rollConfig.actionBased.includes("action")) {
      defaults.pool = `action:${custom.note}`;
    }
    if (custom.type === "push" && custom.note) defaults.pushAttribute = custom.note;
    if (custom.note) {
      if (this.rollConfig.actionBased.includes(custom.type)) defaults.action = custom.note;
      if (custom.type === "resistance") defaults.attribute = custom.note;
      if (!isNaN(custom.note)) defaults.dice = parseInt(custom.note);
    }

    context.actor = this.actor;
    context.isFallen = this.actor?.type === "fallen";
    context.actions = this.rollConfig.actionBased.concat(["information"]);

    context.harm = {};
    const actorHarm = this.actor?.system.harm;
    if (actorHarm && !ruleEnabled("harm")) {
      if (actorHarm.lesser[0]) context.harm.lesser1 = actorHarm.lesser[0];
      if (actorHarm.lesser[1]) context.harm.lesser2 = actorHarm.lesser[1];
      if (actorHarm.moderate[0]) context.harm.moderate1 = actorHarm.moderate[0];
      if (actorHarm.moderate[1]) context.harm.moderate2 = actorHarm.moderate[1];
      if (actorHarm.severe) context.harm.severe = actorHarm.severe;
    }
    context.hasHarm = !foundry.utils.isEmpty(context.harm);

    context.cellActor = this.cell;
    context.entanglements = (this.cell?.system.entanglements ?? []).map((e, index) => ({
      ...e,
      index,
    }));
    context.clockSizes = Object.keys(CONFIG.TITD.clockTypes).map(Number);
    context.projects = (this.actor?.system.downtime?.projects ?? []).map((p, index) => ({
      ...p,
      index,
      selected: index === this.options.project,
    }));

    context.prepMembers = (this.cell?.cellMembers ?? [])
      .filter((a) => a.type === "fallen")
      .map((a) => ({ id: a.id, name: a.name, leader: a.id === this.actor?.id }));

    context.rules = context.rules ?? activeRules();
    if (context.rules.challenge) {
      const pools = [];
      for (const [key, label] of Object.entries(CONFIG.TITD.actions)) {
        pools.push({ value: `action:${key}`, label: game.i18n.localize(label), group: "actions" });
      }
      for (const [key, label] of Object.entries(CONFIG.TITD.attributes)) {
        pools.push({ value: `attribute:${key}`, label: game.i18n.localize(label), group: "attributes" });
      }
      pools.push({ value: "synthesis", label: game.i18n.localize("TITD.Fallen.Synthesis.Title"), group: "other" });
      pools.push({ value: "tier", label: game.i18n.localize("TITD.Actor.Tier"), group: "other" });
      const selectedPool = defaults.pool ?? `action:${defaults.action}`;
      context.pools = pools.map((p) => ({ ...p, selected: p.value === selectedPool }));
      context.challengeRows = Array.fromRange(CONFIG.TITD.challenge.maxChallenges).map((i) => ({
        index: i,
        first: i === 0,
      }));
      context.edge = this.actor?.system.edge ?? 0;
      context.fixedCostPushes = context.rules.fixedCostPushes;
    }

    context.eminenceOptions = {};
    if (context.isFallen) {
      const em = this.actor.system.eminences;
      for (const key of [em.tribal, em.outlook]) {
        if (key) context.eminenceOptions[key] = CONFIG.TITD.eminences[key] ?? key;
      }
      context.eminenceUses = em.uses;
    }

    const cell = this.cell;
    context.cell = cell;
    context.cellTier = cell?.system.tier.value ?? 0;
    context.community = cell?.system.focuses.community.value ?? 0;
    context.vision = cell?.system.focuses.vision.value ?? 0;
    context.maxMagnitude = context.isFallen ? this.actor.system.synthesis.magnitude : context.vision;

    return context;
  }

  _onRender(context, options) {
    this._handleOptional();
    for (const select of this.element.querySelectorAll(".optional-listen")) {
      select.addEventListener("change", this._handleOptional.bind(this));
    }

    if (this.actor) {
      this.getDiceNumber();
      for (const select of this.element.querySelectorAll(".dice-listen")) {
        select.addEventListener("change", this.getDiceNumber.bind(this));
      }
    }

    this._summary();
    this.element.addEventListener("change", this._summary.bind(this));

    const pool = this.element.querySelector("#challenge-pool");
    if (pool) {
      const sync = () => {
        this.element
          .querySelector(".synthesis-magnitude")
          ?.classList.toggle("active", pool.value === "synthesis");
      };
      sync();
      pool.addEventListener("change", sync);
    }
  }

  _handleOptional() {
    const html = this.element;
    const type = html.querySelector("#roll-type").value;
    const rollAs = html.querySelector("#roll-as")?.value;

    for (const block of html.querySelectorAll(".optional")) {
      const supported = block.dataset.connected.split(",");
      let active = supported.includes(type);
      if (type === "information" && supported.includes(rollAs)) active = true;
      if (supported.includes("actionBased") && this.rollConfig.actionBased.includes(type)) {
        active = true;
      }
      if (supported.includes("bonusDice") && this.rollConfig.bonusDice.includes(type)) {
        active = true;
      }
      if (
        supported.includes("positionEffect") &&
        this.rollConfig.positionEffect.includes(type)
      ) {
        active = true;
      }
      block.classList.toggle("active", active);
    }
  }

  getDiceNumber() {
    const actor = this.actor.system;
    const html = this.element;
    const data = this.toIntData(Object.fromEntries(new FormData(html).entries()));
    const cell = this.cell?.system;

    let diceNumber;
    const targetType = data.rollType === "information" ? data.rollAs : data.rollType;

    if (targetType === "challenge") {
      diceNumber = this._challengePool(data).dice;
    } else if (targetType === "push") {
      diceNumber = data.pushPurpose === "resist" ? (actor.attributes?.[data.pushAttribute]?.value ?? 0) : 0;
    } else if (this.rollConfig.actionBased.includes(targetType)) {
      if (actor.actions) diceNumber = actor.actions[data.action]?.value;
    } else {
      switch (targetType) {
        case "resistance":
          if (actor.attributes) diceNumber = actor.attributes[data.attribute]?.value;
          break;
        case "synthesis":
          if (actor.synthesis) diceNumber = actor.synthesis.value;
          break;
        case "ritual":
          if (actor.actions) diceNumber = actor.actions.dream.value;
          break;
        case "diversion":
          diceNumber = ruleEnabled("downtime") ? 1 : (cell?.focuses.community.value ?? 0);
          break;
        case "asset":
          diceNumber = cell?.tier.value ?? actor.tier?.value ?? 0;
          break;
        case "engagement":
        case "entanglementStart":
          diceNumber = 1;
          break;
        case "scavenge":
          diceNumber = 1;
          break;
      }
    }

    if (diceNumber !== undefined && diceNumber !== null) {
      const diceInput = html.querySelector("#dice-number");
      diceInput.value = diceNumber;
      diceInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  _summary() {
    const html = this.element;
    const data = this.toIntData(Object.fromEntries(new FormData(html).entries()));
    data.harm = html.querySelector("#harm")?.value ?? "";

    html.querySelector("#summary-dice").textContent = this.diceCalculation(data);
    html.querySelector("#summary-effect").textContent = this.effectCalculation(data).localize;
    html.querySelector("#summary-stress").textContent = this.stressCalculation(data);
  }

  diceCalculation(data) {
    if (data.rollType === "challenge") {
      const { pool, bonus } = this._challengeDice(data);
      return pool + bonus;
    }
    if (data.rollType === "push") {
      return data.pushPurpose === "resist" ? Math.max(0, (data.diceNumber || 0) + (data.modifier || 0)) : 0;
    }
    let result = (data.diceNumber || 0) + (data.modifier || 0);
    if (data.rollType === "preparation" && ruleEnabled("challenge")) {
      result += Math.max(0, Number(data.prepParticipants) || 0);
    }
    if (data.assistance) result++;
    if (data.pushDice || data.devilsBargain) result++;
    if (data.pushDice && data.devilsBargain) {
      ui.notifications.info(game.i18n.localize("TITD.Roll.Bonus.PushAndDevils"));
    }
    if (data.eminenceUse) result++;

    const harm = data.harm ?? "";
    if (harm.includes("moderate1")) result--;
    if (harm.includes("moderate2")) result--;

    return Math.max(0, result);
  }

  effectCalculation(data) {
    const effectSequence = this.rollConfig.effectSequence;
    const chosen = data.rollType === "challenge" ? data.challengeEffect : data.effect;
    let effectIndex = effectSequence.indexOf(chosen ?? "standard");
    if (effectIndex < 0) effectIndex = 2;
    if (data.pushEffect && data.rollType !== "challenge") effectIndex++;
    if (data.rollType === "challenge" && data.eminenceEdge) effectIndex++;

    const harm = data.harm ?? "";
    if (harm.includes("lesser1")) effectIndex--;
    if (harm.includes("lesser2")) effectIndex--;

    const effect = effectSequence[Math.clamp(effectIndex, 0, effectSequence.length - 1)];
    const localizeKey = this.capitalize(effect);
    const localize = game.i18n.localize("TITD.Roll.Effect." + localizeKey);
    return { effect, localizeKey, localize };
  }

  stressCalculation(data) {
    let stress = 0;
    if (data.rollType === "challenge") return 0;
    if (data.rollType === "push") {
      if (data.pushEminence) return 0;
      return data.pushPurpose === "resist" && !ruleEnabled("fixedCostPushes") ? "?" : 2;
    }
    if (data.pushDice) stress += 2;
    if (data.pushEffect) stress += 2;
    if ((data.harm ?? "").includes("severe")) stress += 2;
    return stress;
  }

  toIntData(data) {
    for (const prop in data) {
      if (data[prop] !== "" && !isNaN(data[prop])) data[prop] = parseInt(data[prop]);
    }
    return data;
  }

  capitalize(key) {
    return String(key).charAt(0).toUpperCase() + String(key).slice(1);
  }

  static async #onSubmit(event, form) {
    const data = this.toIntData(Object.fromEntries(new FormData(form).entries()));
    data.harm = form.querySelector("#harm")?.value ?? "";

    if (data.eminenceUse && this.actor?.type === "fallen") {
      const uses = this.actor.system.eminences.uses;
      if (uses.value >= uses.max) {
        ui.notifications.warn(game.i18n.localize("TITD.Roll.Bonus.NoEminenceUses"));
        data.eminenceUse = false;
      } else {
        await this.actor.update({ "system.eminences.uses.value": uses.value + 1 });
      }
    }

    const functions = {
      challenge: this._challengeRoll,
      push: this._pushRoll,
      action: this._actionRoll,
      resistance: this._resistanceRoll,
      fortune: this._fortuneRoll,
      information: this._gatherInformation,
      engagement: this._engagementRoll,
      preparation: this._preparationRoll,
      synthesis: this._synthesisRoll,
      ritual: this._ritualRoll,
      diversion: this._diversionRoll,
      asset: this._acquireAsset,
      project: this._projectRoll,
      resources: this._resourcesRoll,
      entanglement: this._entanglementRoll,
      entanglementStart: this._entanglementStartRoll,
      scavenge: this._scavengeRoll,
    };

    const rollResult = await this.roll(data);
    rollResult.name = game.i18n.localize(this.rollConfig.type[data.rollType]);

    const rollFunction = functions[data.rollType] ?? this._fortuneRoll;
    await rollFunction.call(this, rollResult, data);
    await this._sufferStress(rollResult);
    await this.renderRoll(rollResult);
    await this._giveExp(rollResult.data);
    if (rollResult.data.trauma.suffer && this.actor?.type === "fallen") {
      await this.actor.chooseTrauma({ title: "TITD.Roll.SufferTrauma.Title" });
    }
  }

  async roll(formData) {
    const diceToRoll = this.diceCalculation(formData);
    let formula = diceToRoll ? `${diceToRoll}d6kh` : "2d6kl";
    if (formData.rollType === "challenge") formula = this._challengeFormula(formData);
    if (formData.rollType === "push" && formData.pushPurpose !== "resist") formula = "0d6";

    const rollResult = new Roll(formula);
    await rollResult.evaluate();
    rollResult.data = this._getRollData(rollResult, formData, diceToRoll);
    return rollResult;
  }

  _getRollData(rollResult, formData, diceToRoll) {
    const data = {
      type: formData.rollType,
      countAs: { show: true },
      assistance: formData.assistance,
      eminenceUse: formData.eminenceUse,
      push: { count: 0, effect: formData.pushEffect, dice: formData.pushDice },
      resistance: { stress: 0 },
      extraStress: 0,
      clearStress: 0,
      stress: 0,
      devilsBargain: formData.devilsBargain,
      challengeRules: ruleEnabled("challenge"),
      position: { key: formData.position ?? "risky" },
      effect: { key: formData.effect ?? "standard" },
      trauma: { suffer: false },
      zeroDice: diceToRoll === 0 && formData.rollType !== "push",
    };

    if (formData.pushEffect) data.push.count++;
    if (formData.pushDice) data.push.count++;
    data.push.stress = data.push.count * 2;
    data.push.description = game.i18n.format("TITD.Roll.Bonus.Description.Push", {
      stress: data.push.stress,
    });

    data.effect = this.effectCalculation(formData);

    let numSixes = 0;
    for (const term of rollResult.terms) {
      for (const r of term.results ?? []) {
        const classes = [];
        if (r.result <= 3) classes.push("failure");
        else if (r.result <= 5) classes.push("partial");
        else {
          numSixes += 1;
          classes.push("success");
        }
        classes.push(r.active ? "active" : "inactive");
        r.classes = classes.join(" ");
      }
    }

    const effectSequence = this.rollConfig.effectSequence;
    if (numSixes > 1 && diceToRoll > 1) {
      data.countAs.key = "critical";
      const index = effectSequence.indexOf(data.effect.effect);
      const bumped = effectSequence[Math.min(index + 1, effectSequence.length - 1)];
      data.effect.effect = bumped;
      data.effect.localizeKey = this.capitalize(bumped);
      data.effect.localize = game.i18n.localize("TITD.Roll.Effect." + data.effect.localizeKey);
    } else if (rollResult.total >= 6) {
      data.countAs.key = "success";
    } else if (rollResult.total >= 4) {
      data.countAs.key = "mixed";
    } else {
      data.countAs.key = "fail";
    }

    data.countAs.localizeKey = this.capitalize(data.countAs.key);
    data.countAs.localize = game.i18n.localize("TITD.Roll.Result." + data.countAs.localizeKey);
    data.position.localizeKey = this.capitalize(data.position.key);
    data.position.localize = game.i18n.localize("TITD.Roll.Position." + data.position.localizeKey);

    return data;
  }

  _applyActionName(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.action = formData.action;
    if (formData.action) {
      rollResult.name += ": " + game.i18n.localize(CONFIG.TITD.actions[formData.action]);
    }
  }

  _actionRoll(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.effect.show = true;
    rollData.position.show = true;
    this._applyActionName(rollResult, formData);

    rollData.description = game.i18n.localize(
      `TITD.Roll.Action.${rollData.position.localizeKey}.${rollData.countAs.localizeKey}`,
    );
    if (rollData.countAs.key !== "fail") {
      rollData.effect.description = game.i18n.localize(
        "TITD.Roll.Effect.Description." + rollData.effect.localizeKey,
      );
    }
    return rollResult;
  }

  _resistanceRoll(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.countAs.show = false;
    const attributeKey = this.capitalize(formData.attribute);
    rollResult.name += ": " + game.i18n.localize("TITD.Attributes." + attributeKey);
    rollData.description = game.i18n.localize("TITD.Roll.Resistance.Result");

    let addStress = TitdRollerApp.RESISTANCE_STRESS[rollData.countAs.key] ?? 3;
    if (rollData.countAs.key === "critical") {
      rollData.description += game.i18n.localize("TITD.Roll.Resistance.Critical");
      addStress = 0;
    } else {
      rollData.description += game.i18n.format("TITD.Roll.Resistance.Regular", {
        stress: addStress,
      });
    }
    rollData.resistance.stress = addStress;
    return rollResult;
  }

  _fortuneRoll(rollResult) {
    const rollData = rollResult.data;
    rollData.description = game.i18n.localize("TITD.Roll.Fortune." + rollData.countAs.localizeKey);
    const rollEffect = this.rollConfig.fortuneRollResult[rollData.countAs.key];
    rollData.effect.description = game.i18n.localize("TITD.Roll.Effect.Description." + rollEffect);
    return rollResult;
  }

  _scavengeRoll(rollResult) {
    const rollData = rollResult.data;
    rollData.description = game.i18n.localize("TITD.Roll.Scavenge." + rollData.countAs.localizeKey);
    return rollResult;
  }

  _gatherInformation(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.rollAs = { key: formData.rollAs, localizeKey: this.capitalize(formData.rollAs) };
    rollData.rollAs.localize = game.i18n.localize(
      this.rollConfig.rollAs?.[formData.rollAs] ?? "TITD.Roll.Type." + rollData.rollAs.localizeKey,
    );

    rollData.countAs.show = false;
    rollData.effect.show = false;
    rollData.position.show = false;
    if (rollData.rollAs.key === "action") this._applyActionName(rollResult, formData);
    rollData.description = game.i18n.localize(
      "TITD.Roll.GatherInformation.Result." + rollData.countAs.localizeKey,
    );
    if (ruleEnabled("challenge")) {
      rollData.description += `<p class="hint">${game.i18n.localize("TITD.Roll.GatherInformation.ChallengeHint")}</p>`;
    }
    return rollResult;
  }

  _engagementRoll(rollResult) {
    rollResult.data.description = game.i18n.localize(
      "TITD.Roll.Engagement." + rollResult.data.countAs.localizeKey,
    );
    return rollResult;
  }

  async _preparationRoll(rollResult, formData) {
    const rollData = rollResult.data;
    this._applyActionName(rollResult, formData);
    const action = formData.action;

    if (ruleEnabled("challenge")) {
      rollData.participants = Math.max(0, Number(formData.prepParticipants) || 0);
      rollData.description = game.i18n.localize(
        "TITD.Roll.Preparation.Alt." + rollData.countAs.localizeKey,
      );
      return rollResult;
    }

    const leaderAll = rollResult.terms.flatMap((t) => (t.results ?? []).map((r) => r.result));
    const leaderDice = rollResult.terms.flatMap((t) => (t.results ?? []).filter((r) => r.active).map((r) => r.result));
    const members = [];
    const leaderName = this.actor?.name ?? game.i18n.localize("TITD.Roll.Preparation.Leader");
    members.push({
      name: leaderName,
      leader: true,
      rating: leaderDice.length,
      dice: leaderAll.join(", "),
      best: Math.max(0, ...leaderDice),
      failed: Math.max(0, ...leaderDice) <= 3,
      critical: rollData.countAs.key === "critical",
    });
    const others = (this.cell?.cellMembers ?? []).filter(
      (a) => a.type === "fallen" && a.id !== this.actor?.id && formData[`prepMember-${a.id}`],
    );
    for (const member of others) {
      const rating = member.system.actions?.[action]?.value ?? 0;
      const roll = new Roll(rating > 0 ? `${rating}d6kh` : "2d6kl");
      await roll.evaluate();
      const dice = roll.terms.flatMap((t) => (t.results ?? []).map((r) => r.result));
      const active = roll.terms.flatMap((t) => (t.results ?? []).filter((r) => r.active).map((r) => r.result));
      const best = Math.max(0, ...active);
      members.push({
        name: member.name,
        leader: false,
        rating,
        dice: dice.join(", "),
        best,
        failed: best <= 3,
        critical: rating > 1 && active.filter((d) => d === 6).length > 1,
      });
    }

    for (const m of members) m.key = m.critical || m.best >= 6 ? "Success" : m.failed ? "Danger" : "Trouble";
    const best = Math.max(...members.map((m) => m.best));
    let key = members.some((m) => m.critical) ? "critical" : best >= 6 ? "success" : best >= 4 ? "mixed" : "fail";
    rollData.countAs.key = key;
    rollData.countAs.localizeKey = this.capitalize(key);
    rollData.countAs.localize = game.i18n.localize("TITD.Roll.Result." + rollData.countAs.localizeKey);
    rollData.members = members;
    rollData.groupBest = best;

    const failed = members.filter((m) => m.failed).length;
    rollData.leaderStress = failed;
    rollData.extraStress += failed;

    rollData.description = game.i18n.localize("TITD.Roll.Preparation." + rollData.countAs.localizeKey);
    return rollResult;
  }

  static DOWNTIME_SEGMENTS = {
    project: { Critical: 4, Success: 3, Mixed: 2, Fail: 1 },
    resources: { Critical: Infinity, Success: 3, Mixed: 2, Fail: 1 },
  };

  async _projectRoll(rollResult, formData) {
    const rollData = rollResult.data;
    this._applyActionName(rollResult, formData);
    const key = rollData.countAs.localizeKey;
    rollData.description = game.i18n.localize("TITD.Roll.Project." + key);
    const choice = formData.project;
    if (this.actor?.type === "fallen" && choice !== "" && choice !== undefined) {
      const ticks = this.constructor.DOWNTIME_SEGMENTS.project[key] ?? 0;
      let index = choice;
      if (choice === "new") {
        index = await this.actor.addProject({ name: (formData.projectName ?? "").trim() });
      }
      const after = await this.actor.tickProject(Number(index), ticks);
      if (after) {
        const msg = after.full ? "ProjectComplete" : "ProjectTicked";
        rollData.description += `<p>${game.i18n.format(`TITD.Fallen.Downtime.Projects.${msg}`, {
          name: after.name,
          value: after.clock.value,
          max: after.clock.max,
          ticks,
        })}</p>`;
      }
    }
    return rollResult;
  }

  async _resourcesRoll(rollResult, formData) {
    const rollData = rollResult.data;
    this._applyActionName(rollResult, formData);
    const key = rollData.countAs.localizeKey;
    rollData.description = game.i18n.localize("TITD.Roll.Resources." + key);
    const cell = this.cell;
    if (cell) {
      const res = cell.system.resources;
      const boxes = Math.min(res.value, this.constructor.DOWNTIME_SEGMENTS.resources[key] ?? 0);
      if (boxes > 0) await cell.update({ "system.resources.value": res.value - boxes });
      rollData.description += `<p>${game.i18n.format("TITD.Roll.Resources.Applied", {
        cell: cell.name,
        boxes,
        available: res.max - (res.value - boxes),
        max: res.max,
      })}</p>`;
    }
    return rollResult;
  }

  static RESISTANCE_STRESS = { critical: 0, success: 1, mixed: 2, fail: 3 };

  static ENTANGLEMENT_SEGMENTS = {
    clear: { Critical: 4, Success: 3, Mixed: 2, Fail: 1 },
    start: { Critical: 0, Success: 1, Mixed: 2, Fail: 4 },
  };

  async _entanglementRoll(rollResult, formData) {
    const rollData = rollResult.data;
    this._applyActionName(rollResult, formData);
    const key = rollData.countAs.localizeKey;
    rollData.description = game.i18n.localize("TITD.Roll.Entanglement." + key);
    const index = formData.entanglement;
    if (this.cell && index !== "" && index !== undefined) {
      const before = this.cell.system.entanglements[Number(index)];
      const segments = this.constructor.ENTANGLEMENT_SEGMENTS.clear[key] ?? 0;
      const after = before
        ? await this.cell.tickEntanglement(Number(index), -segments, { removeAtZero: true })
        : null;
      if (before) {
        rollData.description += after
          ? `<p>${game.i18n.format("TITD.Roll.Entanglement.Applied", { name: before.name, value: after.clock.value, max: after.clock.max })}</p>`
          : `<p>${game.i18n.format("TITD.Roll.Entanglement.Resolved", { name: before.name })}</p>`;
      }
    }
    return rollResult;
  }

  async _entanglementStartRoll(rollResult, formData) {
    const key = rollResult.data.countAs.localizeKey;
    rollResult.data.description = game.i18n.localize("TITD.Roll.EntanglementStart." + key);
    const name = (formData.entanglementName ?? "").trim();
    if (this.cell && name) {
      const value = this.constructor.ENTANGLEMENT_SEGMENTS.start[key] ?? 0;
      const size = Number(formData.entanglementSize) || 6;
      await this.cell.addEntanglement({ name, size, value });
      rollResult.data.description += `<p>${game.i18n.format("TITD.Roll.EntanglementStart.Added", {
        name,
        value,
        max: size,
        cell: this.cell.name,
      })}</p>`;
    }
    return rollResult;
  }

  async _acquireAsset(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.countAs.show = false;
    rollData.description = game.i18n.localize(
      "TITD.Roll.AcquireAsset." + rollData.countAs.localizeKey,
    );
    const community = this.cell?.system.focuses.community.value;
    if (community !== undefined) {
      const bonus = { critical: 2, success: 1, mixed: 0, fail: -1 }[rollData.countAs.key];
      const quality = Math.max(0, community + bonus);
      rollData.description += `<p><em>${game.i18n.localize("TITD.Cell.Focuses.Community")} ${community} → ${quality}</em></p>`;
      const name = (formData?.assetName ?? "").trim();
      if (name) {
        await this.cell.addAsset({ name, quality });
        rollData.description += `<p>${game.i18n.format("TITD.Roll.AcquireAsset.Added", {
          name,
          quality,
          cell: this.cell.name,
        })}</p>`;
      }
    }
    return rollResult;
  }

  async _synthesisRoll(rollResult, formData) {
    const rollData = rollResult.data;
    const magnitude = Number(formData.magnitude) || 0;
    rollData.magnitude = magnitude;
    if (formData.eminence) {
      rollResult.name += ": " + game.i18n.localize(CONFIG.TITD.eminences[formData.eminence] ?? formData.eminence);
    }

    rollData.description = game.i18n.localize("TITD.Roll.Synthesis." + rollData.countAs.localizeKey);

    let cost;
    switch (rollData.countAs.key) {
      case "critical":
        cost = 1;
        break;
      case "success":
        cost = 2;
        break;
      default:
        cost = Math.max(2, Math.floor(magnitude / 2));
    }

    if (formData.payWith === "eminence" && this.actor?.type === "fallen") {
      const uses = this.actor.system.eminences.uses;
      if (uses.value < uses.max) {
        await this.actor.update({ "system.eminences.uses.value": uses.value + 1 });
        rollData.description += `<p>${game.i18n.localize("TITD.Roll.Synthesis.PaidEminence")}</p>`;
        cost = 0;
      } else {
        ui.notifications.warn(game.i18n.localize("TITD.Roll.Bonus.NoEminenceUses"));
      }
    }
    if (cost) {
      rollData.extraStress = cost;
      rollData.description += `<p>${game.i18n.format("TITD.Roll.Synthesis.Paid", {
        payment: game.i18n.localize("TITD.Roll.PayStress"),
        stress: cost,
      })}</p>`;
    }

    if (rollData.countAs.key === "fail") {
      let level = 0;
      if (magnitude >= 7) level = 4;
      else if (magnitude === 6) level = 3;
      else if (magnitude >= 4) level = 2;
      else if (magnitude >= 1) level = 1;
      rollData.equilibrium = game.i18n.localize(`TITD.Synthesis.Equilibrium.${level}`);
    }

    if (this.actor?.type === "fallen") {
      const max = this.actor.system.synthesis.magnitude;
      if (magnitude > max) {
        rollData.description += `<p><strong>${game.i18n.localize("TITD.Roll.Synthesis.OverMagnitude")}</strong></p>`;
      }
    }
    return rollResult;
  }

  _ritualRoll(rollResult, formData) {
    const rollData = rollResult.data;
    const vision = this.cell?.system.focuses.vision.value ?? 0;
    const participants = Number(formData.participants) || 0;
    const bonus = { critical: 1, success: 0, mixed: -1, fail: -2 }[rollData.countAs.key];

    rollData.description = game.i18n.localize("TITD.Roll.Ritual." + rollData.countAs.localizeKey);
    if (rollData.countAs.key === "fail" && vision === 0) return rollResult;

    const magnitude = Math.max(0, vision + bonus + participants);
    rollData.magnitude = magnitude;
    rollData.description += `<p>${game.i18n.format("TITD.Roll.Ritual.Result", { magnitude })}</p>`;
    return rollResult;
  }

  async _diversionRoll(rollResult) {
    const rollData = rollResult.data;
    rollData.countAs.show = false;
    if (ruleEnabled("downtime")) return this._diversionAlt(rollResult);

    if (!this.actor?.system.stress) {
      rollData.description = game.i18n.format("TITD.Roll.Diversion.Regular", {
        stress: rollResult.total,
      });
      return rollResult;
    }

    const current = this.actor.system.stress.value;
    let clear = rollResult.total;
    if (rollData.countAs.key === "critical") {
      clear = current;
      rollData.description = game.i18n.localize("TITD.Roll.Diversion.Critical");
    } else {
      rollData.description = game.i18n.format("TITD.Roll.Diversion.Regular", { stress: clear });
    }

    if (clear > current) {
      rollData.description +=
        game.i18n.localize("TITD.Roll.Diversion.Obsession") +
        "<ul>" +
        game.i18n.localize("TITD.Roll.Diversion.BadChoices") +
        game.i18n.localize("TITD.Roll.Diversion.BrokenWord") +
        game.i18n.localize("TITD.Roll.Diversion.BurnedBridges") +
        game.i18n.localize("TITD.Roll.Diversion.Lost") +
        "</ul>";
    }

    rollData.clearStress = Math.min(clear, current);
    await this.actor.update({ "system.stress.value": Math.max(0, current - clear) });
    return rollResult;
  }

  async _diversionAlt(rollResult) {
    const rollData = rollResult.data;
    const parts = [];
    const cell = this.cell;
    if (cell) {
      const res = cell.system.resources;
      if (res.value < res.max) {
        await cell.update({ "system.resources.value": res.value + 1 });
        parts.push(`<p>${game.i18n.localize("TITD.Roll.Diversion.Alt.Spent")}</p>`);
      } else {
        parts.push(`<p>${game.i18n.localize("TITD.Roll.Diversion.Alt.Debt")}</p>`);
      }
    }
    const stress = this.actor?.system.stress;
    if (stress) {
      const sybarite = this.actor.items.some(
        (i) => i.type === "ability" && i.name === "Sybarite" && i.system.active,
      );
      const threshold = sybarite ? 8 : 6;
      const obsessed = stress.value >= threshold;
      await this.actor.update({ "system.stress.value": 0 });
      rollData.clearStress = stress.value;
      parts.push(`<p>${game.i18n.format("TITD.Roll.Diversion.Alt.Cleared", { stress: stress.value })}</p>`);
      if (obsessed) {
        const die = rollResult.dice[0]?.results?.[0]?.result ?? rollResult.total;
        parts.push(
          `<p>${game.i18n.format("TITD.Roll.Diversion.Alt.Obsessed", { threshold })}</p>` +
            `<p><b>${die}.</b> ${game.i18n.localize("TITD.Roll.Diversion.Alt.Table." + die)}</p>`,
        );
      } else {
        parts.push(`<p>${game.i18n.format("TITD.Roll.Diversion.Alt.NotObsessed", { threshold })}</p>`);
      }
    }
    rollData.description = parts.join("");
    return rollResult;
  }

  _challengePool(formData) {
    const [kind, key] = String(formData.pool ?? "action:hunt").split(":");
    const actor = this.actor?.system;
    let dice = 0;
    let label = "";
    let xpKind = "playbook";
    if (kind === "action") {
      dice = actor?.actions?.[key]?.value ?? 0;
      label = game.i18n.localize(CONFIG.TITD.actions[key]);
      for (const [attr, actions] of Object.entries(CONFIG.TITD.attributeLinks)) {
        if (actions.includes(key)) xpKind = attr;
      }
    } else if (kind === "attribute") {
      dice = actor?.attributes?.[key]?.value ?? 0;
      label = game.i18n.localize(CONFIG.TITD.attributes[key]);
      xpKind = key;
    } else if (kind === "synthesis") {
      dice = actor?.synthesis?.value ?? 0;
      label = game.i18n.localize("TITD.Fallen.Synthesis.Title");
    } else if (kind === "tier") {
      dice = this.cell?.system.tier.value ?? actor?.tier?.value ?? 0;
      label = game.i18n.localize("TITD.Actor.Tier");
    }
    return { kind, key, dice, label, xpKind };
  }

  _challengeList(formData) {
    const list = [];
    for (let i = 0; i < CONFIG.TITD.challenge.maxChallenges; i++) {
      const name = String(formData[`challenge${i}`] ?? "").trim();
      if (!name && i > 0) continue;
      list.push({
        name: name || game.i18n.format("TITD.Roll.Challenge.Unnamed", { n: i + 1 }),
        position: formData[`desperate${i}`] ? "desperate" : "risky",
      });
    }
    if (formData.temptFate) {
      list.push({
        name:
          String(formData.fateChallenge ?? "").trim() ||
          game.i18n.localize("TITD.Roll.Challenge.TemptFateChallenge"),
        position: "risky",
        fate: true,
      });
    }
    const pool = this._challengePool(formData);
    if (pool.kind === "synthesis") {
      const magnitude = Number(formData.challengeMagnitude) || 0;
      list.push({
        name: game.i18n.localize("TITD.Roll.Challenge.Equilibrium"),
        position: "risky",
        equilibrium: true,
        magnitude,
      });
      const max = this.actor?.system.synthesis?.magnitude ?? 0;
      if (magnitude > max) {
        list.push({
          name: game.i18n.format("TITD.Roll.Challenge.Control", { stress: magnitude }),
          position: "risky",
          control: true,
          magnitude,
        });
      }
    }
    return list;
  }

  _challengeDice(formData) {
    const challenges = this._challengeList(formData);
    const pool = Math.max(0, (formData.diceNumber || 0) + (formData.modifier || 0));
    let bonus = Math.max(0, challenges.length - 1);
    if (formData.challengeAssistance) bonus++;
    if (formData.temptFate) bonus++;
    const edge = Math.min(Math.max(0, Number(formData.spendEdge) || 0), this.actor?.system.edge ?? 0);
    bonus += edge;
    return { pool, bonus, edge, challenges };
  }

  _challengeFormula(formData) {
    const { pool, bonus } = this._challengeDice(formData);
    if (pool > 0) return `${pool + bonus}d6`;
    return bonus > 0 ? `2d6kl + ${bonus}d6` : "2d6kl";
  }

  async _challengeRoll(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.countAs.show = false;
    rollData.position.show = false;
    rollData.effect.show = true;
    const pool = this._challengePool(formData);
    rollResult.name += ": " + pool.label;
    const { challenges, edge: edgeSpent } = this._challengeDice(formData);

    const dice = [];
    for (const term of rollResult.terms) {
      for (const r of term.results ?? []) if (r.active) dice.push(r.result);
    }
    rollResult.allDice = rollResult.terms.flatMap((t) => t.results ?? []);
    dice.sort((a, b) => b - a);
    const sixes = dice.filter((d) => d === 6).length;
    const edgeGained = Math.max(0, sixes - 1);

    rollData.challenges = challenges.map((c, i) => {
      const die = dice[i] ?? 0;
      const key = die >= 6 ? "Success" : die >= 4 ? "Trouble" : "Danger";
      let note = "";
      if (c.position === "desperate" && die < 6) {
        note = game.i18n.localize("TITD.Roll.Challenge.DesperateNote");
      }
      if (c.equilibrium) note = this._equilibriumNote(c.magnitude, key);
      if (c.control) {
        const stress = key === "Success" ? 0 : key === "Trouble" ? Math.ceil(c.magnitude / 2) : c.magnitude;
        rollData.extraStress += stress;
        note = game.i18n.format("TITD.Roll.Challenge.ControlNote", { stress });
      }
      return {
        ...c,
        die,
        key,
        level: game.i18n.localize(`TITD.Roll.Challenge.Level.${key}`),
        desperate: c.position === "desperate",
        note,
      };
    });
    rollData.desperate = challenges.some((c) => c.position === "desperate");
    rollData.xpKind = pool.xpKind;
    rollData.edgeGained = edgeGained;
    rollData.edgeSpent = edgeSpent;
    rollData.assistance = formData.challengeAssistance;
    rollData.temptFate = formData.temptFate;

    if (formData.eminenceEdge && this.actor?.type === "fallen") {
      const uses = this.actor.system.eminences.uses;
      if (uses.value < uses.max) {
        await this.actor.update({ "system.eminences.uses.value": uses.value + 1 });
        rollData.eminenceEdge = true;
      } else {
        ui.notifications.warn(game.i18n.localize("TITD.Roll.Bonus.NoEminenceUses"));
      }
    }
    if (this.actor?.type === "fallen" && (edgeGained || edgeSpent)) {
      const edge = Math.max(0, (this.actor.system.edge ?? 0) - edgeSpent + edgeGained);
      await this.actor.update({ "system.edge": edge });
      rollData.edgeTotal = edge;
    }

    rollData.description = `<p>${game.i18n.format("TITD.Roll.Challenge.Summary", {
      pool: pool.label,
      count: challenges.length,
    })}</p>`;
    if (rollData.zeroDice) rollData.description += `<p><em>${game.i18n.localize("TITD.Roll.Challenge.ZeroPool")}</em></p>`;
    return rollResult;
  }

  _equilibriumNote(magnitude, key) {
    if (key === "Success") return game.i18n.localize("TITD.Roll.Challenge.EquilibriumNone");
    let level = 0;
    if (magnitude >= 7) level = 4;
    else if (magnitude === 6) level = 3;
    else if (magnitude >= 4) level = 2;
    else if (magnitude >= 1) level = 1;
    if (key === "Trouble") level = Math.max(0, level - 1);
    return game.i18n.localize(`TITD.Synthesis.Equilibrium.${level}`);
  }

  async _pushRoll(rollResult, formData) {
    const rollData = rollResult.data;
    rollData.countAs.show = false;
    const purpose = formData.pushPurpose || "resist";
    const fixed = ruleEnabled("fixedCostPushes");
    rollResult.name += ": " + game.i18n.localize(`TITD.Roll.Push.Purpose.${this.capitalize(purpose)}`);

    let stress = 2;
    if (purpose === "resist") {
      const attributeKey = this.capitalize(formData.pushAttribute || formData.attribute);
      rollResult.name += ` (${game.i18n.localize("TITD.Attributes." + attributeKey)})`;
      rollData.description = game.i18n.localize("TITD.Roll.Resistance.Result");
      if (fixed) {
        rollData.description += `<p>${game.i18n.localize("TITD.Roll.Push.FixedCost")}</p>`;
      } else {
        stress = TitdRollerApp.RESISTANCE_STRESS[rollData.countAs.key] ?? 3;
        rollData.description +=
          rollData.countAs.key === "critical"
            ? game.i18n.localize("TITD.Roll.Resistance.Critical")
            : game.i18n.format("TITD.Roll.Resistance.Regular", { stress });
      }
    } else {
      rollData.description = `<p>${game.i18n.localize(`TITD.Roll.Push.${this.capitalize(purpose)}`)}</p>`;
    }

    if (formData.pushEminence && this.actor?.type === "fallen") {
      const uses = this.actor.system.eminences.uses;
      if (uses.value < uses.max) {
        await this.actor.update({ "system.eminences.uses.value": uses.value + 1 });
        rollData.description += `<p>${game.i18n.localize("TITD.Roll.Push.Eminence")}</p>`;
        stress = 0;
      } else {
        ui.notifications.warn(game.i18n.localize("TITD.Roll.Bonus.NoEminenceUses"));
      }
    }
    if (purpose !== "resist" || fixed) {
      rollData.description += `<p>${game.i18n.format("TITD.Roll.Push.Cost", { stress })}</p>`;
    }
    rollData.resistance.stress = stress;
    return rollResult;
  }

  async renderRoll(rollResult) {
    rollResult.renderDice = rollResult.allDice ?? rollResult.dice[0]?.results ?? [];
    const speaker = ChatMessage.getSpeaker({ actor: this.actor });
    const content = await foundry.applications.handlebars.renderTemplate(
      "systems/titd/templates/apps/rollResult.hbs",
      rollResult,
    );
    return rollResult.toMessage({ speaker, content });
  }

  async _sufferStress(rollResult) {
    const data = rollResult.data;
    data.stress = data.push.stress + data.resistance.stress + data.extraStress;
    if (!this.actor?.system.stress) return;
    if (!data.stress) return;

    const stress = this.actor.system.stress.value + data.stress;
    if (stress < this.actor.system.stress.max) {
      await this.actor.update({ "system.stress.value": stress });
    } else {
      data.trauma.suffer = true;
      data.trauma.description = game.i18n.format("TITD.Roll.SufferTrauma.Description", { stress });
      await this.actor.update({ "system.stress.value": 0 });
    }
  }

  async _giveExp(rollData) {
    if (rollData.type === "challenge") {
      if (!rollData.desperate || !rollData.xpKind || this.actor?.type !== "fallen") return;
      const speaker = ChatMessage.getSpeaker({ actor: this.actor });
      const label =
        rollData.xpKind === "playbook"
          ? game.i18n.localize("TITD.Fallen.Exp.Playbook")
          : game.i18n.localize(CONFIG.TITD.attributes[rollData.xpKind]);
      ChatMessage.create({
        user: game.user.id,
        speaker,
        content: game.i18n.format("TITD.Roll.Result.Exp", { actor: speaker.alias, attribute: label }),
      });
      return this.actor.gainXp(rollData.xpKind);
    }
    const isActionRoll =
      rollData.type === "action" ||
      (rollData.type === "information" && rollData.rollAs?.key === "action");
    if (!isActionRoll || rollData.position.key !== "desperate") return;
    if (!this.actor?.system.attributes) return;

    let attribute;
    for (const [attr, actions] of Object.entries(CONFIG.TITD.attributeLinks)) {
      if (actions.includes(rollData.action)) attribute = attr;
    }
    if (!attribute) return;

    const speaker = ChatMessage.getSpeaker({ actor: this.actor });
    ChatMessage.create({
      user: game.user.id,
      speaker,
      content: game.i18n.format("TITD.Roll.Result.Exp", {
        actor: speaker.alias,
        attribute: game.i18n.localize(CONFIG.TITD.attributes[attribute]),
      }),
    });

    await this.actor.gainXp(attribute);
  }
}
