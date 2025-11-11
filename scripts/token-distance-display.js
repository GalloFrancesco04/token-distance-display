/**
 * Token Distance Display Module
 * Shows the distance between the selected token and any hovered token on the canvas.
 *
 * @module TokenDistanceDisplay
 * @author GalloFrancesco04
 * @version 1.0.0
 */

class TokenDistanceDisplay {
  constructor() {
    this.selectedToken = null;
    this.distanceLabel = null;
    this.isEnabled = true;
    this.labelPosition = "above"; // 'above' | 'below'
    this.fontSize = 16;
    this._lastTargetToken = null;
  }

  /**
   * Returns numeric elevation of token in scene units (ft/m), fallback to 0
   * Handles version differences: token.document.elevation or token.elevation
   */
  getTokenElevation(token) {
    const raw = token?.document?.elevation ?? token?.elevation ?? 0;
    const n = Number(raw);
    return isNaN(n) ? 0 : n;
  }

  /**
   * Initialize the module
   */
  init() {
    console.log("Token Distance Display | Module initialization");

    // Hook for when a token is selected/deselected
    Hooks.on("controlToken", (token, controlled) => {
      if (controlled) {
        this.selectedToken = token;
        console.log("Token Distance Display | Token selected:", token.name);
      } else if (this.selectedToken === token) {
        this.selectedToken = null;
        this.hideDistanceLabel();
        console.log("Token Distance Display | Token deselected");
      }
    });

    // Hook for when hovering over a token
    Hooks.on("hoverToken", (token, hovered) => {
      console.log(
        "Token Distance Display | hoverToken triggered:",
        token.name,
        "hovered:",
        hovered
      );
      if (
        hovered &&
        this.selectedToken &&
        token !== this.selectedToken &&
        this.isEnabled
      ) {
        console.log(
          "Token Distance Display | Showing distance for:",
          token.name
        );
        this.showDistance(token);
      } else {
        this.hideDistanceLabel();
      }
    });

    // Register module settings
    this.registerSettings();
  }

  //Register module settings
  registerSettings() {
    game.settings.register("token-distance-display", "enabled", {
      name: "Enable distance display",
      hint: "Enable or disable distance display between tokens",
      scope: "client",
      config: true,
      type: Boolean,
      default: true,
      onChange: (value) => {
        this.isEnabled = value;
        if (!value) {
          this.hideDistanceLabel();
        }
      },
    });

    game.settings.register("token-distance-display", "units", {
      name: "Units",
      hint: "Measurement unit to display",
      scope: "world",
      config: true,
      type: String,
      choices: {
        ft: "Feet",
        m: "Meters",
        sq: "Squares",
      },
      default: "m",
      onChange: () => {
        // Update display if needed
      },
    });

    // Label position (above/below)
    game.settings.register("token-distance-display", "labelPosition", {
      name: "Label position",
      hint: "Display the distance above or below the target token",
      scope: "client",
      config: true,
      type: String,
      choices: {
        above: "Above",
        below: "Below",
      },
      default: "above",
      onChange: (value) => {
        this.labelPosition = value;
        this._repositionLabel();
      },
    });

    // Font size setting
    game.settings.register("token-distance-display", "fontSize", {
      name: "Font size",
      hint: "Size of the text shown above/below the token",
      scope: "client",
      config: true,
      type: Number,
      range: { min: 10, max: 48, step: 1 },
      default: 16,
      onChange: (value) => {
        this.fontSize = Number(value) || 16;
        this._repositionLabel(true);
      },
    });
  }

  /**
   * Position (or reposition) current label based on settings
   * @param {boolean} recreate - if true, recreate label with new font size
   */
  _repositionLabel(recreate = false) {
    if (!this.distanceLabel || !this._lastTargetToken) return;
    const targetToken = this._lastTargetToken;

    if (recreate) {
      // Recreate label with new font size while keeping text
      const text = this.distanceLabel.text;
      canvas.interface.removeChild(this.distanceLabel);
      this.distanceLabel.destroy();
      this.distanceLabel = new PIXI.Text(text, {
        fontFamily: "Arial",
        fontSize: this.fontSize,
        fill: 0xffffff,
        stroke: 0x000000,
        strokeThickness: 2,
        align: "center",
        resolution:
          canvas.app?.renderer?.resolution || window.devicePixelRatio || 1,
      });
      this.distanceLabel.roundPixels = true;
      canvas.interface.addChild(this.distanceLabel);
    }

    const bounds = targetToken.bounds;
    const x = bounds.x + bounds.width / 2;
    const offset = 10 + this.fontSize; // dynamic offset based on font size
    const y =
      this.labelPosition === "below"
        ? bounds.y + bounds.height + offset
        : bounds.y - offset;
    // Snap to integer pixels to avoid sub-pixel rendering blur
    this.distanceLabel.x = Math.round(x);
    this.distanceLabel.y = Math.round(y);
    this.distanceLabel.anchor.set(0.5, 0.5);
  }

  /**
   * Calculate distance between two tokens including elevation
   * @param {Token} token1 - First token
   * @param {Token} token2 - Second token
   * @returns {number} Distance in grid units
   */
  calculateDistance(token1, token2) {
    console.log(
      "Token Distance Display | Calculating distance between:",
      token1.name,
      "and",
      token2.name
    );

    // Use simplest and most reliable method
    let horizontalDistance;

    try {
      // Use canvas.grid.measureDistances directly (most reliable)
      const ray = new foundry.canvas.geometry.Ray(token1.center, token2.center);
      const segments = [{ ray: ray }];
      horizontalDistance = canvas.grid.measureDistances(segments, {
        gridSpaces: true,
      })[0];
      console.log(
        "Token Distance Display | Horizontal distance:",
        horizontalDistance
      );
    } catch (error) {
      console.warn(
        "Token Distance Display | Calculation error, using fallback:",
        error
      );
      // Fallback: manual calculation
      const dx = token2.center.x - token1.center.x;
      const dy = token2.center.y - token1.center.y;
      const pixelDistance = Math.sqrt(dx * dx + dy * dy);
      // Convert pixels to grid units
      const gridSize = canvas.grid.size || 100;
      const gridDistance = canvas.scene.grid.distance || 5;
      horizontalDistance = (pixelDistance / gridSize) * gridDistance;
      console.log(
        "Token Distance Display | Manually calculated distance:",
        horizontalDistance
      );
    }

    // Verify distance is a valid number
    if (isNaN(horizontalDistance) || horizontalDistance < 0) {
      console.error(
        "Token Distance Display | Invalid distance:",
        horizontalDistance
      );
      return 0;
    }

    // Calculate vertical difference (elevation)
    const elevation1 = token1.document.elevation || 0;
    const elevation2 = token2.document.elevation || 0;
    const verticalDistance = Math.abs(elevation1 - elevation2);

    console.log(
      "Token Distance Display | Elevations:",
      elevation1,
      elevation2,
      "Difference:",
      verticalDistance
    );

    // If no vertical difference, return only horizontal distance
    if (verticalDistance === 0) {
      return horizontalDistance;
    }

    // Calculate 3D distance using Pythagorean theorem
    // Convert vertical distance to same units as grid
    const gridDistance = canvas.scene.grid.distance || 5;
    const verticalInGridUnits = verticalDistance / gridDistance;
    const totalDistance = Math.sqrt(
      Math.pow(horizontalDistance, 2) + Math.pow(verticalInGridUnits, 2)
    );

    console.log("Token Distance Display | Total 3D distance:", totalDistance);
    return totalDistance;
  }

  /**
   * Format distance for display
   * @param {number} distance - Total distance in grid units
   * @param {Token} token1 - First token
   * @param {Token} token2 - Second token
   * @returns {string} Formatted distance string
   */
  formatDistance(distance, token1, token2) {
    const units = game.settings.get("token-distance-display", "units");
    // Round the 3D distance
    let roundedDistance;
    if (units === "ft") {
      // Round to whole feet (e.g. 22.36 -> 22 ft)
      roundedDistance = Math.round(distance);
    } else {
      roundedDistance = Math.round(distance);
    }

    let baseDistance = "";
    switch (units) {
      case "ft":
        baseDistance = `${roundedDistance} ft`;
        break;
      case "m":
        baseDistance = `${roundedDistance} m`;
        break;
      case "sq":
        baseDistance = `${Math.ceil(
          distance / canvas.scene.grid.distance
        )} squares`;
        break;
      default:
        baseDistance = `${roundedDistance}`;
    }

    return baseDistance;
  }

  /**
   * Show distance above/below target token
   * @param {Token} targetToken - Token to show distance on
   */

  showDistance(targetToken) {
    if (!this.selectedToken || !targetToken) return;
    this._lastTargetToken = targetToken;

    const gridSize = canvas.grid.size || 100;
    const gridDistance = canvas.scene.grid.distance || 5;

    // Calculate distance between token centers
    const dx = targetToken.center.x - this.selectedToken.center.x;
    const dy = targetToken.center.y - this.selectedToken.center.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);

    // Convert to grid distance
    let centerToCenter = (pixelDistance / gridSize) * gridDistance;

    // Get token sizes (in grid units)
    const size1 = Math.max(
      this.selectedToken.document.width || 1,
      this.selectedToken.document.height || 1
    );
    const size2 = Math.max(
      targetToken.document.width || 1,
      targetToken.document.height || 1
    );

    // Calculate distance from edge to edge by subtracting half the size of each token
    // This gives us the distance between the nearest edges (the gap)
    const edgeDistance =
      centerToCenter - (size1 / 2) * gridDistance - (size2 / 2) * gridDistance;

    // For D&D 5e style measurement: gap + 1 grid square to enter the target's space
    // This gives consistent measurement regardless of token sizes
    const horizontalDistance = Math.max(0, edgeDistance + gridDistance);

    console.log(
      "Token Distance Display | Center-to-center:",
      centerToCenter,
      "Size1:",
      size1,
      "Size2:",
      size2,
      "Edge distance:",
      edgeDistance,
      "Final distance:",
      horizontalDistance
    );

    // Calculate vertical distance (elevation)
    const elevation1 = this.getTokenElevation(this.selectedToken);
    const elevation2 = this.getTokenElevation(targetToken);
    const verticalDistance = Math.abs(elevation1 - elevation2);

    // Calculate 3D distance (hypotenuse)
    const totalDistance = Math.sqrt(
      Math.pow(horizontalDistance, 2) + Math.pow(verticalDistance, 2)
    );

    console.log(
      "Token Distance Display | h:",
      horizontalDistance,
      "v:",
      verticalDistance,
      "tot:",
      totalDistance
    );

    // Display the 3D distance
    const formattedDistance = this.formatDistance(
      totalDistance,
      this.selectedToken,
      targetToken
    );

    // Hide previous label if it exists
    this.hideDistanceLabel();

    // Create new label
    this.distanceLabel = new PIXI.Text(formattedDistance, {
      fontFamily: "Arial",
      fontSize: this.fontSize,
      fill: 0xffffff,
      stroke: 0x000000,
      strokeThickness: 2,
      align: "center",
      resolution:
        canvas.app?.renderer?.resolution || window.devicePixelRatio || 1,
    });
    this.distanceLabel.roundPixels = true;
    // Add label and position according to settings
    canvas.interface.addChild(this.distanceLabel);
    this._repositionLabel();
  }

  // Hide distance label
  hideDistanceLabel() {
    if (this.distanceLabel) {
      canvas.interface.removeChild(this.distanceLabel);
      this.distanceLabel.destroy();
      this.distanceLabel = null;
    }
  }
}

// Initialize module when Foundry is ready
Hooks.once("ready", () => {
  console.log("Token Distance Display | Initializing module v1.0.0");
  window.tokenDistanceDisplay = new TokenDistanceDisplay();
  window.tokenDistanceDisplay.init();

  // Load current settings
  try {
    window.tokenDistanceDisplay.labelPosition = game.settings.get(
      "token-distance-display",
      "labelPosition"
    );
    window.tokenDistanceDisplay.fontSize =
      Number(game.settings.get("token-distance-display", "fontSize")) || 16;
  } catch (e) {
    console.warn("Token Distance Display | Error loading settings:", e);
  }
});

//Clean up when changing scenes
Hooks.on("canvasReady", () => {
  if (window.tokenDistanceDisplay) {
    window.tokenDistanceDisplay.hideDistanceLabel();
    window.tokenDistanceDisplay.selectedToken = null;
    console.log("Token Distance Display | Canvas ready, state reset");
  }
});
