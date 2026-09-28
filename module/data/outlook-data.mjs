import { TitdItem } from "../documents/_module.mjs";

const fields = foundry.data.fields;

export default class OutlookData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      key: new fields.StringField(),
      eminences: new fields.ArrayField(new fields.StringField()),
      traits: new fields.ArrayField(
        new fields.SchemaField({
          id: new fields.ForeignDocumentField(TitdItem, { idOnly: true }),
          uuid: new fields.StringField(),
          name: new fields.StringField(),
          type: new fields.StringField(),
          title: new fields.StringField(),
          docType: new fields.StringField({ initial: "Item" }),
        }),
      ),
      summary: new fields.StringField(),
      exp: new fields.StringField(),
      description: new fields.HTMLField(),
      requires: new fields.StringField(),
    };
  }
}
