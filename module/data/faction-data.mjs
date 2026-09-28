import { TitdActor } from "../documents/_module.mjs";

const fields = foundry.data.fields;
const requiredInteger = { required: true, nullable: false, integer: true };
const requiredPositiveInteger = { ...requiredInteger, min: 0 };

function showField() {
  return new fields.SchemaField({
    value: new fields.StringField(),
    show: new fields.BooleanField({ initial: false }),
  });
}

function linkField(extra = {}) {
  return new fields.SchemaField({
    id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
    uuid: new fields.StringField(),
    name: new fields.StringField(),
    show: new fields.BooleanField({ initial: false }),
    ...extra,
  });
}

export default class FactionData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      tier: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 1 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 6 }),
      }),
      hold: new fields.StringField({ initial: "strong" }),
      type: new fields.StringField({ initial: "other" }),
      summary: new fields.StringField(),

      status: new fields.NumberField({ ...requiredInteger, min: -3, max: 3, initial: 0 }),
      favor: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 9 }),
      }),
      isOutlook: new fields.BooleanField({ initial: false }),
      countsForCellTier: new fields.BooleanField({ initial: true }),
      tracks: new fields.ArrayField(new fields.NumberField({ ...requiredPositiveInteger, min: 1 })),
      requires: new fields.StringField(),
      advanceIgnoresHold: new fields.BooleanField({ initial: false }),
      advancement: new fields.SchemaField({
        tier1: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        tier2: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        tier3: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        tier4: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
      }),

      territory: showField(),
      assets: showField(),
      quirks: showField(),

      members: new fields.ArrayField(linkField()),
      relatedFactions: new fields.ArrayField(
        linkField({
          tier: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
          status: new fields.NumberField({ ...requiredInteger, min: -3, max: 3, initial: 0 }),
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

      situation: new fields.HTMLField(),
      description: new fields.HTMLField(),
    };
  }

  prepareDerivedData() {
    const sizes = this.tracks?.length ? this.tracks : CONFIG.TITD.advancementTracks;
    this.advancementTracks = sizes.map((max, i) => {
      const key = `tier${i + 1}`;
      const value = Math.min(this.advancement[key] ?? 0, max);
      this.advancement[key] = value;
      return { tier: i + 1, key, max, value, current: this.tier.value + 1 === i + 1 };
    });
    this.statusLabel = CONFIG.TITD.statusLevels[this.status] ?? "";
  }
}
