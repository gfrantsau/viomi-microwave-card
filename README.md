# Viomi Microwave Card

[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/default)
[![Release](https://img.shields.io/github/v/release/gfrantsau/viomi-microwave-card)](https://github.com/gfrantsau/viomi-microwave-card/releases)
[![License](https://img.shields.io/github/license/gfrantsau/viomi-microwave-card)](LICENSE)

![Viomi Microwave Card preview](images/card-preview.svg)

A dedicated Home Assistant Lovelace card for the **Viomi VBMO01 microwave** (`viomi.microwave.v1`).

This card is created specifically to work with the local Home Assistant integration:

**[gfrantsau/viomi-microwave-local](https://github.com/gfrantsau/viomi-microwave-local)**

The card reads the integration's entities at runtime, follows the integration's current mode and numeric limits, and uses the integration's buttons, selects, numbers and sensors for control. It does not communicate with the microwave directly.

## Features

- Appliance display timing follows the local countdown second while cooking.
- In Idle, the display shows the current HH:MM in the Home Assistant time zone while the card device supplies the running seconds.
- The selected cooking target remains visible on the wheel in Idle and switches to the live countdown after Start.

- Dedicated Viomi microwave appliance UI with a seven-segment style timer display.
- Live countdown while cooking, including paused and completed states.
- Runtime mode list driven by the integration: Quick Start, Microwave, Recipe, Roast, Combo 1, Combo 2, Defrost By Time and Defrost By Weight.
- Horizontal mode navigation with automatic scrolling to the active mode.
- Start, pause, resume and cancel controls.
- Physical panel lock control.
- Offline handling without showing stale controls as if they were available.
- Appliance notifications for an open door, food-turn reminder and microwave fault codes.
- Reduced-motion support for the card's animated status elements.

## Quick Start

Quick Start is the card's default mode.

Its behavior is intentionally aligned with the paired integration:

- Default target time is **30 seconds**.
- Power is fixed to **High**.
- The power control is displayed as disabled because Quick Start does not expose a configurable heat level.
- Target time is editable only while the microwave is already running or paused.
- **+30 sec** is available only while Quick Start is running.
- The card sends the integration's `extend_cooking` button command for the +30 second action.
- When paused, Quick Start resumes through the integration's `start_cook` action.

The card does not invent an independent Quick Start power level or send a heat-level command for it.

## Cooking modes

| Mode | Card controls |
| --- | --- |
| Quick Start | Start, pause, resume, stop, target time while running/paused, +30 sec while running |
| Microwave | Target time and one of the integration's five power levels |
| Recipe | Recipe selection plus the quantity exposed by the selected recipe |
| Roast | Target time |
| Combo 1 | Target time |
| Combo 2 | Target time |
| Defrost By Time | Target time |
| Defrost By Weight | Cooking weight |

The card does not hardcode the integration's numeric limits for normal operation. It reads `min`, `max` and `step` from the Home Assistant number entities and reads mode, power and recipe options from the corresponding select entities.

## Recipes

The card follows the recipe values exposed by the integration. The current integration provides:

| Recipe | Quantity |
| --- | --- |
| Potato | 250 g, 500 g, 750 g |
| Pasta | 50 g, 100 g, 150 g |
| Pizza | 200 g, 400 g |
| Popcorn | 100 g |
| Vegetable | 200 g, 400 g, 600 g |
| Beverage | 1, 2 or 3 cups |
| Meat | 200 g, 400 g, 600 g |
| Fish | 200 g, 400 g, 600 g |

Recipe values are not duplicated into the card as a separate configuration model. The card reads the current options from the integration.

## Installation

### Home Assistant 2026.11 and newer

HACS is now part of Home Assistant as the Marketplace. Search for **Viomi Microwave Card** or add this repository as a custom Marketplace repository:

`https://github.com/gfrantsau/viomi-microwave-card`

Select **Dashboard** / **Plugin** as the repository type.

### HACS on older Home Assistant versions

Add the repository as a custom repository in HACS and select **Dashboard**.

Repository:

`https://github.com/gfrantsau/viomi-microwave-card`

### Lovelace resource

When Home Assistant does not add the resource automatically, add the JavaScript module as a dashboard resource:

```yaml
url: /hacsfiles/viomi-microwave-card/viomi-microwave-card.js
type: module
```

## Card configuration

The card supports automatic entity-prefix detection, but an explicit prefix is recommended for predictable configuration.

Minimal example:

```yaml
type: custom:viomi-microwave-card
prefix: kitchen_viomi_microwave
name: Kitchen Microwave
```

The following optional configuration fields are supported:

| Key | Type | Description |
| --- | --- | --- |
| `name` | string | Card title. Defaults to `Viomi Microwave`. |
| `height` | number/string | Card height. Defaults to 624 px. |
| `prefix` | string | Entity prefix used by the integration. |
| `entities` | object | Explicit entity IDs for individual controls and sensors. |

The `entities` mapping can be used when your entity names do not follow the integration's normal prefix convention. Supported keys include `status`, `cook_mode`, `heat_level`, `target_time`, `left_time`, `menu_order`, `cooking_weight`, `target_cooking_measure`, `door_state`, `turn_reminder`, `fault`, `physical_controls_locked`, `start_cook`, `cancel_cooking`, `pause`, `resume_cook` and `extend_cooking`.

## Integration requirement

This card is intentionally tied to the entity model of **[viomi-microwave-local](https://github.com/gfrantsau/viomi-microwave-local)**.

Install that integration first. It provides the Home Assistant entities that the card controls, including:

- cooking status and remaining time;
- cook mode;
- heat level;
- target time;
- recipe and recipe quantity;
- door state;
- turn reminder;
- fault state;
- physical controls lock;
- start, pause, resume, cancel and extend-cooking buttons.

For setup, device communication and supported hardware behavior, use the integration repository rather than this card repository.

## Development

The card is intentionally distributed as a single JavaScript file. The appliance image is embedded in the card, so there are no runtime assets or npm dependencies to install.

Local checks:

```bash
node --check viomi-microwave-card.js
npm run validate
```

GitHub Actions runs on pushes, pull requests and manual dispatch. The pipeline performs JavaScript syntax validation, repository consistency checks and HACS validation.

A successful push to `main` automatically creates a GitHub Release when the version in `version.json` does not already have a matching `vX.Y.Z` release. The release contains no duplicate JS asset; the canonical card file remains in the repository root for HACS/Marketplace installation.

## Versioning

The current release is **1.6.0**.

Keep these version sources aligned when publishing a change:

- `viomi-microwave-card.js` header;
- `version.json`;
- `package.json`.

Publishing to `main` is enough for the release workflow to create the corresponding GitHub Release.

## License

MIT. See [LICENSE](LICENSE).
