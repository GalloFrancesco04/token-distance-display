# Token Distance Display

![Foundry Version](https://img.shields.io/badge/Foundry-v13-informational)
![Latest Release](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Shows the distance between the selected token and any hovered token on the canvas, including 3D distance calculation with elevation support.

## ✨ Features

### Real-Time Distance Display

- Automatic distance calculation when hovering over tokens
- Shows distance above or below the hovered token
- Clean, readable text with customizable font size
- Real-time updates as you move around the canvas

### 3D Distance Calculation

- Accurate horizontal distance measurement
- Includes elevation differences for 3D distance
- Pythagorean theorem for true spatial distance
- Works with any grid type (square, hex, gridless)

### Flexible Display Options

- Multiple unit systems: feet, meters, or grid squares
- Adjustable label position (above/below token)
- Customizable font size (10-48px)
- Toggle on/off without disabling the module

## 🚀 Installation

### Method 1: Module Browser (Recommended)

1. Open Foundry VTT and go to the Game Worlds tab
2. Select your world and click **Manage Modules**
3. Click **Install Module** and search for "Token Distance Display"
4. Click **Install** and then **Enable**

### Method 2: Manifest URL

1. Copy this manifest URL: `https://raw.githubusercontent.com/GalloFrancesco04/TokenDistanceDisplay/main/module.json`
2. In Foundry: **Game Worlds** → **Manage Modules** → **Install Module**
3. Paste the URL in the **Manifest URL** field
4. Click **Install**

### Method 3: Manual Installation

1. Download the latest release from [GitHub Releases](https://github.com/GalloFrancesco04/TokenDistanceDisplay/releases)
2. Extract to `Data/modules/token-distance-display/`
3. Restart Foundry and enable the module

## 📖 Usage

### Basic Usage

1. **Select a token** on the canvas by clicking on it
2. **Hover over another token** to see the distance
3. The distance label appears automatically above/below the hovered token
4. The label disappears when you stop hovering

### Distance Calculation

- **Horizontal Distance**: Calculated using Foundry's native grid measurement
- **Vertical Distance**: Uses token elevation values
- **Total Distance**: 3D distance = √(horizontal² + vertical²)

### Tips

- Works with any token, including PCs, NPCs, and neutral tokens
- Distance updates in real-time as tokens move
- Label position and size can be customized in settings
- Enable/disable anytime without affecting other modules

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
- **No system-specific code**: Pure canvas and token API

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

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs via [GitHub Issues](https://github.com/GalloFrancesco04/TokenDistanceDisplay/issues)
- Submit feature requests
- Open pull requests with improvements

## 📝 Changelog

### v1.0.0 (Current)

- Initial release
- Real-time distance display between tokens
- 3D distance calculation with elevation support
- Customizable units (feet, meters, squares)
- Adjustable label position and font size
- System-agnostic design
- Full Foundry v13 compatibility
