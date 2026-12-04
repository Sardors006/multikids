-- Ovozli tushuntirishlar keshi (VoiceLab TTS): bir xil matn uchun audio bir marta yaratiladi.
BEGIN;

CREATE TABLE tts_cache (
  hash        TEXT PRIMARY KEY,
  audio       BYTEA NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE tts_cache ENABLE ROW LEVEL SECURITY;

INSERT INTO schema_migrations (version) VALUES ('009_tts_cache');

COMMIT;
