-- Duel: ikki o‘quvchi (yoki o‘quvchi va robot) bir xil savollarni 60 soniyada yechadi — kim ko‘proq ball to‘plasa, g‘olib.
-- Faqat yangi jadval va ustunlar qo‘shiladi; mavjud ma’lumotlar o‘zgarmaydi.
BEGIN;

-- Ball daftariga "duel" sababi
ALTER TABLE point_ledger DROP CONSTRAINT IF EXISTS point_ledger_reason_check;
ALTER TABLE point_ledger ADD CONSTRAINT point_ledger_reason_check
  CHECK (reason IN ('quiz', 'purchase', 'achievement', 'daily_goal', 'adjustment', 'duel'));

-- Duel reytingi va statistikasi (har sinf profili uchun alohida)
ALTER TABLE children
  ADD COLUMN duel_rating      INTEGER  NOT NULL DEFAULT 1000,
  ADD COLUMN duel_wins        INTEGER  NOT NULL DEFAULT 0,
  ADD COLUMN duel_losses      INTEGER  NOT NULL DEFAULT 0,
  ADD COLUMN duel_draws       INTEGER  NOT NULL DEFAULT 0,
  ADD COLUMN duel_streak      INTEGER  NOT NULL DEFAULT 0,
  ADD COLUMN duel_best_streak INTEGER  NOT NULL DEFAULT 0;

CREATE TABLE duels (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code         TEXT,                                   -- do‘st bilan o‘ynash uchun 5 xonali kod (ochiq navbatda NULL)
  grade        SMALLINT NOT NULL CHECK (grade BETWEEN 1 AND 4),
  subject      TEXT,                                   -- NULL — aralash (sinfning barcha fanlari)
  status       TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'finished', 'cancelled')),
  bot_level    SMALLINT,                               -- robot raqib bo‘lsa 1..3, aks holda NULL
  question_ids TEXT[] NOT NULL,
  duration_sec SMALLINT NOT NULL DEFAULT 60,
  created_by   UUID REFERENCES children(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  starts_at    TIMESTAMPTZ,
  ends_at      TIMESTAMPTZ,
  finished_at  TIMESTAMPTZ
);
CREATE INDEX duels_queue_idx ON duels (grade, created_at) WHERE status = 'waiting' AND code IS NULL;
CREATE UNIQUE INDEX duels_code_uq ON duels (code) WHERE status = 'waiting' AND code IS NOT NULL;

-- O‘rindiq 0 — duelni boshlagan, 1 — qo‘shilgan (robot bo‘lsa child_id NULL)
CREATE TABLE duel_players (
  duel_id      UUID NOT NULL REFERENCES duels(id) ON DELETE CASCADE,
  seat         SMALLINT NOT NULL CHECK (seat IN (0, 1)),
  child_id     UUID REFERENCES children(id) ON DELETE CASCADE,
  parent_id    UUID,                                   -- aka-uka/opa-singil bir-biriga "begona raqib" bo‘lib tushmasin
  name         TEXT NOT NULL,
  mascot       TEXT,
  rating       INTEGER NOT NULL DEFAULT 1000,
  score        INTEGER NOT NULL DEFAULT 0,
  correct      INTEGER NOT NULL DEFAULT 0,
  answered     INTEGER NOT NULL DEFAULT 0,
  combo        INTEGER NOT NULL DEFAULT 0,
  best_combo   INTEGER NOT NULL DEFAULT 0,
  reaction     TEXT,
  reaction_at  TIMESTAMPTZ,
  result       TEXT CHECK (result IN ('win', 'loss', 'draw')),
  rating_delta INTEGER,
  points       INTEGER,
  seen_at      TIMESTAMPTZ NOT NULL DEFAULT now(),   -- oxirgi so‘rov: navbatda kutib, sahifani yopgan o‘yinchi bilan juftlanmaslik uchun
  PRIMARY KEY (duel_id, seat)
);
CREATE INDEX duel_players_child_idx ON duel_players (child_id, duel_id);

CREATE TABLE duel_answers (
  duel_id      UUID NOT NULL REFERENCES duels(id) ON DELETE CASCADE,
  seat         SMALLINT NOT NULL,
  position     SMALLINT NOT NULL,
  question_id  TEXT NOT NULL,
  chosen_index SMALLINT NOT NULL,
  is_correct   BOOLEAN NOT NULL,
  answered_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (duel_id, seat, position)
);

INSERT INTO schema_migrations (version) VALUES ('013_duels');

COMMIT;
