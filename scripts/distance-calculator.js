// Distance calculation utilities

// Feet in one unit. D&D rounds 5 ft to 1.5 m, so a meter is 10/3 ft, as in the dnd5e system.
const FEET_PER_UNIT = { ft: 1, m: 10 / 3 };

// The names a scene can give its grid units
const UNIT_NAMES = {
  ft: ["ft", "ft.", "foot", "feet", "'", "piede", "piedi"],
  m: ["m", "m.", "mt", "meter", "meters", "metre", "metres", "metro", "metri"],
};

export class DistanceCalculator {
  /**
   * Calculate the distance between two tokens, from their nearest grid spaces and with elevation.
   * On a grid this is Foundry's own measurement, so it follows the world's diagonal rule.
   * @param {Token} token1 - Source token
   * @param {Token} token2 - Target token
   * @returns {number} Distance in the scene's grid units
   */
  static calculate3DDistance(token1, token2) {
    if (canvas.grid.isGridless) return this.calculateGridless(token1, token2);

    const spaces1 = token1.document.getOccupiedGridSpaceOffsets();
    const spaces2 = token2.document.getOccupiedGridSpaceOffsets();
    let nearest = Infinity;
    for (const a of spaces1) {
      for (const b of spaces2) {
        nearest = Math.min(nearest, canvas.grid.measurePath([a, b]).distance);
      }
    }
    return nearest;
  }

  /**
   * Calculate the distance between two tokens on a scene without a grid:
   * the gap between their edges plus one space, so that adjacent tokens are one space apart.
   * @param {Token} token1 - Source token
   * @param {Token} token2 - Target token
   * @returns {number} Distance in the scene's grid units
   */
  static calculateGridless(token1, token2) {
    const { size, distance } = canvas.grid;
    const radius = ({ document: d }) => Math.max(d.width, d.height) / 2;

    const centerToCenter =
      Math.hypot(
        token2.center.x - token1.center.x,
        token2.center.y - token1.center.y
      ) / size;
    const spaces = centerToCenter - radius(token1) - radius(token2) + 1;
    const horizontal = Math.max(0, spaces) * distance;
    const vertical = token2.document.elevation - token1.document.elevation;

    return Math.hypot(horizontal, vertical);
  }

  /**
   * Format distance for display, converted from the scene's units
   * @param {number} distance - Distance in the scene's grid units
   * @param {string} units - Unit to display (ft, m, sq)
   * @returns {string} Formatted distance string
   */
  static formatDistance(distance, units) {
    const round = (n) => Math.round(n * 10) / 10;
    const grid = canvas.scene.grid;

    if (units === "sq") return `${round(distance / grid.distance)} squares`;

    const name = grid.units.trim().toLowerCase();
    const from = Object.keys(UNIT_NAMES).find((unit) =>
      UNIT_NAMES[unit].includes(name)
    );
    // A unit we cannot convert (km, hexes, none) stays as the scene names it
    if (!from) return `${round(distance)} ${grid.units}`.trim();

    const converted = (distance * FEET_PER_UNIT[from]) / FEET_PER_UNIT[units];
    return `${round(converted)} ${units}`;
  }
}
