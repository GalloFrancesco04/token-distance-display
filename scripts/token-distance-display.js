/**
 * Token Distance Display Module
 * Shows the distance between the selected token and any hovered token on the canvas.
 *
 * @module TokenDistanceDisplay
 * @author GalloFrancesco04
 */

import { CONFIG } from "./config.js";
import { DistanceCalculator } from "./distance-calculator.js";
import { LabelRenderer } from "./label-renderer.js";
import { Settings } from "./settings.js";

class TokenDistanceDisplay {
  constructor() {
    this.selectedToken = null;
    this.labelRenderer = new LabelRenderer();
    this.isEnabled = CONFIG.DEFAULTS.ENABLED;
    this.labelPosition = CONFIG.DEFAULTS.LABEL_POSITION;
    this.fontSize = CONFIG.DEFAULTS.FONT_SIZE;
  }

  init() {
    console.log("Token Distance Display");
    this._registerHooks();
    Settings.register(this);
    this._loadSettings();
  }

  _registerHooks() {
    Hooks.on("controlToken", (token, controlled) =>
      this._onTokenControl(token, controlled)
    );
    Hooks.on("hoverToken", (token, hovered) =>
      this._onTokenHover(token, hovered)
    );
    // Keep the label correct when a token moves or disappears under the pointer
    Hooks.on("updateToken", () => this._refresh());
    Hooks.on("deleteToken", (tokenDocument) => {
      if (this.labelRenderer.lastToken?.document === tokenDocument)
        this.labelRenderer.hide();
    });
  }

  _refresh() {
    if (this.labelRenderer.label)
      this.showDistance(this.labelRenderer.lastToken);
  }

  _onTokenControl(token, controlled) {
    if (controlled) {
      this.selectedToken = token;
    } else if (this.selectedToken === token) {
      this.selectedToken = null;
      this.labelRenderer.hide();
    }
  }

  _onTokenHover(token, hovered) {
    const shouldShow =
      hovered &&
      this.selectedToken &&
      token !== this.selectedToken &&
      this.isEnabled;

    if (shouldShow) {
      this.showDistance(token);
    } else {
      this.labelRenderer.hide();
    }
  }

  _loadSettings() {
    try {
      this.isEnabled = Settings.get("enabled");
      this.labelPosition = Settings.get("labelPosition");
      this.fontSize =
        Number(Settings.get("fontSize")) || CONFIG.DEFAULTS.FONT_SIZE;
    } catch (e) {
      console.warn("Token Distance Display | Error loading settings:", e);
    }
  }

  showDistance(targetToken) {
    if (!this.selectedToken || !targetToken) return;

    const distance = DistanceCalculator.calculate3DDistance(
      this.selectedToken,
      targetToken
    );
    const units = Settings.get("units");
    const formattedDistance = DistanceCalculator.formatDistance(
      distance,
      units
    );

    this.labelRenderer.show(
      targetToken,
      formattedDistance,
      this.fontSize,
      this.labelPosition
    );
  }
}

// Initialize module when Foundry is ready
Hooks.once("ready", () => {
  window.tokenDistanceDisplay = new TokenDistanceDisplay();
  window.tokenDistanceDisplay.init();
});

// Clean up when changing scenes
Hooks.on("canvasReady", () => {
  if (window.tokenDistanceDisplay) {
    window.tokenDistanceDisplay.labelRenderer.hide();
    window.tokenDistanceDisplay.selectedToken = null;
  }
});
