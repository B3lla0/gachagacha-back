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
    const roll = rng(10000); // 0 ~ 9999 중 숫자 하나를 뽑음
    let acc = 0; // 누적 값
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
