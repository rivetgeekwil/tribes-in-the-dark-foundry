export const CONTENT_SETTINGS = {
  childrenOfLilith: {
    name: "TITD.Settings.ChildrenOfLilith.Name",
    hint: "TITD.Settings.ChildrenOfLilith.Hint",
  },
};

export function registerContentSettings() {
  for (const [key, { name, hint }] of Object.entries(CONTENT_SETTINGS)) {
    game.settings.register("titd", key, {
      name,
      hint,
      scope: "world",
      config: true,
      type: Boolean,
      default: false,
      onChange: () => {
        for (const app of Object.values(ui.windows)) app.render(false);
        for (const app of foundry.applications.instances.values()) app.render(false);
      },
    });
  }
}

export function contentEnabled(requires) {
  if (!requires) return true;
  try {
    return Boolean(game.settings.get("titd", requires));
  } catch {
    return false;
  }
}
