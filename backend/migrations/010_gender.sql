-- O‘quvchining jinsi (o‘g‘il / qiz bola): ro‘yxatdan o‘tgandan keyin bir marta tanlanadi.
-- Faqat yangi ustun qo‘shiladi; mavjud profillarda NULL qoladi va o‘quvchi keyingi kirishda tanlaydi.
BEGIN;

ALTER TABLE children ADD COLUMN gender TEXT CHECK (gender IN ('boy', 'girl'));

INSERT INTO schema_migrations (version) VALUES ('010_gender');

COMMIT;
