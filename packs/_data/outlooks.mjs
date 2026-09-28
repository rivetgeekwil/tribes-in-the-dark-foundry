export const outlooks = [
  {
    name: "Doomsayer",
    key: "doomsayer",
    eminences: ["mystery", "shadow"],
    summary: "Advisers, priests, prophets, counselors, and historians of the Fallen",
    exp: "When you obscure your true meaning, mark an XP.",
    description:
      "<p>Doomsayers are the Fallen's advisers, priests, prophets, counselors, and historians. They are preoccupied with prophecy and the future, spending much of their time debating and interpreting the prophecy of Joshua.</p><p><b>Eminences:</b> Mystery or Shadow.</p><p><b>XP Trigger:</b> When you obscure your true meaning, mark an XP.</p><p>Choose Doomsayer if you want to uncover mysteries.</p>",
    traits: [
      { name: "Debater", description: "<p><b>+1d Resolve resist.</b></p>" },
      { name: "Dreamer", description: "<p><b>+1 Dream</b> (3 max).</p>" },
      { name: "Omen-Touched", description: "<p>Gain <b>potency</b> when using Dream to interpret omens.</p>" },
      { name: "Searcher", description: "<p><b>Potency</b> when Studying to uncover hidden knowledge.</p>" },
    ],
  },
  {
    name: "Herite",
    key: "herite",
    eminences: ["freedom", "recognition"],
    summary: "Believers in personal freedom from the Fatimas, the Z'bri, or any authority at all",
    exp: "If you doubt something others accept, mark an XP.",
    description:
      "<p>Herites believe in personal freedom, from the Fatimas, the Z'bri, or any authority at all. After Banishment, they hone the rage and bitterness many Fallen feel into the drive to do something about it. Some Herites are violent radicals dedicated to overthrowing the Fatimas, or thieves and murderers exercising their \"freedom\", but many are teachers, providers, and protectors of those who cannot do so for themselves.</p><p><b>Eminences:</b> Freedom or Recognition.</p><p><b>XP Trigger:</b> If you doubt something others accept, mark an XP.</p><p>Choose Herite if you value freedom above all else.</p>",
    traits: [
      { name: "Anarchic", description: "<p>Gain <b>potency</b> when acting in direct opposition to authority.</p>" },
      { name: "Defiant", description: "<p>Gain <b>+1d</b> when resisting consequences of coercion or intimidation.</p>" },
      { name: "Subversive", description: "<p><b>+1 Lurk</b> (3 max).</p>" },
      { name: "Suspicious", description: "<p><b>+1 Survey</b> (3 max).</p>" },
    ],
  },
  {
    name: "Jacker",
    key: "jacker",
    eminences: ["bravery", "vengeance"],
    summary: "The power and fury of the Fallen, willing to fight back against anyone who has wronged them",
    exp: "When you protect someone or something you believe in, mark an XP.",
    description:
      "<p>Jackers are the power and fury of the Fallen, willing to fight back against anyone who has wronged them. They embrace their emotions, fighting for their ideals, glory, honor, or sometimes just for fighting's sake. They often serve as enforcers and muscle, and are the Fallen's first line of defense against threats.</p><p><b>Eminences:</b> Bravery or Vengeance.</p><p><b>XP Trigger:</b> When you protect someone or something you believe in, mark an XP.</p><p>Choose Jacker if you want those who have wronged you to pay.</p>",
    traits: [
      { name: "Driven", description: "<p><b>+1d Resolve resist.</b></p>" },
      { name: "Survivor", description: "<p>When you push yourself to endure hardship or exhaustion, you spend <b>1 less stress</b>.</p>" },
      { name: "Vengeful", description: "<p>Gain <b>potency</b> when you take harm.</p>" },
      { name: "Warrior", description: "<p><b>+1 Fight</b> (3 max).</p>" },
    ],
  },
  {
    name: "Lightbringer",
    key: "lightbringer",
    eminences: ["conviction", "unity"],
    summary: "Leaders, idealists, community builders, and organizers of the Fallen",
    exp: "When you get others to do what you want, mark an XP.",
    description:
      "<p>Lightbringers are the leaders, idealists, community builders, and organizers of the Fallen. They believe the Fallen must cooperate to fulfill their potential and build a new, better society. Most ardently believe in a future where the Fallen stand on their own as legitimate, independent equals to the Tribes, but there are those among the Lightbringers who are power-hungry and Machiavellian.</p><p><b>Eminences:</b> Conviction or Unity.</p><p><b>XP Trigger:</b> When you get others to do what you want, mark an XP.</p><p>Choose Lightbringer if you want to inspire and lead others.</p>",
    traits: [
      { name: "Beacon", description: "<p>Gain <b>potency</b> when inspiring others to act against despair or uncertainty.</p>" },
      { name: "Connected", description: "<p><b>+1 Influence</b> (3 max).</p>" },
      { name: "Motivator", description: "<p><b>Potency</b> when leading a group action.</p>" },
      { name: "Political", description: "<p><b>+1d Insight resist.</b></p>" },
    ],
  },
  {
    name: "Child of Lilith",
    key: "lilith",
    requires: "childrenOfLilith",
    eminences: ["force", "vengeance"],
    summary: "Philosopher-warriors who follow Lilith the Liberator, sworn to destroy the Z'bri and build the Eighth Tribe into a nation",
    exp: "Mark XP when you channel your rage toward freeing the Fallen or breaking the Z'bri.",
    description:
      "<p>The Children of Lilith are followers of Lilith the Liberator. They form a kind of philosopher-warrior class among the Fallen, drawing on both Lilith's and Joshua's natures, with a burning hatred for the Z'bri and a desire to build the Eighth Tribe into a nation of its own.</p><p>The Children of Lilith do not have a separate playbook; instead, they provide a fifth Outlook choice. Should you choose to include the Children of Lilith in your game, the Outlook becomes available for new characters or for existing characters to change to, once the Children of Lilith faction has been established in the fiction.</p><p><b>Eminences:</b> Force or Vengeance. Force involves all aspects of physical force, including strength, power, and even electrical force. Vengeance is cold and calculating, and always personal, a need for retribution that stokes the inner fire needed to bring it to fruition.</p><p><b>XP Trigger:</b> Mark XP when you channel your rage toward freeing the Fallen or breaking the Z'bri.</p><p>Choose Child of Lilith if you want to carry Joshua's fury against the Z'bri and build a Fallen nation.</p>",
    traits: [
      { name: "Branded", description: "<p>Gain <b>potency</b> when leveraging your mark as a Child of Lilith to command respect, intimidate, or prove your allegiance.</p>" },
      { name: "Builder", description: "<p>Gain <b>potency</b> when you work to unite Fallen or bridge divides between factions.</p>" },
      { name: "Steadfast", description: "<p>When you resist intimidation or fear, gain <b>+1d</b>.</p>" },
      { name: "Wrathful", description: "<p>When you charge into conflict without hesitation, gain <b>+1d</b>.</p>" },
    ],
  },
];

const CHALLENGE_TRAIT_VARIANTS = {
  Debater: "<p><b>+1d to push with Resolve.</b></p>",
  Driven: "<p><b>+1d to push with Resolve.</b></p>",
  Political: "<p><b>+1d to push with Insight.</b></p>",
  Defiant: "<p>Gain <b>+1d to push</b> to reduce consequences of coercion or intimidation.</p>",
};
for (const o of outlooks) {
  for (const t of o.traits ?? []) {
    if (CHALLENGE_TRAIT_VARIANTS[t.name]) {
      t.variants = { ...(t.variants ?? {}), challenge: CHALLENGE_TRAIT_VARIANTS[t.name] };
    }
  }
}

export const traits = outlooks.flatMap((o) =>
  o.traits.map((t) => ({ ...t, outlook: o.key, outlookName: o.name })),
);
