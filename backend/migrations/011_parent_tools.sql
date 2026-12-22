-- Ota-ona vositalari: kunlik vaqt maqsadi va limiti, ruxsat etilgan soatlar, fanlarni boshqarish,
-- ota-ona mukofotlari, maqtov xabarlari va kirish tarixi.
-- Sozlamalar o‘quvchiga tegishli (person_id) — uning barcha sinf profillarida bir xil saqlanadi.
-- Faqat yangi ustun va jadvallar qo‘shiladi; mavjud ma’lumotlar o‘zgarmaydi.
BEGIN;

ALTER TABLE children
  ADD COLUMN daily_goal_min  SMALLINT CHECK (daily_goal_min BETWEEN 5 AND 180),
  ADD COLUMN daily_limit_min SMALLINT CHECK (daily_limit_min BETWEEN 5 AND 240),
  ADD COLUMN allowed_from    SMALLINT CHECK (allowed_from BETWEEN 0 AND 23),
  ADD COLUMN allowed_to      SMALLINT CHECK (allowed_to BETWEEN 1 AND 24),
  ADD COLUMN hidden_subjects TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN focus_subject   TEXT;

-- Ota-ona qo‘ygan maqsad va va’da: "Shu hafta 10 ta testni 80% dan yuqori ishla → parkka boramiz"
CREATE TABLE parent_goals (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  person_id    UUID NOT NULL,
  reward       TEXT NOT NULL CHECK (char_length(reward) BETWEEN 2 AND 80),
  target_tests SMALLINT NOT NULL CHECK (target_tests BETWEEN 1 AND 50),
  min_accuracy SMALLINT NOT NULL DEFAULT 0 CHECK (min_accuracy BETWEEN 0 AND 100),
  starts_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  ends_at      TIMESTAMPTZ NOT NULL,
  done_at      TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX parent_goals_person_idx ON parent_goals (person_id, created_at DESC);

-- Ota-onadan bolaga qisqa maqtov xabari (bola keyingi kirishda qahramoni orqali ko‘radi)
CREATE TABLE parent_messages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  person_id  UUID NOT NULL,
  text       TEXT NOT NULL CHECK (char_length(text) BETWEEN 1 AND 140),
  sticker    TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  seen_at    TIMESTAMPTZ
);
CREATE INDEX parent_messages_person_idx ON parent_messages (person_id, created_at DESC);

-- Kirish tarixi: kun va qurilma bo‘yicha birinchi/oxirgi faollik (sahifa so‘rovlari asosida)
CREATE TABLE child_visits (
  parent_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  person_id UUID NOT NULL,
  day       DATE NOT NULL,
  device    TEXT NOT NULL CHECK (device IN ('phone', 'tablet', 'desktop')),
  first_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  hits      INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (person_id, day, device)
);

INSERT INTO schema_migrations (version) VALUES ('011_parent_tools');

COMMIT;
