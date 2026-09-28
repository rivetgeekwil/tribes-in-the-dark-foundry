export const registerHandlebarsHelpers = function () {
  Handlebars.registerHelper("numLoop", function (num, options) {
    let result = "";
    for (let i = 0, j = Number(num) || 0; i < j; i++) {
      result += options.fn(i);
    }
    return result;
  });

  Handlebars.registerHelper("iff", function (a, operator, b, opts) {
    let bool = false;
    switch (operator) {
      case "==":
        bool = a == b;
        break;
      case "===":
        bool = a === b;
        break;
      case ">":
        bool = a > b;
        break;
      case "<":
        bool = a < b;
        break;
      case ">=":
        bool = parseInt(a) >= parseInt(b);
        break;
      case "<=":
        bool = a <= b;
        break;
      case "!=":
        bool = a != b;
        break;
      case "contains":
        bool = Boolean(a && b && a.includes(b));
        break;
      default:
        throw new Error("Unknown operator " + operator);
    }
    return bool ? opts.fn(this) : opts.inverse(this);
  });

  Handlebars.registerHelper("getValue", function (parent, path) {
    const keys = String(path).split(".");
    let value = parent;
    for (const key of keys) {
      if (value === undefined || value === null) return undefined;
      value = value[key];
    }
    return value;
  });

  Handlebars.registerHelper("getLocalize", function (path, key) {
    if (key === undefined || key === null) return "";
    const str = String(key);
    const name = path + str.charAt(0).toUpperCase() + str.slice(1);
    return game.i18n.localize(name);
  });

  Handlebars.registerHelper("localizeOr", function (value) {
    if (!value) return "";
    const localized = game.i18n.localize(value);
    return localized;
  });

  Handlebars.registerHelper("gearClass", function (data) {
    const conditions = [
      { condition: data.equipped, className: "active" },
      { condition: data.broken, className: "broken" },
      { condition: !data.loadout, className: "light" },
      { condition: data.fine, className: "fine" },
    ];
    return conditions
      .filter((c) => c.condition)
      .map((c) => ` ${c.className}`)
      .join("");
  });

  Handlebars.registerHelper("getCadreHarm", function (key) {
    return game.i18n.localize(CONFIG.TITD.cadre.harm[key] ?? "");
  });

  Handlebars.registerHelper("statusLabel", function (value) {
    return game.i18n.localize(CONFIG.TITD.statusLevels[value] ?? "");
  });

  Handlebars.registerHelper("roman", function (value) {
    const n = Number(value) || 0;
    const numerals = ["0", "I", "II", "III", "IV", "V", "VI", "VII"];
    return numerals[n] ?? String(n);
  });

  Handlebars.registerHelper("plus", function (a, b) {
    return (Number(a) || 0) + (Number(b) || 0);
  });

  Handlebars.registerHelper("join", function (arr, sep) {
    if (!Array.isArray(arr)) return "";
    return arr.join(typeof sep === "string" ? sep : ", ");
  });

  Handlebars.registerHelper("statusSelectOptions", function (selected) {
    const current = Number(selected) || 0;
    let html = "";
    for (let value = 3; value >= -3; value--) {
      const label = game.i18n.localize(CONFIG.TITD.statusLevels[value]);
      html += `<option value="${value}" ${value === current ? "selected" : ""}>${label}</option>`;
    }
    return new Handlebars.SafeString(html);
  });

  Handlebars.registerHelper("eminenceOptions", function (options, selected) {
    let html = `<option value="">—</option>`;
    for (const [key, labelKey] of Object.entries(options ?? {})) {
      const label = game.i18n.localize(labelKey);
      html += `<option value="${key}" ${key === selected ? "selected" : ""}>${label}</option>`;
    }
    return new Handlebars.SafeString(html);
  });
};
