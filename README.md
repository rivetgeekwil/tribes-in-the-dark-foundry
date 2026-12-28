# Tribes in the Dark for Foundry VTT

An unofficial game system for [Foundry Virtual Tabletop](https://foundryvtt.com) implementing **Tribes in the Dark**, the Forged in the Dark edition of Tribe 8 by Dream Pod 9.

- Foundry VTT **v13 – v14**.
- System id: `titd`.

The system is derived from the GNU GPL v3 licensed [Blades in the Dark system by GMonline-ua](https://github.com/GMonlineua/blades-in-the-dark-fvtt) and keeps that license (see `LICENSE.md`).

## Installation

### From the manifest URL (recommended)

1. In Foundry's setup screen, open **Game Systems** and click **Install System**.
2. Paste this into the **Manifest URL** field and click **Install**:

   ```
   https://raw.githubusercontent.com/rivetgeekwil/tribes-in-the-dark-foundry/main/system.json
   ```

Foundry downloads the system into a folder named `titd` for you.

### Manually

The system's folder **must be named `titd`**, matching the system id. Foundry will not load it correctly under any other name, including the default folder names GitHub produces (`tribes-in-the-dark-foundry` from a clone, `tribes-in-the-dark-foundry-main` from **Download ZIP**).

- **With git:** from the `Data/systems/` folder of your Foundry user data, run:

  ```
  git clone https://github.com/rivetgeekwil/tribes-in-the-dark-foundry.git titd
  ```

- **From a ZIP:** extract it into `Data/systems/`, then rename the extracted folder to `titd`. `system.json` should sit directly inside `Data/systems/titd/`.

Restart Foundry afterwards. No build step is needed; the compiled compendium packs and stylesheet are included in the repository.

## What is included

This system includes everything needed to play, including dice rolling, all playbooks from both the main rulebook and the Compendium, gear, special abilities, factions and faction boons, etc.

### Dice roller

The roller (hotbar button, sheet header button, or any clickable action/attribute label) handles the due rolls for the chosen trait, with the option to add or remove dice before a roll. Bonus dice from assistance, pushing, Devil's Bargains and Eminence uses are applied, stress and trauma are tracked, and desperate action rolls mark attribute XP automatically.

## Credits

Tribes in the Dark and Tribe 8 are © Dream Pod 9. Blades in the Dark™ is a trademark of One Seven Design; the Forged in the Dark rules are used under the Creative Commons Attribution 3.0 Unported license. This system is a fan work and is not affiliated with Dream Pod 9 or One Seven Design.

The weapon and armor icons in `ui/gear/` are from [game-icons.net](https://game-icons.net), licensed CC BY 3.0: Spear Hook by Lorc, Shield by Sbed. The ritual icon, `ui/items/ritual.svg`, is Incense by Lorc, the Outlook icon, `ui/items/outlook.svg`, is Ubisoft Sun by Lorc, and the Cell upgrade icon, `ui/items/upgrade.svg`, is Upgrade by Delapouite, from the same source under the same license. The pack icon used for all other gear and the boon, Synthesis, cadre and expert icons in `ui/items/` are original artwork made for this system. The default Fallen and NPC image in `ui/actors/` is Character by Delapouite, also from game-icons.net under CC BY 3.0; the token version is recoloured.

This system was created through manual coding with the assistance of Claude. No AI generated text or art was used in this system's creation; all text was either from the rulebook (which I largely wrote) or by hand, all art either came from game-icons.net or was hand edited in Affinity Photo, GIMP, or Inkscape.