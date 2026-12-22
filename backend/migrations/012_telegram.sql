-- Telegram bot: ota-onaning Telegram'i akkauntga ulanadi; muhim o‘zgarishlar Telegram'da tasdiqlanadi,
-- xabarnomalar va haftalik hisobot shu yerga keladi. "Bugunga to‘xtatish" uchun children.paused_until.
-- Faqat yangi ustun va jadvallar qo‘shiladi; mavjud ma’lumotlar o‘zgarmaydi.
BEGIN;

ALTER TABLE users
  ADD COLUMN telegram_chat_id   BIGINT UNIQUE,
  ADD COLUMN telegram_name      TEXT,
  ADD COLUMN telegram_linked_at TIMESTAMPTZ,
  ADD COLUMN telegram_state     JSONB,            -- bot suhbati holati (masalan, maqtov matnini kutish)
  ADD COLUMN telegram_child     UUID,             -- botda tanlangan bola (person_id)
  ADD COLUMN telegram_notify    JSONB NOT NULL DEFAULT '{"goal": true, "limit": true, "pin": true, "weekly": true}';

ALTER TABLE children ADD COLUMN paused_until TIMESTAMPTZ;

-- Bir martalik ulash havolasi (t.me/<bot>?start=<token>), 15 daqiqa amal qiladi
CREATE TABLE telegram_links (
  token_hash TEXT PRIMARY KEY,
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);

-- Cheklovni yumshatuvchi o‘zgarishlar ota-onaning Telegram'idagi ✅ / ❌ tugmasi bilan tasdiqlanadi
CREATE TABLE parent_approvals (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id      UUID,
  kind          TEXT NOT NULL CHECK (kind IN ('settings', 'pin')),
  payload       JSONB NOT NULL,
  summary       TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'denied', 'expired')),
  tg_message_id BIGINT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at    TIMESTAMPTZ NOT NULL DEFAULT now() + interval '15 minutes',
  decided_at    TIMESTAMPTZ
);
CREATE INDEX parent_approvals_user_idx ON parent_approvals (user_id, created_at DESC);

-- Bir xil xabarnoma bir kunda bir marta (maqsad bajarildi, limitga yetdi...)
CREATE TABLE telegram_events (
  person_id UUID NOT NULL,
  kind      TEXT NOT NULL,
  day       DATE NOT NULL,
  PRIMARY KEY (person_id, kind, day)
);

INSERT INTO schema_migrations (version) VALUES ('012_telegram');

COMMIT;
