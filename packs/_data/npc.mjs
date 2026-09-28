export const tribal = (tribe) => ({ category: "tribal", tribe });
export const fallen = (outlook = "") => ({ category: "fallen", outlook });
export const other = (faction, affiliation = "") => ({ category: "other", faction, affiliation });

export const npc = (name, origin, { summary = "", highlights = "", description = "", img } = {}) => ({
  name,
  ...origin,
  summary,
  highlights,
  description,
  img,
});
