# Token Distance Display

![Foundry Version](https://img.shields.io/badge/Foundry-v13-informational)
![Latest Release](https://img.shields.io/badge/version-1.0.0-blue)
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

- **Horizontal Distance**: Measures from the edge of the source token to the nearest edge of the target token, plus one grid square (following D&D 5e measurement rules)
  - Automatically accounts for token sizes (1x1, 2x2, 3x3, etc.)
  - Formula: distance = gap between edges + 1 grid square
- **Vertical Distance**: Uses token elevation values
- **Total Distance**: 3D distance = √(horizontal² + vertical²)

## ⚙️ Settings

| Setting                     | Scope  | Description                           | Default |
| --------------------------- | ------ | ------------------------------------- | ------- |
| **Enable distance display** | Client | Toggle the module on/off              | Enabled |
| **Units**                   | World  | Display units (feet, meters, squares) | Meters  |
| **Label position**          | Client | Position label above or below token   | Above   |
| **Font size**               | Client | Text size (10-48px)                   | 16px    |

## 🎲 System Compatibility

### System-Agnostic Design

This module is designed to work with any Foundry VTT game system:

- **Compatible with**: D&D 5e, Pathfinder, Starfinder, and any other system
- **Foundry Version**: v13+ (verified on v13)
- **Grid Types**: Square, hexagonal, and gridless
- **Automatically adapts**: Uses Foundry's native measurement system

## 🛠️ For Developers

### File Structure

```
token-distance-display/
├── module.json           # Module manifest
├── README.md            # This file
├── LICENSE              # MIT License
├── .gitignore           # Git ignore rules
├── scripts/
│   └── main.js          # Main module logic
├── styles/
│   └── main.css         # UI styling
└── lang/
    └── it.json          # Localization strings
```

### API Hooks

The module listens to these Foundry hooks:

- `ready` - Initializes the module and loads settings
- `controlToken` - Tracks token selection/deselection
- `hoverToken` - Displays distance when hovering tokens
- `canvasReady` - Cleans up labels on scene changes

### Key Methods

- `calculateDistance(token1, token2)` - Computes 3D distance between tokens
- `formatDistance(distance, token1, token2)` - Formats distance string with units
- `showDistance(targetToken)` - Creates and displays the distance label
- `hideDistanceLabel()` - Removes the label from canvas

### Technical Details

- Uses PIXI.Text for rendering labels
- Canvas.interface layer for UI overlay
- Supports high-DPI displays with resolution scaling
- Pixel-perfect positioning to avoid blur

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
