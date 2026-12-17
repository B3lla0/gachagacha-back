import { randomInt } from "node:crypto";

export function pullRarity({
  rates, // 확률표
  pityCount, // 뽑은 횟수
  threshold, // 천장 횟수
  pityRarity, // 천장 확정 등급
  rng = randomInt,
}) {
  let rarity;
  let isPity = false;

  if (pityCount + 1 >= threshold) {
    // 천장
    isPity = true;
    rarity = pityRarity;
  } else {
    const roll = rng(10000);
    let acc = 0;
    for (const rate of rates) {
      acc += rate.rate_bp;
      if (roll < acc) {
        rarity = rate.rarity;
        break;
      }
    }
  }
  const nextPityCount = rarity === pityRarity ? 0 : pityCount + 1;

  return { rarity, isPity, nextPityCount };
}

const rates = [
  { rarity: "SSR", rate_bp: 300 },
  { rarity: "SR", rate_bp: 1700 },
  { rarity: "R", rate_bp: 8000 },
];
console.log(
  pullRarity({
    rates,
    pityCount: 0,
    threshold: 90,
    pityRarity: "SSR",
    rng: () => 0,
  })
);
// { rarity: 'SSR', isPity: false, nextPityCount: 0 }
console.log(
  pullRarity({
    rates,
    pityCount: 0,
    threshold: 90,
    pityRarity: "SSR",
    rng: () => 1500,
  })
);
// { rarity: 'SR', isPity: false, nextPityCount: 1 }
console.log(
  pullRarity({
    rates,
    pityCount: 89,
    threshold: 90,
    pityRarity: "SSR",
    rng: () => 9999,
  })
);
// { rarity: 'SSR', isPity: true, nextPityCount: 0 }
