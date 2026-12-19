# GigaAethric - Updated for v4.0.11

A custom Hero of Aethric client with mods/automation features that allow you to play on both PC and Android.

> **This code is maintained as a showcase and does not intend to infringe any intellectual property of the devs. This is purely for demonstration purposes as a non-profitable fan work.**

Updated from the original [MegaAethric](https://github.com/TheMegafuji/MegaAethric) to work with **Hero of Aethric v4.0.11** (December 2026).

## What Changed

The game migrated from a **single monolithic webpack bundle** (Vue 2) to a **multi-file Vite build** (Vue 3). All 48 GIGA modification points have been ported to the new codebase:

| File | Purpose | Mods |
|------|---------|------|
| `itemids-BSym0T5E.js` | API layer, globals, state store | 4 mods + all global variables |
| `common-BNp8PKS7.js` | Battle system, UI components, game features | 25 mods |
| `touch-manager-CPhBd-t0.js` | Map, movement, POI interaction | 4 mods |
| `avalon-C4zSlzPr.js` | Overworld, population rendering, teleport | 4+ mods |

All globals use `window.*` for cross-module access since the new build uses ES modules.

### Hacks

01. Teleport to cities and towers
02. Instant teleport to map location
03. Interact without limits
04. Remove battle animations
05. No collision in Turul bird mini game
06. Auto fishing (no need to use the rod)
07. Render all mobs in area
08. Speedhack inside cities/towers
09. Allow option Flee in every battle (including Tower of Olympia)
10. Zoom out hack

### Automation

01. Auto Gather
02. Selector for which attack to use
03. Auto Rematch (arena)
04. Auto Battle
05. Auto Continue
06. Auto Heal
07. Auto Walk
08. Party battle
09. Codex Hack
10. Autobuy good items in bazaar

### Filters and Misc

1. NPCs, Collectables, Raid Bosses, Codex mobs and Memories on the left side
2. Monsters on the right side with icons, names and levels
3. Filter options for what appears and what is targeted

## Running

### PC

Open `assets/bundle.html` in a browser. It's recommended to mock User-Agent to appear as a mobile device.

Get a random User-Agent from [here](https://user-agents.net/devices/mobiles)

Chrome shortcut example:
```
chrome --app="PATH_TO_BUNDLE_HTML" --window-size=400,800 --user-agent="YOUR_MOBILE_UA"
```

### Android

You need [ApkTool](https://github.com/iBotPeaches/Apktool):

1. Download the latest Hero of Aethric APK
2. Decompile it: `apktool d hero_aethric.apk -o Aethric`
3. Copy the contents of this repo's `assets/` folder into `Aethric/assets/`
4. Rebuild: `apktool b ./Aethric`
5. Sign the APK:
```bash
zipalign -f -p 4 Aethric/dist/Aethric.apk app.apk
jarsigner -keystore aethric.keystore -verbose app.apk mega
apksigner sign --ks aethric.keystore app.apk
```
Keystore alias: `mega`, password: `aethric`

## Technical Notes

- The JS files are **beautified** (formatted) versions of the game's minified Vite output
- All GIGA modifications are marked with `//GIGA:` comments
- Global variables and helper functions are in the top of `itemids-BSym0T5E.js`
- The Quick Hacks UI menu is a placeholder — the full 400-line render block from the old version needs manual porting to Vue 3's compiled render format
- The failsafe crash resolve (old Vue 2 patch guard) is likely unnecessary under Vue 3
