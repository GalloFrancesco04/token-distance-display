# Token Distance Display

A Foundry VTT module that shows the distance between the selected token and the token you hover.

## Features

- Automatic overlay when hovering another token while one is selected
- Units: feet, meters, or squares
- Toggle the feature on/off from module settings
- Clean, legible text above/below the hovered token

## How to use

1. Copy the `token-distance-display` folder into `Data/modules` in your Foundry VTT data directory
2. Restart Foundry VTT
3. Enable the module from "Manage Modules"
4. Select a token
5. Hover another token to see the distance

## Settings

- Enable distance display: on/off
- Units: feet, meters, squares
- Label position: above/below the hovered token
- Font size: control label text size

## Compatibility

- Foundry VTT v11+
- System-agnostic
- Tested on Foundry VTT v12

## Installation

### Manual installation

1. Download the module
2. Extract the `token-distance-display` folder into `Data/modules`
3. Restart Foundry VTT
4. Enable the module from "Manage Modules"

### Manifest URL (if you publish it)

```
[Provide manifest URL here]
```

## Development

Project structure:

```
token-distance-display/
├── module.json          # Module configuration
├── scripts/
│   └── main.js         # Main logic
├── styles/
│   └── main.css        # CSS styles
├── lang/
│   └── it.json         # English localization (file path reused)
└── README.md           # This file
```

## License

[Choose a license, e.g. MIT]

## Contributing

Contributions are welcome! Feel free to open issues or pull requests.

## Changelog

### v1.0.0

- First release
- Distance overlay between tokens
- Customizable settings
