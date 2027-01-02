// Ingliz tili, 2-sinf («Guess What! 2», S. Reed, K. Bentley; Cambridge University Press — O‘zbekiston uchun moslashtirilgan nashr).
// Har bir unit: lug‘at va grammatika darslari + har ikki unitdan keyin takrorlash (Review).
import { L } from "./l.js";

const q = (uz, ru, right, wrong, ex) => [L(uz, ru), right, wrong, ...(ex ? [ex] : [])];
/** «...» inglizcha qanday? */
const w = (uz, ru, right, wrong) => q(`«${uz}» inglizcha qanday?`, `«${ru}» по-английски?`, right, wrong);
const gap = (text, right, wrong) => q(`Bo‘sh joyni to‘ldiring: ${text}`, `Дополните: ${text}`, right, wrong);
const ok = (right, wrong) => q("To‘g‘ri gapni tanlang.", "Выберите правильное предложение.", right, wrong);
const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });
const review = (id, en) => ({ id, review: true, title: L(`Review: ${en}`, `Review: ${en}`) });

export default {
  id: "ingliz-tili-2",
  title: L("English", "English"),
  part: L("2-sinf", "2 класс"),
  grade: 2,
  subject: "english",
  authors: "Susannah Reed, Kay Bentley",
  sections: [
    {
      id: "units-0-2",
      title: L("Hello again! · Transportation · Pets", "Hello again! · Transportation · Pets"),
      topics: [
        t("hello", 1, "Hello again! Tanishuv va sonlar", "Hello again! Знакомство и числа", [
          gap("What’s your ...? I’m Leo.", "name", ["age", "pet"]),
          gap("How ... are you? I’m eight.", "old", ["big", "name"]),
          w("Opa-singil", "Сестра", "sister", ["brother", "friend"]),
          w("Do‘st", "Друг", "friend", ["sister", "teacher"]),
          q("«7» inglizcha qanday?", "«7» по-английски?", "seven", ["six", "eleven"]),
          gap("How do you ... your name? L-E-O.", "spell", ["read", "eat"]),
        ]),
        t("hello-grammar", 2, "Hello again! What’s this? What are these?", "Hello again! What’s this? What are these?", [
          gap("What’s this? ... a book.", "It’s", ["They’re", "She’s"]),
          gap("What are these? ... pencils.", "They’re", ["It’s", "He’s"]),
          gap("Who’s this? ... my sister.", "She’s", ["He’s", "They’re"]),
          gap("Who’s this? ... my brother.", "He’s", ["She’s", "They’re"]),
          ok("These are my friends.", ["This are my friends.", "These is my friends."]),
          w("Surat chizish (bo‘yoqlar bilan)", "Живопись", "painting", ["sculpture", "photography"]),
        ]),
        t("transport-vocab", 3, "Transportation. Transport", "Transportation. Транспорт", [
          w("Samolyot", "Самолёт", "plane", ["train", "boat"]),
          w("Poyezd", "Поезд", "train", ["truck", "tractor"]),
          w("Qayiq", "Лодка", "boat", ["bus", "plane"]),
          w("Yuk mashinasi", "Грузовик", "truck", ["car", "motorcycle"]),
          q("«Helicopter» nima?", "Что такое «helicopter»?", L("Vertolyot", "Вертолёт"), [L("Avtobus", "Автобус"), L("Traktor", "Трактор")]),
          q("Qaysi biri suvda yuradi?", "Что движется по воде?", "boat", ["car", "train"]),
        ]),
        t("transport-grammar", 4, "Transportation. I have / Does he have …?", "Transportation. I have / Does he have …?", [
          gap("I ... a car.", "have", ["has", "am"]),
          gap("She ... a boat.", "has", ["have", "is"]),
          gap("... he have a plane? Yes, he does.", "Does", ["Do", "Is"]),
          gap("Does she have a bus? No, she ...", "doesn’t", ["don’t", "isn’t"]),
          ok("He has a tractor.", ["He have a tractor.", "He a tractor has."]),
          gap("A plane goes in the ...", "air", ["water", "land"]),
        ]),
        t("pets-vocab", 5, "Pets. Odamlar va hayvonlar", "Pets. Люди и животные", [
          w("It", "Собака", "dog", ["cat", "fish"]),
          w("Sichqon", "Мышь", "mouse", ["frog", "dog"]),
          w("Qurbaqa", "Лягушка", "frog", ["fish", "cat"]),
          w("Chaqaloq", "Малыш", "baby", ["man", "boy"]),
          q("One mouse, two ...", "One mouse, two ...", "mice", ["mouses", "mouse"]),
          q("One woman, two ...", "One woman, two ...", "women", ["womans", "woman"]),
        ]),
        t("pets-grammar", 6, "Pets. It’s … / They’re …", "Pets. It’s … / They’re …", [
          q("«Big» so‘zining aksi qaysi?", "Какое слово противоположно «big»?", "small", ["old", "happy"]),
          q("«Happy» so‘zining aksi qaysi?", "Какое слово противоположно «happy»?", "sad", ["young", "big"]),
          gap("The dogs are big. ... big.", "They’re", ["It’s", "He’s"]),
          gap("The cat is small. ... small.", "It’s", ["They’re", "We’re"]),
          ok("The mice are small.", ["The mice is small.", "The mice small are."]),
          gap("Pets need food and ...", "water", ["cars", "books"]),
        ]),
        review("review-1", "Units 1–2"),
      ],
    },
    {
      id: "units-3-4",
      title: L("Clothes · Rooms", "Clothes · Rooms"),
      topics: [
        t("clothes-vocab", 7, "Clothes. Kiyimlar", "Clothes. Одежда", [
          w("Ko‘ylak (ayollar)", "Платье", "dress", ["shirt", "jeans"]),
          w("Paypoq", "Носки", "socks", ["shoes", "pants"]),
          w("Yubka", "Юбка", "skirt", ["shirt", "jacket"]),
          w("Kurtka", "Куртка", "jacket", ["dress", "T-shirt"]),
          q("Qaysi birini oyoqqa kiyamiz?", "Что надевают на ноги?", "shoes", ["jacket", "shirt"]),
          q("Jun kiyim qaysi materialdan?", "Из чего шерстяная одежда?", "wool", ["cotton", "silk"]),
        ]),
        t("clothes-grammar", 8, "Clothes. What are you wearing?", "Clothes. What are you wearing?", [
          gap("What are you ...?", "wearing", ["wear", "wears"]),
          gap("I’m ... a red T-shirt.", "wearing", ["wear", "wears"]),
          gap("... you wearing jeans? Yes, I am.", "Are", ["Do", "Is"]),
          gap("Are you wearing a skirt? No, I’m ...", "not", ["no", "don’t"]),
          ok("She’s wearing a dress.", ["She wearing a dress.", "She are wearing a dress."]),
          ok("I’m wearing blue pants.", ["I wearing pants blue.", "I’m wear blue pants."]),
        ]),
        t("rooms-vocab", 9, "Rooms. Xonalar va jihozlar", "Rooms. Комнаты и мебель", [
          w("Soat (devordagi)", "Часы (на стене)", "clock", ["lamp", "phone"]),
          w("Ko‘zgu", "Зеркало", "mirror", ["table", "closet"]),
          w("Stol", "Стол", "table", ["couch", "clock"]),
          w("Kitob javoni", "Книжный шкаф", "bookcase", ["mirror", "couch"]),
          q("«Lamp» nima?", "Что такое «lamp»?", L("Chiroq", "Лампа"), [L("Telefon", "Телефон"), L("Divan", "Диван")]),
          q("Qaysi biriga o‘tiramiz?", "На чём сидят?", "couch", ["mirror", "clock"]),
        ]),
        t("rooms-grammar", 10, "Rooms. There’s … / How many …?", "Rooms. There’s … / How many …?", [
          gap("There ... a lamp on the table.", "is", ["are", "am"]),
          gap("There ... two phones.", "are", ["is", "am"]),
          gap("How ... clocks are there?", "many", ["old", "big"]),
          ok("There are three books.", ["There is three books.", "There three are books."]),
          gap("The mirror is ... the wall.", "on", ["under", "in"]),
          w("Avtobus bekati", "Автобусная остановка", "bus stop", ["mailbox", "traffic light"]),
        ]),
        review("review-2", "Units 3–4"),
      ],
    },
    {
      id: "units-5-6",
      title: L("Meals · Activities", "Meals · Activities"),
      topics: [
        t("meals-vocab", 11, "Meals. Ovqatlar", "Meals. Еда", [
          w("Guruch", "Рис", "rice", ["peas", "fish"]),
          w("Kartoshka", "Картофель", "potatoes", ["carrots", "beans"]),
          w("Go‘sht", "Мясо", "meat", ["toast", "cereal"]),
          w("Sabzi", "Морковь", "carrots", ["sausages", "peas"]),
          q("Ertalabki ovqat inglizcha qanday?", "Как по-английски «завтрак»?", "breakfast", ["dinner", "lunch"]),
          q("Qaysi biri sabzavot?", "Какое слово — овощ?", "carrot", ["meat", "toast"]),
        ]),
        t("meals-grammar", 12, "Meals. He likes … / Does he like …?", "Meals. He likes … / Does he like …?", [
          gap("He ... rice.", "likes", ["like", "liking"]),
          gap("She ... like fish.", "doesn’t", ["don’t", "isn’t"]),
          gap("... she like peas?", "Does", ["Do", "Is"]),
          gap("Does he like meat? Yes, he ...", "does", ["do", "is"]),
          ok("My sister likes toast.", ["My sister like toast.", "My sister likes is toast."]),
          gap("I ... cereal for breakfast.", "have", ["has", "am"]),
        ]),
        t("activities-vocab", 13, "Activities. Mashg‘ulotlar", "Activities. Занятия", [
          w("Varrak uchirish", "Запускать воздушного змея", "fly a kite", ["ride a horse", "play tennis"]),
          w("Ot minish", "Кататься на лошади", "ride a horse", ["take photographs", "roller-skate"]),
          w("Suratga olish", "Фотографировать", "take photographs", ["play baseball", "fly a kite"]),
          gap("I ... basketball.", "play", ["ride", "fly"]),
          q("Tennis uchun nima kerak?", "Что нужно для тенниса?", "racket", ["bat", "kite"]),
          q("Qaysi biri to‘p bilan o‘ynaladi?", "Во что играют с мячом?", "basketball", ["roller-skating", "photography"]),
        ]),
        t("activities-grammar", 14, "Activities. I like playing …", "Activities. I like playing …", [
          gap("I like ... tennis.", "playing", ["plays", "played"]),
          gap("She likes ... a horse.", "riding", ["rides", "ride"]),
          gap("... you like flying a kite?", "Do", ["Does", "Are"]),
          gap("Does he like roller-skating? No, he ...", "doesn’t", ["don’t", "isn’t"]),
          ok("He likes taking photographs.", ["He like taking photographs.", "He likes takes photographs."]),
          gap("I ... like playing baseball.", "don’t", ["doesn’t", "isn’t"]),
        ]),
        review("review-3", "Units 5–6"),
      ],
    },
    {
      id: "units-7-8",
      title: L("In town · On the farm", "In town · On the farm"),
      topics: [
        t("town-vocab", 15, "In town. Shaharda", "In town. В городе", [
          w("Maktab", "Школа", "school", ["park", "café"]),
          w("Kitob do‘koni", "Книжный магазин", "bookstore", ["toy store", "supermarket"]),
          w("Ko‘cha", "Улица", "street", ["school", "playground"]),
          q("Kinoni qayerda ko‘ramiz?", "Где смотрят кино?", "movie theater", ["toy store", "clothing store"]),
          q("Shifokor qayerda ishlaydi?", "Где работает врач?", "hospital", ["fire station", "café"]),
          q("«Playground» nima?", "Что такое «playground»?", L("Bolalar maydonchasi", "Детская площадка"), [L("Shifoxona", "Больница"), L("Bozor", "Рынок")]),
        ]),
        t("town-grammar", 16, "In town. Is there a …? Where is it?", "In town. Is there a …? Where is it?", [
          gap("Is ... a park? Yes, there is.", "there", ["it", "they"]),
          gap("Is there a café? No, there ...", "isn’t", ["aren’t", "doesn’t"]),
          w("Yonida", "Рядом с", "next to", ["behind", "between"]),
          w("Orqasida", "Позади", "behind", ["in front of", "next to"]),
          gap("The café is ... the school and the park.", "between", ["next", "in"]),
          ok("The park is next to the school.", ["The park next is to the school.", "The park are next to the school."]),
        ]),
        t("farm-vocab", 17, "On the farm. Fermada", "On the farm. На ферме", [
          w("Sigir", "Корова", "cow", ["goat", "horse"]),
          w("O‘rdak", "Утка", "duck", ["donkey", "sheep"]),
          w("Qo‘y", "Овца", "sheep", ["goat", "cow"]),
          w("Eshak", "Осёл", "donkey", ["duck", "horse"]),
          q("O‘rdak qayerda suzadi?", "Где плавает утка?", "pond", ["barn", "field"]),
          q("«Barn» nima?", "Что такое «barn»?", L("Molxona", "Хлев"), [L("Hovuz", "Пруд"), L("Dala", "Поле")]),
        ]),
        t("farm-grammar", 18, "On the farm. What’s the duck doing?", "On the farm. What’s the duck doing?", [
          gap("What’s the duck ...? It’s swimming.", "doing", ["do", "does"]),
          gap("The cat ... sleeping.", "is", ["are", "am"]),
          gap("... the horse running? Yes, it is.", "Is", ["Does", "Are"]),
          gap("Is the cow eating? No, it ...", "isn’t", ["doesn’t", "aren’t"]),
          ok("The goat is jumping.", ["The goat jumping is.", "The goat are jumping."]),
          gap("We ... seeds in the ground.", "plant", ["drink", "wear"]),
        ]),
        review("review-4", "Units 7–8"),
      ],
    },
  ],
};
