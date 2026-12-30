// Ingliz tili, 3-sinf (S. Reed, K. Bentley; Cambridge University Press — O‘zbekiston uchun moslashtirilgan nashr).
// Har bir unit: lug‘at (Vocabulary) va grammatika (Grammar) darslari + har ikki unitdan keyin takrorlash (Review).
import { L } from "./l.js";

const q = (uz, ru, right, wrong, ex) => [L(uz, ru), right, wrong, ...(ex ? [ex] : [])];
/** «...» inglizcha qanday? */
const w = (uz, ru, right, wrong) => q(`«${uz}» inglizcha qanday?`, `«${ru}» по-английски?`, right, wrong);
const gap = (text, right, wrong) => q(`Bo‘sh joyni to‘ldiring: ${text}`, `Дополните: ${text}`, right, wrong);
const ok = (right, wrong) => q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", right, wrong);
const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });
const review = (id, en) => ({ id, review: true, title: L(`Review: ${en}`, `Review: ${en}`) });

export default {
  id: "ingliz-tili-3",
  title: L("English", "English"),
  part: L("3-sinf", "3 класс"),
  grade: 3,
  subject: "english",
  authors: "Susannah Reed, Kay Bentley",
  sections: [
    {
      id: "units-0-2",
      title: L("Welcome · In the yard · At school", "Welcome · In the yard · At school"),
      topics: [
        t("welcome", 1, "Welcome. Oylar va tug‘ilgan kun", "Welcome. Месяцы и день рождения", [
          w("Yanvar", "Январь", "January", ["June", "July"]),
          w("Dekabr", "Декабрь", "December", ["October", "September"]),
          q("Martdan keyin qaysi oy keladi?", "Какой месяц идёт после марта?", "April", ["May", "February"]),
          gap("When’s your ...? It’s in December.", "birthday", ["name", "pet"]),
          gap("My birthday is ... May.", "in", ["on", "at"]),
          q("«How old are you?» savoliga javob qaysi?", "Какой ответ на «How old are you?»", "I’m nine.", ["I’m fine.", "I’m Anna."]),
        ]),
        t("yard-vocab", 2, "In the yard. Hovlida", "In the yard. Во дворе", [
          w("Kapalak", "Бабочка", "butterfly", ["caterpillar", "snail"]),
          w("Toshbaqa", "Черепаха", "turtle", ["rabbit", "guinea pig"]),
          w("Barg", "Лист", "leaf", ["tree", "grass"]),
          w("Shilliqqurt", "Улитка", "snail", ["butterfly", "rabbit"]),
          w("Quyon", "Кролик", "rabbit", ["turtle", "caterpillar"]),
          w("O‘t, maysa", "Трава", "grass", ["flower", "tree"]),
        ]),
        t("yard-grammar", 3, "In the yard. What’s that? What are those?", "In the yard. What’s that? What are those?", [
          gap("What’s ...? It’s a snake.", "that", ["those", "these are"]),
          gap("What are ...? They’re leaves.", "those", ["that", "this"]),
          gap("Tom has a rabbit. ... pet is big.", "His", ["Her", "Our"]),
          gap("Lily has a turtle. ... pet is small.", "Her", ["His", "Their"]),
          q("«leaf» so‘zining ko‘pligi qaysi?", "Множественное число слова «leaf»?", "leaves", ["leafs", "leafes"]),
          ok("They’re flowers.", ["They’s flowers.", "They flowers."]),
        ]),
        t("school-vocab", 4, "At school. Maktabda", "At school. В школе", [
          w("Kutubxona", "Библиотека", "library", ["gym", "cafeteria"]),
          w("Oshxona (maktabda)", "Столовая", "cafeteria", ["reception", "library"]),
          w("Sport zali", "Спортзал", "gym", ["art room", "classroom"]),
          w("O‘yin maydonchasi", "Игровая площадка", "playground", ["science lab", "music room"]),
          q("Where do you read books?", "Where do you read books?", "in the library", ["in the gym", "on the sports field"]),
          w("Sinf xonasi", "Классная комната", "classroom", ["playground", "reception"]),
        ]),
        t("school-grammar", 5, "At school. Where are they? What are you doing?", "At school. Where are they? What are you doing?", [
          gap("Where ... they? They’re in the gym.", "are", ["is", "do"]),
          gap("What are you ...? We’re playing baseball.", "doing", ["do", "does"]),
          gap("They’re ... the sports field.", "on", ["in", "at the"]),
          ok("We’re playing music.", ["We playing music.", "We’re play music."]),
          gap("I’m ... a book in the library.", "reading", ["read", "reads"]),
          q("Qaysi materialni qayta ishlash mumkin?", "Что можно переработать?", "paper", ["food", "water"]),
        ]),
        review("review-1-2", "Units 1 and 2"),
      ],
    },
    {
      id: "units-3-4",
      title: L("School days · My day", "School days · My day"),
      topics: [
        t("days-vocab", 6, "School days. Hafta kunlari", "School days. Дни недели", [
          w("Dushanba", "Понедельник", "Monday", ["Sunday", "Friday"]),
          w("Chorshanba", "Среда", "Wednesday", ["Tuesday", "Thursday"]),
          w("Shanba", "Суббота", "Saturday", ["Sunday", "Monday"]),
          q("Payshanbadan keyin qaysi kun keladi?", "Какой день идёт после четверга?", "Friday", ["Tuesday", "Wednesday"]),
          q("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?", "Tuesday", ["Tusday", "Teusday"]),
          q("Haftada necha kun bor?", "Сколько дней в неделе?", "seven", ["five", "ten"]),
        ]),
        t("days-grammar", 7, "School days. Do we have science on Tuesday?", "School days. Do we have science on Tuesday?", [
          gap("Do we have science ... Tuesday?", "on", ["in", "at"]),
          q("«Do we have math on Monday?» — qisqa javob (ha).", "Короткий ответ (да): «Do we have math on Monday?»", "Yes, we do.", ["Yes, we are.", "Yes, we have do."]),
          gap("She ... swimming club after school.", "has", ["have", "having"]),
          gap("What club ... he have after school?", "does", ["do", "is"]),
          ok("No, we don’t.", ["No, we aren’t do.", "No, we not."]),
          q("Tunda faol hayvonlar inglizcha qanday ataladi?", "Как называют ночных животных?", "nocturnal", ["domestic", "small"]),
        ]),
        t("myday-vocab", 8, "My day. Kun tartibi", "My day. Распорядок дня", [
          w("Uyg‘onib turmoq", "Вставать", "get up", ["go to bed", "get dressed"]),
          w("Kiyinmoq", "Одеваться", "get dressed", ["get up", "take a shower"]),
          w("Nonushta qilmoq", "Завтракать", "have breakfast", ["have dinner", "have lunch"]),
          w("Tishimni yuvmoq", "Чистить зубы", "brush my teeth", ["take a shower", "go home"]),
          w("Uxlashga yotmoq", "Ложиться спать", "go to bed", ["go to school", "get up"]),
          w("Kechki ovqat yemoq", "Ужинать", "have dinner", ["have breakfast", "have lunch"]),
        ]),
        t("myday-grammar", 9, "My day. What time do you get up?", "My day. What time do you get up?", [
          gap("I get up ... seven o’clock.", "at", ["on", "in"]),
          gap("What time ... you get up?", "do", ["are", "does"]),
          q("7:30 inglizcha qanday aytiladi?", "Как сказать по-английски 7:30?", "seven thirty", ["seven thirteen", "eight thirty"]),
          q("«I get up at seven.» — «Men ham» qanday aytiladi?", "«I get up at seven.» — как сказать «Я тоже»?", "So do I.", ["So am I.", "I don’t."]),
          gap("What ... is it? It’s eight o’clock.", "time", ["day", "color"]),
          ok("I have lunch at one o’clock.", ["I has lunch at one o’clock.", "I have lunch on one o’clock."]),
        ]),
        review("review-3-4", "Units 3 and 4"),
      ],
    },
    {
      id: "units-5-6",
      title: L("Home time · Hobbies", "Home time · Hobbies"),
      topics: [
        t("home-vocab", 10, "Home time. Uydagi ishlar", "Home time. Домашние дела", [
          w("Idish yuvmoq", "Мыть посуду", "do the dishes", ["do homework", "make a cake"]),
          w("Televizor ko‘rmoq", "Смотреть телевизор", "watch TV", ["read a book", "listen to music"]),
          w("Mashina yuvmoq", "Мыть машину", "wash the car", ["make a cake", "drink juice"]),
          w("Musiqa tinglamoq", "Слушать музыку", "listen to music", ["watch TV", "play on the computer"]),
          w("Uy vazifasini qilmoq", "Делать домашнее задание", "do homework", ["do the dishes", "wash the car"]),
          w("Tort pishirmoq", "Делать торт", "make a cake", ["eat a sandwich", "drink juice"]),
        ]),
        t("home-grammar", 11, "Home time. He likes / doesn’t like reading", "Home time. He likes / doesn’t like reading", [
          gap("He ... like reading books.", "doesn’t", ["don’t", "isn’t"]),
          gap("She likes ... TV.", "watching", ["watch", "watches"]),
          gap("... he enjoy doing the dishes?", "Does", ["Do", "Is"]),
          q("«Does she like music?» — qisqa javob (yo‘q).", "Короткий ответ (нет): «Does she like music?»", "No, she doesn’t.", ["No, she don’t.", "No, she isn’t."]),
          ok("He enjoys making cakes.", ["He enjoy making cakes.", "He enjoys make cakes."]),
        ]),
        t("hobbies-vocab", 12, "Hobbies. Qiziqishlar", "Hobbies. Увлечения", [
          w("Gitara chalmoq", "Играть на гитаре", "play the guitar", ["play the piano", "play badminton"]),
          w("Karate bilan shug‘ullanmoq", "Заниматься карате", "do karate", ["do gymnastics", "make movies"]),
          w("Voleybol o‘ynamoq", "Играть в волейбол", "play volleyball", ["play Ping-Pong", "play badminton"]),
          w("Model yasamoq", "Делать модели", "make models", ["make movies", "do karate"]),
          w("Pianino chalmoq", "Играть на пианино", "play the piano", ["play the recorder", "play the guitar"]),
          w("Gimnastika bilan shug‘ullanmoq", "Заниматься гимнастикой", "do gymnastics", ["do karate", "play volleyball"]),
        ]),
        t("hobbies-grammar", 13, "Hobbies. She does karate on Sundays", "Hobbies. She does karate on Sundays", [
          gap("She ... karate on Sundays.", "does", ["do", "doing"]),
          gap("He ... the piano every day.", "plays", ["play", "playing"]),
          gap("Does she ... gymnastics in the evening?", "do", ["does", "doing"]),
          gap("He plays volleyball ... the morning.", "in", ["on", "at"]),
          ok("Yes, she does.", ["Yes, she do.", "Yes, she is does."]),
          q("Gitara qanday cholg‘u asbobi?", "Какой инструмент гитара?", "string instrument", ["wind instrument", "percussion instrument"]),
        ]),
        review("review-5-6", "Units 5 and 6"),
      ],
    },
    {
      id: "units-7-8",
      title: L("At the market · At the beach", "At the market · At the beach"),
      topics: [
        t("market-vocab", 14, "At the market. Bozorda", "At the market. На рынке", [
          w("Tarvuz", "Арбуз", "watermelon", ["coconut", "lemon"]),
          w("Uzum", "Виноград", "grapes", ["pears", "limes"]),
          w("Nok", "Груша", "pear", ["mango", "onion"]),
          w("Pomidor", "Помидор", "tomato", ["onion", "pineapple"]),
          w("Piyoz", "Лук", "onion", ["tomato", "lime"]),
          w("Ananas", "Ананас", "pineapple", ["coconut", "watermelon"]),
        ]),
        t("market-grammar", 15, "At the market. There are some / aren’t any", "At the market. There are some / aren’t any", [
          gap("There are ... tomatoes.", "some", ["any", "a"]),
          gap("There aren’t ... limes.", "any", ["some", "a"]),
          gap("... there any pears?", "Are", ["Is", "Do"]),
          q("«Are there any onions?» — qisqa javob (ha).", "Короткий ответ (да): «Are there any onions?»", "Yes, there are.", ["Yes, they are there is.", "Yes, there is any."]),
          q("«Uzum juda ko‘p» gapi qaysi?", "Как сказать «Винограда очень много»?", "There are lots of grapes.", ["There aren’t any grapes.", "There is a grape."]),
          q("Sabzining qaysi qismini yeymiz?", "Какую часть моркови мы едим?", "root", ["leaf", "flower"]),
        ]),
        t("beach-vocab", 16, "At the beach. Dengiz bo‘yida", "At the beach. На пляже", [
          w("Quyosh", "Солнце", "sun", ["sand", "shell"]),
          w("Sochiq", "Полотенце", "towel", ["shorts", "burger"]),
          w("Chig‘anoq", "Ракушка", "shell", ["ocean", "sun"]),
          w("Quyosh ko‘zoynagi", "Солнечные очки", "sunglasses", ["swimsuit", "fries"]),
          w("Qum", "Песок", "sand", ["sun", "towel"]),
          w("Cho‘milish kiyimi", "Купальник", "swimsuit", ["shorts", "sunglasses"]),
        ]),
        t("beach-grammar", 17, "At the beach. Whose jacket is this?", "At the beach. Whose jacket is this?", [
          gap("... jacket is this? It’s mine.", "Whose", ["Who", "Which is"]),
          gap("Whose shoes are ...? They’re Sally’s.", "these", ["this", "that"]),
          q("«Bu meniki» inglizcha qanday?", "«Это моё» по-английски?", "It’s mine.", ["It’s my.", "It’s me."]),
          gap("... towel is theirs? The purple one.", "Which", ["Who", "Where"]),
          ok("They’re Sally’s.", ["They’re Sally.", "They’s Sally’s."]),
          gap("This hat is my dad’s. It’s ....", "his", ["hers", "theirs"]),
        ]),
        review("review-7-8", "Units 7 and 8"),
      ],
    },
  ],
};
