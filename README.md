# Token Distance Display

![Foundry Version](https://img.shields.io/badge/Foundry-v13%20%7C%20v14-informational)
![Latest Release](https://img.shields.io/github/v/release/GalloFrancesco04/token-distance-display)
![License](https://img.shields.io/badge/license-MIT-green)

Shows the distance between the selected token and any hovered token on the canvas, including 3D distance calculation with elevation support.

## ✨ Features

### Display Options

- Multiple unit systems: feet, meters, or grid squares
- Adjustable label position (above/below token)
- Customizable font size (10-48px)
- Toggle on/off without disabling the module

## 📖 Usage

### Basic Usage

1. **Select a token** on the canvas by clicking on it
2. **Hover over another token** to see the distance
3. The distance label appears automatically above/below the hovered token
4. The label disappears when you stop hovering

### Distance Calculation

- **On a grid**: Foundry's own measurement between the nearest grid spaces of the two tokens, so it follows the world's diagonal rule and accounts for token sizes and elevation
- **Without a grid**: the gap between the token edges plus one space, combined with the elevation difference: √(horizontal² + vertical²)
- **Units**: the distance is converted from the scene's grid units, with 5 ft = 1.5 m. A scene in other units (km, miles) keeps its own unit

## ⚙️ Settings

| Setting                     | Scope  | Description                           | Default |
| --------------------------- | ------ | ------------------------------------- | ------- |
| **Enable distance display** | Client | Toggle the module on/off              | Enabled |
| **Units**                   | World  | Display units (feet, meters, squares) | Meters  |
| **Label position**          | Client | Position label above or below token   | Above   |
| **Font size**               | Client | Text size (10-48px)                   | 30px    |

## 🎲 System Compatibility

### System-Agnostic Design

This module is designed to work with any Foundry VTT game system:

- **Compatible with**: D&D 5e, Pathfinder, Starfinder, and any other system
- **Foundry Version**: v13+ (verified on v14)
- **Grid Types**: Square, hexagonal, and gridless
- **Automatically adapts**: Uses Foundry's native measurement system

## 🛠️ For Developers

### File Structure

```
token-distance-display/
├── module.json                     # Module manifest
├── scripts/
│   ├── token-distance-display.js   # Entry point: hooks and display logic
│   ├── distance-calculator.js      # Distance between two tokens
│   ├── label-renderer.js           # The label on the canvas
│   ├── settings.js                 # Module settings
│   └── config.js                   # Default values
├── styles/
│   └── token-distance-display.css  # UI styling
├── lang/
│   └── en.json                     # Localization strings
└── tests/                          # Run with `node --test`
```

### Release

1. Change `version` in `module.json` and merge to `main`.
2. Push the matching tag (`v1.1.0` for version `1.1.0`). GitHub Actions builds the zip and creates the release.

### API Hooks

The module listens to these Foundry hooks:

- `ready` - Initializes the module and loads settings
- `controlToken` - Tracks token selection/deselection
- `hoverToken` - Displays distance when hovering tokens
- `canvasReady` - Cleans up labels on scene changes

### Key Methods

- `DistanceCalculator.calculate3DDistance(token1, token2)` - Computes 3D distance between tokens
- `DistanceCalculator.formatDistance(distance, units)` - Formats distance string with units
- `TokenDistanceDisplay.showDistance(targetToken)` - Creates and displays the distance label
- `LabelRenderer.hide()` - Removes the label from canvas

### Technical Details

- Uses PIXI.Text for rendering labels
- Canvas.interface layer for UI overlay
- Supports high-DPI displays with resolution scaling
- Pixel-perfect positioning to avoid blur

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
