import { TitdActor } from "../documents/_module.mjs";

const fields = foundry.data.fields;

function linkField() {
  return new fields.SchemaField({
    id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
    uuid: new fields.StringField(),
    name: new fields.StringField(),
  });
}

const LEGACY_TRIBES = {
  Agnites: "agnite",
  Dahlians: "dahlian",
  Evans: "evan",
  Joanites: "joanite",
  Magdalites: "magdalite",
  Terashebans: "sheban",
  Yagans: "yagan",
  Joshuans: "joshuan",
  Marians: "marian",
};
const LEGACY_OUTLOOKS = {
  Doomsayers: "doomsayer",
  Herites: "herite",
  Jackers: "jacker",
  Lightbringers: "lightbringer",
};

export default class NpcData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      summary: new fields.StringField(),
      highlights: new fields.StringField(),
      category: new fields.StringField({ initial: "other" }),
      tribe: new fields.StringField({ initial: "" }),
      outlook: new fields.StringField({ initial: "" }),
      faction: new fields.StringField(),
      affiliation: new fields.StringField(),
      factions: new fields.ArrayField(linkField()),
      pcs: new fields.ArrayField(linkField()),
      cells: new fields.ArrayField(linkField()),
      cellContact: new fields.BooleanField({ initial: false }),
      description: new fields.HTMLField(),
    };
  }

  static migrateData(source) {
    if (
      source.category === undefined &&
      ("affiliation" in source || "faction" in source)
    ) {
      const name = source.faction ?? source.affiliation ?? "";
      const tribe = LEGACY_TRIBES[name];
      const outlook = source.outlook || LEGACY_OUTLOOKS[name];
      if (tribe)
        Object.assign(source, {
          category: "tribal",
          tribe,
          faction: "",
          affiliation: "",
        });
      else if (outlook || name === "Fallen") {
        Object.assign(source, {
          category: "fallen",
          outlook: outlook ?? "",
          faction: "",
          affiliation: "",
        });
      } else
        Object.assign(source, {
          category: "other",
          faction: name,
          affiliation: "",
        });
    }
    return super.migrateData(source);
  }
}
