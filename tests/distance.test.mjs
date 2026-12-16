// Run with: node --test
import assert from "node:assert/strict";
import { test } from "node:test";
import { DistanceCalculator } from "../scripts/distance-calculator.js";

// A square grid with Foundry's default rule: a diagonal costs the same as a straight step
function useScene({ distance = 5, units = "ft", isGridless = false } = {}) {
  const grid = {
    size: 100,
    distance,
    isGridless,
    measurePath: ([a, b]) => ({
      distance:
        Math.max(
          Math.abs(a.i - b.i),
          Math.abs(a.j - b.j),
          Math.abs(a.k - b.k)
        ) * distance,
    }),
  };
  globalThis.canvas = { grid, scene: { grid: { distance, units } } };
}

// A token on grid squares: i is the row, j the column, k the elevation in squares
function token(i, j, size = 1, k = 0) {
  const offsets = [];
  for (let di = 0; di < size; di++)
    for (let dj = 0; dj < size; dj++) offsets.push({ i: i + di, j: j + dj, k });
  return {
    center: { x: (j + size / 2) * 100, y: (i + size / 2) * 100 },
    document: {
      width: size,
      height: size,
      elevation: k * 5,
      getOccupiedGridSpaceOffsets: () => offsets,
    },
  };
}

const between = (a, b) => DistanceCalculator.calculate3DDistance(a, b);

test("measures like Foundry on a square grid", () => {
  useScene();
  assert.equal(between(token(0, 0), token(0, 1)), 5);
  assert.equal(between(token(0, 0), token(1, 1)), 5, "diagonal neighbour");
  assert.equal(between(token(0, 0), token(3, 4)), 20);
});

test("measures from the nearest squares of large tokens", () => {
  useScene();
  assert.equal(between(token(0, 0, 3), token(3, 3)), 5);
  assert.equal(between(token(0, 0, 3), token(0, 5, 3)), 15);
});

test("counts elevation", () => {
  useScene();
  assert.equal(between(token(0, 0), token(0, 1, 1, 6)), 30);
});

test("measures without a grid", () => {
  useScene({ isGridless: true });
  assert.equal(between(token(0, 0), token(0, 3)), 15);
});

test("converts between feet and meters", () => {
  useScene();
  assert.equal(DistanceCalculator.formatDistance(25, "ft"), "25 ft");
  assert.equal(DistanceCalculator.formatDistance(25, "m"), "7.5 m");
  assert.equal(DistanceCalculator.formatDistance(25, "sq"), "5 squares");

  useScene({ distance: 1.5, units: "m" });
  assert.equal(DistanceCalculator.formatDistance(4.5, "m"), "4.5 m");
  assert.equal(DistanceCalculator.formatDistance(4.5, "ft"), "15 ft");
  assert.equal(DistanceCalculator.formatDistance(4.5, "sq"), "3 squares");
});

test("keeps the scene's unit when it cannot convert it", () => {
  useScene({ distance: 1, units: "km" });
  assert.equal(DistanceCalculator.formatDistance(3, "m"), "3 km");
});
