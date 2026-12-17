import { test } from "node:test";
import assert from "node:assert/strict";
import { pullRarity } from "../src/engine/gacha.engine.js";

const rates = [
  { rarity: "SSR", rate_bp: 300 },
  { rarity: "SR", rate_bp: 1700 },
  { rarity: "R", rate_bp: 8000 },
];

test("roll이 0이면 SSR", () => {
  const r = pullRarity({
    rates,
    pityCount: 0,
    threshold: 90,
    pityRarity: "SSR",
    rng: () => 0,
  });
  assert.deepEqual(r, { rarity: "SSR", isPity: false, nextPityCount: 0 });
});

test("roll이 1500이면 SR", () => {
  const r = pullRarity({
    rates,
    pityCount: 0,
    threshold: 90,
    pityRarity: "SSR",
    rng: () => 1500,
  });
  assert.deepEqual(r, { rarity: "SR", isPity: false, nextPityCount: 1 });
});

test("69번 꽝이면 70번째는 천장 SSR 확정", () => {
  const r = pullRarity({
    rates,
    pityCount: 69,
    threshold: 70,
    pityRarity: "SSR",
    rng: () => 9999,
  });
  assert.deepEqual(r, { rarity: "SSR", isPity: true, nextPityCount: 0 });
});
