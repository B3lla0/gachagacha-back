CREATE DATABASE IF NOT EXISTS gachagacha
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE gachagacha;

CREATE TABLE users (
  id            BIGINT       NOT NULL AUTO_INCREMENT,
  email         VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleted_at    TIMESTAMP    NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE pull_rates (
  rarity     VARCHAR(20) NOT NULL,
  rate_bp    INT         NOT NULL,
  sort_order INT         NOT NULL,
  PRIMARY KEY (rarity)
) ENGINE=InnoDB;

CREATE TABLE items (
  id     BIGINT       NOT NULL AUTO_INCREMENT,
  rarity VARCHAR(20)  NOT NULL,
  name   VARCHAR(100) NOT NULL,
  emoji  VARCHAR(16)  NULL,
  PRIMARY KEY (id),
  KEY idx_items_rarity (rarity),
  CONSTRAINT fk_items_rarity
    FOREIGN KEY (rarity) REFERENCES pull_rates (rarity)
) ENGINE=InnoDB;

CREATE TABLE pity_rules (
  id        BIGINT      NOT NULL AUTO_INCREMENT,
  rarity    VARCHAR(20) NOT NULL,
  threshold INT         NOT NULL,
  PRIMARY KEY (id),
  KEY idx_pity_rules_rarity (rarity),
  CONSTRAINT fk_pity_rules_rarity
    FOREIGN KEY (rarity) REFERENCES pull_rates (rarity)
) ENGINE=InnoDB;

CREATE TABLE user_pity (
  user_id      BIGINT NOT NULL,
  pity_rule_id BIGINT NOT NULL,
  `count`      INT    NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, pity_rule_id),
  KEY idx_user_pity_rule (pity_rule_id),
  CONSTRAINT fk_user_pity_user
    FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_user_pity_rule
    FOREIGN KEY (pity_rule_id) REFERENCES pity_rules (id)
) ENGINE=InnoDB;

CREATE TABLE pull_history (
  id         BIGINT      NOT NULL AUTO_INCREMENT,
  user_id    BIGINT      NOT NULL,
  item_id    BIGINT      NOT NULL,
  rarity     VARCHAR(20) NOT NULL,
  is_pity    TINYINT     NOT NULL DEFAULT 0,
  created_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_history_user_id (user_id, id),
  KEY idx_history_item (item_id),
  CONSTRAINT fk_history_user
    FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_history_item
    FOREIGN KEY (item_id) REFERENCES items (id)
) ENGINE=InnoDB;