// Ingliz tili, 4-sinf (S. Reed, K. Bentley; Cambridge University Press — O‘zbekiston uchun moslashtirilgan nashr).
// Har bir unit: lug‘at (Vocabulary) va grammatika (Grammar) darslari + takrorlash (Review).
import { L } from "./l.js";

/** Savol: [o‘zbekcha, ruscha] ko‘rsatma + inglizcha javoblar. */
const q = (uz, ru, right, wrong, ex) => [L(uz, ru), right, wrong, ...(ex ? [ex] : [])];
const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });
const review = (id, en) => ({ id, review: true, title: L(`Review: ${en}`, `Review: ${en}`) });

export default {
  id: "ingliz-tili-4",
  title: L("English", "English"),
  part: L("4-sinf", "4 класс"),
  grade: 4,
  subject: "english",
  authors: "Susannah Reed, Kay Bentley",
  sections: [
    {
      id: "units-0-2",
      title: L("Welcome back! · Fun sports · Around town", "Welcome back! · Fun sports · Around town"),
      topics: [
        t("welcome-vocab", 1, "Welcome back! Tashqi ko‘rinish", "Welcome back! Внешность", [
          q("«Jingalak soch» inglizcha qanday?", "«Кудрявые волосы» по-английски?", "curly hair", ["straight hair", "fair hair"]),
          q("«To‘g‘ri (tekis) soch» inglizcha qanday?", "«Прямые волосы» по-английски?", "straight hair", ["curly hair", "red hair"]),
          q("«Ko‘zoynak» inglizcha qanday?", "«Очки» по-английски?", "glasses", ["eyes", "hair"]),
          q("Savolni to‘ldiring: What does she ... like?", "Дополните: What does she ... like?", "look", ["looks", "see"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "He has blue eyes.", ["He have blue eyes.", "He is blue eyes."]),
          q("«Bo‘yingiz qancha?» inglizcha qanday?", "«Какого ты роста?» по-английски?", "How tall are you?", ["How old are you?", "How are you?"]),
        ]),
        t("sports-vocab", 2, "Fun sports. Sport turlari", "Fun sports. Виды спорта", [
          q("«Baliq ovi» inglizcha qanday?", "«Рыбалка» по-английски?", "fishing", ["sailing", "skiing"]),
          q("«Konkida uchish» inglizcha qanday?", "«Катание на коньках» по-английски?", "ice-skating", ["skateboarding", "bowling"]),
          q("«Chang‘ida uchish» inglizcha qanday?", "«Катание на лыжах» по-английски?", "skiing", ["sailing", "kayaking"]),
          q("«Yelkanli qayiqda suzish» inglizcha qanday?", "«Парусный спорт» по-английски?", "sailing", ["fishing", "snowboarding"]),
          q("«Tog‘ velosipedi» inglizcha qanday?", "«Горный велосипед» по-английски?", "mountain biking", ["skateboarding", "bowling"]),
        ]),
        t("sports-grammar", 3, "Fun sports. I’m good at ...", "Fun sports. I’m good at ...", [
          q("Bo‘sh joyni to‘ldiring: I’m very good ... skiing.", "Дополните: I’m very good ... skiing.", "at", ["in", "on"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "She isn’t very good at bowling.", ["She not good at bowling.", "She aren’t good at bowling."]),
          q("«Are you good at playing the guitar?» — qisqa javob (ha).", "Короткий ответ (да).", "Yes, I am.", ["Yes, I do.", "Yes, I is."]),
          q("Savolni to‘ldiring: What ... you good at?", "Дополните: What ... you good at?", "are", ["is", "do"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "I’m good at making movies.", ["I’m good at make movies.", "I good at making movies."]),
        ]),
        t("town-vocab", 4, "Around town. Shaharda", "Around town. В городе", [
          q("«Muzey» inglizcha qanday?", "«Музей» по-английски?", "museum", ["hotel", "bank"]),
          q("«Svetofor» inglizcha qanday?", "«Светофор» по-английски?", "traffic light", ["crosswalk", "square"]),
          q("«Piyodalar o‘tish joyi» inglizcha qanday?", "«Пешеходный переход» по-английски?", "crosswalk", ["bus station", "subway station"]),
          q("«Savdo markazi» inglizcha qanday?", "«Торговый центр» по-английски?", "shopping mall", ["restaurant", "museum"]),
          q("«Metro bekati» inglizcha qanday?", "«Станция метро» по-английски?", "subway station", ["bus station", "hotel"]),
        ]),
        t("town-grammar", 5, "Around town. Where’s the ...?", "Around town. Where’s the ...?", [
          q("«Qarshisida» ma’nosidagi ibora qaysi?", "Какое выражение значит «напротив»?", "across from", ["close to", "far from"]),
          q("«Yaqinida» ma’nosidagi ibora qaysi?", "Какое выражение значит «рядом с»?", "close to", ["far from", "above"]),
          q("«Chapga buriling» inglizcha qanday?", "«Поверните налево» по-английски?", "Turn left.", ["Turn right.", "Go straight ahead."]),
          q("«To‘g‘riga yuring» inglizcha qanday?", "«Идите прямо» по-английски?", "Go straight ahead.", ["Stop!", "Turn left."]),
          q("Samolyot maydon ustida: The plane is ... the square.", "Самолёт над площадью: The plane is ... the square.", "above", ["below", "across from"]),
        ]),
        review("review-1-2", "Units 1 and 2"),
      ],
    },
    {
      id: "units-3-4",
      title: L("Jobs · Animals", "Jobs · Animals"),
      topics: [
        t("jobs-vocab", 6, "Kasblar", "Профессии", [
          q("«Hamshira» inglizcha qanday?", "«Медсестра» по-английски?", "nurse", ["doctor", "vet"]),
          q("«Veterinar» inglizcha qanday?", "«Ветеринар» по-английски?", "vet", ["pilot", "actor"]),
          q("«Rassom» inglizcha qanday?", "«Художник» по-английски?", "artist", ["singer", "actor"]),
          q("«Uchuvchi» inglizcha qanday?", "«Лётчик» по-английски?", "pilot", ["bus driver", "nurse"]),
          q("«Avtobus haydovchisi» inglizcha qanday?", "«Водитель автобуса» по-английски?", "bus driver", ["businessman", "pilot"]),
        ]),
        t("jobs-grammar", 7, "What does he do? I want to be ...", "What does he do? I want to be ...", [
          q("Savolni to‘ldiring: What ... he do?", "Дополните: What ... he do?", "does", ["do", "is"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "She works in a studio.", ["She work in a studio.", "She working in a studio."]),
          q("Bo‘sh joyni to‘ldiring: I want ... a pilot.", "Дополните: I want ... a pilot.", "to be", ["be", "being"]),
          q("Bo‘sh joyni to‘ldiring: He wants to be ... artist.", "Дополните: He wants to be ... artist.", "an", ["a", "the a"]),
          q("«Do you want to be a pilot?» — qisqa javob (yo‘q).", "Короткий ответ (нет).", "No, I don’t.", ["No, I’m not.", "No, I doesn’t."]),
        ]),
        t("animals-vocab", 8, "Hayvonlar", "Животные", [
          q("«Kenguru» inglizcha qanday?", "«Кенгуру» по-английски?", "kangaroo", ["koala", "gorilla"]),
          q("«To‘tiqush» inglizcha qanday?", "«Попугай» по-английски?", "parrot", ["penguin", "owl"]),
          q("«Boyo‘g‘li (ukki)» inglizcha qanday?", "«Сова» по-английски?", "owl", ["bat", "bear"]),
          q("«Ko‘rshapalak» inglizcha qanday?", "«Летучая мышь» по-английски?", "bat", ["jaguar", "panda"]),
          q("«Ayiq» inglizcha qanday?", "«Медведь» по-английски?", "bear", ["parrot", "koala"]),
        ]),
        t("animals-grammar", 9, "Bigger than ... Qiyosiy daraja", "Bigger than ... Сравнительная степень", [
          q("«big» so‘zining qiyosiy darajasi?", "Сравнительная степень «big»?", "bigger", ["biger", "more big"]),
          q("«noisy» so‘zining qiyosiy darajasi?", "Сравнительная степень «noisy»?", "noisier", ["noisyer", "more noisy"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "Gorillas are bigger than pandas.", ["Gorillas are big than pandas.", "Gorillas bigger then pandas."]),
          q("«Are giraffes taller than penguins?» — qisqa javob (ha).", "Короткий ответ (да).", "Yes, they are.", ["Yes, they do.", "Yes, it is."]),
          q("«fast»ning qiyosiy darajasi?", "Сравнительная степень «fast»?", "faster", ["more fast", "fastter"]),
        ]),
        review("review-3-4", "Units 3 and 4"),
      ],
    },
    {
      id: "units-5-6",
      title: L("Food and drink · Health matters", "Food and drink · Health matters"),
      topics: [
        t("food-vocab", 10, "Ovqat va ichimliklar", "Еда и напитки", [
          q("«Sho‘rva» inglizcha qanday?", "«Суп» по-английски?", "soup", ["salad", "pasta"]),
          q("«Yong‘oqlar» inglizcha qanday?", "«Орехи» по-английски?", "nuts", ["chips", "cookies"]),
          q("«Pechene» inglizcha qanday?", "«Печенье» по-английски?", "cookie", ["yogurt", "tea"]),
          q("«Qatiq (yogurt)» inglizcha qanday?", "«Йогурт» по-английски?", "yogurt", ["soup", "coffee"]),
          q("«Salat» inglizcha qanday?", "«Салат» по-английски?", "salad", ["pizza", "nuts"]),
        ]),
        t("food-grammar", 11, "Always / usually / sometimes / never", "Always / usually / sometimes / never", [
          q("«Har doim» ma’nosidagi so‘z?", "Слово со значением «всегда»?", "always", ["never", "sometimes"]),
          q("«Hech qachon» ma’nosidagi so‘z?", "Слово со значением «никогда»?", "never", ["usually", "always"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "She always has vegetables for dinner.", ["She always have vegetables for dinner.", "She has always vegetables for dinner."]),
          q("Savolni to‘ldiring: How ... do you have soup for lunch?", "Дополните: How ... do you have soup for lunch?", "often", ["many", "much"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "I sometimes have pizza.", ["I have sometimes pizza.", "I sometimes has pizza."]),
        ]),
        t("health-vocab", 12, "Health matters. Kasalliklar", "Health matters. Болезни", [
          q("«Qorin og‘rig‘i» inglizcha qanday?", "«Боль в животе» по-английски?", "stomachache", ["headache", "toothache"]),
          q("«Bosh og‘rig‘i» inglizcha qanday?", "«Головная боль» по-английски?", "headache", ["earache", "cold"]),
          q("«Tish og‘rig‘i» inglizcha qanday?", "«Зубная боль» по-английски?", "toothache", ["stomachache", "cough"]),
          q("«Yo‘tal» inglizcha qanday?", "«Кашель» по-английски?", "cough", ["cold", "fever"]),
          q("«Shamollash» inglizcha qanday?", "«Простуда» по-английски?", "cold", ["hot", "cough"]),
        ]),
        t("health-grammar", 13, "What’s the matter?", "What’s the matter?", [
          q("«Senga nima bo‘ldi?» inglizcha qanday?", "«Что случилось?» по-английски?", "What’s the matter?", ["What’s your name?", "What time is it?"]),
          q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", "He has a headache.", ["He have a headache.", "He is a headache."]),
          q("«Do you have a stomachache?» — qisqa javob (ha).", "Короткий ответ (да).", "Yes, I do.", ["Yes, I am.", "Yes, I have."]),
          q("«Can you play basketball today?» — kasal bo‘lsangiz qanday javob berasiz?", "Как ответить, если болеешь?", "No, I can’t. I have a cold.", ["Yes, I can. I have a cold.", "No, I don’t. I am cold."]),
          q("Bo‘sh joyni to‘ldiring: She ... a cough.", "Дополните: She ... a cough.", "has", ["have", "is"]),
        ]),
        review("review-5-6", "Units 5 and 6"),
      ],
    },
    {
      id: "units-7-8",
      title: L("My house · Weather", "My house · Weather"),
      topics: [
        t("house-vocab", 14, "Uy. Qavatlar va xonalar", "Дом. Этажи и комнаты", [
          q("«Lift» inglizcha qanday?", "«Лифт» по-английски?", "elevator", ["stairs", "roof"]),
          q("«Zinapoya» inglizcha qanday?", "«Лестница» по-английски?", "stairs", ["attic", "garage"]),
          q("«Tom (uyning tepasi)» inglizcha qanday?", "«Крыша» по-английски?", "roof", ["basement", "floor"]),
          q("«Yerto‘la» inglizcha qanday?", "«Подвал» по-английски?", "basement", ["attic", "elevator"]),
          q("«Uchinchi qavat» inglizcha qanday?", "«Третий этаж» по-английски?", "third floor", ["three floor", "second floor"]),
        ]),
        t("house-grammar", 15, "Where were you? Was / were", "Where were you? Was / were", [
          q("Bo‘sh joyni to‘ldiring: Where ... you yesterday morning?", "Дополните: Where ... you yesterday morning?", "were", ["was", "are"]),
          q("Bo‘sh joyni to‘ldiring: I ... in the kitchen.", "Дополните: I ... in the kitchen.", "was", ["were", "am be"]),
          q("«Were you at home last night?» — qisqa javob (yo‘q).", "Короткий ответ (нет).", "No, I wasn’t.", ["No, I weren’t.", "No, I don’t."]),
          q("Bo‘sh joyni to‘ldiring: They ... at school.", "Дополните: They ... at school.", "were", ["was", "is"]),
          q("«Kecha» inglizcha qanday?", "«Вчера» по-английски?", "yesterday", ["tomorrow", "today"]),
        ]),
        t("weather-vocab", 16, "Ob-havo", "Погода", [
          q("«Quyoshli» inglizcha qanday?", "«Солнечно» по-английски?", "sunny", ["snowy", "foggy"]),
          q("«Qorli» inglizcha qanday?", "«Снежно» по-английски?", "snowy", ["rainy", "windy"]),
          q("«Bulutli» inglizcha qanday?", "«Облачно» по-английски?", "cloudy", ["sunny", "hot"]),
          q("«Tumanli» inglizcha qanday?", "«Туманно» по-английски?", "foggy", ["cloudy", "warm"]),
          q("«Shamolli» inglizcha qanday?", "«Ветрено» по-английски?", "windy", ["rainy", "cold"]),
        ]),
        t("weather-grammar", 17, "It was cold yesterday", "It was cold yesterday", [
          q("Bo‘sh joyni to‘ldiring: It ... cold and rainy yesterday.", "Дополните: It ... cold and rainy yesterday.", "was", ["is", "were"]),
          q("Bo‘sh joyni to‘ldiring: It ... hot and sunny today.", "Дополните: It ... hot and sunny today.", "is", ["was", "were"]),
          q("«Was it hot on Monday?» — qisqa javob (ha).", "Короткий ответ (да).", "Yes, it was.", ["Yes, it is.", "Yes, it were."]),
          q("Qishda ob-havo odatda qanday?", "Какая обычно погода зимой?", "cold and snowy", ["hot and sunny", "warm and sunny"]),
          q("«Iliq» inglizcha qanday?", "«Тепло» по-английски?", "warm", ["cold", "windy"]),
        ]),
        review("review-7-8", "Units 7 and 8"),
      ],
    },
  ],
};
