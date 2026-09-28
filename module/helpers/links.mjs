const RULES = [
  { types: ["faction", "npc"], keys: ["members", "factions"] },
  { types: ["fallen", "npc"], keys: ["contacts", "pcs"] },
  { types: ["cell", "npc"], keys: ["contacts", "cells"] },
];

const SYNC = { titdLinkSync: true };

function sidesOf(type) {
  const sides = [];
  for (const { types, keys } of RULES) {
    types.forEach((t, i) => {
      if (t === type)
        sides.push({
          key: keys[i],
          otherType: types[1 - i],
          otherKey: keys[1 - i],
        });
    });
  }
  return sides;
}

const linkOf = (actor) => ({
  id: actor.id,
  uuid: actor.uuid,
  name: actor.name,
});
const linksTo = (link, actor) =>
  link.id === actor.id || link.uuid === actor.uuid;
const isSyncingClient = () => game.users.activeGM?.isSelf ?? false;

async function setLinks(actor, key, links) {
  if (!game.actors.has(actor.id)) return;
  try {
    await actor.update({ [`system.${key}`]: links }, SYNC);
  } catch (err) {
    console.warn(
      `Tribes in the Dark | Could not update the links on ${actor.name}`,
      err,
    );
  }
}

async function syncSide(
  actor,
  { key, otherType, otherKey },
  { additive = false } = {},
) {
  const links = actor.system[key] ?? [];
  for (const other of game.actors) {
    if (other.type !== otherType || other.id === actor.id) continue;
    const should = links.some((l) => linksTo(l, other));
    const current = other.system[otherKey] ?? [];
    const has = current.some((l) => linksTo(l, actor));
    if (should && !has)
      await setLinks(other, otherKey, [...current, linkOf(actor)]);
    else if (!should && has && !additive) {
      await setLinks(
        other,
        otherKey,
        current.filter((l) => !linksTo(l, actor)),
      );
    }
  }
}

async function relinkToWorld(actor) {
  for (const { key, otherType } of sidesOf(actor.type)) {
    let changed = false;
    const next = [];
    for (const link of actor.system[key] ?? []) {
      let updated = link;
      if (link.uuid?.startsWith("Compendium.")) {
        const world = game.actors.find(
          (a) => a.type === otherType && a.name === link.name,
        );
        if (world) {
          updated = { ...link, ...linkOf(world) };
          changed = true;
        }
      }
      if (!next.some((l) => l.id === updated.id)) next.push(updated);
      else changed = true;
    }
    if (changed) await setLinks(actor, key, next);
  }
}

async function reconcileAll() {
  const actors = game.actors.filter((a) => sidesOf(a.type).length);
  for (const actor of actors) await relinkToWorld(actor);
  for (const actor of actors) {
    for (const side of sidesOf(actor.type))
      await syncSide(actor, side, { additive: true });
  }
}

export function registerLinkHooks() {
  Hooks.once("ready", () => {
    if (isSyncingClient()) reconcileAll();
  });

  Hooks.on("updateActor", async (actor, changes, options) => {
    if (options.titdLinkSync || !isSyncingClient()) return;
    for (const side of sidesOf(actor.type)) {
      if (foundry.utils.hasProperty(changes, `system.${side.key}`))
        await syncSide(actor, side);
    }
  });

  Hooks.on("createActor", async (actor) => {
    if (!isSyncingClient() || !sidesOf(actor.type).length) return;
    await relinkToWorld(actor);
    for (const { otherType } of sidesOf(actor.type)) {
      for (const other of game.actors.filter((a) => a.type === otherType))
        await relinkToWorld(other);
    }
    for (const side of sidesOf(actor.type))
      await syncSide(actor, side, { additive: true });
  });

  Hooks.on("deleteActor", async (actor) => {
    if (!isSyncingClient()) return;
    for (const { otherType, otherKey } of sidesOf(actor.type)) {
      for (const other of game.actors.filter((a) => a.type === otherType)) {
        const current = other.system[otherKey] ?? [];
        if (current.some((l) => linksTo(l, actor))) {
          await setLinks(
            other,
            otherKey,
            current.filter((l) => !linksTo(l, actor)),
          );
        }
      }
    }
  });
}
