USE gacha_engine;
SET NAMES utf8mb4;  -- 이모지가 깨지는 걸 방지

-- 등급별 확률 (만분율, 합계 10000)
INSERT INTO pull_rates (rarity, rate_bp, sort_order) VALUES
  ('UR',  150, 10), -- 1.5%
  ('SSR',  850, 20),   -- 8.5%
  ('SR',  4000, 30),   -- 40%
  ('R',   5000, 40)    -- 50%
ON DUPLICATE KEY UPDATE rate_bp = VALUES(rate_bp), sort_order = VALUES(sort_order);

-- 천장 규칙
INSERT INTO pity_rules (rarity, threshold) VALUES
  ('UR', 140);

-- 아이템
INSERT INTO items (rarity, name, emoji) VALUES
  ('UR', '드래곤',     '🐉'),
  ('UR', '마왕',     '👹'),
  ('UR', '대마법사', '🧙'),
  ('SSR',  '기사',     '🛡️'),
  ('SSR',  '궁수',     '🏹'),
  ('SSR',  '성직자',   '✨'),
  ('SSR',  '도적',     '🗡️'),
  ('SR',   '병사',     '⚔️'),
  ('R',   '농부',     '🌾'),
  ('R',   '상인',     '💰'),
  ('R',   '마을주민', '🏠'),
  ('R',   '슬라임',   '🟢');