import { TitdActor, TitdItem } from "../documents/_module.mjs";
import { TITD } from "../helpers/config.mjs";

const fields = foundry.data.fields;
const requiredPositiveInteger = {
  required: true,
  nullable: false,
  integer: true,
  min: 0,
};

function itemLink() {
  return new fields.SchemaField({
    id: new fields.ForeignDocumentField(TitdItem, { idOnly: true }),
    uuid: new fields.StringField(),
    name: new fields.StringField(),
    type: new fields.StringField(),
    title: new fields.StringField(),
    docType: new fields.StringField({ initial: "Item" }),
  });
}

export default class PlaybookData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const actions = {};
    for (const key of Object.keys(TITD.actions)) {
      actions[key] = new fields.NumberField({ ...requiredPositiveInteger, initial: 0 });
    }

    return {
      tribe: new fields.StringField({ initial: "other" }),
      actions: new fields.SchemaField(actions),
      eminences: new fields.ArrayField(new fields.StringField()),
      backgrounds: new fields.ArrayField(
        new fields.SchemaField({
          name: new fields.StringField(),
          bonuses: new fields.StringField(),
          ability: new fields.StringField(),
          description: new fields.StringField(),
        }),
      ),

      abilities: new fields.ArrayField(itemLink()),
      inventory: new fields.ArrayField(itemLink()),
      contacts: new fields.ArrayField(
        new fields.SchemaField({
          id: new fields.ForeignDocumentField(TitdActor, { idOnly: true }),
          uuid: new fields.StringField(),
          name: new fields.StringField(),
          type: new fields.StringField(),
          title: new fields.StringField(),
          docType: new fields.StringField({ initial: "Actor" }),
        }),
      ),

      summary: new fields.StringField(),
      exp: new fields.StringField(),
      description: new fields.HTMLField(),
    };
  }
}
