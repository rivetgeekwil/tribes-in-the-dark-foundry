import { createHash } from "node:crypto";
import { mkdir, rm, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compilePack } from "@foundryvtt/foundryvtt-cli";

import { playbooks, abilities } from "../packs/_data/playbooks.mjs";
import { outlooks, traits } from "../packs/_data/outlooks.mjs";
import { gear } from "../packs/_data/gear.mjs";
import { upgrades, cadres, rituals } from "../packs/_data/cell.mjs";
import { factions, npcs, cellContacts } from "../packs/_data/factions.mjs";
import { rules, companionRules } from "../packs/_data/rules.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "packs", "_source");
const PACKS = path.join(ROOT, "packs");
const SYSTEM_ID = "titd";
const manifest = JSON.parse(await readFile(path.join(ROOT, "system.json"), "utf8"));
const sourceOnly = process.argv.includes("--source-only");

const STATS = {
  systemId: SYSTEM_ID,
  systemVersion: manifest.version,
  coreVersion: "14.368",
  createdTime: 1760000000000,
  modifiedTime: 1760000000000,
  lastModifiedBy: "titdbuild00000000",
};

const ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function makeId(...parts) {
  const hash = createHash("sha256").update(parts.join("::")).digest();
  let id = "";
  for (let i = 0; i < 16; i++) id += ID_CHARS[hash[i] % ID_CHARS.length];
  return id;
}

function slug(name) {
  return name
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const GEAR_ICONS = {
  gear: "systems/titd/ui/gear/gear.svg",
  tool: "systems/titd/ui/gear/tool.svg",
  weapon: "systems/titd/ui/gear/weapon.svg",
  armor: "systems/titd/ui/gear/armor.svg",
};

const ICONS = {
  playbook: "systems/titd/ui/actors/character.svg",
  outlook: "systems/titd/ui/items/outlook.svg",
  trait: "icons/svg/aura.svg",
  ability: "icons/svg/light.svg",
  synthesis: "systems/titd/ui/items/synthesis.svg",
  gear: "icons/svg/item-bag.svg",
  upgrade: "systems/titd/ui/items/upgrade.svg",
  cadre: "systems/titd/ui/items/cadre.svg",
  expert: "systems/titd/ui/items/expert.svg",
  boon: "systems/titd/ui/items/boon.svg",
  ritual: "systems/titd/ui/items/ritual.svg",
  npc: "systems/titd/ui/actors/character.svg",
  npcToken: "systems/titd/ui/actors/character-token.svg",
  token: "icons/svg/mystery-man.svg",
};

function itemDoc(pack, type, name, system, { img, sort = 0, embedded = false, idType = type } = {}) {
  const _id = makeId(pack, idType, name);
  const doc = {
    _id,
    name,
    type,
    img: img ?? ICONS[type],
    system,
    effects: [],
    folder: null,
    sort,
    ownership: { default: 0 },
    flags: {},
    _stats: STATS,
  };
  if (!embedded) doc._key = `!items!${_id}`;
  return doc;
}

const inkArt = (img) => img?.replace(/^(systems\/titd\/ui\/(?:factions|npcs|playbooks)\/)([^/]+\.png)$/, "$1ink/$2");

function actorDoc(pack, type, name, system, items = [], { img, sort = 0 } = {}) {
  const _id = makeId(pack, type, name);
  return {
    _id,
    _key: `!actors!${_id}`,
    name,
    type,
    img: inkArt(img),
    system,
    items,
    effects: [],
    prototypeToken: {
      name,
      actorLink: true,
      texture: { src: img === ICONS.npc ? ICONS.npcToken : (img ?? ICONS.token) },
      disposition: 0,
      displayName: 30,
    },
    folder: null,
    sort,
    ownership: { default: 0 },
    flags: {},
    _stats: STATS,
  };
}

function itemLink(pack, doc) {
  return {
    id: doc._id,
    uuid: `Compendium.${SYSTEM_ID}.${pack}.Item.${doc._id}`,
    name: doc.name,
    type: doc.type,
    title: doc.type,
    docType: "Item",
  };
}

function actorLink(pack, doc) {
  return {
    id: doc._id,
    uuid: `Compendium.${SYSTEM_ID}.${pack}.Actor.${doc._id}`,
    name: doc.name,
    type: doc.type,
    title: doc.type,
    docType: "Actor",
  };
}

const packs = {};

const TRIBE_FACTIONS = {
  agnite: "Agnites",
  dahlian: "Dahlians",
  evan: "Evans",
  joanite: "Joanites",
  magdalite: "Magdalites",
  sheban: "Terashebans",
  yagan: "Yagans",
  joshuan: "Joshuans",
  marian: "Marians",
};
const OUTLOOK_FACTIONS = {
  doomsayer: "Doomsayers",
  herite: "Herites",
  jacker: "Jackers",
  lightbringer: "Lightbringers",
  lilith: "Children of Lilith",
};
const factionNames = new Set(factions.map((f) => f.name));

const PLAYBOOK_FACTIONS = { ...TRIBE_FACTIONS, keeper: "Keepers", outlander: "Outlanders" };

const factionSymbol = (name) => inkArt(factions.find((f) => f.name === name)?.img);
const playbookTribe = Object.fromEntries(playbooks.map((p) => [p.name, p.tribe]));

packs.abilities = abilities.map((a, i) => {
  const type = a.type ?? "special";
  const tribe = type === "aspect" ? a.tribe?.split("/")[0].toLowerCase() : playbookTribe[a.playbook];
  const img =
    type === "special" && a.playbook === "all" ? ICONS.synthesis : factionSymbol(PLAYBOOK_FACTIONS[tribe]);
  return itemDoc("abilities", "ability", a.name, {
    type,
    active: false,
    uses: { value: 0, max: 0 },
    description: a.description,
    variants: a.variants ?? {},
  }, { sort: (i + 1) * 100, img, idType: type === "special" ? "ability" : `ability-${type}` });
});
const abilityByName = Object.fromEntries(
  packs.abilities.filter((d) => d.system.type === "special").map((d) => [d.name, d]),
);

packs.gear = gear.map((g, i) =>
  itemDoc("gear", "gear", g.name, {
    type: g.type,
    category: g.category,
    fine: g.fine,
    loadout: g.load,
    uses: { value: 0, max: g.uses },
    equipped: false,
    broken: false,
    description: g.description,
  }, { sort: (i + 1) * 100, img: GEAR_ICONS[g.category] }),
);
const gearByName = Object.fromEntries(packs.gear.map((d) => [d.name, d]));

function npcFaction(n) {
  const name =
    n.category === "tribal" ? TRIBE_FACTIONS[n.tribe] : n.category === "fallen" ? OUTLOOK_FACTIONS[n.outlook] : n.faction;
  if (!factionNames.has(name)) return null;
  const _id = makeId("factions", "faction", name);
  return { id: _id, uuid: `Compendium.${SYSTEM_ID}.factions.Actor.${_id}`, name };
}

packs.npcs = npcs.map((n, i) =>
  actorDoc("npcs", "npc", n.name, {
    summary: n.summary,
    highlights: n.highlights,
    category: n.category,
    tribe: n.tribe ?? "",
    outlook: n.outlook ?? "",
    faction: n.faction ?? "",
    affiliation: n.affiliation ?? "",
    factions: npcFaction(n) ? [npcFaction(n)] : [],
    pcs: [],
    cells: [],
    cellContact: cellContacts.includes(n.name),
    description: n.description ? `<p>${n.description}</p>` : "",
  }, [], { img: n.img ?? ICONS.npc, sort: (i + 1) * 100 }),
);
const npcByName = Object.fromEntries(packs.npcs.map((d) => [d.name, d]));

packs.traits = traits.map((t, i) =>
  itemDoc("traits", "trait", `${t.name} (${t.outlookName})`, {
    outlook: t.outlook,
    active: false,
    description: t.description,
    variants: t.variants ?? {},
  }, { sort: (i + 1) * 100, img: factionSymbol(OUTLOOK_FACTIONS[t.outlook]) }),
);
const traitsByOutlook = {};
for (const t of packs.traits) (traitsByOutlook[t.system.outlook] ??= []).push(t);

packs.outlooks = outlooks.map((o, i) =>
  itemDoc("outlooks", "outlook", o.name, {
    key: o.key,
    eminences: o.eminences,
    traits: (traitsByOutlook[o.key] ?? []).map((t) => itemLink("traits", t)),
    summary: o.summary,
    exp: o.exp,
    description: o.description,
    requires: o.requires ?? "",
  }, { sort: (i + 1) * 100 }),
);

packs.playbooks = playbooks.map((p, i) => {
  const actions = {};
  for (const [k, v] of Object.entries(p.actions)) actions[k] = v;
  const linkedAbilities = [
    ...p.abilities.map((a) => abilityByName[a.name]),
    ...(p.abilities.length && p.synthesis !== false ? [abilityByName["Synthesis"]] : []),
  ].filter(Boolean);
  const missing = [
    ...p.items.filter((n) => !gearByName[n]),
    ...p.contacts.filter((n) => !npcByName[n]),
  ];
  if (missing.length) throw new Error(`Playbook ${p.name}: unknown links ${missing.join(", ")}`);

  return itemDoc("playbooks", "playbook", p.name, {
    tribe: p.tribe,
    actions,
    eminences: p.eminences,
    backgrounds: p.backgrounds,
    abilities: linkedAbilities.map((d) => itemLink("abilities", d)),
    inventory: p.items.map((n) => itemLink("gear", gearByName[n])),
    contacts: p.contacts.map((n) => actorLink("npcs", npcByName[n])),
    summary: p.summary,
    exp: p.exp,
    description: p.description,
  }, { sort: (i + 1) * 100, img: p.img });
});

packs.upgrades = upgrades.map((u) =>
  itemDoc("upgrades", "upgrade", u.name, {
    focus: u.focus,
    key: u.key ?? "",
    group: u.group ?? "",
    boxes: { value: 0, max: u.boxes },
    description: u.description,
    variants: u.variants ?? {},
  }, { sort: u.sort }),
);
packs.cadres = cadres.map((c, i) =>
  itemDoc("cadres", "cadre", c.name, {
    type: c.type,
    cadreTypes: c.cadreTypes,
    specialty: c.specialty,
    edges: "",
    flaws: "",
    harm: 0,
    qualityBonus: 0,
    description: c.description,
  }, { sort: (i + 1) * 100, img: c.type === "expert" ? ICONS.expert : ICONS.cadre }),
);
packs.rituals = rituals.map((r, i) =>
  itemDoc("rituals", "ritual", r.name, {
    ritualType: r.ritualType,
    eminence: "",
    magnitude: 0,
    description: r.description,
  }, { sort: (i + 1) * 100 }),
);

packs.boons = [];
packs.factions = factions.map((f, i) => {
  const factionId = makeId("factions", "faction", f.name);
  const boonItems = f.boons.map((b, j) => {
    const embedded = itemDoc("factions", "boon", `${f.name}: ${b.name}`, {
      faction: f.name,
      level: b.level,
      active: false,
      description: b.description,
      variants: b.variants ?? {},
    }, { sort: (j + 1) * 100, embedded: true });
    embedded.name = b.name;
    embedded._key = `!actors.items!${factionId}.${embedded._id}`;
    return embedded;
  });
  packs.boons.push(
    ...f.boons.map((b, j) =>
      itemDoc("boons", "boon", `${b.name} (${f.name})`, {
        faction: f.name,
        level: b.level,
        active: false,
        description: b.description,
        variants: b.variants ?? {},
      }, { sort: (i + 1) * 100 + j }),
    ),
  );
  return actorDoc("factions", "faction", f.name, {
    tier: { value: f.tier, max: f.tierMax ?? 6 },
    hold: "strong",
    type: f.type,
    summary: f.summary,
    status: 0,
    favor: { value: 0, max: 9 },
    isOutlook: Boolean(f.isOutlook),
    countsForCellTier: f.countsForCellTier !== false,
    tracks: f.tracks ?? [],
    requires: f.requires ?? "",
    advancement: { tier1: 0, tier2: 0, tier3: 0, tier4: 0 },
    territory: { value: "", show: false },
    assets: { value: "", show: false },
    quirks: { value: "", show: false },
    members: packs.npcs
      .filter((d) => d.system.factions.some((l) => l.name === f.name))
      .map((d) => ({ id: d._id, uuid: `Compendium.${SYSTEM_ID}.npcs.Actor.${d._id}`, name: d.name, show: false })),
    relatedFactions: [],
    goals: [],
    situation: "",
    description: f.description,
  }, boonItems, { img: f.img ?? null, sort: (i + 1) * 100 });
});

{
  const journal = (data, sort, pageScope = "") => {
    const _id = makeId("rules", "journal", data.name);
    return {
      _id,
      _key: `!journal!${_id}`,
      name: data.name,
      pages: data.pages.map((p, i) => {
        const pageId = makeId("rules", "page", `${pageScope}${p.name}`);
        return {
          _id: pageId,
          _key: `!journal.pages!${_id}.${pageId}`,
          name: p.name,
          type: "text",
          title: { show: true, level: 1 },
          text: { format: 1, content: p.content.trim() },
          sort: (i + 1) * 100,
          ownership: { default: -1 },
          flags: {},
          _stats: STATS,
        };
      }),
      folder: null,
      sort,
      ownership: { default: 0 },
      flags: {},
      _stats: STATS,
    };
  };
  packs.rules = [journal(rules, 0), journal(companionRules, 100, "companion:")];
}

await rm(SOURCE, { recursive: true, force: true });

for (const [pack, docs] of Object.entries(packs)) {
  const dir = path.join(SOURCE, pack);
  await mkdir(dir, { recursive: true });
  const seen = new Set();
  const files = new Set();
  for (const doc of docs) {
    if (seen.has(doc._id)) throw new Error(`Duplicate id in ${pack}: ${doc.name}`);
    seen.add(doc._id);
    let file = slug(doc.name);
    if (files.has(file)) file = `${file}-${slug(doc.system?.type ?? doc.type)}`;
    if (files.has(file)) throw new Error(`Duplicate file name in ${pack}: ${doc.name}`);
    files.add(file);
    await writeFile(path.join(dir, `${file}.json`), JSON.stringify(doc, null, 2));
  }
  console.log(`${pack}: ${docs.length} documents`);
}

if (sourceOnly) process.exit(0);

for (const pack of Object.keys(packs)) {
  const dest = path.join(PACKS, pack);
  await rm(dest, { recursive: true, force: true });
  await compilePack(path.join(SOURCE, pack), dest, { log: false });
  console.log(`compiled ${pack}`);
}
