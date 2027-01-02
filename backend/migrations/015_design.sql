-- Sayt dizayni: har bir o‘quvchi o‘ziga yoqqan rang, fon va naqshni tanlaydi ("rang-bezak-fon-naqsh", masalan "yellow-yellow-dark-honeycomb").
-- Faqat yangi ustun qo‘shiladi; mavjud profillarda NULL — saytning odatdagi yashil ko‘rinishi.
BEGIN;

ALTER TABLE children ADD COLUMN design TEXT CHECK (design ~ '^[a-z]+-[a-z]+-(light|dark)-[a-z]+$' AND length(design) <= 60);

INSERT INTO schema_migrations (version) VALUES ('015_design');

COMMIT;
