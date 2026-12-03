-- Sayt faqat 1–4-sinflar uchun: 5–11-sinf va SAT (12) olib tashlandi.
-- Savollar javoblar jadvallariga bog‘langan, shuning uchun o‘chirilmaydi — nofaol qilinadi.
-- Eski 5+ sinf profillarining sinfi va fani bo‘shatiladi: ball, daraja va natijalar saqlanadi,
-- o‘quvchi keyingi kirishda onboarding'da 1–4-sinfni qayta tanlaydi.
BEGIN;

UPDATE questions SET active = false WHERE grade > 4;

UPDATE children SET grade = NULL, subject = NULL WHERE grade > 4;

ALTER TABLE children DROP CONSTRAINT children_grade_check;
ALTER TABLE children ADD CONSTRAINT children_grade_check CHECK (grade BETWEEN 1 AND 4);

INSERT INTO schema_migrations (version) VALUES ('008_junior_only');

COMMIT;
