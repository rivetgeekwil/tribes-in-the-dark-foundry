import { TitdActor, TitdItem } from "../documents/_module.mjs";
import { TITD } from "../helpers/config.mjs";
import { activeRules } from "../helpers/rules.mjs";

const fields = foundry.data.fields;

const requiredInteger = { required: true, nullable: false, integer: true };
const requiredPositiveInteger = { ...requiredInteger, min: 0 };

function track(initialMax) {
  return new fields.SchemaField({
    value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
    max: new fields.NumberField({
      ...requiredPositiveInteger,
      initial: initialMax,
    }),
  });
}

function actionField() {
  return new fields.SchemaField({
    value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
    max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
  });
}

function attributeField() {
  return new fields.SchemaField({
    exp: track(6),
    bonus: new fields.NumberField({ ...requiredInteger, initial: 0 }),
  });
}

export default class FallenData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const actions = {};
    for (const key of Object.keys(TITD.actions)) {
      actions[key] = actionField();
    }

    return {
      pronouns: new fields.StringField(),
      look: new fields.StringField(),
      beliefs: new fields.StringField(),
      drives: new fields.StringField(),
      background: new fields.StringField(),
      crime: new fields.StringField(),
      diversion: new fields.StringField(),
      tribe: new fields.StringField(),

      playbook: new fields.ForeignDocumentField(TitdItem, { idOnly: true }),
      outlook: new fields.ForeignDocumentField(TitdItem, { idOnly: true }),
      cell: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),

      eminences: new fields.SchemaField({
        tribal: new fields.StringField(),
        outlook: new fields.StringField(),
        uses: new fields.SchemaField({
          value: new fields.NumberField({
            ...requiredPositiveInteger,
            initial: 0,
          }),
          bonus: new fields.NumberField({ ...requiredInteger, initial: 0 }),
        }),
      }),

      stress: track(9),
      trauma: new fields.ArrayField(new fields.StringField()),
      traumaInvoked: new fields.ArrayField(new fields.StringField()),
      edge: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),

      harm: new fields.SchemaField({
        lesser: new fields.ArrayField(new fields.StringField(), {
          validate: (v) => v.length <= 2,
          validationError: "must only have 2 lesser harms",
        }),
        moderate: new fields.ArrayField(new fields.StringField(), {
          validate: (v) => v.length <= 2,
          validationError: "must only have 2 moderate harms",
        }),
        severe: new fields.StringField(),
        fatal: new fields.StringField(),
      }),
      recovery: new fields.SchemaField({
        lesser: track(2),
        moderate: track(3),
        severe: track(4),
      }),
      altHarm: new fields.SchemaField({
        superficial: new fields.ArrayField(new fields.StringField()),
        lasting: new fields.ArrayField(new fields.StringField()),
        severe: new fields.ArrayField(new fields.StringField()),
        fatal: new fields.StringField(),
        scars: new fields.ArrayField(new fields.StringField()),
        powered: new fields.ArrayField(new fields.StringField()),
        scarsInvoked: new fields.ArrayField(new fields.NumberField({ ...requiredPositiveInteger })),
        healing: track(4),
      }),
      armor: new fields.SchemaField({
        armor: new fields.BooleanField({ initial: false }),
        heavy: new fields.BooleanField({ initial: false }),
        special: new fields.BooleanField({ initial: false }),
      }),

      attributes: new fields.SchemaField({
        insight: attributeField(),
        prowess: attributeField(),
        resolve: attributeField(),
      }),
      actions: new fields.SchemaField(actions),

      synthesis: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
        exp: track(6),
      }),
      technosmithing: new fields.SchemaField({
        uses: track(0),
      }),
      exp: track(8),
      advancement: new fields.SchemaField({
        clocks: new fields.ArrayField(new fields.NumberField({ ...requiredPositiveInteger }), {
          initial: [0, 0, 0, 0],
        }),
      }),
      downtime: new fields.SchemaField({
        activities: track(2),
        projects: new fields.ArrayField(
          new fields.SchemaField({
            name: new fields.StringField(),
            clock: new fields.SchemaField({
              value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
              max: new fields.NumberField({ ...requiredPositiveInteger, initial: 8 }),
            }),
            notes: new fields.StringField(),
          }),
        ),
      }),

      load: new fields.SchemaField({
        status: new fields.StringField({ initial: "normal" }),
        questResources: new fields.NumberField({ required: true, nullable: true, integer: true, min: 0, initial: null }),
        config: new fields.SchemaField({
          light: new fields.NumberField({ ...requiredPositiveInteger, initial: 3 }),
          normal: new fields.NumberField({ ...requiredPositiveInteger, initial: 5 }),
          heavy: new fields.NumberField({ ...requiredPositiveInteger, initial: 6 }),
          encumbered: new fields.NumberField({
            ...requiredPositiveInteger,
            initial: 9,
          }),
        }),
      }),

      contacts: new fields.ArrayField(
        new fields.SchemaField({
          id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
          uuid: new fields.StringField(),
          name: new fields.StringField(),
          relationship: new fields.NumberField({
            ...requiredPositiveInteger,
            max: 3,
            initial: 1,
          }),
        }),
      ),

      goals: new fields.ArrayField(
        new fields.SchemaField({
          id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
          uuid: new fields.StringField(),
          name: new fields.StringField(),
          img: new fields.StringField(),
          progress: new fields.SchemaField({
            value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
            max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
          }),
        }),
      ),

      description: new fields.HTMLField(),
    };
  }

  get cellActor() {
    if (!this.cell || !game.actors) return null;
    const actor = game.actors.get(this.cell);
    return actor?.type === "cell" ? actor : null;
  }

  prepareDerivedData() {
    for (const [attrKey, attribute] of Object.entries(this.attributes)) {
      attribute.baseValue = 0;
      for (const key of CONFIG.TITD.attributeLinks[attrKey]) {
        if (this.actions[key].value > 0) attribute.baseValue += 1;
      }
      attribute.value = attribute.baseValue + attribute.bonus;
    }

    const rules = activeRules();
    const load = this.load;
    load.value = 0;
    load.acquired = 0;
    load.heavyCarried = false;
    for (const i of this.parent.items) {
      if (i.type !== "gear") continue;
      if (!i.system.equipped || i.system.broken) continue;
      if (rules.loadAlt && i.system.acquired) {
        load.acquired += i.system.loadout;
      } else {
        load.value += i.system.loadout;
        if (i.system.loadout >= 2) load.heavyCarried = true;
      }
    }
    if (this.armor.armor) load.value += 1;
    if (this.armor.heavy) {
      load.value += 2;
      load.heavyCarried = true;
    }
    if (rules.loadLightHeavy) {
      load.altStatus = load.status === "light" ? "light" : "heavy";
      load.max = TITD.loadAlt.max[load.altStatus];
      load.heavyWarning = load.altStatus === "light" && load.heavyCarried;
    } else {
      load.max = load.config[load.status] ?? load.config.normal;
    }
    load.total = load.value + load.acquired;
    load.encumbered = rules.loadAlt && load.total > TITD.loadAlt.encumbered;

    for (const action of Object.values(this.actions)) {
      if (action.max < 4) action.max = 4;
    }

    const cell = this.cellActor;
    const vision = cell ? cell.system.focuses.vision.value : 0;
    this.mastery = Boolean(
      cell?.items.some(
        (i) => i.type === "upgrade" && i.system.key === "mastery" && i.system.boxes.value > 0,
      ),
    );
    this.eminences.uses.max = Math.max(1, vision) + this.eminences.uses.bonus;
    this.eminences.uses.value = Math.min(this.eminences.uses.value, this.eminences.uses.max);
    this.synthesis.magnitude = this.attributes.resolve.value + vision;
    this.synthesis.vision = vision;
    this.technosmithing.uses.max = this.synthesis.value;
    this.technosmithing.uses.value = Math.min(
      this.technosmithing.uses.value,
      this.technosmithing.uses.max,
    );
    this.cellName = cell?.name ?? "";
    this.community = cell ? cell.system.focuses.community.value : 0;

    const active = new Set();
    for (const i of this.parent.items) {
      if (i.type === "ability" && i.system.active) active.add(i.name);
    }
    const harm = this.altHarm;
    harm.lastingSlots = 2;
    harm.severeSlots = active.has("Robust") ? 2 : 1;
    harm.powerDiscount = ["Bounces Back", "Robust"].filter((n) => active.has(n)).length;
    harm.stabilize = active.has("Hard to Kill");
    harm.healing.permanent = Math.min(
      harm.healing.max,
      ["Bounces Back", "Hard to Kill"].filter((n) => active.has(n)).length,
    );
    harm.healing.value = Math.max(harm.healing.value, harm.healing.permanent);
    this.downtime.mustRecover =
      rules.harm && rules.downtime && (harm.powered.length > 0 || Boolean(harm.fatal));
    const size = TITD.advancement.clockSize;
    if (this.advancement.clocks.length < TITD.advancement.initialClocks) {
      while (this.advancement.clocks.length < TITD.advancement.initialClocks) {
        this.advancement.clocks.push(0);
      }
    }
    this.advancement.clocks = this.advancement.clocks.map((v) => Math.min(v, size));
    this.advancement.filled = this.advancement.clocks.filter((v) => v >= size).length;

    for (const p of this.downtime.projects) {
      p.clock.value = Math.min(p.clock.value, p.clock.max);
      p.full = p.clock.max > 0 && p.clock.value >= p.clock.max;
    }

    if (rules.loadResources) {
      load.resourceCap = load.questResources;
      if (load.resourceCap !== null) {
        load.max = rules.loadLightHeavy
          ? Math.min(load.max, load.resourceCap)
          : Math.min(load.resourceCap, TITD.loadAlt.cap);
      }
    }
  }
}
