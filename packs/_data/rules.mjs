export { companionRules } from "./rules-companion.mjs";

export const rules = {
  name: "Tribes in the Dark Rules Reference",
  pages: [
    {
      name: "Actions & Attributes",
      content: `
<p>Actions are rated from 0 to 4 (3 maximum at character creation, 4 with the Mastery upgrade) and tell you how many dice to roll.</p>
<table><thead><tr><th>Attribute</th><th>Actions</th><th>Resists</th></tr></thead><tbody>
<tr><td><b>Insight</b></td><td>Craft, Hunt, Study, Survey</td><td>Consequences from deception or understanding</td></tr>
<tr><td><b>Prowess</b></td><td>Fight, Finesse, Force, Lurk</td><td>Consequences from physical strain or injury</td></tr>
<tr><td><b>Resolve</b></td><td>Consort, Dream, Influence, Trick</td><td>Consequences from mental strain or willpower</td></tr>
</tbody></table>
<p>An attribute's rating equals the <b>number of actions under it with at least one dot</b> (not the total dots). Traits and special abilities may add bonus resistance dice.</p>
<ul>
<li><b>Consort</b> with connections to access resources, information, people, or places.</li>
<li><b>Craft</b> to create, modify, disable, or repair; deactivate a trap or mechanical device.</li>
<li><b>Dream</b> to interact with the spirit world through the River of Dream; read omens and visions.</li>
<li><b>Fight</b> to engage in close combat with a hostile opponent.</li>
<li><b>Finesse</b> an item from someone's pocket; climb, swim, run, jump, and tumble; handle a vehicle or mount.</li>
<li><b>Force</b> a person, item, or obstacle with tools or power; exert effort or strength.</li>
<li><b>Hunt</b> a target; gather information about its location and movements; attack with precision from a distance.</li>
<li><b>Influence</b> with charm, logic, intimidation, threats, or force of personality.</li>
<li><b>Lurk</b> about unseen and traverse obstacles; ambush with close violence.</li>
<li><b>Study</b> a person, document, or item with scrutiny; apply knowledge or do research.</li>
<li><b>Survey</b> a location or situation to understand what's going on; sense trouble before it happens.</li>
<li><b>Trick</b> someone with deception or disguise; employ misdirection or sleight of hand; create distractions.</li>
</ul>
<p>If you ever need to roll with zero dice, roll two dice and take the single lowest result. You can't roll a critical with zero dice.</p>`,
    },
    {
      name: "The Action Roll",
      content: `
<ol>
<li>The player states their goal and chooses their action rating.</li>
<li>The Weaver sets the <b>position</b> (controlled, risky, desperate). Risky is the default.</li>
<li>The Weaver sets the <b>effect</b> (limited, standard, great) using potency, quality, scale, and threat.</li>
<li>The player adds bonus dice (up to three).</li>
<li>Once per roll the player may trade position for effect or vice versa.</li>
<li>Roll and keep the highest die. More than one 6 is a critical.</li>
<li>Resolve the action together.</li>
</ol>
<h3>Risky (default)</h3>
<table><tbody>
<tr><td><b>Critical</b></td><td>You do it with increased effect.</td></tr>
<tr><td><b>6</b></td><td>You do it.</td></tr>
<tr><td><b>4-5</b></td><td>You do it, but there's a consequence: moderate harm, a complication, reduced effect, or a desperate position.</td></tr>
<tr><td><b>1-3</b></td><td>Things go badly: severe harm, a complication, a desperate position, or you lose this opportunity.</td></tr>
</tbody></table>
<h3>Controlled</h3>
<table><tbody>
<tr><td><b>Critical</b></td><td>You do it with increased effect.</td></tr>
<tr><td><b>6</b></td><td>You do it.</td></tr>
<tr><td><b>4-5</b></td><td>You hesitate: try a different approach, or do it with a minor complication, reduced effect, lesser harm, or a risky position.</td></tr>
<tr><td><b>1-3</b></td><td>You falter. Press on by taking a consequence, or try a different approach.</td></tr>
</tbody></table>
<h3>Desperate</h3>
<table><tbody>
<tr><td><b>Critical</b></td><td>You do it with increased effect.</td></tr>
<tr><td><b>6</b></td><td>You do it.</td></tr>
<tr><td><b>4-5</b></td><td>You do it, but there's a consequence: severe harm, a serious complication, or reduced effect.</td></tr>
<tr><td><b>1-3</b></td><td>The worst outcome: fatal harm, a serious complication, or you lose this opportunity.</td></tr>
</tbody></table>
<p>Every time you roll a <b>desperate</b> action, mark XP on that action's attribute.</p>
<h3>Effect</h3>
<table><tbody>
<tr><td><b>Great</b></td><td>More than usual. 3 ticks on a clock.</td></tr>
<tr><td><b>Standard</b></td><td>What we'd expect as normal. 2 ticks.</td></tr>
<tr><td><b>Limited</b></td><td>Partial or weak. 0-1 ticks.</td></tr>
</tbody></table>
<h3>Tier as scale</h3>
<table><tbody>
<tr><td>0</td><td>1 or 2 people</td></tr><tr><td>I</td><td>A small group (3-6 people)</td></tr><tr><td>II</td><td>A medium group (12 people)</td></tr>
<tr><td>III</td><td>A large group (20 people)</td></tr><tr><td>IV</td><td>A huge group (40 people)</td></tr><tr><td>V</td><td>A massive group (80 people)</td></tr><tr><td>VI</td><td>A small army (120 people)</td></tr>
</tbody></table>`,
    },
    {
      name: "Bonus Dice, Pushing & Devil's Bargains",
      content: `
<p>You can get <b>up to three bonus dice</b> on a roll, each with a cost:</p>
<ul>
<li><b>Assistance:</b> another character says how they help, takes 1 stress, and you get +1d. Only one character may assist a roll. An NPC can assist for a single die, becoming unavailable until after the next downtime.</li>
<li><b>Push yourself</b> (take 2 stress) <i>or</i> accept a <b>Devil's Bargain</b> for +1d. Not both.</li>
<li><b>Mark an Eminence use</b> when you act within the domain of one of your Eminences: +1d. Only one Eminence per roll.</li>
</ul>
<h3>Pushing</h3>
<p>Take 2 stress to do one of: gain +1d; increase your effect by one level; take action while incapacitated; activate a special ability (most push abilities also grant one of the other benefits).</p>
<h3>Devil's Bargain</h3>
<p>The Weaver or any other player can offer a bonus die in exchange for something going wrong. The bargain occurs regardless of the roll. Examples: collateral damage; losing an item; sacrificing resources or barter; betraying a friend; losing favor or status with a faction; starting or ticking a troublesome clock; suffering harm or stress.</p>
<h3>Flashbacks</h3>
<p>Invoke a flashback to roll for a single action that took place in the past. The Weaver sets a stress cost: <b>0</b> for an ordinary action with an easy opportunity, <b>1</b> for a complex action or unlikely opportunity, <b>2+</b> for an elaborate action involving rare opportunities or special contingencies. Flashbacks can't undo something already established in the present.</p>`,
    },
    {
      name: "Stress, Trauma & Harm",
      content: `
<h3>Stress</h3>
<p>Characters suffer stress when they resist consequences, push themselves, assist, lead group actions, use flashbacks, or activate special abilities. Characters have 9 stress boxes (up to 12 with abilities such as Nature's Bounty).</p>
<h3>Trauma</h3>
<p>When you mark your last stress box, clear the track and suffer a level of trauma. Your character is taken out of the current scene and returns shaken and drained. Choose a permanent trauma trait: <b>Adrift, Cold, Haunted, Obsessed, Paranoid, Reckless, Shattered, Soft, Unstable, Vicious.</b> After your fourth trauma your character must exit the game.</p>
<h3>Harm</h3>
<table><thead><tr><th>Level</th><th>Effect</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Lesser (1)</b></td><td>Reduced effect</td><td>Battered, Bruised Ribs, Confused, Drained, Distracted, Scared, Sprained Wrist</td></tr>
<tr><td><b>Moderate (2)</b></td><td>-1d</td><td>Broken Jaw, Concussion, Deep Gash, Dislocated Shoulder, Exhausted, Frostbite, Panicked, Seduced</td></tr>
<tr><td><b>Severe (3)</b></td><td>Incapacitated: needs assistance or a push to act</td><td>Badly Burned, Broken Leg, Cracked Skull, Impaled, Internal Bleeding, Poisoned, Punctured Lung, Terrified</td></tr>
<tr><td><b>Fatal (4)</b></td><td>Death or permanent removal</td><td>Broken Neck, Crushed Skull, Drowned, Severed Artery, Stabbed in the Heart</td></tr>
</tbody></table>
<p>If a harm row is full, the harm moves down to the next level. Severe harm on top of severe harm is catastrophic and permanent. Harm can be mental, emotional, spiritual, or social as well as physical.</p>
<h3>Armor & Shields</h3>
<p>Mark an <b>armor</b> box to resist a consequence instead of paying stress (usually physical harm). Marked armor counts against load and is restored by spending a resource before the next quest. <b>Heavy armor</b> adds a second box (3 load total). <b>Special armor</b> is only usable with special abilities that grant it, and resets during downtime. <b>Shields</b> reduce the stress from a resistance roll by 1 (heavy shields by 2); a critical while resisting with a shield clears 1 stress.</p>`,
    },
    {
      name: "Consequences & Resistance",
      content: `
<p>Five types of consequence: <b>Complication, Harm, Lost Opportunity, Reduced Effect, Worse Position.</b> Severity follows position: minor (a minor complication, reduced effect, lesser harm, 1 tick, risky position), medium (a complication, reduced effect, moderate harm, 2 ticks, desperate position), severe (a serious complication, severe harm, 3 ticks, reduced effect).</p>
<h3>Resistance rolls</h3>
<p>You can always resist a consequence arising from a die roll. Roll the attribute the Weaver names; the Weaver decides whether the consequence is avoided or reduced. You may resist each consequence only once.</p>
<table><thead><tr><th>Roll</th><th>Stress taken</th></tr></thead><tbody>
<tr><td>Critical</td><td>0</td></tr><tr><td>6</td><td>1</td></tr><tr><td>4-5</td><td>2</td></tr><tr><td>1-3</td><td>3</td></tr>
</tbody></table>
<h3>Progress clocks</h3>
<p>A challenging obstacle or urgent threat is a 4-segment clock; a daunting obstacle is 8 or 12. Clock types: danger, threat, goal, timed, linked, tug-of-war, long-term project.</p>`,
    },
    {
      name: "Teamwork & Gather Information",
      content: `
<h3>Teamwork</h3>
<ul>
<li><b>Assist</b> a Cell mate: take 1 stress, they get +1d. Only one character may assist a roll.</li>
<li><b>Lead a group action:</b> everyone rolls the same action; the Cell uses the single best result. The leader takes 1 stress for each PC that rolled 1-3. You can also lead cadres or experts (roll Influence to direct them, or the appropriate action to participate alongside them).</li>
<li><b>Protect</b> a Cell mate: suffer the consequence instead of them. You may resist it as normal.</li>
<li><b>Set up</b> a Cell mate: a successful setup gives whoever follows through +1 effect level or improved position.</li>
</ul>
<h3>Gather Information</h3>
<p>Common knowledge is simply answered. An obstacle calls for an action roll; no obstacle but uncommon knowledge calls for a fortune roll.</p>
<table><tbody>
<tr><td><b>Critical</b></td><td>Exceptional information: complete, and follow-ups may reveal more than you hoped.</td></tr>
<tr><td><b>6</b></td><td>Great information: the information is complete.</td></tr>
<tr><td><b>4-5</b></td><td>Good information: clarifying and follow-up questions are possible.</td></tr>
<tr><td><b>1-3</b></td><td>Incomplete or partial: gather more, or try another method.</td></tr>
</tbody></table>
<p>Questions: Who has a stake here? What are their intentions? What is their strength or weakness? What is the risk or danger here? What obstacles are there? What events led to this? What resources do we need? What is the hidden agenda here?</p>
<p>Complex questions become a long-term project; when the clock fills you may ask several questions as if you had great effect.</p>`,
    },
    {
      name: "Factions: Tier, Hold, Status, Favor & Boons",
      content: `
<p>Each faction has <b>tier</b> (0 to VI), <b>hold</b> (strong or weak), <b>status</b> with the Cell (-3 to +3), a <b>favor</b> track, and <b>boons</b>. The Fallen Outlook factions begin at tier 0; most other factions are tier II or III; the tier IV factions are the superpowers of Vimary.</p>
<h3>Status</h3>
<table><tbody>
<tr><td><b>+3 Allies</b></td><td>Will help even if it's not in their best interest.</td></tr>
<tr><td><b>+2 Friendly</b></td><td>Will help if it doesn't cause them serious problems.</td></tr>
<tr><td><b>+1 Helpful</b></td><td>Will help if it doesn't cause them any problems.</td></tr>
<tr><td><b>0 Neutral</b></td><td>No opinion either way.</td></tr>
<tr><td><b>-1 Unfriendly</b></td><td>Will cause trouble if it causes them no problems.</td></tr>
<tr><td><b>-2 Hostile</b></td><td>Will hurt you if it doesn't create serious problems for them.</td></tr>
<tr><td><b>-3 Open War</b></td><td>Will go out of their way to hurt you and take precautions against you.</td></tr>
</tbody></table>
<p>For each PC in the Cell that belongs to an Outlook, the Cell receives a one-time +1 status with that Outlook faction. At <b>war</b> (-3) the Cell cannot gain favor with that faction and gets only one free downtime activity; factions at war temporarily lose one hold.</p>
<h3>Favor & Boons</h3>
<p>Completing a quest for a faction earns a minimum of 2 favor (+1 if more than one faction's goals were advanced, +1 if the Cell did something extra, +1 if a Cell member belongs to the faction; -1 or more for failure). When the 9-box favor track fills, clear it and choose a <b>boon</b>. The Cell must have positive status to choose a boon; otherwise status improves by one instead. Choose two boons of a level before any of the next level. Losing status may cost boons that depend on favor.</p>
<h3>Outlook advancement</h3>
<p>Favor with an Outlook fills its advancement track: 2 favor = 1 tick, 3 favor = 2 ticks, 4-5 favor = 3 ticks, 6 favor = 4 ticks. When the track fills, the faction advances a tier if it has strong hold (excess carries over). Track sizes to reach tier I / II / III / IV: 4 / 8 / 12 / 16 boxes. <b>The Cell's tier only advances when the lowest Outlook faction tier advances.</b></p>
<h3>Hold</h3>
<p>Hold can be weakened by a quest aimed at it or another faction's goal. A faction with weak hold that is weakened again loses a tier. A Cell that weakens a faction's hold automatically loses at least 2 status with it.</p>`,
    },
    {
      name: "The Cell: Focuses, Resources & Upgrades",
      content: `
<h3>Creating the Cell</h3>
<ol><li>Decide the Cell's origin.</li><li>Choose a Cause (Absolution, Acceptance, Influence, Popularity, Power, Survival).</li><li>Choose a Reputation (Destined, Diplomatic, Private, Powerful, Prophetic, Revolutionary, Violent, Wise).</li><li>Choose an Aptitude (Augury, Community-Building, Discovery, Dissent, Pandemonium, Protest, Revolution, Survival): +1d to engagement when the approach reflects it.</li><li>Choose your Sanctuary.</li><li>Choose a Contact (the Weaver names one faction you gain +1 status with and one you gain -1 with).</li><li>Place two dots in one or more Focuses.</li><li>Choose two Upgrades under Focuses you have a rating in; the Weaver names two Outlook factions that helped (+1 status with one you owe, -1 with one you didn't repay).</li></ol>
<h3>Tier</h3>
<p>The Cell starts at tier 0. Tier sets the baseline quality of items and the quality and scale of cadres and experts.</p>
<h3>Resources</h3>
<p>The Cell has 6 resource boxes (up to 8 with Storage). Spend a resource to: gain +1d on an engagement roll; restore the Cell's playbook item uses and armor during downtime; gain a downtime action; increase the result of a downtime action by one level. At the start of each downtime, uncheck boxes equal to the Supply Focus. If all boxes stay checked through downtime, the Cell suffers a supply shortage: treat tier as one lower for the next quest, and one lower again each subsequent downtime.</p>
<h3>Barter</h3>
<p>Barter is earned from quests and boons. Spend barter equal to the new level to raise a Focus, one barter per upgrade box, or one barter to uncheck all resource boxes.</p>
<h3>Focuses</h3>
<p>Rated 0 to 4. A Focus can never be more than one level higher than the Cell's tier. Marked upgrade boxes within a Focus may not exceed twice that Focus rating.</p>
<ul>
<li><b>Community:</b> standing with your neighbors. Roll it to relieve stress with a diversion, and for fortune rolls about reactions to the Cell.</li>
<li><b>Sanctuary:</b> quality of your home. Recovery ticks equal to Sanctuary; cadre scale.</li>
<li><b>Supply:</b> quality and quantity of resources. Resources restored each downtime; scale when acquiring supplies.</li>
<li><b>Vision:</b> connection to the River of Dream. Eminence uses per member (minimum 1); increases Synthesis and ritual magnitude.</li>
</ul>`,
    },
    {
      name: "Cadres & Experts",
      content: `
<p>Recruit a cadre or expert for two upgrades, then create them. Cadre types: <b>Adepts, Explorers, Hunters, Infiltrators, Raiders</b> (a cadre can have up to two types). Experts have one specialty.</p>
<p>A <b>cadre</b> has quality equal to the Cell's tier and scale equal to the Sanctuary Focus. An <b>expert</b> has quality equal to tier +1 and scale 0. When acting outside their type or specialty, their quality is zero.</p>
<p><b>Edges:</b> Fearsome, Independent, Loyal, Tenacious. <b>Flaws:</b> Principled, Savage, Unreliable, Wild. Give one or two edges and an equal number of flaws.</p>
<p>Use them by rolling their quality when they act independently, by leading a group action, by directing them with Influence, or by participating alongside them with the appropriate action.</p>
<table><thead><tr><th>Cadre harm</th><th>Effect</th></tr></thead><tbody>
<tr><td><b>Weakened</b></td><td>Reduced effect.</td></tr><tr><td><b>Impaired</b></td><td>Reduced quality (-1d).</td></tr><tr><td><b>Broken</b></td><td>Can't do anything except recover.</td></tr><tr><td><b>Lost</b></td><td>Destroyed, killed, or otherwise lost to the Cell.</td></tr>
</tbody></table>
<p>Cadres remove one level of harm per downtime (two if a PC spends a downtime activity helping). Restoring a lost cadre costs resources equal to tier +2 plus a long-term project.</p>`,
    },
    {
      name: "Quests: Approach, Preparation & Engagement",
      content: `
<ol><li>Choose the Cell's approach.</li><li>Choose each character's load level.</li><li>Make a preparation/journey roll.</li><li>Make an engagement roll.</li></ol>
<h3>Approaches</h3>
<p><b>Cautious</b> (how will you keep things from going awry?), <b>Charismatic</b> (how will you rally others?), <b>Dramatic</b> (how will you command attention?), <b>Elaborate</b> (how will you prepare?), <b>Rapid</b> (how will you act quickly?), <b>Subtle</b> (how will you remain unnoticed?), <b>Tactical</b> (how will you gain an advantage?). Matching the Cell's aptitude gives +1d to engagement.</p>
<h3>Load</h3>
<table><tbody><tr><td><b>Light (1-3)</b></td><td>Faster, inconspicuous, you blend in.</td></tr><tr><td><b>Normal (4-5)</b></td><td>You look like an outcast ready for trouble.</td></tr><tr><td><b>Heavy (6)</b></td><td>Slower and loaded down; armed for bear.</td></tr><tr><td><b>Encumbered (7-9)</b></td><td>Overburdened; you can't do anything except move very slowly.</td></tr></tbody></table>
<h3>Preparation / journey roll</h3>
<p>A group action led by one player using the action that best represents the approach. The leader takes 1 stress per 1-3 rolled.</p>
<table><tbody>
<tr><td><b>Critical</b></td><td>+1d engagement and uncheck 1 resource.</td></tr>
<tr><td><b>6</b></td><td>+1d engagement.</td></tr>
<tr><td><b>4-5</b></td><td>Spend 1 resource. No bonus to engagement (no resources: -1d).</td></tr>
<tr><td><b>1-3</b></td><td>-1d engagement and spend 1 resource, or check 2 resources for no penalty (no resources: -2d).</td></tr>
</tbody></table>
<h3>Engagement roll</h3>
<p>Start with 1d for sheer luck; +1d per major advantage, -1d per major disadvantage (extra resource spent, aptitude, friendly or hostile location, entanglements, approach effectiveness, allies lending aid, +3 status factions, harm on any of the Cell).</p>
<table><tbody>
<tr><td><b>Critical</b></td><td>First obstacle already overcome; controlled position for what's next.</td></tr>
<tr><td><b>6</b></td><td>Controlled position.</td></tr>
<tr><td><b>4-5</b></td><td>Risky position.</td></tr>
<tr><td><b>1-3</b></td><td>Desperate position.</td></tr>
</tbody></table>
<p>Aim for about three significant obstacles per quest.</p>`,
    },
    {
      name: "Downtime",
      content: `
<ol><li>Favor, boons, and status.</li><li>Bounty (independent quests: 1 barter or an asset, plus an extra downtime activity each; faction quests: 2 barter or an asset; special quests: a special asset or ally).</li><li>Entanglements.</li><li>Downtime activities: each PC gets two; extra activities cost 1 resource or 1 favor. Only one activity while at war.</li></ol>
<p>Spend barter after a downtime roll to improve the result one level per barter. Allies or contacts can add +1d but are unavailable next quest.</p>
<h3>Acquire Asset</h3><p>Roll the Cell's tier. Quality: 1-3 Community -1; 4-5 Community; 6 Community +1; critical Community +2. Spend resources to raise the result, up to twice the Cell's tier. Relic items add +1d to the next entanglement roll.</p>
<h3>Long-Term Project</h3><p>Roll an appropriate action. Critical: 4 segments; 6: 3; 4-5: 2; 1-3: 1. Clock sizes: 4 (easy), 6 (average), 8 (difficult), 12 (very challenging).</p>
<h3>Obtain Resources</h3><p>Roll an appropriate action. Critical: uncheck all resource boxes; 6: 3; 4-5: 2; 1-3: 1.</p>
<h3>Perform Ritual</h3><p>Roll Dream. Magnitude: critical Vision +1; 6 Vision; 4-5 Vision -1; 1-3 Vision -2 (fails with no Vision Focus). Each extra participant adds +1 magnitude, up to Vision plus the leader's Resolve.</p>
<h3>Pursue Diversion</h3><p>Roll the Cell's Community (zero: 2d take lowest). Clear stress equal to the highest die; a critical clears all stress. Clearing more stress than you had marked makes you <b>obsessed</b>: Bad Choices (6-segment entanglement clock), Broken Word (an ally won't speak to you), Burned Bridges (lose 1 favor), or Lost (your character vanishes for a few weeks). If you don't indulge, take stress equal to your trauma.</p>
<h3>Recover</h3><p>Mark recovery segments on your lowest harm row equal to the Cell's Sanctuary rating (minimum 1), +1 with an infirmary, plus a healer's quality if one is available. Recovery clocks have 2 segments for lesser harm, 3 for moderate, and 4 for severe. When a row's recovery clock fills, clear it and remove all harm from that row. New harm clears all recovery progress.</p>
<h3>Resolve Entanglement</h3><p>Roll an appropriate action. Clear segments: critical 4; 6: 3; 4-5: 2; 1-3: 1.</p>
<h3>Side Quest</h3><p>A 4-segment clock filled by a fortune roll of the Cell's tier (1-3: 1; 4-5: 2; 6: 3; critical: all). Gain 1 favor with the faction when filled.</p>
<h3>Train</h3><p>Mark 1 XP on an attribute or playbook track (2 with the matching Training upgrade). Once per track per downtime.</p>`,
    },
    {
      name: "Entanglements",
      content: `
<p>After a quest, the Weaver may create an entanglement clock (usually 6 segments; 4 for urgent, 8+ for slow-burning). Build a pool starting at 1d, +1d for each: a current entanglement clock in play; lost status with an Outlook or trouble in Hom; high-profile crimes; angered spirits or Z'bri; a troublesome item acquired; lost status with a non-Outlook faction; the Cell is at war.</p>
<table><thead><tr><th>Roll</th><th>Segments filled</th></tr></thead><tbody>
<tr><td>Critical</td><td>0</td></tr><tr><td>6</td><td>1</td></tr><tr><td>4-5</td><td>2</td></tr><tr><td>1-3</td><td>4</td></tr>
</tbody></table>
<p><b>Sample entanglement clocks:</b> Betrayal, Cooperation (6), Dangerous Journey (6), Internal Trouble (6), Lock Down, Race Against the Clock, Rivals, Tribal Justice, Troubled History, Unquiet Spirit, The Watch, Z'bri Attention (8).</p>
<p>Leaving it to fate: a fortune roll where a critical clears a segment from an existing clock, a 6 means no entanglement, a 4-5 an 8-segment clock, and a 1-3 a 6-segment clock.</p>`,
    },
    {
      name: "Synthesis, Eminence & Rituals",
      content: `
<h3>Eminence</h3>
<p>Each PC has two Eminences (one Tribal, one Outlook) and a number of Eminence uses equal to the Cell's Vision Focus (minimum 1), restored at the end of each downtime. Mark a use to gain a bonus die on a roll within the Eminence's domain, or to pay for a Synthesis roll instead of stress.</p>
<h3>Using Synthesis</h3>
<ol><li>State the desired effect and the Eminence used.</li><li>Determine the magnitude (must not exceed Resolve + the Cell's Vision).</li><li>The Weaver adjusts the effect level (Eminence fit, fine ritual implements or drugs, anchors and eddies, a Fatima's presence, chaotic surroundings, Z'bri corruption, saving a life, being physically within the River of Dream).</li><li>Roll your Synthesis rating (a fortune roll: no position or effect). Bonus dice: push, Devil's Bargain, or an Eminence use.</li><li>Pay stress or mark an Eminence use; on Equilibrium loss, take harm.</li><li>Describe the effect.</li></ol>
<table><thead><tr><th>Roll</th><th>Outcome</th></tr></thead><tbody>
<tr><td><b>Critical</b></td><td>Great, extreme effect. Pay 1 stress or mark an Eminence use.</td></tr>
<tr><td><b>6</b></td><td>Good effect. Pay 2 stress or mark an Eminence use.</td></tr>
<tr><td><b>4-5</b></td><td>Mixed effect. Pay stress equal to half the magnitude (round down, minimum 2) or mark an Eminence use.</td></tr>
<tr><td><b>1-3</b></td><td>Poor effect. Suffer Equilibrium loss. Pay stress equal to half the magnitude (minimum 2) or mark an Eminence use.</td></tr>
</tbody></table>
<h3>Magnitude</h3>
<table><thead><tr><th>Mag.</th><th>Area / Scale</th><th>Duration</th><th>Range</th><th>Quality</th></tr></thead><tbody>
<tr><td>0</td><td>Self</td><td>Instant</td><td>Self</td><td>Feeble</td></tr>
<tr><td>1</td><td>Closet / 1-2 people</td><td>A few moments</td><td>Within reach</td><td>Poor</td></tr>
<tr><td>2</td><td>Small room / small group (3-6)</td><td>A few minutes</td><td>A dozen paces</td><td>Adequate</td></tr>
<tr><td>3</td><td>Large room / medium group (12)</td><td>An hour</td><td>A stone's throw</td><td>Good</td></tr>
<tr><td>4</td><td>Several rooms / large group (20)</td><td>A few hours</td><td>500m</td><td>Excellent</td></tr>
<tr><td>5</td><td>Small building / huge group (40)</td><td>A day</td><td>1km</td><td>Superior</td></tr>
<tr><td>6</td><td>Large building / massive group (80)</td><td>Several days</td><td>2km</td><td>Impeccable</td></tr>
<tr><td>7</td><td>Colossal group (120)</td><td>A week</td><td>3-4km</td><td>Legendary</td></tr>
</tbody></table>
<h3>Equilibrium loss (on a 1-3)</h3>
<table><tbody><tr><td>Magnitude 0</td><td>Minor distortion</td></tr><tr><td>1-3</td><td>Lesser harm: Distortion</td></tr><tr><td>4-5</td><td>Moderate harm: Great Distortion</td></tr><tr><td>6</td><td>Severe harm: Disconnection</td></tr><tr><td>7+</td><td>Fatal harm: Separation</td></tr></tbody></table>
<p>Equilibrium loss can be resisted like any consequence, reducing it by one level.</p>
<h3>Aspects</h3>
<p>Aspects are rote applications of Synthesis with a base stress cost and a fixed effect (roughly half the magnitude +2). Critical: take 1 less stress; 6: take the stress cost; 4-5: mixed, +1 stress; 1-3: the Aspect fails, +2 stress. Learning one needs a teacher and an 8-segment project. A character can know Aspects equal to their Synthesis rating.</p>
<h3>Rituals</h3>
<p>Ritual types: Divination, Dream, Enchantment, Nature, Old Arts, Protection, Ritual Synthesis, Summoning, Sundering. Roll the lead ritualist's Dream: critical magnitude Vision +1; 6 Vision; 4-5 Vision -1; 1-3 Vision -2 (the ritual fails if the Cell has no Vision Focus). Each additional participant adds +1 magnitude, up to the leader's Resolve plus the Cell's Vision. The practitioner takes stress equal to the final magnitude, divided among participants; the leader takes 1 extra stress per participant that rolls 1-3.</p>`,
    },
    {
      name: "Character Creation",
      content: `
<ol>
<li>Choose a <b>Playbook</b> (Fallen Agnite, Dahlian, Evan, Joanite, Magdalite, Sheban, or Yagan).</li>
<li>Choose an <b>Outlook</b> (Doomsayer, Herite, Jacker, Lightbringer) and two Outlook traits. Note your Outlook XP trigger.</li>
<li>Choose your two <b>Eminences</b>: one Tribal Eminence from your playbook and one from your Outlook.</li>
<li>Choose the <b>Crime</b> that caused your Banishment (Disgrace, Dissenter, Heretic, Miscreant, Traitor) and write a short detail.</li>
<li>Choose your <b>Diversion</b> (Belief, Discovery, Intemperance, Interaction, Obligation, Pleasure, Reflection, Solitude, Thrills, Weird).</li>
<li>Choose your <b>Tribal background</b>.</li>
<li>Fill in the three suggested action dots (or reassign them), then add four more: seven total, no action above 3.</li>
<li>Choose a <b>special ability</b> (the first listed is a good default).</li>
<li>Choose one close <b>ally</b> and one <b>rival</b>.</li>
<li>Name your character and decide on their appearance.</li>
<li>Review items, XP triggers, and other details.</li>
</ol>
<h3>In Foundry</h3>
<p>Create a <b>Fallen</b> actor: it receives the basic gear automatically. Drag a <b>Playbook</b> onto the sheet to add its abilities, items, suggested action dots and allies/rivals; drag an <b>Outlook</b> to add its traits. Tick two traits and one special ability. Create a <b>Cell</b> actor (it receives all Cell upgrades) and drop each Fallen onto it to link them; the Cell's Vision then sets Eminence uses and Synthesis magnitude. Use the Cell's Factions tab to import the four Outlook factions.</p>`,
    },
  ],
};
