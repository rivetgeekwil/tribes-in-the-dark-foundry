export const TITD = {};

TITD.attributeLinks = {
  insight: ["craft", "hunt", "study", "survey"],
  prowess: ["fight", "finesse", "force", "lurk"],
  resolve: ["consort", "dream", "influence", "trick"],
};

TITD.attributes = {
  insight: "TITD.Attributes.Insight",
  prowess: "TITD.Attributes.Prowess",
  resolve: "TITD.Attributes.Resolve",
};

TITD.actions = {
  consort: "TITD.Actions.Consort",
  craft: "TITD.Actions.Craft",
  dream: "TITD.Actions.Dream",
  fight: "TITD.Actions.Fight",
  finesse: "TITD.Actions.Finesse",
  force: "TITD.Actions.Force",
  hunt: "TITD.Actions.Hunt",
  influence: "TITD.Actions.Influence",
  lurk: "TITD.Actions.Lurk",
  study: "TITD.Actions.Study",
  survey: "TITD.Actions.Survey",
  trick: "TITD.Actions.Trick",
};

TITD.tribes = {
  agnite: "TITD.Tribes.Agnite",
  dahlian: "TITD.Tribes.Dahlian",
  evan: "TITD.Tribes.Evan",
  joanite: "TITD.Tribes.Joanite",
  magdalite: "TITD.Tribes.Magdalite",
  sheban: "TITD.Tribes.Sheban",
  yagan: "TITD.Tribes.Yagan",
  joshuan: "TITD.Tribes.Joshuan",
  marian: "TITD.Tribes.Marian",
  keeper: "TITD.Tribes.Keeper",
  outlander: "TITD.Tribes.Outlander",
  other: "TITD.Tribes.Other",
};

TITD.outlooks = {
  doomsayer: "TITD.Outlooks.Doomsayer",
  herite: "TITD.Outlooks.Herite",
  jacker: "TITD.Outlooks.Jacker",
  lightbringer: "TITD.Outlooks.Lightbringer",
  lilith: "TITD.Outlooks.Lilith",
};

TITD.npcCategories = {
  tribal: "TITD.NPC.Categories.Tribal",
  fallen: "TITD.NPC.Categories.Fallen",
  other: "TITD.NPC.Categories.Other",
};

TITD.npcTribes = [
  "agnite",
  "dahlian",
  "evan",
  "joanite",
  "magdalite",
  "sheban",
  "yagan",
  "joshuan",
  "marian",
];

TITD.tribalEminences = {
  capriciousness: "TITD.Eminences.Capriciousness",
  conflict: "TITD.Eminences.Conflict",
  death: "TITD.Eminences.Death",
  devotion: "TITD.Eminences.Devotion",
  empathy: "TITD.Eminences.Empathy",
  fate: "TITD.Eminences.Fate",
  force: "TITD.Eminences.Force",
  fury: "TITD.Eminences.Fury",
  illusion: "TITD.Eminences.Illusion",
  inspiration: "TITD.Eminences.Inspiration",
  life: "TITD.Eminences.Life",
  motion: "TITD.Eminences.Motion",
  purity: "TITD.Eminences.Purity",
  recognition: "TITD.Eminences.Recognition",
  sensuality: "TITD.Eminences.Sensuality",
  truth: "TITD.Eminences.Truth",
  vengeance: "TITD.Eminences.Vengeance",
  wisdom: "TITD.Eminences.Wisdom",
};

TITD.outlookEminences = {
  bravery: "TITD.Eminences.Bravery",
  conviction: "TITD.Eminences.Conviction",
  force: "TITD.Eminences.Force",
  freedom: "TITD.Eminences.Freedom",
  mystery: "TITD.Eminences.Mystery",
  recognition: "TITD.Eminences.Recognition",
  shadow: "TITD.Eminences.Shadow",
  unity: "TITD.Eminences.Unity",
  vengeance: "TITD.Eminences.Vengeance",
};

TITD.eminences = { ...TITD.tribalEminences, ...TITD.outlookEminences };

TITD.crimes = {
  disgrace: "TITD.Crimes.Disgrace",
  dissenter: "TITD.Crimes.Dissenter",
  heretic: "TITD.Crimes.Heretic",
  miscreant: "TITD.Crimes.Miscreant",
  traitor: "TITD.Crimes.Traitor",
};

TITD.breaks = {
  exile: "TITD.Breaks.Exile",
  defector: "TITD.Breaks.Defector",
  orphaned: "TITD.Breaks.Orphaned",
  refugee: "TITD.Breaks.Refugee",
  wayfarer: "TITD.Breaks.Wayfarer",
};

TITD.breakTribes = ["joshuan", "keeper", "outlander"];

TITD.nonTribal = ["keeper", "outlander"];

TITD.diversions = {
  belief: "TITD.Diversions.Belief",
  discovery: "TITD.Diversions.Discovery",
  intemperance: "TITD.Diversions.Intemperance",
  interaction: "TITD.Diversions.Interaction",
  obligation: "TITD.Diversions.Obligation",
  pleasure: "TITD.Diversions.Pleasure",
  reflection: "TITD.Diversions.Reflection",
  solitude: "TITD.Diversions.Solitude",
  thrills: "TITD.Diversions.Thrills",
  weird: "TITD.Diversions.Weird",
};

TITD.defaultTraumas = [
  "TITD.Fallen.Traumas.Adrift",
  "TITD.Fallen.Traumas.Cold",
  "TITD.Fallen.Traumas.Haunted",
  "TITD.Fallen.Traumas.Obsessed",
  "TITD.Fallen.Traumas.Paranoid",
  "TITD.Fallen.Traumas.Reckless",
  "TITD.Fallen.Traumas.Shattered",
  "TITD.Fallen.Traumas.Soft",
  "TITD.Fallen.Traumas.Unstable",
  "TITD.Fallen.Traumas.Vicious",
];

TITD.load = {
  light: "TITD.Fallen.Load.Light",
  normal: "TITD.Fallen.Load.Normal",
  heavy: "TITD.Fallen.Load.Heavy",
  encumbered: "TITD.Fallen.Load.Encumbered",
};

TITD.loadAlt = {
  status: {
    light: "TITD.Fallen.Load.Light",
    heavy: "TITD.Fallen.Load.Heavy",
  },
  max: { light: 4, heavy: 6 },
  encumbered: 6,
  cap: 9,
};

TITD.harmLevels = {
  lesser: "TITD.Fallen.Harms.Lesser",
  moderate: "TITD.Fallen.Harms.Moderate",
  severe: "TITD.Fallen.Harms.Severe",
  fatal: "TITD.Fallen.Harms.Fatal",
};

TITD.cell = {
  expertGroups: ["Associates", "Professionals", "Adepts"],
  causes: {
    absolution: "TITD.Cell.Causes.Absolution",
    acceptance: "TITD.Cell.Causes.Acceptance",
    influence: "TITD.Cell.Causes.Influence",
    popularity: "TITD.Cell.Causes.Popularity",
    power: "TITD.Cell.Causes.Power",
    survival: "TITD.Cell.Causes.Survival",
  },
  reputations: {
    destined: "TITD.Cell.Reputations.Destined",
    diplomatic: "TITD.Cell.Reputations.Diplomatic",
    private: "TITD.Cell.Reputations.Private",
    powerful: "TITD.Cell.Reputations.Powerful",
    prophetic: "TITD.Cell.Reputations.Prophetic",
    revolutionary: "TITD.Cell.Reputations.Revolutionary",
    violent: "TITD.Cell.Reputations.Violent",
    wise: "TITD.Cell.Reputations.Wise",
  },
  aptitudes: {
    augury: "TITD.Cell.Aptitudes.Augury",
    communityBuilding: "TITD.Cell.Aptitudes.CommunityBuilding",
    discovery: "TITD.Cell.Aptitudes.Discovery",
    dissent: "TITD.Cell.Aptitudes.Dissent",
    pandemonium: "TITD.Cell.Aptitudes.Pandemonium",
    protest: "TITD.Cell.Aptitudes.Protest",
    revolution: "TITD.Cell.Aptitudes.Revolution",
    survival: "TITD.Cell.Aptitudes.Survival",
  },
  entanglementKinds: {
    entanglement: "TITD.Cell.Entanglements.Kinds.Entanglement",
    debt: "TITD.Cell.Entanglements.Kinds.Debt",
    task: "TITD.Cell.Entanglements.Kinds.Task",
  },
  focuses: {
    community: "TITD.Cell.Focuses.Community",
    sanctuary: "TITD.Cell.Focuses.Sanctuary",
    supply: "TITD.Cell.Focuses.Supply",
    vision: "TITD.Cell.Focuses.Vision",
  },
};

TITD.holdTypes = {
  strong: "TITD.Faction.Hold.Strong",
  weak: "TITD.Faction.Hold.Weak",
};

TITD.factionTypes = {
  outlook: "TITD.Faction.Types.Outlook",
  tribe: "TITD.Faction.Types.Tribe",
  keepers: "TITD.Faction.Types.Keepers",
  outlanders: "TITD.Faction.Types.Outlanders",
  zbri: "TITD.Faction.Types.Zbri",
  fallen: "TITD.Faction.Types.Fallen",
  other: "TITD.Faction.Types.Other",
};

TITD.statusLevels = {
  3: "TITD.Faction.Status.Allies",
  2: "TITD.Faction.Status.Friendly",
  1: "TITD.Faction.Status.Helpful",
  0: "TITD.Faction.Status.Neutral",
  "-1": "TITD.Faction.Status.Unfriendly",
  "-2": "TITD.Faction.Status.Hostile",
  "-3": "TITD.Faction.Status.War",
};

TITD.advancementTracks = [4, 8, 12, 16];

TITD.boonLevels = { 1: "1", 2: "2", 3: "3", 4: "4" };

TITD.cadre = {
  types: {
    cadre: "TITD.Cadre.Type.Cadre",
    expert: "TITD.Cadre.Type.Expert",
  },
  cadreTypes: {
    adepts: "TITD.Cadre.CadreTypes.Adepts",
    explorers: "TITD.Cadre.CadreTypes.Explorers",
    hunters: "TITD.Cadre.CadreTypes.Hunters",
    infiltrators: "TITD.Cadre.CadreTypes.Infiltrators",
    raiders: "TITD.Cadre.CadreTypes.Raiders",
  },
  harm: {
    0: "TITD.Cadre.Harms.NoHarm",
    1: "TITD.Cadre.Harms.Weakened",
    2: "TITD.Cadre.Harms.Impaired",
    3: "TITD.Cadre.Harms.Broken",
    4: "TITD.Cadre.Harms.Lost",
  },
};

TITD.gearType = {
  basic: "TITD.Gear.Basic",
  playbook: "TITD.Gear.Playbook",
};

TITD.gearCategory = {
  gear: "TITD.Gear.Category.Gear",
  tool: "TITD.Gear.Category.Tool",
  weapon: "TITD.Gear.Category.Weapon",
  armor: "TITD.Gear.Category.Armor",
};

TITD.gearIcons = {
  gear: "systems/titd/ui/gear/gear.svg",
  tool: "systems/titd/ui/gear/tool.svg",
  weapon: "systems/titd/ui/gear/weapon.svg",
  armor: "systems/titd/ui/gear/armor.svg",
};

TITD.abilityType = {
  special: "TITD.Ability.Types.Special",
  aspect: "TITD.Ability.Types.Aspect",
  formula: "TITD.Ability.Types.Formula",
};

TITD.ritualTypes = {
  divination: "TITD.Ritual.Types.Divination",
  dream: "TITD.Ritual.Types.Dream",
  enchantment: "TITD.Ritual.Types.Enchantment",
  nature: "TITD.Ritual.Types.Nature",
  oldArts: "TITD.Ritual.Types.OldArts",
  protection: "TITD.Ritual.Types.Protection",
  ritualSynthesis: "TITD.Ritual.Types.RitualSynthesis",
  summoning: "TITD.Ritual.Types.Summoning",
  sundering: "TITD.Ritual.Types.Sundering",
};

TITD.relationshipClasses = ["rival", "neutral", "friend", "special"];

TITD.linkedForeign = {
  fallen: ["contacts", "goals"],
  cell: ["members", "contacts", "relatedFactions", "goals"],
  faction: ["members", "relatedFactions", "goals"],
  npc: ["factions", "pcs", "cells"],
  playbook: ["abilities", "inventory", "contacts"],
  outlook: ["traits"],
};

TITD.supportedLinks = {
  fallen: {
    npc: "contacts",
    clock: "goals",
  },
  cell: {
    fallen: "members",
    npc: "contacts",
    faction: "relatedFactions",
    clock: "goals",
  },
  faction: {
    faction: "relatedFactions",
    npc: "members",
    clock: "goals",
  },
  npc: {
    faction: "factions",
    fallen: "pcs",
    cell: "cells",
  },
  playbook: {
    ability: "abilities",
    gear: "inventory",
  },
  outlook: {
    trait: "traits",
  },
};

TITD.forLoad = {
  fallen: {
    playbook: { key: "playbook", types: ["abilities", "inventory"] },
    outlook: { key: "outlook", types: ["traits"] },
  },
};

TITD.rolls = {
  defaults: {
    type: "action",
    action: "hunt",
    attribute: "insight",
    dice: 0,
  },
  type: {
    challenge: "TITD.Roll.Type.Challenge",
    push: "TITD.Roll.Type.Push",
    action: "TITD.Roll.Type.Action",
    resistance: "TITD.Roll.Type.Resistance",
    fortune: "TITD.Roll.Type.Fortune",
    information: "TITD.Roll.Type.GatherInformation",
    engagement: "TITD.Roll.Type.Engagement",
    preparation: "TITD.Roll.Type.Preparation",
    synthesis: "TITD.Roll.Type.Synthesis",
    ritual: "TITD.Roll.Type.Ritual",
    diversion: "TITD.Roll.Type.Diversion",
    asset: "TITD.Roll.Type.AcquireAsset",
    project: "TITD.Roll.Type.LongTermProject",
    resources: "TITD.Roll.Type.ObtainResources",
    entanglement: "TITD.Roll.Type.ResolveEntanglement",
    entanglementStart: "TITD.Roll.Type.EntanglementStart",
    scavenge: "TITD.Roll.Type.Scavenge",
  },
  ruleTypes: {
    scavenge: ["loadLightHeavy", "loadResources"],
    challenge: ["challenge"],
    push: ["challenge"],
  },
  hiddenTypes: {
    action: ["challenge"],
    resistance: ["challenge"],
    asset: ["downtime"],
    project: ["downtime"],
    resources: ["downtime"],
    entanglement: ["downtime"],
  },
  actionBased: ["action", "preparation", "project", "resources", "entanglement"],
  positionEffect: ["action", "project", "resources", "entanglement"],
  bonusDice: [
    "action",
    "fortune",
    "information",
    "preparation",
    "synthesis",
    "ritual",
    "project",
    "resources",
    "entanglement",
    "diversion",
  ],
  rollAs: {
    action: "TITD.Roll.Type.Action",
    fortune: "TITD.Roll.Type.Fortune",
  },
  position: {
    controlled: "TITD.Roll.Position.Controlled",
    risky: "TITD.Roll.Position.Risky",
    desperate: "TITD.Roll.Position.Desperate",
  },
  effect: {
    zero: "TITD.Roll.Effect.Zero",
    limited: "TITD.Roll.Effect.Limited",
    standard: "TITD.Roll.Effect.Standard",
    great: "TITD.Roll.Effect.Great",
    extreme: "TITD.Roll.Effect.Extreme",
  },
  fortuneRollResult: {
    fail: "Zero",
    mixed: "Limited",
    success: "Standard",
    critical: "Great",
  },
  effectSequence: ["zero", "limited", "standard", "great", "extreme"],
};

TITD.clockTypes = { 4: 4, 6: 6, 8: 8, 10: 10, 12: 12 };

TITD.challenge = { maxChallenges: 4 };

TITD.advancement = {
  clockSize: 6,
  initialClocks: 4,
  costs: {
    actionFirst: 1,
    playbookAbility: 2,
    otherAbility: 3,
    aspect: 2,
    synthesisFirst: 2,
    synthesisPerLevel: 2,
  },
};

TITD.magnitude = [
  "TITD.Synthesis.Magnitude.0",
  "TITD.Synthesis.Magnitude.1",
  "TITD.Synthesis.Magnitude.2",
  "TITD.Synthesis.Magnitude.3",
  "TITD.Synthesis.Magnitude.4",
  "TITD.Synthesis.Magnitude.5",
  "TITD.Synthesis.Magnitude.6",
  "TITD.Synthesis.Magnitude.7",
];

TITD.settingsSupported = ["fallen", "cell", "faction"];
