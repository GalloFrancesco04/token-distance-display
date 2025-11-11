// Module settings registration

const MODULE_ID = "token-distance-display";

export class Settings {
  /**
   * Register all module settings
   * @param {TokenDistanceDisplay} module - Module instance for callbacks
   */
  static register(module) {
    game.settings.register(MODULE_ID, "enabled", {
      name: "Enable distance display",
      hint: "Enable or disable distance display between tokens",
      scope: "client",
      config: true,
      type: Boolean,
      default: true,
      onChange: (value) => {
        module.isEnabled = value;
        if (!value) module.labelRenderer.hide();
      },
    });

    game.settings.register(MODULE_ID, "units", {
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
      default: "ft",
    });

    game.settings.register(MODULE_ID, "labelPosition", {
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
        module.labelPosition = value;
        if (module.labelRenderer.label) {
          module.labelRenderer.reposition(
            module.labelRenderer.lastToken,
            module.fontSize,
            value
          );
        }
      },
    });

    game.settings.register(MODULE_ID, "fontSize", {
      name: "Font size",
      hint: "Size of the text shown above/below the token",
      scope: "client",
      config: true,
      type: Number,
      range: { min: 10, max: 48, step: 1 },
      default: 16,
      onChange: (value) => {
        module.fontSize = Number(value) || 16;
        if (module.labelRenderer.label) {
          const text = module.labelRenderer.label.text;
          module.labelRenderer.update(
            text,
            module.fontSize,
            module.labelPosition
          );
        }
      },
    });
  }

  /**
   * Get a setting value
   * @param {string} key - Setting key
   * @returns {*} Setting value
   */
  static get(key) {
    return game.settings.get(MODULE_ID, key);
  }
}
