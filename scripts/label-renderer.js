// Label rendering and positioning

import { CONFIG } from "./config.js";

export class LabelRenderer {
  constructor() {
    this.label = null;
    this.lastToken = null;
  }

  /**
   * Create a PIXI text label
   * @param {string} text - Text to display
   * @param {number} fontSize - Font size
   * @returns {PIXI.Text} Created label
   */
  createLabel(text, fontSize = CONFIG.DEFAULTS.FONT_SIZE) {
    const label = new PIXI.Text(text, {
      fontFamily: "Arial",
      fontSize: fontSize,
      fill: 0xffffff,
      stroke: 0x000000,
      strokeThickness: 2,
      align: "center",
      resolution:
        canvas.app?.renderer?.resolution || window.devicePixelRatio || 1,
    });
    label.roundPixels = true;
    label.anchor.set(0.5, 0.5);
    return label;
  }

  /**
   * Show distance label on target token
   * @param {Token} token - Target token
   * @param {string} text - Distance text
   * @param {number} fontSize - Font size
   * @param {string} position - Label position ('above' or 'below')
   */
  show(token, text, fontSize, position) {
    this.hide();
    this.lastToken = token;
    this.label = this.createLabel(text, fontSize);
    canvas.interface.addChild(this.label);
    this.reposition(token, fontSize, position);
  }

  /**
   * Reposition label based on token and settings
   * @param {Token} token - Target token
   * @param {number} fontSize - Font size
   * @param {string} position - Label position ('above' or 'below')
   */
  reposition(token, fontSize, position) {
    if (!this.label || !token) return;

    const bounds = token.bounds;
    const x = bounds.x + bounds.width / 2;
    const offset = CONFIG.DEFAULTS.LABEL_OFFSET + fontSize;
    const y =
      position === "below"
        ? bounds.y + bounds.height + offset
        : bounds.y - offset;

    // Snap to integer pixels to avoid blur
    this.label.x = Math.round(x);
    this.label.y = Math.round(y);
  }

  /**
   * Update label text and optionally recreate with new font size
   * @param {string} text - New text
   * @param {number} fontSize - Font size
   * @param {string} position - Label position
   */
  update(text, fontSize, position) {
    if (!this.label || !this.lastToken) return;

    if (this.label.style.fontSize !== fontSize) {
      // Recreate label with new font size
      this.show(this.lastToken, text, fontSize, position);
    } else {
      this.label.text = text;
      this.reposition(this.lastToken, fontSize, position);
    }
  }

  //Hide and destroy label
  hide() {
    if (this.label) {
      canvas.interface.removeChild(this.label);
      this.label.destroy();
      this.label = null;
      this.lastToken = null;
    }
  }
}
