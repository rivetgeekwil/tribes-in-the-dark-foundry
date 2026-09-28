import { companionPlaybooks, companionAbilities, companionAspects } from "./companion.mjs";

const SYNTHESIS = {
  name: "Synthesis",
  playbook: "all",
  description:
    "<p>You can channel the River of Dream to make your dreams manifest in reality. Use Dream magic of a magnitude up to your <b>Resolve plus your Cell's Vision Focus</b>. State the effect and the Eminence you draw on, then roll your <b>Synthesis rating</b> (a fortune roll with no position or effect) and take stress and/or Equilibrium loss based on the result.</p><ul><li><b>Critical:</b> great, extreme effect. Pay 1 stress or mark an Eminence use.</li><li><b>6:</b> good effect. Pay 2 stress or mark an Eminence use.</li><li><b>4-5:</b> mixed effect. Pay stress equal to half the magnitude (round down, minimum 2) or mark an Eminence use.</li><li><b>1-3:</b> poor effect. Suffer Equilibrium loss and pay stress equal to half the magnitude (minimum 2) or mark an Eminence use.</li></ul><p>After choosing this ability it can be improved with XP: filling the Synthesis XP clock adds a dot to your Synthesis rating. All playbooks have access to Synthesis. See Chapter Eleven: Dreaming &amp; Synthesis.</p>",
};

export const playbooks = [
  {
    name: "Fallen Agnite",
    tribe: "agnite",
    img: "systems/titd/ui/playbooks/fallen-agnite.png",
    summary: "A playful explorer",
    exp: "You addressed a challenge with playfulness or youthful exuberance.",
    eminences: ["capriciousness", "inspiration"],
    actions: { finesse: 1, lurk: 1, consort: 1 },
    description:
      "<p>The Fatima Agnes the Child embodies Capriciousness and Inspiration, and true to her nature, children and teenagers reign supreme in her Tribe. They live in a warren of underground spaces called Playground, filled with all manner of toys, amusements, and curiosities. Natural-born explorers, Agnites can be found throughout Vimary, looking to find new things to bring back to Agnes and their fellow playmates.</p><p>Fun defines Agnite social hierarchy, and being seen as boring is the surest way to lose status. What Agnes finds to be fun or not quickly becomes gospel, and the Fatima losing interest in or becoming bored with someone is a sure way to get Banished.</p><p><em>How has Banishment and being outside Agnes' protection forced you to grow up? In what ways have you matured? In what ways will you never grow up?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Agnite, you earn XP when you've addressed a challenge with playfulness or youthful exuberance. Run around, ask endless questions, and be the first character to say, \"Ooh, what's that?\". When everyone is debating what to do, just make a choice and do it.</p><p><em>While the majority of Agnes' tribe are children, the assumption is that your Fallen character is at the very least a teenager or young adult. If you want to portray a younger character, have a conversation with the Weaver and other players about any ramifications, concerns, and boundaries.</em></p>",
    backgrounds: [
      { name: "Barren", bonuses: "Force +2, Fight +1", ability: "Bounces Back or Scrounger", description: "Eventually, all children grow up. Those who cannot reproduce for the Tribe and aren't Banished are treated as second-class citizens, doing the work that the children can't do themselves." },
      { name: "Bully", bonuses: "Fight +1, Force +1, Influence +1", ability: "Bounces Back", description: "Some children are bigger and meaner than others, and they make sure everyone around them knows it." },
      { name: "Child", bonuses: "Consort +1, Trick +1, Influence +1", ability: "Playful", description: "The life of an Agnite Child is full of games, toys, and fun." },
      { name: "Favorite", bonuses: "Influence +2, Dream +1", ability: "Synthesis", description: "Being chosen by Agnes as a Favorite, no matter how briefly, leaves its mark and is a badge of honor." },
      { name: "Mascot", bonuses: "Trick +2, Finesse +1", ability: "Show Off", description: "Dahlians admire the playful energy of Agnites and will occasionally invite them to travel with their Caravan." },
      { name: "Scout", bonuses: "Survey +2, Finesse +1", ability: "Scrounger or Sneaky", description: "Not every Agnite can play all the time; someone has to find food, supplies, and new things to entertain Agnes." },
      { name: "Tattletale", bonuses: "Influence +2, Trick +1", ability: "I'm Rubber", description: "When there's blame to go around, someone has to be the one pointing the finger." },
    ],
    abilities: [
      { name: "Bounces Back", description: "<p>When you take a recovery downtime action, mark an extra recovery tick.</p><p><em>What keeps you going when others would fall? Do you have a secret to recovering so quickly, or is it sheer determination?</em></p>" },
      { name: "I'm Rubber", description: "<p>You may expend your <b>special armor</b> to resist a social consequence, or push yourself when deflecting blame onto someone else.</p><p><em>How do you always seem to avoid blame? Is it charm, quick thinking, or just knowing the right person to point at?</em></p>" },
      { name: "Me First!", description: "<p>You always move first and take <b>+1d to resist with Prowess</b>. In most situations you have \"initiative\" and act first. You can interrupt others who try to act before you. Your position or effect might be improved when you make an action roll in response to something. Some creatures, Z'bri, or highly trained NPCs with fast reflexes may act at the same time (or even before) you do.</p><p><em>What drives you to always act first?</em></p>" },
      { name: "Playful", description: "<p>Once per quest, when your Cell isn't in danger, you can tell jokes, play games, and lighten the mood, <b>clearing one stress for everyone present</b>.</p><p><em>What is your favorite joke or game to play? How do you get even the most serious of your Cell to laugh?</em></p>" },
      { name: "Scrounger", description: "<p>You're adept at finding useful things. Once per quest, you can take <b>two stress</b> to replenish one resource or acquire a helpful item.</p><p><em>Do you have a place you can repeatedly visit to find things, or are you always looking for new places to scavenge?</em></p>" },
      { name: "Show Off", description: "<p>Get <b>+1d when you roll a desperate action</b>. If you resist any consequences that result from that action, the resistance roll is <b>-1d</b>. You wouldn't be a show off if the failure didn't have as much risk as reward.</p>" },
      { name: "Sneaky", description: "<p>When you gather information without drawing attention to yourself, you have <b>+1 effect</b>. When you find and prepare a place to hide, you get <b>+1d</b> to rolls to avoid being seen.</p><p><em>Do people simply overlook you when you're around, or are you naturally good at being stealthy?</em></p>" },
    ],
    items: ["Arts & Crafts Supplies", "Backpack", "Bag of Candy", "Fine Toy", "Small Relic Gadget"],
    contacts: ["Hagbard", "Kymber Reva", "Kyrt the Free", "Puck", "Tobias"],
  },
  {
    name: "Fallen Dahlian",
    tribe: "dahlian",
    img: "systems/titd/ui/playbooks/fallen-dahlian.png",
    summary: "An entertaining trickster",
    exp: "You addressed a challenge with trickery or inventiveness.",
    eminences: ["illusion", "motion"],
    actions: { finesse: 1, trick: 2 },
    description:
      "<p>Devious, beautiful, and always flashy, the followers of Dahlia the Trickster are the entertainers, merchants, and explorers of the Seven Tribes. They travel Vimary in Caravans, bringing entertainment, news, and trade goods to Tribal settlements. Of course, no visit from a Dahlian Caravan would be complete without some tricks or outright cons.</p><p>Daily Dahlian life is one of competitive trickery and outfoxing one another. Those who don't play along with maintaining the Tribe's prevarications, or have a sullen attitude, run the risk of offending Dahlia; particularly those who draw back the curtains on Dahlian schemes for outsiders to see. Despite their surface fractiousness, unity is expected among Dahlians: causing actual dissent within the Caravans is a common reason for being Banished.</p><p><em>Superficially, the carefree life of a Dahlian doesn't seem much different than that of the Fallen. What hasn't changed since your Banishment, and what has?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Dahlian, you earn XP when you address a challenge with trickery or inventiveness. Find new angles to solve problems. Pretend to be someone you're not. Lie and manipulate to get your way. All the world is a stage, and you're the director.</p>",
    backgrounds: [
      { name: "Black Marketeer", bonuses: "Hunt +1, Influence +2", ability: "Black Marketeer", description: "Even in a society where there's no currency, there are always those who want things they're not supposed to have." },
      { name: "Caravan Handler", bonuses: "Craft +1, Finesse +1, Force +1", ability: "Jack of All Trades", description: "Someone needs to keep the Caravan moving: driving, repairing, loading and unloading wagons, and taking care of the animals." },
      { name: "Envoy", bonuses: "Finesse +2, Lurk +1", ability: "Worldly", description: "Swift messengers who deliver letters and packages to those who pay for their services." },
      { name: "Little Trickster", bonuses: "Trick +1, Influence +1, Finesse +1", ability: "Synthesis", description: "Little Tricksters are chosen by Dahlia herself to lead Caravans. They are always masterful illusionists." },
      { name: "Music Maker", bonuses: "Craft +2, Finesse +1", ability: "Worldly", description: "Musicians and artisans who collect music and make fine instruments." },
    ],
    abilities: [
      { name: "Black Marketeer", description: "<p>You can get just about anything for a price. When acquiring extra resources or a specific asset during downtime, you get an extra <b>+1d</b> to the downtime action roll.</p><p><em>What's the rarest or most dangerous thing you've ever procured? Do you have a reliable source, or is every deal a risk?</em></p>" },
      { name: "Dance of Masks", description: "<p><b>Push yourself</b> to do one of the following: perform a near-impossible feat of acrobatics or gymnastics — weave and sway so that your opponents attack one another.</p><p><em>Do you move with instinct, training, or something else entirely? What's the most impressive maneuver you've ever pulled off?</em></p>" },
      { name: "Guile", description: "<p>You can expend your <b>special armor</b> to resist a complication from being deceived, or push yourself to deceive someone.</p><p><em>Are you a natural liar, or do you just know how to twist the truth? How do you spot when someone is trying to turn the tables on you?</em></p>" },
      { name: "Jack of All Trades", description: "<p>Take <b>two stress</b> to roll your best action while performing a different action. Then, say how you adapt the action to this use.</p><p><em>Do you pick up new skills quickly, or do you just fake it until you make it? What's the strangest way you've ever improvised success?</em></p>" },
      { name: "Takes One to Know One", description: "<p>You can always tell when someone is lying to you. You won't know the specifics of the lie, only that you are being lied to. Except when supernatural influences are involved, this is always effective and accurate. It is a blessing and a curse as it works with any lie, no matter how small or well-intentioned.</p><p><em>How do you handle knowing when someone is lying? Do you call them out, play along, or use it to your advantage?</em></p>" },
      { name: "Trickster's Heart", description: "<p>You get <b>+1d</b> to rolls when acting while disguised or misdirecting someone. You gain initiative from surprise if you reveal your deception. Remember that you have a fine disguise kit, which increases the effect of your actions to deceive or mislead.</p><p><em>Do you enjoy the thrill of deception, or is it just a means to an end? What's the most elaborate trick you've ever pulled?</em></p>" },
      { name: "Worldly", description: "<p>You're familiar with the customs and practices of other Tribes, Outlanders, and Keepers. Gain <b>+1d</b> when you Consort with or Influence outsiders. This ability lets you easily slip into behaviors that put outsiders at ease, making them more accepting of you.</p><p><em>How did you learn so much about different cultures? Do you adapt easily, or do you carefully study those around you?</em></p>" },
    ],
    items: ["Concealed Hand Weapon", "Fine Disguise Kit", "Fine Lockpicks", "Loaded Dice & Trick Cards", "Pouch Full of Trinkets"],
    contacts: ["Gab", "Jos", "Petra", "Theren", "Whimsy"],
  },
  {
    name: "Fallen Evan",
    tribe: "evan",
    img: "systems/titd/ui/playbooks/fallen-evan.png",
    summary: "A caretaker and hard worker",
    exp: "You addressed a challenge with empathy or teamwork.",
    eminences: ["empathy", "life"],
    actions: { consort: 1, dream: 1, hunt: 1 },
    description:
      "<p>Evans connect to their Eminences of Empathy and Life not only through their Fatima, Eva the Mother, but through their way of life. Evans are the farmers, healers, and midwives of the Tribes. Hard workers and very sociable, among the other Tribes Evans are often seen as busybodies and meddlers. Evans believe others need their guidance, and they aren't shy about letting them know.</p><p>Failure to nurture and cherish life is perhaps the greatest crime for an Evan. Killing without reason, torture, and any behavior considered \"unnatural\" are common grounds for Banishment. Eva demands obedience from her children, and rebellion is met with severe consequences.</p><p><em>You've spent your entire life knowing your family, clan, Tribe, and Eva herself were watching over you. Absent that safety net, are you the one seeking the safety of your Cell or trying to provide it?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Evan, you earn XP when you address a challenge with empathy or teamwork. Find ways to bring people together or help them through difficult times. Your solutions and advice are for their own good, even if they don't realize it.</p>",
    backgrounds: [
      { name: "Matron", bonuses: "Consort +1, Dream +1, Influence +1", ability: "Shepherd", description: "Each Evan family and clan has a Matron at its head. They are the day-to-day leaders of the tribe." },
      { name: "Nanny", bonuses: "Fight +1, Force +1, Hunt +1", ability: "Mother Bear", description: "Hunters and protectors, Nannies work in the fields alongside the Tenders but are always ready to spring into action to protect their charges." },
      { name: "Nurse", bonuses: "Finesse +2, Study +1", ability: "Comfort", description: "Nurses are healers, midwives, and counselors." },
      { name: "Shaman", bonuses: "Dream +1, Influence +2", ability: "Synthesis", description: "Spiritual leaders chosen by Eva for their aptitude in Dream and Synthesis." },
      { name: "Tender", bonuses: "Force +2, Finesse +1", ability: "Robust", description: "Able-bodied and hard-working, Tenders work the fields and perform other skilled labor required by the Tribe." },
    ],
    abilities: [
      { name: "Comfort", description: "<p>You may make a Consort action during a quest to allow a Cell mate to <b>ignore the effects of a harm penalty</b> for the remainder of the quest. The harm isn't removed; it still must be recovered and occupies one of the character's harm slots.</p><p><em>How do you soothe others when they're in pain? Is it through words, actions, or simply being there for them?</em></p>" },
      { name: "Mother Bear", description: "<p>When you protect an ally, resist with <b>+1d</b>. When you assist someone, their pushes cost only <b>one stress</b>. When you assist an ally, you can still resist consequences for them as if you were protecting them.</p><p><em>What makes you so protective of your Cell? Have you always been this way, or did something in your past shape you?</em></p>" },
      { name: "Nature's Bounty", description: "<p>You are particularly adept at foraging, hunting, finding drinkable water, and avoiding plants and animals that would poison you, even in unnatural regions such as the Rust Wastes or Hl'kar. Always mark <b>Rations as zero load</b>, and gain <b>+1 stress box</b> (so you have 10 instead of 9). The maximum number of stress boxes a PC can have is 12.</p><p><em>Where did you learn to live off the land? Do you see it as a skill, a calling, or just a necessity for survival?</em></p>" },
      { name: "Robust", description: "<p>You recover from harm faster. Mark an <b>extra tick</b> when taking a recovery downtime action, even if you don't have access to a healer or infirmary.</p><p><em>What keeps you going when others would break? Is it sheer endurance, experience, or something deeper?</em></p>" },
      { name: "Shepherd", description: "<p>When you lead a group <b>Hunt, Lurk, or Dream</b> action, you take half the stress you usually would. Round the resulting stress down.</p><p><em>Why do others trust you to lead? Do you guide with confidence, experience, or a deep connection to those you lead?</em></p>" },
      { name: "Wild Spirit", description: "<p>Your position or effect (or those of anyone participating in a group action you lead) is <b>never reduced due to unfavorable factors in a natural environment</b>. Take <b>+1d</b> to navigate through natural areas. Position or effect factors in the wild might be weather, terrain, or other naturally occurring conditions. You get no benefit within the River of Dream or unnatural areas such as the Rust Wastes or Hl'kar.</p><p><em>What is your relationship with the wild? Do you see yourself as part of it, a protector of it, or merely someone who knows how to survive in it?</em></p>" },
      { name: "Z'bri Hunter", description: "<p>Your hunting companion gains <b>potency</b> when hunting or tracking Z'bri or creatures otherwise tainted by the Seed. Choose one spirit ability: <b>dream form</b> (your companion can freely accompany you in the River of Dream as if they were a Dreamer) — <b>shared senses</b> (you and your hunter share each other's perceptions) — <b>spirit attack</b> (your hunter can attack spirits even when not in dream form).</p><p><em>What gave your hunting companion these supernatural abilities? Were they innate or granted?</em></p>" },
    ],
    items: ["Camouflage Gear", "Farming Implements", "Evan Token", "Hunting Companion", "Medicine Satchel"],
    contacts: ["Barber", "Cora Moira'on", "Mari-Anne Melina", "Red Cub", "Wind-Chaser"],
  },
  {
    name: "Fallen Joanite",
    tribe: "joanite",
    img: "systems/titd/ui/playbooks/fallen-joanite.png",
    summary: "A devoted warrior and protector",
    exp: "You addressed a challenge with martial ability or force.",
    eminences: ["devotion", "fury"],
    actions: { fight: 2, force: 1 },
    description:
      "<p>Joan the Warrior's Tribe are the steadfast guardians of the Seven Tribes. Raised to fight from childhood, they embody Joan's Eminences of Devotion and Fury. While they are bastions of duty, some see Joanites as Terasheban lapdogs.</p><p>Honor is the pillar of Joanite society. Cowardice; consorting with Fallen, Keepers, or Outlanders; or using guile and trickery to kill an opponent, is common ground for Banishment. Allying or associating with the Z'bri is the ultimate blasphemy for a Joanite.</p><p><em>Discipline and violence are all you've known from the moment you could hold a sword. Do you try to maintain that discipline now that you are Fallen, or do you revel in freedom from it? Is violence your first resort to solving problems, or do you avoid it?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Joanite, you earn XP when you address a challenge with martial ability or force. You aren't one for mincing words; sometimes the sword is the best solution for a problem.</p>",
    backgrounds: [
      { name: "Blade", bonuses: "Fight +1, Force +1, Hunt +1", ability: "Hard to Kill", description: "Finely honed through training and discipline, Blades are the majority of the Joanite fighting force." },
      { name: "Teacher", bonuses: "Finesse +1, Influence +1, Study +1", ability: "Torchbearer", description: "Those who cannot fight but have valuable experience teach others." },
      { name: "Templar", bonuses: "Dream +1, Fight +1, Influence +1", ability: "Synthesis", description: "Holy warriors chosen personally by Joan, the Templars serve as Joan's priesthood and attend to Her." },
      { name: "Watch", bonuses: "Fight +1, Force +1, Survey +1", ability: "Bastion", description: "The Watch claims to be maintaining order, but many see them as nothing more than Terasheban flunkies." },
      { name: "Weaponshaper / Glass Smith", bonuses: "Craft +2, Force +1", ability: "Dream Warrior", description: "Weaponshapers forge the Joanites' iconic weapons and armor, while Glass Smiths craft the stained glass windows found in Joanite chapels and signal mirrors used in Joanite towers." },
    ],
    abilities: [
      { name: "Archer", description: "<p><b>Push yourself</b> to do one of the following: make your shot count — make a shot at extreme range — make a \"trick\" shot. Making a shot count might mean hitting a tiny target or having perfect timing. Extreme range means a target well beyond what would normally be possible. Trick shots use the environment to your advantage (ricochet, wind, etc.) to hit something out of line of sight or create a chain reaction.</p><p><em>What's the most difficult or impressive shot you've ever made?</em></p>" },
      { name: "Bastion", description: "<p>You can expend your <b>special armor</b> to resist a consequence for a teammate you are protecting. If the consequence is reduced instead of avoided, you suffer it instead. You can choose to resist the consequence again in that case. Your special armor is automatically restored at the beginning of downtime.</p><p><em>Why do you put yourself in harm's way for others? Is it duty, loyalty, or something more personal?</em></p>" },
      { name: "Dream Warrior", description: "<p>You can infuse your hands and weapons with Synthesis. As a result, you gain <b>potency in combat vs. spirits</b> and can grapple with spirits to restrain and capture them.</p><p><em>When you imbue yourself with Dream, how do you do it? What does it look like?</em></p>" },
      { name: "Hard to Kill", description: "<p>Reduce the <b>penalties from harm by one level</b>. The actual level of harm remains, and fatal harm is still fatal. Severe harm doesn't incapacitate you; instead, you take -1d to your rolls, as if it were moderate harm. Moderate harm affects you as if it were lesser harm, and lesser harm does not affect you. You still must recover the actual harm level taken.</p><p><em>What keeps you standing when others would fall? Is it sheer toughness, stubborn will, or the refusal to die before your work is done?</em></p>" },
      { name: "Joan's Strength", description: "<p>You can <b>push yourself</b> to do one of the following: perform a feat of physical force that verges on the superhuman — engage a small group on equal footing in close combat. If you perform a feat that verges on the superhuman, you might break a metal weapon with your bare hands, tackle a galloping horse, lift a huge weight, etc. If you engage a small group (up to six people) on equal footing, you don't suffer reduced effect due to scale.</p><p><em>When did you first realize you had strength beyond normal limits? Do you see it as a gift, a burden, or just another tool?</em></p>" },
      { name: "Torchbearer", description: "<p>When you lead a group <b>Fight, Force, or Hunt</b> action, you take half the stress you usually would. Round down when you halve the stress.</p><p><em>Why do others rally behind you? Do you lead by example, force of will, or sheer presence?</em></p>" },
      { name: "Virtuous", description: "<p>You and all of your allies within line of sight gain <b>+1d to resist fear and corruption</b>. Virtuous applies to anything that can cause fear or corruption, natural or unnatural. You might take +1d to resist Z'bri Atmosphere, or for your cohort to hold fast when facing down a line of more heavily armed Joanites.</p><p><em>What gives you the strength to stand firm when others falter? Is it faith, conviction, or something unshakable inside you?</em></p>" },
    ],
    items: ["Badge of Honor", "Fine Armor", "Fine Bow", "Fine Hand Weapon", "Shaping Tools"],
    contacts: ["Cinder", "Evangel Black", "Lourie", "Karl Uhan'on", "Mek"],
  },
  {
    name: "Fallen Magdalite",
    tribe: "magdalite",
    img: "systems/titd/ui/playbooks/fallen-magdalite.png",
    summary: "A seductive entertainer",
    exp: "You addressed a challenge with passion or diplomacy.",
    eminences: ["conflict", "sensuality"],
    actions: { consort: 2, influence: 1 },
    description:
      "<p>Seductive and beautiful, the Tribe of Magdalen the Lover devote themselves to the pursuit of pleasure in all forms and the exploration of emotion and human nature. Magdalites have Eminence over Sensuality and Conflict, and serve as diplomats, counselors, concubines, and lovers. Their pursuit of beauty and pleasure isn't limited only to physical interactions, and includes music, performances, art, food, drugs, and more.</p><p>Consent violations are the gravest of crimes for Magdalites and punishable by Banishment. Relations with non-Tribals (Keepers, Outlanders, and especially Z'bri) are also grounds for exile.</p><p><em>Magdalite culture is built on finding, keeping, and utilizing secrets. What secrets do you know, and how does that affect who you are now?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Magdalite, you earn XP when you address a challenge with passion or diplomacy. Whispers become weapons in the right hands, and you're just the person to wield them.</p>",
    backgrounds: [
      { name: "Concubine", bonuses: "Consort +1, Influence +2", ability: "Enchanting", description: "Trained in the ways of sensuality and comfort, but always given on your terms and yours alone." },
      { name: "Diplomat", bonuses: "Influence +1, Survey +1, Trick +1", ability: "Diplomat", description: "Members of the Diplomat's Guild serve as intermediaries between Tribes, respected for their ability to negotiate nearly anything." },
      { name: "Ecstatic", bonuses: "Craft +1, Finesse +1, Study +1", ability: "Ecstatic", description: "Ecstatics are masters at creating all manner of recreational substances." },
      { name: "Masker", bonuses: "Craft +2, Finesse +1", ability: "Grace", description: "All of the senses can bring pleasure, including works of art and performances." },
      { name: "Siren", bonuses: "Dream +1, Influence +2", ability: "Synthesis", description: "Handpicked priestesses and priests of Magdalen, drawn from the most seductive and ambitious of the Tribe." },
    ],
    abilities: [
      { name: "Behind the Veil", description: "<p>Gain <b>+1d to Consort or Influence</b> when you open up to someone, and <b>-1d to resistance rolls</b> resulting from the consequences of that action. Opening up is always risky.</p><p><em>When you do, what do you share that makes others trust you?</em></p>" },
      { name: "Diplomat", description: "<p>When you witness the swearing of an oath, all parties are marked and bound by it. Completing the ritual creates an unmistakable mark on all participants, such as a tattoo or brand, that is even visible in the River of Dream or on spirits. The mark remains until the oath is fulfilled. Anyone who breaks the oath (including yourself) is <b>cursed with severe harm</b> (incapacitating weakness, pain, and nightmare-induced insomnia) that remains until the character makes amends in accordance with the oath.</p><p><em>What kind of oaths do you most often witness or enforce? Have you ever regretted binding someone, or yourself, to a vow?</em></p>" },
      { name: "Ecstatic", description: "<p>When you Craft a drug or elixir, take <b>+1 result level</b> to your roll (a 1-3 becomes a 4-5, etc.). On selecting this special ability, you choose one drug you can Craft and one that you are immune to. You always equip a drug satchel for <b>0 load</b>. You can undertake a long-term project to Study the creation of a new drug.</p><p><em>What's your signature creation, and how did you discover its effects? What's the one substance you've made yourself immune to, and why?</em></p>" },
      { name: "Enchanting", description: "<p><b>Push yourself</b> to make someone completely at ease with you and oblivious to what is happening around them when you Consort with them. Whether it's dazzling conversation, stunning beauty, flirtatiousness, or simple sex, you can thoroughly distract someone. They will be oblivious to what is happening around them at the time, but may recall significant events later on.</p><p><em>How do you captivate people so completely? Is it raw sexuality, charm, mystery, or something more subtle?</em></p>" },
      { name: "Grace", description: "<p>You may expend your <b>special armor</b> to resist a consequence resulting from embarrassment or humiliation, or push yourself to maintain composure.</p><p><em>What's the worst situation you've had to keep your composure in? How do you keep your mask from slipping?</em></p>" },
      { name: "Sybarite", description: "<p>You can <b>increase or decrease the result level</b> (not the effect level) when you indulge in your diversion. Anybody who indulges with you gains the benefit as well. If you indulged your diversion and rolled a 4-5, you could increase the result to 6 or reduce it to a 1-3 (perhaps to avoid overindulgence). Allies that join you don't need to have the same diversion as you, so long as it can be indulged alongside yours.</p><p><em>Who do you prefer to indulge with?</em></p>" },
      { name: "Whisper Network", description: "<p>Your social network can be leveraged to gain insight into a quest even if your contacts don't know they're helping you. Choose: you gain <b>+1d to Consort</b> with a target to gather information — you gain <b>+1d on the engagement roll</b>.</p><p><em>Who do you trust most in your network, and who do you suspect is using you as much as you use them?</em></p>" },
    ],
    items: ["Drug Satchel & Doses", "Fine Clothes & Jewelry", "Fine Musical Instrument", "Luxury Item", "Small Concealed Weapon"],
    contacts: ["Alexis of Blade", "Darius", "Deus", "Eshlazi", "Karva"],
  },
  {
    name: "Fallen Sheban",
    tribe: "sheban",
    img: "systems/titd/ui/playbooks/fallen-sheban.png",
    summary: "A jurist, investigator, and lore keeper",
    exp: "You addressed a challenge with investigation or knowledge.",
    eminences: ["truth", "wisdom"],
    actions: { study: 2, survey: 1 },
    description:
      "<p>The Tribe of Tera Sheba the Wise sees itself as the guardian of the laws and traditions of the Seven Tribes. They are respected for their ability to ferret out the truth but scorned for their inability to compromise. Terashebans hold Eminence over Truth and Wisdom.</p><p>Banishment as a practice originated with the Terashebans. Terashebans are expected to abide by even the most obscure or byzantine laws, regardless of position or status. To Tera Sheba, breaking any law is a grave sin, regardless of good intentions or how minor the law is. Those who deliberately defy Tera Sheba's will suffer the harshest punishments, but even those who question her or fail due to carelessness or ignorance may be subject to Banishment.</p><p><em>What is your relationship with Truth? Is it something you consider to be objective, or is it relative to the one speaking it?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Terasheban, you earn XP when you address a challenge with investigation or knowledge. Ask questions, observe what is going on around you, and make your move once you have enough information.</p>",
    backgrounds: [
      { name: "Advocate", bonuses: "Consort +1, Survey +1, Influence +1", ability: "Coordinator", description: "Investigators, researchers, and representatives, Advocates gather facts, prepare cases, and act as prosecution or defense during trials." },
      { name: "Judge", bonuses: "Influence +2, Survey +1", ability: "Prescience", description: "Judges make rulings on matters of law and hand out punishments, acting as jury and executioner." },
      { name: "Lorekeeper", bonuses: "Finesse +1, Study +1, Survey +1", ability: "Lorekeeper", description: "Scholars, historians, and explorers, Lorekeepers actively seek new knowledge to add to their archives of law and history." },
      { name: "Stiltwalker", bonuses: "Craft +1, Finesse +1, Hunt +1", ability: "Trailblazer", description: "Gatherers, fishers, and crafters, the Stiltwalkers make their homes among the flooded ruins known as the Stone Shores." },
    ],
    abilities: [
      { name: "Coordinator", description: "<p>You are good at arranging and timing events. Each downtime, you gain an <b>additional downtime activity</b>. You can give this activity to another Cell member, and use it in flashbacks during quests.</p><p><em>How do you keep track of everything? What's the most elaborate plan you've ever set in motion?</em></p>" },
      { name: "Investigator", description: "<p>You have honed your ability to piece together and interpret evidence. <b>Increase your result level</b> (a 1-3 result becomes a 4-5, etc.) when you push yourself to gather information. If you have a long-term clock that involves an investigation, rolling a 6+ allows you to complete the clock, representing a major breakthrough.</p><p><em>What's the biggest mystery you've solved, or the one that still haunts you?</em></p>" },
      { name: "Lorekeeper", description: "<p>You have extensive academic knowledge of Tribal lore and esoterica concerning The World Before (though not as deep as a Keeper's). You can read and write Tribal; Keepspeak (the language Keepers speak); and Gaelish and Fanzay (the pidgin languages that form the basis of many Outlander dialects). Gain <b>+1d</b> when you gather information through Study and when resisting with Insight.</p><p><em>How did you gain your knowledge? Do you see it as a duty, a passion, or a burden?</em></p>" },
      { name: "Mastermind", description: "<p>You are adept at putting together far-reaching or complex plans. Expend your <b>special armor</b> to gain <b>+1 result level</b> (a 1-3 becomes a 4-5, etc.) on engagement rolls or to assist a teammate.</p><p><em>When has your planning saved the Cell, or failed them? How do you deal with the unexpected?</em></p>" },
      { name: "Midnight Oil", description: "<p>Before undertaking a quest, you put in the extra effort to ensure everything will go right. You can take <b>two stress</b> in exchange for <b>+1d to the engagement roll</b> for a quest. More than one character can't use this ability on the same quest.</p><p><em>What drives you to push yourself beyond exhaustion? Have you ever gone too far?</em></p>" },
      { name: "Prescience", description: "<p>You can <b>assist a Cell member or ally without incurring stress</b> twice per quest. Describe how you were able to anticipate that the other PC would need assistance.</p><p><em>How do you always seem to know what's coming? Is it intuition, pattern recognition, or something else?</em></p>" },
      { name: "Trailblazer", description: "<p>When you gather information on a location in the Outlands you've never visited before, you get <b>increased effect</b> (limited effect becomes standard, etc.). If you encounter any traps or other dead-falls, you get <b>+1d to resist</b>.</p><p><em>What draws you to the unknown? What's the most dangerous place you've ever mapped out?</em></p>" },
    ],
    items: ["Books & Journals", "Fine Robes", "Lantern Staff", "Light Exploration Gear", "Worn Book"],
    contacts: ["Emulaan the Poet", "Micah Ben'on", "Mordecai", "Raleigh", "Ulysses Ventoux"],
  },
  {
    name: "Fallen Yagan",
    tribe: "yagan",
    img: "systems/titd/ui/playbooks/fallen-yagan.png",
    summary: "A dark spiritualist and soothsayer",
    exp: "You addressed a challenge with spirituality or wisdom.",
    eminences: ["death", "fate"],
    actions: { craft: 1, dream: 2 },
    description:
      "<p>While Terashebans are the keepers of the Seven Tribes' written history and architects of its social fabric and laws, the Tribe of Baba Yaga the Crone are the keepers of its spiritual heritage. Adepts of death and spirit, Yagans perform death rites for all Tribals so that Baba Yaga can guide their souls through the Fold to the Spirit Realm. While the other tribes respect the Yagans for their wisdom and the secrets they hold, many find their demeanor unsettling, and some fear them. Yagans have Eminence over Fate and Death.</p><p>Age is a mark of status among Yagans, and disrespect or insolence toward one's elders (or, worse, Baba Yaga) can be grounds for Banishment. The gravest crimes a Yagan can commit involve death. Defying Baba Yaga by saving a life she has marked for death or killing someone to deny Her the opportunity to take them is guaranteed to result in Banishment. Likewise, desecration or impiety toward the dead or the spirit world will result in the same.</p><p><em>Are you more at home with the living or the dead? How has Banishment changed what you believe about death and what happens after one dies?</em></p><p><strong>XP trigger:</strong> When you play a Fallen Yagan, you earn XP when you address a challenge with spirituality or wisdom. Choose your words carefully and remain calm instead of blurting things out or rushing to decisions. Look for omens and try to interpret signs; listen to what the spirits say to you.</p>",
    backgrounds: [
      { name: "Bonecrafter", bonuses: "Craft +2, Finesse +1", ability: "Master Bonecrafter", description: "Bonecrafters are the masters of bone sculpture, tool-making, and carving." },
      { name: "Daemonseeker", bonuses: "Hunt +2, Fight +1", ability: "Second Sight", description: "Daemonseekers hunt down Z'bri and those whom they have corrupted." },
      { name: "Flesher", bonuses: "Craft +1, Finesse +2", ability: "Fleshcrafter", description: "Fleshers keep and slaughter herd animals, both for food and ritual purposes." },
      { name: "Mordred", bonuses: "Study +1, Survey +2", ability: "Synthesis", description: "Keepers of hidden secrets, potent curses, and rituals. Mordreds are known as \"witch-kin\" to the other Tribes." },
      { name: "Pellis Artisan", bonuses: "Craft +2, Finesse +1", ability: "Fleshcrafter", description: "Renowned as skin branders, body piercers, and tattoo artists, Pellis Artisans are also ceremonial painters, skinners, and tanners." },
    ],
    abilities: [
      { name: "Fleshcrafter", description: "<p>Once per quest or downtime phase, you can tend to another character's wounds and they can <b>mark a recovery tick</b>. You may study corpses (human, animal, or otherwise) to gather information.</p><p><em>How did you learn to mend the body: was it passed down, self-taught, or something darker? Do you see your work as a gift or a burden?</em></p>" },
      { name: "Fleshseer", description: "<p>You can sense Z'bri, Gek'roh, Serfs, monstrosities, and other unnatural creatures such as Scrays, Skullers, and Zoms when they are within a few hundred yards, and know their threat level. You can use this ability to <b>gather information on them with Insight</b>. Using Insight in this manner is usually a controlled roll, but may be riskier when trying to sense more powerful Z'bri. A good result will indicate their general direction, number, and type. A poor result might alert the Z'bri to your presence.</p><p><em>What does it feel like when you sense the Z'bri's presence? Have you ever turned back because of what you saw, or refused to?</em></p>" },
      { name: "Master Bonecrafter", description: "<p>When you craft a bone item, take <b>+1 result level</b> to your roll. You know how to Craft one bone item to start, and can learn how to Craft more by undertaking a long-term project. Knowing how to Craft more than one type of bone item allows you to swap out your fine bone items between quests. Bone items are always fine quality, often have special properties that reflect the nature of the bone used to create them, and are prized within the Seven Tribes and beyond.</p><p><em>What was the first bone item you ever made, and what happened to it? What kind of bones do you prefer to work with, and why?</em></p>" },
      { name: "Mystic", description: "<p>You have an affinity for dreams and omens. Take <b>+1d when you gather information using Dream</b>. You can push yourself to enter a waking dream state or trance under chaotic or noisy circumstances without a reduction in your Synthesis effect level. Information you gather through visions and dreams will be symbolic and require interpretation.</p><p><em>What's the most powerful vision you've ever had? Do you trust your dreams, or do they sometimes mislead you?</em></p>" },
      { name: "Second Sight", description: "<p>You are always aware of spirits and the spirit world around you. Take <b>+1d when you gather information about the spirit world</b>. Your awareness of the spirits around you and the state of the spirit world is constant. Even with entities that can shroud their presence, you may be able to pick up signs of their presence or passage. This ability does not apply to the Z'bri or things that have been created or corrupted by them.</p><p><em>How do spirits appear to you? How do you distinguish helpful spirits from harmful ones?</em></p>" },
      { name: "Spiritualist", description: "<p>You may expend your <b>special armor</b> to resist a supernatural consequence, or push yourself when you contend with, communicate with, or employ supernatural forces.</p><p><em>What supernatural force have you faced that tested your will the most? Have you ever regretted calling upon the unseen?</em></p>" },
      { name: "Unafraid", description: "<p>You don't feel fear when facing spirits or supernatural entities. Take <b>+1d to resistance rolls with Resolve</b>. Your immunity does not extend to automatically resisting Z'bri Atmosphere, but you do gain the bonus die when resisting a consequence of Z'bri Atmosphere with Resolve.</p><p><em>When did you realize fear could no longer touch you? Have you ever wished you could feel it again?</em></p>" },
    ],
    items: ["Fine Bone Item", "Fine Ritual Implements", "Spirit Glass", "Fine Knife", "Spirit Charms"],
    contacts: ["Halos", "Havark", "Kwa", "Madame Curie", "Veruka the Wraith"],
  },
  ...companionPlaybooks,
  {
    name: "Custom Playbook",
    tribe: "other",
    summary: "A blank playbook for mixing and matching",
    exp: "Write your own XP trigger.",
    eminences: [],
    actions: {},
    description:
      "<p>The seven playbooks aren't set in stone. A Fallen who has taken on another Tribe's tendencies can be transferred to this blank playbook, where elements from several playbooks can be mixed and matched.</p><p>To create a new playbook, decide what actions to assign three suggested dots to, write a playbook XP trigger, come up with five playbook items, and write some special abilities. Playbook items are often fine versions of, expand on, or complement standard items.</p><p><strong>Writing special abilities:</strong> give the ability a single effect (or two narrower effects) and a cost. Effects: equip a specific item for no load; gain potency when you do a specific thing; push to do a specific thing; a narrative effect; reduce a specific type of harm by 1 level; reduce load limit by 1 for a type of item; resist a specific consequence; take +1d to a specific roll; take +1 effect or result level when doing a specific thing. Costs: -1d to resisting a specific consequence; expend special armor; lesser effect; push yourself; stress cost; worse position.</p>",
    backgrounds: [],
    abilities: [],
    items: [],
    contacts: [],
  },
];

export const HARM_ABILITY_VARIANTS = {
  "Bounces Back":
    "<p>Permanently mark <b>one tick on your healing clock</b>. Spend <b>1 less Stress</b> to Power Through.</p>",
  Comfort:
    "<p>You may make a Consort action during a quest to <b>remove a Cell member's level 1 Harm</b>. You can spend the Stress that another character would to Power Through Harm for them. Describe how you comfort them when you do this.</p>",
  "Hard to Kill":
    "<p>Permanently mark <b>one tick on your healing clock</b>. When you suffer a mortal wound, you may <b>mark 3 Stress to stabilize it</b> and stay alive.</p>",
  "Nature's Bounty":
    "<p>You know how to forage or hunt for food, find drinkable water, and avoid plants and animals that would poison you—even in regions such as the Rust Wastes or Hl'kar. <b>Ignore superficial (level 1) Harm</b> and spend <b>1 less Stress</b> to Power Through level 2 or 3 Harm related to dehydration, hunger, or consuming bad food or water.</p>",
  Robust:
    "<p>Gain a <b>second space to record level 3 Harm</b>. Spend <b>1 less Stress</b> to Power Through.</p>",
  "Scrounger's Resilience":
    "<p>Add <b>one tick to your healing clock</b>, even if you do not take a recovery activity. When you repurpose scrap or salvage to survive in the field, you gain <b>increased effect</b>.</p>",
};

export const DOWNTIME_ABILITY_VARIANTS = {
  "Black Marketeer":
    "<p>When acquiring Resources from a side job, obtain <b>1 more Resource</b>. When acquiring an asset, pay <b>1 less Resource</b>.</p>",
  Ecstatic:
    "<p>You can Craft several doses of one drug equal to your Craft rating as a <b>Work</b> activity. Choose one drug: Hazers, Healers, Libs, Ragers. You can learn how to Craft additional drugs through a long-term project.</p>",
  Fleshcrafter:
    "<p>You can perform as an <b>Expert (Healer)</b> during downtime, with quality equal to your Craft rating. You may study corpses to Gather Information.</p>",
  "Master Bonecrafter":
    "<p>You know how to Craft one bone item, which you can do during a long-term project. You can learn how to Craft additional bone items by undertaking a long-term project.</p>",
  Sybarite:
    "<p>You do not become obsessed with your diversion unless you have <b>8 or more Stress</b>. Anyone who indulges with you also shares the same benefit.</p>",
};

export const CHALLENGE_ABILITY_VARIANTS = {
  Bastion:
    "<p>You can expend your <b>special armor</b> to push to reduce a consequence for a teammate you are protecting.</p>",
  "Behind the Veil":
    "<p>Add <b>+1d to challenge rolls</b> when opening up to someone to get them to trust you.</p>",
  Enchanting:
    "<p>Get <b>+1d when you push yourself</b> to make someone oblivious to what is happening around them and attentive only to you.</p>",
  Fleshseer:
    "<p>You instinctively know information about the most dangerous Z'bri in your immediate area. When you Gather Information on them, ask and receive the answer to one of these questions: <i>Where is the Z'bri? Does it pose an immediate danger? What is its weakness or vulnerability?</i></p>",
  Grace:
    "<p>You may expend your <b>special armor</b> to push yourself to reduce a consequence resulting from embarrassment, humiliation, or maintaining your composure. You do not pay Stress for the push.</p>",
  Guile:
    "<p>You can expend your <b>special armor</b> to push to resist a complication from being deceived or to deceive someone.</p>",
  Investigator:
    "<p>You've developed a keen instinct for fitting evidence together. When you Gather Information, you can choose to: gain <b>+1d on a challenge</b> or reduce the cost when Tempting Fate related to the Gather Information attempt; automatically gain a lead; or add one extra tick to an investigating long-term project.</p>",
  Lorekeeper:
    "<p>You have extensive academic knowledge of Tribal lore and esoterica, as well as knowledge of the World Before and the Outlands. You can read and write Tribal, Keepspeak, and Fanzay. Gain <b>+1d when you push yourself</b> using Insight related to your knowledge.</p>",
  Mastermind:
    "<p>You are adept at putting together far-reaching or complex plans. Each downtime phase, you can choose to: remove one additional tick from an entanglement clock, or add a tick to a side job or long-term project without using a downtime activity. When participating in a group action, take <b>+1d to a challenge roll</b>; this can be applied to another player's roll.</p>",
  "Me First!":
    "<p>You always move first and take a <b>+1d bonus to push with Prowess</b>.</p>",
  "Mother Bear":
    "<p>Get <b>+1d when you push yourself</b> to reduce a consequence for an ally.</p>",
  Mystic:
    "<p>You have an affinity for dreams and omens. When you Gather Information via Dream, ask and get an answer to one of these three questions: <i>What truths or secrets are hidden from me? What future event should I prepare for? What threatens me and my allies?</i> When you push yourself to enter into a trance under chaotic or noisy circumstances, take <b>+1d to your challenge roll</b>.</p>",
  "Not My Time":
    "<p>When you face a desperate challenge using Fight or Hunt, mark <b>special armor</b> to push yourself. If the fictional circumstances match your death vision, your action automatically has <b>great effect</b>—even if it would have had none—but if you assign any result lower than a 6 to that challenge, you take <b>fatal (level 4) Harm</b>.</p>",
  Outrunner:
    "<p>Take <b>+1d to a challenge roll</b> when you Lurk in wilderness or Vimary's ruins, or you Trick to conceal your true identity. You can mark a Load box for a false identity that holds up under casual scrutiny.</p>",
  Prescience:
    "<p>You excel at making last-minute adjustments to plans. Twice per quest, describe how your foresight adds <b>+1d to a teammate's roll</b>, or invoke a flashback without paying Stress.</p>",
  Resourceful:
    "<p>Mark your <b>special armor</b> to declare you have exactly the right tool or piece of information at hand—provided it relates to the World Before—without rolling for a flashback. The asset can improve the position or effect of a single challenge roll.</p>",
  "Restless Dead":
    "<p>You can sense the presence of restless Joshuan spirits and communicate with them. When you Dream to contact or perceive them, take <b>+1d to your challenge roll</b> and gain <b>increased effect</b>. You can push yourself to put a spirit to rest.</p>",
  Scarred:
    "<p>You may expend your <b>special armor</b> to push to completely avoid a consequence from physical Harm or exhaustion. When you suffer one or more levels of Harm, take <b>+1d to push</b> when resisting it with Prowess.</p>",
  "Scavenger's Eye":
    "<p>Gain <b>potency</b> on a Survey or Hunt challenge roll when searching for hidden relics, technological caches, or valuable salvage. You always recognize something from the World Before, even when it's weathered, repurposed, or disguised.</p>",
  "Second Sight":
    "<p>You're always aware of supernatural entities in your presence. When you Gather Information about spirits, you can ask and get detailed answers to these questions: <i>What kind of supernatural forces are here? What should I do to avoid, neutralize or control them? If I sense recent traces of living beings' spirits here, what do I see them doing? Can I easily sense who they are and where they've gone, or are they somehow obscured?</i></p>",
  Shepherd:
    "<p>When you push for a teammate while leading a group Hunt, Lurk, or Dream action, it costs <b>one Stress</b>.</p>",
  "Show Off":
    "<p>Add <b>+1d to a challenge roll</b> when you face a desperate challenge. If you push yourself to resist any consequences of that action, the push costs <b>1 less Stress</b>.</p>",
  Sneaky:
    "<p>When you Gather Information without drawing attention to yourself, you get detailed answers to these questions: <i>What's the safest way to approach this situation? What is the best escape route? What person or thing is the weak link in this situation?</i> When you find and prepare a place to hide, you gain a <b>+1d bonus</b> to your rolls.</p>",
  Spiritualist:
    "<p>You may expend your <b>special armor</b> to push when reducing a supernatural consequence or when you are contending with supernatural forces.</p>",
  Torchbearer:
    "<p>When you push for a teammate while leading a group Fight, Force, or Hunt action, it costs <b>one Stress</b>.</p>",
  Trailblazer:
    "<p><b>Voice of Truth.</b> You are accustomed to being heard and know how to speak with authority. Gain <b>+1d</b> when you must make a challenge roll to be heard and have people listen to you.</p>",
  "Trickster's Heart":
    "<p>Add <b>+1d to challenge rolls</b> when acting while disguised or misdirecting someone. You gain initiative from surprise if you reveal your deception.</p>",
  Unafraid:
    "<p>You don't feel fear when facing spirits or supernatural entities. When you push yourself with Resolve, take a <b>+1d bonus</b>, including pushing yourself to resist the influence of Z'bri Atmosphere.</p>",
  "Vanguard's Discipline":
    "<p>You may expend your <b>special armor</b> to push to reduce a consequence resulting from fear, despair, or emotional manipulation, or to push yourself when leading others in a dangerous situation. When you lead a group Fight or Force action, take <b>one less Stress</b> for each teammate who assigns a 1-3 to their challenge.</p>",
  Virtuous:
    "<p>You and all of your allies within line of sight gain <b>+1d to push</b> when resisting fear and corruption (including Z'bri Atmosphere).</p>",
  "Voice of the Sacred":
    "<p>When you lead or perform a ritual, gain <b>+1d to a Dream challenge roll</b>. You know one type of ritual and can take this special ability again to learn more.</p>",
  "Whisper Network":
    "<p>When you Gather Information about a quest, answer one of these questions and gain <b>+1d on the engagement roll</b>: <i>What obstacles or threats might we encounter? Who else has a vested interest in the success or failure of this quest? What resources or allies can we rely on to aid us in this quest?</i></p>",
  "Wild Spirit":
    "<p>You gain <b>+1d to pushing</b> due to unfavorable factors in a natural environment, including when you push for teammates in a group action. This special ability does not apply when in the Rust Wastes or Hl'kar.</p>",
  Worldly:
    "<p>You're familiar with the customs and practices of other Tribes, Outlanders, and Keepers. Add <b>+1d to a challenge roll</b> when you Consort with or Influence outsiders.</p>",
};

export const resistToPush = (html) =>
  html
    .replace(/\+1d to resistance rolls/gi, "+1d to push")
    .replace(/\+1d to resist/gi, "+1d to push to reduce")
    .replace(/resistance roll/gi, "push");

export const abilityQuestions = (description) => description?.match(/<p><em>.*<\/em><\/p>$/)?.[0] ?? "";

export const abilities = [];
{
  const seen = new Set();
  const all = [
    SYNTHESIS,
    ...playbooks.flatMap((p) => p.abilities.map((x) => ({ ...x, playbook: p.name }))),
    ...companionAbilities.map((x) => ({ ...x, playbook: "Keeper" })),
    ...companionAspects.map((x) => ({ ...x, playbook: "all" })),
  ];
  for (const a of all) {
    const key = `${a.type ?? "special"}::${a.name}`;
    if (seen.has(key)) continue;
    if (a.shared && !a.description) continue;
    seen.add(key);
    if ((a.type ?? "special") === "special") {
      const maps = {
        harm: HARM_ABILITY_VARIANTS,
        downtime: DOWNTIME_ABILITY_VARIANTS,
        challenge: CHALLENGE_ABILITY_VARIANTS,
      };
      for (const [key, map] of Object.entries(maps)) {
        if (!map[a.name]) continue;
        a.variants = { ...(a.variants ?? {}), [key]: map[a.name] + abilityQuestions(a.description) };
      }
      if (!a.variants?.challenge && /\+1d[^<]{0,40}resist/i.test(a.description ?? "")) {
        a.variants = { ...(a.variants ?? {}), challenge: resistToPush(a.description) };
      }
    }
    abilities.push(a);
  }
  for (const p of playbooks) {
    for (const a of p.abilities) {
      if (!seen.has(`special::${a.name}`)) {
        throw new Error(`Playbook ${p.name}: shared ability ${a.name} is not defined`);
      }
    }
  }
}
