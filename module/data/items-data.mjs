const fields = foundry.data.fields;
const requiredInteger = { required: true, nullable: false, integer: true };
const requiredPositiveInteger = { ...requiredInteger, min: 0 };

function usesField() {
  return new fields.SchemaField({
    value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
    max: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
  });
}

function variantsField() {
  return new fields.SchemaField({
    challenge: new fields.HTMLField(),
    harm: new fields.HTMLField(),
    downtime: new fields.HTMLField(),
    load: new fields.HTMLField(),
  });
}

export class AbilityData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      type: new fields.StringField({ initial: "special" }),
      active: new fields.BooleanField({ initial: false }),
      uses: usesField(),
      description: new fields.HTMLField(),
      variants: variantsField(),
    };
  }
}

export class TraitData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      outlook: new fields.StringField(),
      active: new fields.BooleanField({ initial: false }),
      description: new fields.HTMLField(),
      variants: variantsField(),
    };
  }
}

export class GearData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      type: new fields.StringField({ initial: "basic" }),
      category: new fields.StringField({ initial: "gear" }),
      fine: new fields.BooleanField({ initial: false }),
      loadout: new fields.NumberField({ ...requiredPositiveInteger, initial: 1 }),
      uses: usesField(),
      equipped: new fields.BooleanField({ initial: false }),
      broken: new fields.BooleanField({ initial: false }),
      acquired: new fields.BooleanField({ initial: false }),
      description: new fields.HTMLField(),
    };
  }
}

export class UpgradeData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      focus: new fields.StringField({ initial: "community" }),
      key: new fields.StringField(),
      group: new fields.StringField(),
      boxes: new fields.SchemaField({
        value: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
        max: new fields.NumberField({ ...requiredPositiveInteger, initial: 1 }),
      }),
      description: new fields.HTMLField(),
      variants: variantsField(),
    };
  }

  prepareDerivedData() {
    if (this.boxes.value > this.boxes.max) this.boxes.value = this.boxes.max;
    this.active = this.boxes.value > 0;
  }
}

export class CadreData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      type: new fields.StringField({ initial: "cadre" }),
      cadreTypes: new fields.ArrayField(new fields.StringField()),
      specialty: new fields.StringField(),
      edges: new fields.StringField(),
      flaws: new fields.StringField(),
      harm: new fields.NumberField({ ...requiredPositiveInteger, max: 4, initial: 0 }),
      qualityBonus: new fields.NumberField({ ...requiredInteger, initial: 0 }),
      description: new fields.HTMLField(),
    };
  }

  prepareDerivedData() {
    const cell = this.parent?.parent;
    const tier = cell?.type === "cell" ? cell.system.tier.value : 0;
    const sanctuary = cell?.type === "cell" ? cell.system.focuses.sanctuary.value : 0;

    if (this.type === "expert") {
      this.quality = tier + 1 + this.qualityBonus;
      this.scale = 0;
    } else {
      this.quality = tier + this.qualityBonus;
      this.scale = sanctuary;
    }
  }
}

export class BoonData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      faction: new fields.StringField(),
      level: new fields.NumberField({ ...requiredPositiveInteger, min: 1, max: 4, initial: 1 }),
      active: new fields.BooleanField({ initial: false }),
      description: new fields.HTMLField(),
      variants: variantsField(),
    };
  }
}

export class RitualData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ritualType: new fields.StringField({ initial: "divination" }),
      eminence: new fields.StringField(),
      magnitude: new fields.NumberField({ ...requiredPositiveInteger, initial: 0 }),
      description: new fields.HTMLField(),
    };
  }
}
