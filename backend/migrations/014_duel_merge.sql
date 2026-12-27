-- Duel: bir vaqtda navbatga turgan ikki o‘quvchi birlashtirilganda eski duel yangisiga yo‘naltiriladi.
BEGIN;

ALTER TABLE duels ADD COLUMN IF NOT EXISTS redirect_to UUID;

INSERT INTO schema_migrations (version) VALUES ('014_duel_merge');

COMMIT;
