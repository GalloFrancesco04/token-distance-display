// Distance calculation utilities

export class DistanceCalculator {
  /**
   * Calculate horizontal distance between two tokens accounting for their sizes
   * @param {Token} token1 - Source token
   * @param {Token} token2 - Target token
   * @returns {number} Horizontal distance in grid units
   */
  static calculateHorizontalDistance(token1, token2) {
    const gridSize = canvas.grid.size || 100;
    const gridDistance = canvas.scene.grid.distance || 5;

    // Calculate distance between token centers
    const dx = token2.center.x - token1.center.x;
    const dy = token2.center.y - token1.center.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    const centerToCenter = (pixelDistance / gridSize) * gridDistance;

    // Get token sizes (in grid units)
    const size1 = Math.max(
      token1.document.width || 1,
      token1.document.height || 1
    );
    const size2 = Math.max(
      token2.document.width || 1,
      token2.document.height || 1
    );

    // Calculate gap between edges
    const edgeDistance =
      centerToCenter - (size1 / 2) * gridDistance - (size2 / 2) * gridDistance;

    // Add 1 grid square for D&D 5e style measurement
    return Math.max(0, edgeDistance + gridDistance);
  }

  /**
   * Calculate vertical distance between two tokens using elevation
   * @param {Token} token1 - Source token
   * @param {Token} token2 - Target token
   * @returns {number} Vertical distance
   */
  static calculateVerticalDistance(token1, token2) {
    const elevation1 = this.getTokenElevation(token1);
    const elevation2 = this.getTokenElevation(token2);
    return Math.abs(elevation1 - elevation2);
  }

  /**
   * Calculate 3D distance between two tokens
   * @param {Token} token1 - Source token
   * @param {Token} token2 - Target token
   * @returns {number} Total 3D distance
   */
  static calculate3DDistance(token1, token2) {
    const horizontal = this.calculateHorizontalDistance(token1, token2);
    const vertical = this.calculateVerticalDistance(token1, token2);

    if (vertical === 0) return horizontal;

    return Math.sqrt(Math.pow(horizontal, 2) + Math.pow(vertical, 2));
  }

  /**
   * Get token elevation with fallback
   * @param {Token} token - Token to get elevation from
   * @returns {number} Token elevation
   */
  static getTokenElevation(token) {
    const raw = token?.document?.elevation ?? token?.elevation ?? 0;
    const n = Number(raw);
    return isNaN(n) ? 0 : n;
  }

  /**
   * Format distance for display
   * @param {number} distance - Distance value
   * @param {string} units - Unit type (ft, m, sq)
   * @returns {string} Formatted distance string
   */
  static formatDistance(distance, units) {
    const rounded = Math.round(distance);

    switch (units) {
      case "ft":
        return `${rounded} ft`;
      case "m":
        return `${rounded} m`;
      case "sq":
        return `${Math.ceil(
          distance / (canvas.scene.grid.distance || 5)
        )} squares`;
      default:
        return `${rounded}`;
    }
  }
}
