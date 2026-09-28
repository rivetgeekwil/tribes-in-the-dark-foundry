const up = (name, focus, boxes, description, sort, key = "", group = "") => ({ name, focus, boxes, description, sort, key, group });

export const upgrades = [
  up("Advocate", "community", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: an Advocate acts as an intermediary between the Cell and the greater Fallen community. Each Associate costs two upgrades.</p>", 10, "", "Associates"),
  up("Counselor", "community", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Counselor provides guidance, advice, and support. Each Associate costs two upgrades.</p>", 11, "", "Associates"),
  up("Fixer", "community", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Fixer is good at locating people and resources. Each Associate costs two upgrades.</p>", 12, "", "Associates"),
  up("Mentor", "community", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Mentor can teach or train members of the Cell. Each Associate costs two upgrades.</p>", 13, "", "Associates"),
  up("Contact", "community", 3, "<p>Your Cell has an additional contact. This contact can be from a playbook contact list, the Cell contact list, faction NPCs, or a new NPC. The quality of this contact is equal to your Cell's Community rating. This upgrade can be chosen multiple times. Choosing an additional contact from the Cell contact list does not affect any faction status.</p>", 20),
  up("Diversion", "community", 1, "<p>PCs remove one extra stress when pursuing their diversions; the additional stress removed counts toward determining if the PC becomes obsessed.</p>", 30),
  up("Side Quest", "community", 1, "<p>You can use your Cell's Community rating in place of the action roll during a Side Quest downtime action, or add +1d to the action used.</p>", 40),

  up("Infirmary", "sanctuary", 1, "<p>Your sanctuary has space, equipment, and supplies to care for sick and wounded characters. Your Cell marks one extra box on recovery downtime actions. Infirmaries can be used for long-term projects to heal, or recover from harm that the Weaver decides cannot be recovered from normally. Your Sanctuary rating can be used as scale for how many patients the infirmary can handle and the quality for treating injuries and illnesses. A healer is automatically available.</p>", 10),
  up("Healer", "sanctuary", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Healer can provide medical care even for the worst injuries. Each Professional costs two upgrades.</p>", 20, "", "Professionals"),
  up("Maker", "sanctuary", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Maker is skilled at building and crafting anything from defenses to tools and weapons. Each Professional costs two upgrades.</p>", 21, "", "Professionals"),
  up("Pilot", "sanctuary", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Pilot is experienced in handling or driving vehicles, including relic vehicles. Each Professional costs two upgrades.</p>", 22, "", "Professionals"),
  up("Ranger", "sanctuary", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Ranger is a knowledgeable tracker, hunter, and trapper who knows the Outlands. Each Professional costs two upgrades.</p>", 23, "", "Professionals"),
  up("Secure", "sanctuary", 2, "<p>Your sanctuary comes equipped with a reinforced structure and doors, locks, warning systems, and a hidden entrance in a concealed location. A second upgrade improves the reinforcement and provides spiritual defenses against Dreamers and Sundering. If the defenses are breached or the location is discovered, two resources must be spent to rebuild the defenses and/or relocate the sanctuary.</p>", 30),
  up("Training: Insight", "sanctuary", 1, "<p>You have access to resources and someone to train the Cell. When you train the Insight XP track, you mark 2 XP instead of 1.</p>", 40),
  up("Training: Prowess", "sanctuary", 1, "<p>You have access to resources and someone to train the Cell. When you train the Prowess XP track, you mark 2 XP instead of 1.</p>", 41),
  up("Training: Resolve", "sanctuary", 1, "<p>You have access to resources and someone to train the Cell. When you train the Resolve XP track, you mark 2 XP instead of 1.</p>", 42),
  up("Training: Playbook", "sanctuary", 1, "<p>You have access to resources and someone to train the Cell. When you train the Playbook XP track, you mark 2 XP instead of 1.</p>", 43),
  up("Mastery", "sanctuary", 1, "<p>Your characters' maximum action ratings increase from 3 to 4. While this box is marked, the fourth action dot on each linked Fallen's sheet is unlocked.</p>", 44, "mastery"),
  up("Transport", "sanctuary", 2, "<p>Your sanctuary has space to house and deploy a transport (a boat, wagon, horses, or other conveyance) for a small group of people (about 6). A second upgrade does one of the following: increase capacity (about 12) — motorized — more rugged/robust.</p>", 50),
  up("Tunnels", "sanctuary", 3, "<p>Your sanctuary has secure, easy access to the underground network of tunnels beneath Hom and Vimary. You can use the Cell's Sanctuary rating in place of action rolls or gain +1d to an action relevant to leaving or exiting a tunnel bolthole, including preparation or engagement rolls (one roll or the other per quest, not both). Upgrading the tunnels a second and third time adds additional exits; the third upgrade grants an additional die for preparation and journey rolls.</p>", 60),
  up("Workshop", "sanctuary", 1, "<p>Your sanctuary comes with benches, wood and metalworking tools, and a forge. Add your Sanctuary rating when making a Craft roll or working on a long-term project to build or create something.</p>", 70),

  up("Load: Armor", "supply", 1, "<p>The Cell gains one extra load capacity for armor (up to 4 load for light, 6 for normal, 7 for heavy, and 10 for encumbered).</p>", 10),
  up("Load: Weapons", "supply", 1, "<p>The Cell gains one extra load capacity for weapons (up to 4 load for light, 6 for normal, 7 for heavy, and 10 for encumbered).</p>", 11),
  up("Load: Tools & Kits", "supply", 1, "<p>The Cell gains one extra load capacity for tools and kits (up to 4 load for light, 6 for normal, 7 for heavy, and 10 for encumbered).</p>", 12),
  up("Load: Basic Gear", "supply", 1, "<p>The Cell gains one extra load capacity for basic gear (up to 4 load for light, 6 for normal, 7 for heavy, and 10 for encumbered).</p>", 13),
  up("Quality: Armor", "supply", 1, "<p>The quality of the Cell's armor is one higher. Quality upgrades stack with quality from the Cell's tier.</p>", 20),
  up("Quality: Weapons", "supply", 1, "<p>The quality of the Cell's weapons is one higher. Quality upgrades stack with quality from the Cell's tier.</p>", 21),
  up("Quality: Tools & Kits", "supply", 1, "<p>The quality of the Cell's tools and kits is one higher. Quality upgrades stack with quality from the Cell's tier.</p>", 22),
  up("Quality: Basic Gear", "supply", 1, "<p>The quality of the Cell's basic gear is one higher. Quality upgrades stack with quality from the Cell's tier.</p>", 23),
  up("Storage", "supply", 2, "<p>The Cell starts with 6 resource boxes. Each Storage box adds a resource box (raise the resource boxes in the Cell's sheet settings). Can be purchased twice.</p>", 30),

  up("Dreamer", "vision", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Dreamer knows how to navigate the currents of the River of Dream. Each Adept costs two upgrades.</p>", 10, "", "Adepts"),
  up("Ritualist", "vision", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Ritualist is an accomplished ceremonial performer. Each Adept costs two upgrades.</p>", 11, "", "Adepts"),
  up("Seer", "vision", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Seer can interpret omens, prophecies, and portents. Each Adept costs two upgrades.</p>", 12, "", "Adepts"),
  up("Spiritualist", "vision", 2, "<p>Your Cell has an NPC member who is an <b>Expert</b>: a Spiritualist knows how to attract, interact with, and exorcise or banish various spirits. Each Adept costs two upgrades.</p>", 13, "", "Adepts"),
  up("Patron Spirit", "vision", 1, "<p>The Cell has a patron spirit who can lend assistance and guidance, typically a minor nature spirit. The spirit won't put itself in harm's way for the Cell unless it is also in danger. The spirit's and the Cell's fortunes are bound together, and as the Cell's tier improves, the spirit's quality does too.</p>", 20),
  up("Ritual Space", "vision", 2, "<p>The Cell has a dedicated space for doing ritual work, sheltered from distractions, with tools and paraphernalia for larger-scale workings. One upgrade allows the Cell to use its Vision rating in place of a ritual action or add +1d to a different action. A second upgrade adds +1 magnitude to any rituals or Synthesis performed within the ritual space. If the space is defiled or destroyed, it requires a long-term project to build and consecrate a new one.</p>", 40),
];

const cadre = (name, cadreTypes, description) => ({
  name,
  type: "cadre",
  cadreTypes,
  specialty: "",
  description,
});
const expert = (name, specialty, description) => ({
  name,
  type: "expert",
  cadreTypes: [],
  specialty,
  description,
});

export const cadres = [
  cadre("Adepts", ["adepts"], "<p>Scholars, crafters, and dreamers. A cadre has quality equal to your current Cell tier and scale equal to your Sanctuary Focus.</p>"),
  cadre("Explorers", ["explorers"], "<p>Scouts, adventurers, and pathfinders. A cadre has quality equal to your current Cell tier and scale equal to your Sanctuary Focus.</p>"),
  cadre("Hunters", ["hunters"], "<p>Rangers, trackers, and foragers. A cadre has quality equal to your current Cell tier and scale equal to your Sanctuary Focus.</p>"),
  cadre("Infiltrators", ["infiltrators"], "<p>Spies, informants, and moles. A cadre has quality equal to your current Cell tier and scale equal to your Sanctuary Focus.</p>"),
  cadre("Raiders", ["raiders"], "<p>Fighters, bandits, and toughs. A cadre has quality equal to your current Cell tier and scale equal to your Sanctuary Focus.</p>"),
  expert("Advocate", "Advocate", "<p>Acts as an intermediary between the Cell and the greater Fallen community. (Community: Associate.) Experts have quality equal to Cell tier +1 and scale 0.</p>"),
  expert("Counselor", "Counselor", "<p>Provides guidance, advice, and support to the Cell. (Community: Associate.)</p>"),
  expert("Fixer", "Fixer", "<p>Good at locating people and resources that the Cell might want or need. (Community: Associate.)</p>"),
  expert("Mentor", "Mentor", "<p>Can teach or train members of the Cell. (Community: Associate.)</p>"),
  expert("Healer", "Healer", "<p>Can provide medical care even when confronted with the worst injuries or ailments. (Sanctuary: Professional.)</p>"),
  expert("Maker", "Maker", "<p>Skilled at building and crafting anything from defenses to tools and weapons. (Sanctuary: Professional.)</p>"),
  expert("Pilot", "Pilot", "<p>Experienced in handling or driving a large variety of vehicles, including relic vehicles from the World Before. (Sanctuary: Professional.)</p>"),
  expert("Ranger", "Ranger", "<p>A knowledgeable tracker, hunter, and trapper who knows the Outlands. (Sanctuary: Professional.)</p>"),
  expert("Dreamer", "Dreamer", "<p>Knows how to navigate the currents of the River of Dream. (Vision: Adept.)</p>"),
  expert("Ritualist", "Ritualist", "<p>An accomplished ceremonial performer. (Vision: Adept.)</p>"),
  expert("Seer", "Seer", "<p>Can interpret omens, prophecies, and portents from dreams and other sources. (Vision: Adept.)</p>"),
  expert("Spiritualist", "Spiritualist", "<p>Knows how to attract, interact with, and exorcise or banish various spirits. (Vision: Adept.)</p>"),
  expert("Hunting Companion", "Hunter", "<p>A trained animal that obeys your commands and works with you as a partner. Counts as an Expert (Hunter).</p>"),
];

export const rituals = [
  { name: "Divination", ritualType: "divination", description: "<p>Your rituals can reveal an omen, vision, or portent of the past, present, or future. You can ask a question of the Weaver based on the ritual's magnitude. Magnitude 1 provides a vague answer open to many interpretations. Magnitude 2 provides an indirect answer. Magnitude 3 provides a direct answer. Additional magnitude allows multiple questions to be asked.</p>" },
  { name: "Dream", ritualType: "dream", description: "<p>You can perform rituals that allow you to interact with the River of Dream.</p>" },
  { name: "Enchantment", ritualType: "enchantment", description: "<p>Your rituals can create artifacts. An effect based on the magnitude of the ritual is bound to the artifact. When the artifact is used, it triggers the effect. How long the artifact remains enchanted depends on the original magnitude and the ritual roll. More powerful or long-lasting artifacts may require multiple Enchantment rituals.</p>" },
  { name: "Nature", ritualType: "nature", description: "<p>You can perform rituals that deal with the natural world, from plants and animals to natural forces such as the weather.</p>" },
  { name: "Old Arts", ritualType: "oldArts", description: "<p>You can perform rituals originating from before the closing of the Fold. Old Arts rituals cannot be learned from a long-term project; they must be granted from a Z'bri boon.</p>" },
  { name: "Protection", ritualType: "protection", description: "<p>Your rituals can remove supernatural effects, banish spirits, or protect you against a specific danger or threat. The quality of the ritual needs to be equal to or greater than the tier of the spirit or magnitude of the effect that the ritual is supposed to protect against.</p>" },
  { name: "Ritual Synthesis", ritualType: "ritualSynthesis", description: "<p>Your rituals can manifest a single Synthesis effect. Ritual Synthesis does not require having an Eminence or the Synthesis special ability; however, an Eminence still needs to be chosen to associate with the ritual, as well as the ritual's magnitude. Participants with that Eminence can add dice to the roll. Ritual Synthesis fails completely on a roll of 1-3, regardless of the Cell's Vision rating, although the participants will not suffer Equilibrium loss.</p>" },
  { name: "Summoning", ritualType: "summoning", description: "<p>Your rituals can summon and speak with or bind a specific spirit or entity.</p>" },
  { name: "Sundering", ritualType: "sundering", description: "<p>You can perform rituals that manifest a single Sundering effect. Performing these rituals is not without consequences, and only a Z'bri boon can grant knowledge of a Sundering ritual.</p>" },
];

const ritualTypeUpgrades = [
  ["Divination", "divination"],
  ["Enchantment", "enchantment"],
  ["Nature", "nature"],
  ["Summoning", "summoning"],
  ["Sundering", "sundering"],
  ["Synthesis", "ritualSynthesis"],
];
ritualTypeUpgrades.forEach(([name, ritualType], i) => {
  const ritual = rituals.find((r) => r.ritualType === ritualType);
  upgrades.push(
    up(
      name,
      "vision",
      1,
      `${ritual.description}<p>Each ritual type costs one upgrade. The Cell knows a number of rituals of that type equal to its Vision Focus.</p>`,
      30 + i,
      "",
      "Rituals",
    ),
  );
});

const LOAD_UPGRADE_VARIANT =
  "<p>Carry two free load for that category of item, including a heavy item when your load level is Light, or regardless of Resources for Resource-Driven Load.</p>";
const INFIRMARY_HARM_VARIANT =
  "<p>Your sanctuary has space, equipment, and supplies to care for sick and wounded characters. When you recover in your Sanctuary, mark <b>one additional tick on your healing clock</b>. Infirmaries can be used for long-term projects to heal, or recover from harm that the Weaver decides cannot be recovered from normally. Your Sanctuary rating can be used as scale for how many patients the infirmary can handle and the quality for treating injuries and illnesses. A healer is automatically available.</p>";
const DOWNTIME_UPGRADE_VARIANTS = {
  "Training: Insight":
    "<p>You always have access to a <b>veteran instructor (quality 3)</b> for Insight actions. With Mastery the instructor is quality 4.</p>",
  "Training: Prowess":
    "<p>You always have access to a <b>veteran instructor (quality 3)</b> for Prowess actions. With Mastery the instructor is quality 4.</p>",
  "Training: Resolve":
    "<p>You always have access to a <b>veteran instructor (quality 3)</b> for Resolve actions. With Mastery the instructor is quality 4.</p>",
  "Training: Playbook":
    "<p>You always have access to a <b>veteran instructor (quality 3)</b> for your playbook's special abilities. With Mastery the instructor is quality 4.</p>",
  Mastery:
    "<p>Your characters' maximum action ratings increase from 3 to 4, and the Training upgrades provide a <b>quality 4 instructor</b>. While this box is marked, the fourth action dot on each linked Fallen's sheet is unlocked.</p>",
  "Side Quest":
    "<p><b>Side Jobs.</b> The Cell can add ticks equal to its Community rating to a side job clock. These ticks can be distributed among multiple clocks.</p>",
  Storage:
    "<p>The Cell's resource track is 8 boxes under the Downtime rules; each marked Storage box <b>adds 4 Resource boxes</b> (applied automatically). Can be purchased twice.</p>",
};
for (const u of upgrades) {
  if (u.name.startsWith("Load: ")) u.variants = { load: LOAD_UPGRADE_VARIANT };
  if (u.name === "Infirmary") u.variants = { harm: INFIRMARY_HARM_VARIANT };
  if (DOWNTIME_UPGRADE_VARIANTS[u.name]) {
    u.variants = { ...(u.variants ?? {}), downtime: DOWNTIME_UPGRADE_VARIANTS[u.name] };
  }
}
