import { companionGear } from "./companion.mjs";

const basic = (name, category, load, description, uses = 0) => ({
  name,
  type: "basic",
  category,
  load,
  uses,
  fine: false,
  description,
});

const pb = (name, playbook, load, description, { uses = 0, fine = false, category = "gear" } = {}) => ({
  name,
  type: "playbook",
  playbook,
  category,
  load,
  uses,
  fine,
  description,
});

export const gear = [
  basic("Compass & Maps", "gear", 1, "<p>Maps of Vimary and the nearby Outlands; Joanite patrol and Dahlian trade routes; locations of Keeper and Outlander outposts; your local area with your notes.</p>"),
  basic("Documents", "gear", 1, "<p>Treatises on Tribals, Keepers, Outlanders, Z'bri, or the River of Dream. Charcoal and blank pages.</p>"),
  basic("Rations", "gear", 1, "<p>Dried or salted meat and vegetables, bread, and cheese; enough to feed you for a couple of days.</p>"),
  basic("Small Medallion/Totem", "gear", 0, "<p>A small item blessed by a Fatima or a spirit. It weakly radiates Synthesis. Medallions or totems are often used for trading with or impressing people.</p>"),
  basic("Survival Gear", "gear", 2, "<p>Bedroll, lean-to or shelter, flint and tinder, water-skin, hand axe, small knife, trowel.</p>"),
  basic("Winter Gear", "gear", 2, "<p>Furs, fur-lined gloves and boots, face-covering with eye protection, and snowshoes. Provides protection even in sub-freezing temperatures.</p>"),

  basic("Artistic Tools", "tool", 1, "<p>Paintbrushes, paint, oils, charcoal, canvas or skins; henna, ink, needles (for tattooing or piercing); a musical instrument.</p>"),
  basic("Crafting Tools", "tool", 1, "<p>Hammer, pliers, saw, drill, files, and other tools needed to craft or repair items.</p>"),
  basic("Exploration Tools", "tool", 2, "<p>Heavy rope, pitons, heavy mallet, pry bar, torches, a fire axe or a machete.</p>"),
  basic("Hunting Kit", "tool", 1, "<p>Nets, traps, snares, fishing poles and lines.</p>"),
  basic("Intrusion Tools", "tool", 1, "<p>Lockpicks, wax blocks for copying keys or small items, small files, and oil for silencing hinges.</p>"),
  basic("Ritual Tools", "tool", 1, "<p>Bowls, incense, oils, chalk or charcoal, divinatory cards, dice, bones, mild hallucinogens, trance/concentration aids.</p>"),

  basic("Bow / Crossbow", "weapon", 1, "<p>A simple straight bow or primitive crossbow, accurate to about 75 yards. <b>3 uses.</b></p>", 3),
  basic("Hand Weapon", "weapon", 1, "<p>A knife, blade, axe, hammer, or similar weapon. Hand weapons include most traditionally thrown weapons (knives, hand axes, etc.).</p>"),
  basic("Large Weapon", "weapon", 2, "<p>A boar spear, pike, poleaxe, two-handed axe, maul, lance, or similar large weapon.</p>"),
  basic("Unusual Weapon", "weapon", 1, "<p>A weapon improvised from a curiosity, a tool, or highly specialized or unique. A whip, length of pipe or chain, baseball bat with blades or spikes, flail or mace, weighted net, boomerang, etc.</p>"),
  basic("Shield", "armor", 1, "<p>Wood or similar relic materials with some reinforcement. Good for blocking hand weapons. Shields reduce stress by 1 when resisting an appropriate consequence (such as physical injury from a weapon).</p>"),
  basic("Heavy Shield", "armor", 1, "<p>A larger shield; you can fully hide behind it by crouching slightly. More effective against longer weapons. Reduces stress taken by 2 when resisting an appropriate consequence. The load for a heavy shield is in addition to a normal shield, for 2 load total.</p>"),

  pb("Arts & Crafts Supplies", "Fallen Agnite", 1, "<p>Chalk, paint, markers, scissors, paper, and other odds and ends. <em>What do you carry them in? What did you create with them last?</em></p>"),
  pb("Backpack", "Fallen Agnite", 1, "<p>A backpack with plenty of room in it. When equipped, treat your load level as one level lower (i.e., normal load becomes light). <em>What does the backpack look like? What do you put in it?</em></p>"),
  pb("Bag of Candy", "Fallen Agnite", 1, "<p>A bag of colorful candy, helpful for trading or lifting spirits. <em>What kind of candy is your favorite?</em></p>"),
  pb("Fine Toy", "Fallen Agnite", 1, "<p>A relic toy that's still in good shape. It might be useful as a distraction. <em>What does the toy look like? Does it move, light up, or make noise?</em></p>", { fine: true }),
  pb("Small Relic Gadget", "Fallen Agnite", 1, "<p>A small functional relic device. Choose one function: pocket flashlight — multi-tool — digital recorder. <em>What did you use it for last?</em></p>"),

  pb("Concealed Hand Weapon", "Fallen Dahlian", 1, "<p>A sword cane, telescoping baton, or hidden spring-loaded weapon. Not meant for intense combat. <em>How has having an unexpected weapon saved your skin?</em></p>", { category: "weapon" }),
  pb("Fine Disguise Kit", "Fallen Dahlian", 1, "<p>Makeup sticks and powders, simple prosthetics, a wig. <em>What disguise do you use often? Have you developed a persona to go along with it?</em></p>", { fine: true, category: "tool" }),
  pb("Fine Lockpicks", "Fallen Dahlian", 1, "<p>A set of lockpicks and tools suitable for opening even relic locks. <em>What have these lockpicks opened for you?</em></p>", { fine: true, category: "tool" }),
  pb("Loaded Dice & Trick Cards", "Fallen Dahlian", 1, "<p>Standard con artist tools. Suitable for magic tricks, swindling unwitting victims, and giving fake fortunes. Just don't let the Watch (or the Yagans) catch you.</p>"),
  pb("Pouch Full of Trinkets", "Fallen Dahlian", 1, "<p>Various small items, suitable for simple trades. Something in there might be helpful in a pinch.</p>"),

  pb("Camouflage Gear", "Fallen Evan", 1, "<p>Hides, netting, and garments made to blend into the environment, large enough to conceal your camp or your entire Cell. <em>What danger has this gear helped you avoid?</em></p>"),
  pb("Farming Implements", "Fallen Evan", 1, "<p>A sickle or hatchet, hand plow, trowel, rake, or scythe. A bag of seeds or a basket for harvesting. The tools are serviceable as decent weapons in a pinch, but not for prolonged fighting. <em>What was the last thing you harvested using your tools?</em></p>", { category: "tool" }),
  pb("Evan Token", "Fallen Evan", 0, "<p>A small object that was once touched or blessed by Eva. It weakly radiates Synthesis and can be used as a focus. <em>What is it? A leaf that never withers, a small vial of water that never goes bad, a small stone that is always warm to the touch?</em></p>"),
  pb("Hunting Companion", "Fallen Evan", 0, "<p>A trained animal that obeys your commands and works with you as a partner. The companion counts as an <b>Expert (Hunter)</b>. Dogs are the most common hunting companion, but not the only option. <em>What is its name?</em></p>"),
  pb("Medicine Satchel", "Fallen Evan", 1, "<p>Herbs, sutures, clean bandages, poultices, antiseptics, gauze, and other supplies needed for treating wounds. <b>Three uses.</b> Expend special armor and one use to resist consequences from disease, infection, or the after-effects of injuries. <em>Who has treatment from your medicines saved?</em></p>", { uses: 3, category: "tool" }),

  pb("Badge of Honor", "Fallen Joanite", 0, "<p>A tattoo, body modification, badge on your armor, or some other indicator of your former rank, cadre, unit, Crusades you've been on, or some other element of your history. <em>What does the badge look like, and what does it mean to you, or to someone else who sees it?</em></p>"),
  pb("Fine Armor", "Fallen Joanite", 1, "<p>Leather and chain armor reinforced with relic armor pieces and custom-fitted to you. When you use this item, tick your armor box on your sheet. It counts as <b>quality</b> against physical injury, reducing harm further than regular armor when you resist it. This replaces standard armor, but not heavy armor. <em>What was the most grievous injury your armor has protected you against?</em></p>", { fine: true, category: "armor" }),
  pb("Fine Bow", "Fallen Joanite", 1, "<p>A high-quality bow, accurate out to 150 yards. It might be a traditional longbow, a recurve bow, or even a relic compound bow. <b>3 uses.</b> <em>What was the most challenging shot you've made with it?</em></p>", { fine: true, uses: 3, category: "weapon" }),
  pb("Fine Hand Weapon", "Fallen Joanite", 1, "<p>A well-crafted one-handed weapon made and explicitly balanced for you. Often fine weapons are made of or incorporate relic materials. <em>Was this weapon passed down to you by a parent, a mentor, or someone else?</em></p>", { fine: true, category: "weapon" }),
  pb("Shaping Tools", "Fallen Joanite", 1, "<p>Hammers, tongs, chisels, bits, drills, pliers, nails, and gloves. You can make simple repairs or create everyday items, but you need a forge and an anvil for major repairs or to craft weapons. <em>What is the most helpful thing you've crafted with them?</em></p>", { category: "tool" }),

  pb("Drug Satchel & Doses", "Fallen Magdalite", 1, "<p>Hide or canvas satchel with spaces for pouches, vials, or other containers of drug ingredients and implements for mixing and administering them. The satchel has room for <b>three doses</b>. Choose which drug when you use one of the doses: <b>Hazers</b> (hallucinogens that blur the physical and spiritual world), <b>Healers</b> (analgesics and antibiotics), <b>Libs</b> (mild sedatives that induce trance-like states), <b>Ragers</b> (a powerful stimulant), or one of your custom formulas. You automatically refill your satchel during downtime, as long as you have access to raw materials and resources. <em>Do you only provide the drugs for others, or do you partake of them?</em></p>", { uses: 3, category: "tool" }),
  pb("Fine Clothes & Jewelry", "Fallen Magdalite", 0, "<p>Made from the sheerest silks, most supple leathers, finest cloth, or even more exotic materials, these garments make you look good and attract attention. 0 load when worn; if you carry this item as a second set of clothes to change into, it counts as 2 load. <em>What was the occasion when you last wore them?</em></p>", { fine: true }),
  pb("Fine Musical Instrument", "Fallen Magdalite", 1, "<p>An exquisite, precisely tuned musical instrument. <em>What kind of instrument is it? What is your favorite song to play on it?</em></p>", { fine: true }),
  pb("Luxury Item", "Fallen Magdalite", 1, "<p>An exotic or fine item, possibly a relic item, sure to impress. It may be drink, food, fine cloth, high-quality spices, or drugs. Good for trading. <em>Where did you get it, and what did you have to give up for it?</em></p>"),
  pb("Small Concealed Weapon", "Fallen Magdalite", 0, "<p>A small, easily concealed hand or throwing weapon such as a hairpin, buckle, or necklace that doubles as a garrote. This weapon isn't easy to detect, even if you are searched, but you have to get very up close and personal to use it. <em>What is it, and when have you had to use it?</em></p>", { category: "weapon" }),

  pb("Books & Journals", "Fallen Sheban", 0, "<p>Collections of books and documents on history and law that are useful for reference and information gathering. Journals with personal notes. A notebook and writing utensils. The first of these costs 0 load; each successive book or journal adds +1 load. <em>What is something that you've written in your notebook?</em></p>"),
  pb("Fine Robes", "Fallen Sheban", 0, "<p>Heavy-duty, voluminous robe with a hood and plenty of pockets to hold objects. 0 load when worn, 2 load carried. <em>If you reached into one of the pockets, what would you most likely find?</em></p>", { fine: true }),
  pb("Lantern Staff", "Fallen Sheban", 1, "<p>A sturdy staff with a lantern affixed to one end. If necessary, it can be used as a weapon, but it isn't suitable for prolonged fighting. Every lantern staff is custom-made. <em>What does yours look like?</em></p>", { category: "weapon" }),
  pb("Light Exploration Gear", "Fallen Sheban", 1, "<p>Light rope, pitons, mallet, small steel pry-bar, folding grapnel, and reusable light source. <em>What is the most memorable place you have explored?</em></p>", { category: "tool" }),
  pb("Worn Book", "Fallen Sheban", 0, "<p>A book, possibly from the World Before, with handwritten notes. <em>What is the book, and who gave it to you? Were the notes made by you or someone else?</em></p>"),

  pb("Fine Bone Item", "Fallen Yagan", 1, "<p>A bone version of an item such as a weapon, bow, tool, lantern, or staff. <em>What is the item, and what kind of bone is it made of?</em></p>", { fine: true }),
  pb("Fine Ritual Implements", "Fallen Yagan", 1, "<p>A fine silver bowl, quality incense, quicksilver, custom divinatory cards and dice, and potent hallucinogens. Ritual implements are very personal. <em>What is the one with the most meaning for you?</em></p>", { fine: true, category: "tool" }),
  pb("Spirit Glass", "Fallen Yagan", 0, "<p>An old piece of glass on a sinew lanyard. When you look through the glass, you can see the scene as it once was. What or when you see is not under your control. <em>What is the farthest you've ever seen in the past?</em></p>"),
  pb("Fine Knife", "Fallen Yagan", 1, "<p>A wickedly sharp, long knife with a bone handle. Perfectly balanced for throwing or precision slicing. Yagan knives are often passed down within a family or from master to student. <em>Who gave you yours? What does the handle look like?</em></p>", { fine: true, category: "weapon" }),
  pb("Spirit Charms", "Fallen Yagan", 0, "<p>A small collection of remains (teeth, hair, bone fragments, ashes) and other items helpful in drawing spirits or warding against them. Spirit charms are worn close to the body, often as a pendant, bracelet, or ring. <em>What do your charms look like?</em></p>"),

  ...companionGear,
];
