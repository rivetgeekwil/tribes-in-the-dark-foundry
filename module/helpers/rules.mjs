const rule = (key, { variant, implemented = false } = {}) => ({
  name: `TITD.Settings.Rules.${key}.Name`,
  hint: `TITD.Settings.Rules.${key}.Hint`,
  variant,
  implemented,
});

export const RULES = {
  challenge: rule("Challenge", { variant: "challenge", implemented: true }),
  fixedCostPushes: rule("FixedCostPushes", { implemented: true }),
  harm: rule("Harm", { variant: "harm", implemented: true }),
  trauma: rule("Trauma", { implemented: true }),
  loadLightHeavy: rule("LoadLightHeavy", { variant: "load", implemented: true }),
  loadResources: rule("LoadResources", { variant: "load", implemented: true }),
  advancementClocks: rule("AdvancementClocks", { implemented: true }),
  downtime: rule("Downtime", { variant: "downtime", implemented: true }),
};

export const VARIANT_KEYS = ["challenge", "harm", "downtime", "load"];

export function registerRuleSettings() {
  for (const [key, rule] of Object.entries(RULES)) {
    if (!rule.implemented) continue;
    game.settings.register("titd", `rule.${key}`, {
      name: rule.name,
      hint: rule.hint,
      scope: "world",
      config: true,
      type: Boolean,
      default: false,
      onChange: () => {
        for (const actor of game.actors) actor.reset();
        for (const app of Object.values(ui.windows)) app.render(false);
        for (const app of foundry.applications.instances.values()) app.render(false);
      },
    });
  }
}

export function ruleEnabled(key) {
  if (!RULES[key]?.implemented) return false;
  try {
    return Boolean(game.settings.get("titd", `rule.${key}`));
  } catch {
    return false;
  }
}

export function activeRules() {
  const rules = {};
  for (const key of Object.keys(RULES)) rules[key] = ruleEnabled(key);
  rules.loadAlt = rules.loadLightHeavy || rules.loadResources;
  rules.any = Object.keys(RULES).some((k) => rules[k]);
  return rules;
}

export function variantDescription(system, rules = activeRules()) {
  const variants = system.variants ?? {};
  const active = new Set();
  for (const [key, rule] of Object.entries(RULES)) {
    if (rule.variant && rules[key] && variants[rule.variant]) active.add(rule.variant);
  }
  const texts = VARIANT_KEYS.filter((k) => active.has(k)).map((k) => variants[k]);
  return texts.length ? texts.join("") : system.description;
}
