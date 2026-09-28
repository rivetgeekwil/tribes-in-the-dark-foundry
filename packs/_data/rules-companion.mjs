export const companionRules = {
  name: "Companion Rules Reference",
  pages: [
    {
      name: "Using the Alternate Rules",
      content: `
<p>The Companion's alternate rules can be used together or picked individually. In Foundry each is a world setting (Game Settings, System Settings, "Alternate rules: ..."), off by default:</p>
<ul>
<li><b>Challenge Rolls</b>: challenge rolls replace the action roll, with Edge, pushes, Tempting Fate, teamwork and group actions. <b>Fixed-Cost Pushes</b> is an optional addition.</li>
<li><b>Harm</b>: harm slots, Power Through, a single healing clock and scars.</li>
<li><b>Trauma</b>: invoking trauma for XP.</li>
<li><b>Light/Heavy Load</b> and <b>Resource-Driven Load</b>: two load levels, and load limited by the Cell's resources.</li>
<li><b>Advancement Clocks</b>: shared XP clocks spent on advances.</li>
<li><b>Downtime</b>: two activities, resource-priced diversions, debt, Work and Train.</li>
</ul>
<p>While a rule set is on, the sheets and the roller follow it, and special abilities, traits, boons and Cell upgrades show their Companion wording (see Playbook & Cell Changes).</p>`,
    },
    {
      name: "Challenge Rolls",
      content: `
<p><b>Challenge rolls replace the action roll.</b> Outcasts are assumed to succeed at what they attempt; the player rolls to overcome the hazard, threat, difficulty or obstacle they face in doing it. A player who doesn't want to face a challenge changes their approach or what they are trying to accomplish.</p>
<ol>
<li>The Weaver sets the challenge(s) and suggests the action or attribute that would best overcome it.</li>
<li>The Weaver decides the potential consequences of each challenge.</li>
<li>The player chooses the action and rolls 1d per dot, +1d for each additional challenge, plus any bonus dice.</li>
<li>The player gains an <b>Edge</b> for each 6 rolled past the first.</li>
<li>The player decides whether to spend Edge or push.</li>
<li>The player assigns one die result to each challenge.</li>
<li>The player chooses which consequences to resist.</li>
</ol>
<table><tbody>
<tr><td><b>6</b></td><td><b>Success.</b> You avoid the consequence.</td></tr>
<tr><td><b>4-5</b></td><td><b>Trouble.</b> You suffer a reduced consequence, or push yourself to avoid it.</td></tr>
<tr><td><b>1-3</b></td><td><b>Danger.</b> You suffer the consequence, or push yourself to reduce it.</td></tr>
</tbody></table>
<p>The default position and effect are equivalent to risky / standard. A <b>reduced consequence</b> lowers its numerical value (harm, stress, clock ticks) or lessens its narrative effect.</p>
<p>With no rating in the action or attribute used, roll 2d and take the lower for the first challenge, then 1d for each additional challenge.</p>
<h3>Edge</h3>
<p>Gain an Edge for each additional 6 beyond the first. Spend it immediately to increase the effect of your action, save it for a bonus die on a future roll, or give it to another player. Mark an Eminence use at any time to gain an Edge. Accumulated Edge is lost when downtime begins.</p>
<h3>Multiple challenges</h3>
<p>Additional challenges, from the environment, the PC's positioning or an NPC's actions, abilities or powers, add dice to the pool one for one. Each challenge must have a die result assigned, so the player decides which obstacles to avoid, reduce, or take the consequences of. Players can suggest additional challenges to gain bonus dice.</p>
<h3>Position</h3>
<p><b>Controlled:</b> with no danger or hazard, the character simply accomplishes what is reasonable without a roll. To achieve more, describe the challenge to achieving it or Tempt Fate.</p>
<p><b>Desperate:</b> in grave danger, any result other than a 6 brings the full consequence of the challenge (you can always push to reduce it). Any time a character faces a desperate challenge, the player marks XP.</p>
<p>Each challenge can have its own position, set by the character's fictional positioning; flashbacks, assistance and a change of approach can improve it.</p>
<h3>Failure as a challenge</h3>
<p>For something exceptionally dangerous or difficult the Weaver can make failure itself a challenge: anything but a 6 on it achieves less than wanted (4-5) or fails altogether (1-3).</p>
<h3>Attributes and other ratings</h3>
<p>Attributes, Cell tier, Focuses, Synthesis or other traits can be the pool for a challenge roll when appropriate. Attributes are used against challenges arising from the outcast's own drawbacks or abilities:</p>
<ul>
<li><b>Insight:</b> doubt, uncertainty, confusion, or perception.</li>
<li><b>Prowess:</b> strength, fortitude, agility, speed, or exhaustion.</li>
<li><b>Resolve:</b> willpower, temptation, Z'bri Atmosphere, or self-determination.</li>
</ul>
<h3>Effects & consequences</h3>
<p>Both have four levels: <b>limited, standard, great, extreme</b> (for example 1 to 4 harm, or 1 to 4 clock ticks). Outcasts have standard effect on anything reasonably within their capabilities or when evenly matched. Potency, quality and scale raise or lower it, and an outcast can raise their effect by accepting more severe consequences.</p>`,
    },
    {
      name: "Pushes, Eminence & Tempting Fate",
      content: `
<h3>Bonus dice</h3>
<ul>
<li><b>Additional challenges:</b> +1d for each challenge past the first.</li>
<li><b>Teamwork:</b> an assisting character can grant +1d, at the cost the Weaver sets (see Teamwork, Group Actions & Gather Information).</li>
<li><b>Tempt Fate:</b> accept an additional challenge for +1d.</li>
<li><b>Edge:</b> spend a saved Edge for +1d.</li>
</ul>
<h3>Pushes</h3>
<p>Push after the roll to gain one benefit: <b>resist a consequence</b> to reduce or avoid it; <b>increase the effect</b> of the action; or <b>use a special ability</b> activated by a push (this can be done before the roll if the ability calls for it, but you cannot push again on that challenge). Increasing effect or activating an ability costs a flat 2 stress unless the ability says otherwise. Push once per challenge, one benefit per push.</p>
<p><b>Resisting a consequence</b> is an attribute roll, with stress taken as for a standard resistance roll; the Weaver decides whether the consequence is reduced or avoided.</p>
<table><thead><tr><th>Roll</th><th>Stress taken</th></tr></thead><tbody>
<tr><td>Critical</td><td>0</td></tr><tr><td>6</td><td>1</td></tr><tr><td>4-5</td><td>2</td></tr><tr><td>1-3</td><td>3</td></tr>
</tbody></table>
<h3>Optional rule: Fixed-Cost Pushes</h3>
<p>All pushes, including resisting a consequence, cost a flat 2 stress. Over the long term this may make resisting consequences cost more stress, and characters facing many consequences may stress out faster.</p>
<h3>Eminence</h3>
<p>Mark an Eminence use to <b>gain an Edge</b> or to <b>push without costing stress</b>, framed in the context of the Eminence. You can push and mark an Eminence use on the same challenge.</p>
<h3>Tempting Fate</h3>
<p>Tempting Fate renames and reframes the Devil's Bargain. The Weaver suggests a cost; if the player agrees, the character simply achieves what they want. If not, they make a challenge roll to face the consequences the Weaver decides, or counter with a different approach or a different cost. During a challenge a player can Tempt Fate for a bonus die by facing an additional challenge, or for increased effect.</p>
<p>The cost can be ticking a clock; one or two stress; Barter or a Resource; breaking or losing gear, or running out of an expendable; level 1 harm; losing favor or status with a faction; or a looming danger. Match the cost to the importance of the request, and keep it explicit, fair and tied to the fiction.</p>
<h3>Z'bri Atmosphere</h3>
<p>Being in the presence of a Z'bri is a constant additional challenge. Push with Resolve to reduce or eliminate its consequence. Ordinary Z'bri (Iv'chet) have standard effect; Z'bri Lords have great or extreme effect. Several Z'bri can raise the effect, add challenges (particularly from more than one House) or introduce the threat of failure. Once reduced to no effect, that Z'bri's Atmosphere is no longer a challenge for the rest of the session.</p>`,
    },
    {
      name: "Teamwork, Group Actions & Gather Information",
      content: `
<h3>Teamwork</h3>
<p>Teamwork is a variation of Tempting Fate. Other PCs or NPCs (allies, cadres, even companion animals) can assist a character if they are in a position to do so. The Weaver determines the benefit and the cost.</p>
<p><b>Benefits:</b> improve the PC's effect or position; +1d to a roll; cover the PC so they don't face a threat; protect a teammate to reduce the severity of a consequence; more details when gathering information; 1 or more ticks on a clock.</p>
<p><b>Requirements:</b> they simply lend assistance; take 1 stress; face a threat; push themselves; suffer harm; a troublesome clock advances; or give the PC they assist an Edge.</p>
<h3>Group actions</h3>
<p>Several characters can address challenges together: each rolls individually and allocates results against the challenges, gaining the advantage of scale or better position and effect. A chosen leader can push themselves to assist any other character on the team, describing how their leadership helped.</p>
<p><b>NPCs</b> (cadres, experts, companion animals) in a group action roll their quality, the leader's Influence, the Cell's or their faction's tier, or another factor the Weaver deems appropriate.</p>
<h3>Gather Information</h3>
<p>Anything obvious to your character, given their fictional position, playbook, background or a special ability, the Weaver simply tells you. For more, the Weaver tells you the steps needed:</p>
<ul>
<li><b>Tempt Fate</b> when the outcast can simply find out for a cost (a Resource, Barter, stress or a clock tick), or face a challenge if there is a risk.</li>
<li>Follow a <b>lead</b> pointing in the right direction, when the character isn't yet in a position to get the information.</li>
<li>Start a <b>long-term project</b> when time is the only barrier.</li>
</ul>
<p>A roll to gather information is a challenge roll, read on the standard Gather Information results.</p>`,
    },
    {
      name: "Synthesis",
      content: `
<p>Synthesis acts much like an action or attribute when addressing challenges. A Dreamer can manifest Synthesis of a magnitude up to their Resolve plus the Cell's Vision.</p>
<p><b>Equilibrium loss</b> is always a challenge, determined by the Equilibrium loss chart, in addition to the challenge the character faces. A 4-5 assigned to it reduces the loss by one level.</p>
<p>The Weaver may impose an additional challenge on using Synthesis at all or <b>maintaining control</b> of an effect, as in a chaotic or noisy environment. If the character attempts a magnitude greater than Resolve + Vision, this challenge is automatic. Its consequence is stress equal to the magnitude. Assigning a 4-5 to it or pushing halves the stress, and an Eminence use can also reduce it.</p>`,
    },
    {
      name: "Harm",
      content: `
<p>Harm has <b>no mechanical penalty</b> such as reduced effect or -1d. Instead it gives the Weaver narrative permission to invoke it against the character: introduce a complication, reduce a rating for a roll, or reduce position or effect. Whenever your harm is invoked, mark XP.</p>
<table><thead><tr><th>Level</th><th>Harm</th></tr></thead><tbody>
<tr><td><b>1 (Superficial)</b></td><td>An adverse effect that doesn't require recovery and goes away over time: Baffled, Bruised, Dazed, Drained, Rattled, Shaken, Stunned, Winded.</td></tr>
<tr><td><b>2 (Lasting)</b></td><td>Serious impairments such as lasting injuries or ailments: Broken Jaw, Burned Hand, Concussion, Cracked Rib, Dislocated Shoulder, Sprained Ankle.</td></tr>
<tr><td><b>3 (Severe)</b></td><td>Major wounds that can incapacitate and may become fatal if not treated: Broken Ribs, Chest Wound, Internal Bleeding, Punctured Lung, Skull Fracture.</td></tr>
<tr><td><b>4 (Fatal)</b></td><td>A mortal wound or instant death: Broken Neck, Crushed, Drowned, Stabbed Through the Heart.</td></tr>
</tbody></table>
<p><b>Harm slots:</b> any number of level 1, two level 2, one level 3. If all of a level's slots are full, further harm of that level increases to the next level (for level 1, only if it is the same type of harm). Suggest an alternative if the Weaver's harm seems too severe.</p>
<h3>Power Through</h3>
<p>Spend 1 stress for each level of an instance of harm to cross it off: it can't be invoked against you for the rest of the session. The harm doesn't go away unless it is superficial (level 1), which is removed. After powering through lasting harm or worse, you must take a recovery activity in the next downtime.</p>
<h3>Recovery</h3>
<p>Each character has a single <b>4-segment healing clock</b>, ticked by recovery activities in downtime. When it fills, clear it and reduce every instance of harm by one level (3 becomes 2, 2 becomes 1); extra ticks roll over. Level 1 harm is removed when fictionally appropriate, once it has been invoked, or by powering through it, and all level 1 harm is removed when downtime begins. Any +1d to healing rolls counts instead as 1 tick on the healing clock.</p>
<h3>Fatal harm & scars</h3>
<p>A character survives fatal harm if another acts quickly to stabilize them. The fatal harm remains, and in the next downtime they must take a recovery activity. Recovering from fatal harm leaves a <b>scar</b>, a permanent injury or chronic condition, which you or the Weaver can invoke like harm for XP, crossing it off for the rest of the session. Examples: Aching Scars, Bad Back, Blind in One Eye, Chronic Migraines, Missing Fingers, Nerve Damage, Raspy Voice, Tremors, Uneven Gait, Weak Lungs.</p>`,
    },
    {
      name: "Trauma",
      content: `
<p>If your character fills their stress track, clear the track and gain trauma: mark a trauma box and choose a trauma condition, which can create complications for your character.</p>
<p>You can <b>invoke a trauma condition</b>, much like harm or scars, once per session, and mark XP. When you first gain a trauma condition you can invoke it immediately by describing how your character reacts to the situation that caused it. Only you can invoke your trauma; the Weaver or other players can suggest it. Invoking trauma replaces the end-of-session trauma XP trigger.</p>
<h3>Retirement and removing trauma</h3>
<p>When you mark your character's fourth trauma box, your character retires: a quieter life on Hom, leaving never to be heard from again, or even death. Work with the Weaver for a fitting send-off.</p>
<p>Trauma can be removed, but it is a long and arduous process: at least a long-term project, if not a quest, or a stay at the Goddess of Mercy Mission (see Downtime). Once the process is complete, remove a trauma condition and clear a trauma box.</p>`,
    },
    {
      name: "Load",
      content: `
<h3>Light/Heavy Load</h3>
<p>Light/Heavy Load replaces the standard load levels with two.</p>
<table><tbody>
<tr><td><b>Light (4)</b></td><td>Freely mark up to 4 load boxes during the quest. No heavy items (2 or more load), though you can still pick them up during the quest.</td></tr>
<tr><td><b>Heavy (6)</b></td><td>Mark up to 6 load boxes without affecting maneuverability or speed. Declare and mark any heavy items before the quest; you can't mark other heavy items during it, but you can pick them up. Carrying heavy items makes you slower and less agile, and you can't swim without dropping them.</td></tr>
</tbody></table>
<h3>Resource-Driven Load</h3>
<p>Ties item use to the Cell's resources, with the standard load rules or Light/Heavy Load. Each PC can mark only as many load boxes as the Cell has available resources at the beginning of the quest (for example, 5 resources: at most 5 load boxes). Gaining or losing resources during preparation, engagement or the quest doesn't change it. Characters can still pick up items during the quest.</p>
<h3>Acquired items</h3>
<p>Items picked up during the quest (found, scavenged, given or taken) are tracked apart from the load you carry: mark carried items with an X and acquired items with a slash.</p>
<h3>Encumbered</h3>
<p>If all items' load totals more than 6, the character is encumbered: they can't climb, run or swim until they drop items to 6 or lower. Nobody carries more than 9 load without a trait or ability that grants more.</p>
<h3>Scavenging</h3>
<p>Once or twice per quest, outcasts can scavenge to find items or replenish resources; it takes time away from the quest and may trigger additional challenges or Tempting Fate. One fortune roll for the whole Cell: 1d per PC scavenging, adjusted by the Weaver.</p>
<table><tbody>
<tr><td><b>Critical</b></td><td>A total of 2 resource boxes cleared, two item uses restored, or two useful items found (options can be combined).</td></tr>
<tr><td><b>6</b></td><td>1 resource box cleared, one use of an item restored, or a useful item found.</td></tr>
<tr><td><b>4-5</b></td><td>1 resource box cleared, one use of an item restored, or a useful item found. All involved take 1 stress.</td></tr>
<tr><td><b>1-3</b></td><td>Nothing found; all involved take 2 stress.</td></tr>
</tbody></table>`,
    },
    {
      name: "Preparation & Journey",
      content: `
<p>With challenge rolls, one player rolls the action that best represents the nature of the preparations or journey, with +1d for each additional PC. Cadres, experts, assets or other factors can add dice, and factors such as a long or particularly difficult journey can remove them. The Cell may also spend Resources (this doesn't change the load available under Resource-Driven Load). Take the highest die result.</p>
<table><tbody>
<tr><td><b>Critical</b></td><td>+1d engagement and uncheck 1 resource. Describe why the preparations went exceptionally well or the journey was easier than expected.</td></tr>
<tr><td><b>6</b></td><td>+1d engagement. Describe how your Cell arrived safely or the preparations helped.</td></tr>
<tr><td><b>4-5</b></td><td>Choose one: -1d to the engagement roll; spend 1 resource; each character takes 1 stress. Describe how you prevailed over any challenges you faced.</td></tr>
<tr><td><b>1-3</b></td><td>Choose one: -1d to the engagement roll and spend 1 resource; each character takes 2 stress; -2d to the engagement roll. Describe how things went wrong with the preparations or during the journey.</td></tr>
</tbody></table>`,
    },
    {
      name: "Advancement Clocks",
      content: `
<p>XP is marked on a series of <b>6-segment clocks</b> instead of separate attribute, playbook and Synthesis clocks. Once a player fills one or more XP clocks, filled clocks are spent (and cleared) to purchase advances. The character still has to take the Train downtime activity to gain the advance, and meet any other requirements, such as finding someone who knows an Aspect to teach it. If all the XP clocks are full when the character gains XP, create a new clock; no XP is lost.</p>
<table><thead><tr><th>Advance</th><th>Filled clocks</th></tr></thead><tbody>
<tr><td>Add an action dot</td><td>1 for a new dot; equal to the next rating to increase one</td></tr>
<tr><td>Special ability from your playbook</td><td>2</td></tr>
<tr><td>Special ability from another playbook</td><td>3</td></tr>
<tr><td>Synthesis dot</td><td>2 to purchase; twice the next level to advance</td></tr>
<tr><td>Synthesis Aspect</td><td>2</td></tr>
</tbody></table>
<p>Attributes can't be improved directly: add a dot in a new action instead.</p>`,
    },
    {
      name: "Downtime",
      content: `
<p>Downtime is any time the PCs are not engaged in a quest, played through like any other part of the game. At the beginning of downtime each character restores their special armor and removes all level 1 harm.</p>
<p>Each character takes <b>two downtime activities</b> in addition to pursuing their diversion. More cost 1 Resource or 2 faction Favor each (the Weaver may cap them). A character who powered through lasting harm or worse, or survived a fatal wound, must use at least one activity to recover. Activities: Acquire Asset, Perform Ritual, Recover, Resolve Entanglement, Train, Work.</p>
<h3>Pursue Diversion</h3>
<p>Automatic, and not an activity: spend 1 Resource (per character) and clear all your stress. With 6 or more stress you become <b>obsessed</b>: roll or choose a complication.</p>
<table><tbody>
<tr><td><b>1</b></td><td><b>Go Too Far.</b> Destroy property, offend the wrong person, or end up on the wrong side of an argument: -1 status with a faction, or an ally, contact or cadre is marked off (unavailable next quest) until you make amends.</td></tr>
<tr><td><b>2</b></td><td><b>Overgenerous.</b> Spend 1 additional Resource; with none, you go into debt.</td></tr>
<tr><td><b>3</b></td><td><b>Burned Bridge.</b> Say or do something you can't take back with someone who mattered; mark them off as an ally until you make amends.</td></tr>
<tr><td><b>4</b></td><td><b>Cause Trouble.</b> Face a new entanglement or add a tick to an entanglement clock.</td></tr>
<tr><td><b>5</b></td><td><b>Cut Off.</b> You can't pursue your diversion where or with whom you normally would; find a new place, new people, or a new diversion.</td></tr>
<tr><td><b>6</b></td><td><b>Wasted.</b> Your diversion costs you a downtime activity.</td></tr>
</tbody></table>
<h3>Debt</h3>
<p>With no Resources available you can go into debt to pursue your diversion. Agree with the Weaver who is owed, how much, and what repays it, and start a 4-segment debt clock (an entanglement clock). The Weaver ticks it each downtime phase the debt is owed, or as a consequence; if it fills unpaid, the creditor acts. Remove ticks by paying half the amount owed (rounded up) or by a favor the creditor agrees to; paying the debt with no ticks on the clock resolves it.</p>
<h3>Acquire Asset</h3>
<p>Acquire an asset for the whole Cell (weapons, services, transport, experts, access to an NPC or location) for 1 Resource, at a quality equal to the most appropriate Focus. Create a 4-segment <b>supply clock</b> and tick it each time the asset is used substantially (very significant uses can tick it more than once). An expert or item of higher quality costs 1 Resource per level above the Focus rating, plus 1 for unusual or special features; rare or controlled items may cost Barter, Favor or a quest.</p>
<h3>Perform Ritual</h3>
<p>Gain the temporary aid of a spirit or a Synthesis effect. For a solo ritualist the spirit's quality or the base magnitude equals their Dream rating. In a group ritual the leader sets the base magnitude and the scale of the other participants (cadres and experts included) increases it. The maximum magnitude is the base plus the leader's Resolve and the Cell's Vision; the leader pays 2 stress for each level above the base.</p>
<h3>Recover</h3>
<p>Recover in the Sanctuary: tick your healing clock the Cell's Sanctuary rating +1 times, +1 with the Infirmary upgrade. Somewhere relatively quiet and safe outside the Sanctuary: 1 tick. A <b>healer</b> removes one instance of harm with a level equal to or below their quality (playbook healers are quality 2; a Sanctuary upgrade healer is Sanctuary +1; better healers through Acquire Asset). Recovery and using a healer are separate activities, each once per downtime phase.</p>
<p><b>The Goddess of Mercy Mission:</b> chosen at the beginning of downtime, in place of the diversion and all other activities. Pay 1 Barter and 1 Resource, or 3 Resources; the character misses the next quest. All stress is cleared and all harm removed. The Mission can treat fatal harm (only the fatal harm is removed and the character still gains a scar) or remove trauma (one visit or a clock, as the Weaver decides).</p>
<h3>Resolve Entanglement</h3>
<p>Say what your character does to mitigate an entanglement and remove one tick from its clock. Several characters, cadres or experts can work on the same clock; at zero it is removed. Some entanglements need a quest or long-term project instead.</p>
<h3>Train</h3>
<p>Advancements need a mentor: another PC with a higher rating (who also takes Train, and can spend XP clocks to advance in the same action), an ally or Cell contact (quality 2) or an expert (Cell tier +1), or a trainer found with Acquire Asset. The teacher's quality must exceed the action or Synthesis rating trained (or they must know the special ability or Aspect); a trainer needs quality 2 to teach an ability or Aspect, or a quality equal to the new action rating. Rating 4 needs the Mastery upgrade. Afterward add the advance and clear the filled XP clocks spent on it.</p>
<h3>Work</h3>
<p><b>Long-term project:</b> an 8-segment clock; each activity spent on it marks ticks equal to the action rating used, +1 with access to a workshop, library or similar (obtainable with Acquire Asset). Complex projects may need several clocks.</p>
<p><b>Side jobs</b> are quick and need no challenge roll: gain the Cell 1 Resource or 1 Favor (2 from a richer source, a higher-tier faction or a more significant NPC). For 2 Favor the Weaver names the faction's task: a 4-segment clock to finish before the next downtime, ticked by the action rating the Weaver says is needed; other PCs (also taking Work) and cadres or experts (by quality, then unavailable next quest) can help. Resources earned through Work can't be spent in the same downtime phase.</p>
<h3>Cadres and experts in downtime</h3>
<p>Cadres and experts can each take part in one activity per downtime phase, but if they do they are unavailable until the next downtime phase, including during a quest. Broken cadres or experts must use their downtime activity to recover.</p>`,
    },
    {
      name: "Playbook & Cell Changes",
      content: `
<p>These changes apply only while the matching rule set is on; in Foundry the affected abilities, traits, boons and Cell upgrades show the changed wording automatically.</p>
<h3>Challenge Rolls</h3>
<p>Any reference to +1d resistance becomes +1d to push. Boons: +1 Lurk on Tribal Lands becomes +1d on challenge rolls when sneaking through Tribal Lands; +1d to resist Z'bri Atmosphere becomes +1d to push to reduce consequences from Z'bri Atmosphere; +1 Influence on Hom becomes +1d on challenge rolls when trying to influence others on Hom. Outlook traits: Debater and Driven become +1d to push with Resolve, Political +1d to push with Insight. Many special abilities change wording; see each ability on the sheet.</p>
<h3>Harm</h3>
<p>Bounces Back, Comfort, Hard to Kill, Nature's Bounty, Robust and Scrounger's Resilience change (permanent healing ticks, cheaper Power Through, a second level 3 slot, stabilizing a mortal wound). <b>Infirmary:</b> when you recover in your Sanctuary, mark one additional tick on your healing clock.</p>
<h3>Load</h3>
<p><b>Load upgrades:</b> carry two free load for that category of item, including a heavy item when your load level is Light, or regardless of Resources for Resource-Driven Load.</p>
<h3>Downtime</h3>
<p>The Cell's resource track is 8 boxes. <b>Training upgrades:</b> you always have access to a veteran instructor (quality 3) in that area of expertise; Mastery gives a quality 4 instructor (and unlocks rating 4 actions). <b>Side Quest</b> becomes <b>Side Jobs:</b> the Cell can add ticks equal to its Community rating to side job clocks, distributed among several clocks. <b>Storage</b> adds 4 resource boxes. Black Marketeer, Ecstatic, Fleshcrafter, Master Bonecrafter and Sybarite change wording.</p>`,
    },
  ],
};
