import { TitdActor } from "../documents/_module.mjs";
import { activeRules } from "../helpers/rules.mjs";

const fields = foundry.data.fields;
const requiredInteger = { required: true, nullable: false, integer: true };
const requiredPositiveInteger = { ...requiredInteger, min: 0 };

function focusField() {
  return new fields.SchemaField({
    value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
    max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
  });
}

function linkField(extra = {}) {
  return new fields.SchemaField({
    id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
    uuid: new fields.StringField(),
    name: new fields.StringField(),
    ...extra,
  });
}

export default class CellData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      tier: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
      }),
      cause: new fields.StringField(),
      reputation: new fields.StringField(),
      aptitude: new fields.StringField(),
      sanctuary: new fields.StringField(),

      resources: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 6 }),
      }),
      barter: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),

      focuses: new fields.SchemaField({
        community: focusField(),
        sanctuary: focusField(),
        supply: focusField(),
        vision: focusField(),
      }),

      members: new fields.ArrayField(linkField()),
      contacts: new fields.ArrayField(
        linkField({
          relationship: new fields.NumberField({
            ...requiredPositiveInteger,
            max: 3,
            initial: 2,
          }),
        }),
      ),
      relatedFactions: new fields.ArrayField(
        linkField({
          tier: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
          status: new fields.NumberField({ ...requiredInteger, min: -3, max: 3, initial: 0 }),
          isOutlook: new fields.BooleanField({ initial: false }),
          countsForCellTier: new fields.BooleanField({ initial: true }),
        }),
      ),
      assets: new fields.ArrayField(
        new fields.SchemaField({
          name: new fields.StringField(),
          focus: new fields.StringField(),
          quality: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
          supply: new fields.SchemaField({
            value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
            max: new fields.NumberField({ ...requiredPositiveInteger, initial: 4 }),
          }),
          notes: new fields.StringField(),
        }),
      ),
      entanglements: new fields.ArrayField(
        new fields.SchemaField({
          name: new fields.StringField(),
          kind: new fields.StringField({ initial: "entanglement" }),
          clock: new fields.SchemaField({
            value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
            max: new fields.NumberField({ ...requiredPositiveInteger, initial: 6 }),
          }),
          notes: new fields.StringField(),
        }),
      ),
      goals: new fields.ArrayField(
        linkField({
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

  prepareDerivedData() {
    if (activeRules().downtime) {
      let storage = 0;
      for (const item of this.parent.items) {
        if (item.type === "upgrade" && item.name === "Storage") storage += item.system.boxes.value;
      }
      this.resources.max = 8 + 4 * storage;
      this.resources.value = Math.min(this.resources.value, this.resources.max);
    }
    this.resources.available = Math.max(0, this.resources.max - this.resources.value);

    for (const e of this.entanglements) {
      e.clock.value = Math.min(e.clock.value, e.clock.max);
      e.full = e.clock.max > 0 && e.clock.value >= e.clock.max;
    }

    for (const asset of this.assets) {
      const focus = this.focuses[asset.focus];
      if (focus) asset.quality = focus.value;
    }

    for (const [key, focus] of Object.entries(this.focuses)) {
      focus.boxes = 0;
      focus.boxesMax = focus.value * 2;
    }
    for (const item of this.parent.items) {
      if (item.type !== "upgrade") continue;
      const focus = this.focuses[item.system.focus];
      if (focus) focus.boxes += item.system.boxes.value;
    }

    this.outlookTiers = this.relatedFactions.filter((f) => f.isOutlook);
    const counted = this.outlookTiers.filter((f) => f.countsForCellTier !== false);
    if (counted.length) {
      this.lowestOutlookTier = Math.min(...counted.map((f) => f.tier ?? 0));
    }
  }
}
