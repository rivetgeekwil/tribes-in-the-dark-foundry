export default class TitdItem extends Item {
  static BOON_ICON = "systems/titd/ui/items/boon.svg";

  static OLD_BOON_ICON = "icons/svg/angel.svg";

  static PLAYBOOK_ART = Object.fromEntries(
    Object.entries({
      agnite: "fallen-agnite",
      dahlian: "fallen-dahlian",
      evan: "fallen-evan",
      joanite: "fallen-joanite",
      magdalite: "fallen-magdalite",
      sheban: "fallen-sheban",
      yagan: "fallen-yagan",
      joshuan: "joshuan",
      keeper: "keeper",
      marian: "marian",
      outlander: "outlander",
    }).map(([tribe, file]) => [tribe, `systems/titd/ui/playbooks/${file}.png`]),
  );

  static PLAYBOOK_ICON = "systems/titd/ui/actors/character.svg";

  static OLD_PLAYBOOK_ICON = "icons/svg/book.svg";

  static playbookIcon(tribe) {
    return this.PLAYBOOK_ART[tribe] ?? this.PLAYBOOK_ICON;
  }

  static CADRE_ICONS = {
    cadre: "systems/titd/ui/items/cadre.svg",
    expert: "systems/titd/ui/items/expert.svg",
  };

  static OLD_CADRE_ICON = "icons/svg/pawn.svg";

  static cadreIcon(type) {
    return this.CADRE_ICONS[type] ?? this.CADRE_ICONS.cadre;
  }

  static RITUAL_ICON = "systems/titd/ui/items/ritual.svg";

  static OLD_RITUAL_ICON = "icons/svg/circle.svg";

  static OUTLOOK_ICON = "systems/titd/ui/items/outlook.svg";

  static OLD_OUTLOOK_ICON = "icons/svg/sun.svg";

  static UPGRADE_ICON = "systems/titd/ui/items/upgrade.svg";

  static OLD_UPGRADE_ICON = "icons/svg/upgrade.svg";

  static migrateData(source, options) {
    if (source?.type === "boon" && source.img === this.OLD_BOON_ICON) source.img = this.BOON_ICON;
    if (source?.type === "upgrade" && source.img === this.OLD_UPGRADE_ICON) source.img = this.UPGRADE_ICON;
    if (source?.type === "outlook" && source.img === this.OLD_OUTLOOK_ICON) source.img = this.OUTLOOK_ICON;
    if (source?.type === "ritual" && source.img === this.OLD_RITUAL_ICON) source.img = this.RITUAL_ICON;
    if (source?.type === "cadre" && source.img === this.OLD_CADRE_ICON) {
      source.img = this.cadreIcon(source.system?.type);
    }
    if (source?.type === "playbook" && source.img === this.OLD_PLAYBOOK_ICON) {
      source.img = this.playbookIcon(source.system?.tribe);
    }
    return super.migrateData(source, options);
  }

  static #isReplaceableGearIcon(img) {
    return !img || img === Item.DEFAULT_ICON || Object.values(CONFIG.TITD.gearIcons).includes(img);
  }

  async _preCreate(data, options, user) {
    const allowed = await super._preCreate(data, options, user);
    if (allowed === false) return false;
    const fixedIcon = {
      ritual: TitdItem.RITUAL_ICON,
      outlook: TitdItem.OUTLOOK_ICON,
      upgrade: TitdItem.UPGRADE_ICON,
    }[this.type];
    if (fixedIcon) {
      if (!this.img || this.img === Item.DEFAULT_ICON) this.updateSource({ img: fixedIcon });
      return;
    }
    if (this.type === "cadre") {
      if (!this.img || this.img === Item.DEFAULT_ICON) {
        this.updateSource({ img: TitdItem.cadreIcon(this.system.type) });
      }
      return;
    }
    if (this.type === "playbook") {
      if (!this.img || this.img === Item.DEFAULT_ICON) {
        this.updateSource({ img: TitdItem.playbookIcon(this.system.tribe) });
      }
      return;
    }
    if (this.type === "boon") {
      if (!this.img || this.img === Item.DEFAULT_ICON) this.updateSource({ img: TitdItem.BOON_ICON });
      return;
    }
    if (this.type !== "gear" || !TitdItem.#isReplaceableGearIcon(this.img)) return;
    const icon = CONFIG.TITD.gearIcons[this.system.category];
    if (icon) this.updateSource({ img: icon });
  }

  async _preUpdate(changes, options, user) {
    const allowed = await super._preUpdate(changes, options, user);
    if (allowed === false) return false;
    const category = foundry.utils.getProperty(changes, "system.category");
    if (this.type !== "gear" || category === undefined || "img" in changes) return;
    const icon = CONFIG.TITD.gearIcons[category];
    if (icon && TitdItem.#isReplaceableGearIcon(this.img)) changes.img = icon;
  }

  async show() {
    const renderData = {
      name: this.name,
      type: game.i18n.localize("TYPES.Item." + this.type),
      description: this.system.description,
    };

    const content = await foundry.applications.handlebars.renderTemplate(
      "systems/titd/templates/apps/rollItem.hbs",
      renderData,
    );
    ChatMessage.create({
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content,
    });
  }

  async addLinkedItem(data) {
    const item = await fromUuid(data.uuid);
    if (!item) return;
    const supported = CONFIG.TITD.supportedLinks[this.type] ?? {};
    const key = supported[item.type];
    const localizeType = game.i18n.localize("TYPES.Item." + item.type);

    if (!key) {
      return ui.notifications.warn(
        game.i18n.format("TITD.Errors.Item.NotSupported", {
          item: item.name,
          type: localizeType,
        }),
      );
    }

    const container = foundry.utils.deepClone(this.system[key]);
    if (container.some((existing) => existing.id === item.id)) {
      return ui.notifications.error(game.i18n.localize("TITD.Errors.Item.ExistsId"));
    }
    if (container.some((existing) => existing.name === item.name)) {
      ui.notifications.warn(game.i18n.localize("TITD.Errors.Item.ExistsName"));
    }

    container.push({
      id: item.id,
      uuid: item.uuid,
      type: item.type,
      name: item.name,
      title: localizeType,
      docType: "Item",
    });
    await this.update({ [`system.${key}`]: container });
  }

  async addLinkedActor(data) {
    const actor = await fromUuid(data.uuid);
    if (!actor) return;
    const localizeType = game.i18n.localize("TYPES.Actor." + actor.type);

    if (actor.type !== "npc" || this.system.contacts === undefined) {
      return ui.notifications.error(
        game.i18n.format("TITD.Errors.Actor.NotSupported", {
          type: localizeType,
          actor: actor.name,
        }),
      );
    }

    const container = foundry.utils.deepClone(this.system.contacts);
    if (container.some((existing) => existing.id === actor.id)) {
      return ui.notifications.error(game.i18n.localize("TITD.Errors.Actor.ExistsId"));
    }

    container.push({
      id: actor.id,
      uuid: actor.uuid,
      type: actor.type,
      name: actor.name,
      title: localizeType,
      docType: "Actor",
    });
    await this.update({ "system.contacts": container });
  }

  async loadLinkedData() {
    if (!this.sheet?.isEditable) return;
    const keys = CONFIG.TITD.linkedForeign[this.type];
    if (!keys) return;

    for (const key of keys) {
      const container = foundry.utils.deepClone(this.system[key] ?? []);
      let changed = false;
      const kept = [];

      for (const link of container) {
        const data = link.uuid ? await fromUuid(link.uuid) : null;
        if (!data) {
          ui.notifications.error(
            game.i18n.format("TITD.Errors.Item.NotExist", {
              type: link.title ?? "",
              item: link.name,
            }),
          );
          changed = true;
          continue;
        }
        if (data.name !== link.name) {
          changed = true;
          kept.push({ ...link, name: data.name });
        } else {
          kept.push(link);
        }
      }

      if (changed) await this.update({ [`system.${key}`]: kept });
    }
  }
}
