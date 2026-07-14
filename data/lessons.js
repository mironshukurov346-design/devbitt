// Learn bo'limi uchun kurs ma'lumotlari.
// Hozircha bitta kurs: "Kompyuter asoslari" — HTML, CSS, JavaScript va TypeScript bo'limlari.

export const COURSE = {
  id: "kompyuter-asoslari",
  title: "Kompyuter asoslari",
  description: "Veb-sahifalar qanday quriladi — HTML va CSS bilan tanishing.",
  units: [
    {
      id: "html",
      title: "HTML asoslari",
      subtitle: "Veb-sahifaning skeletini qurishni o'rganing",
      color: "#58CC02",
      colorDark: "#46A302",
      icon: "code",
      lessons: [
        {
          id: "html-1",
          title: "HTML nima?",
          icon: "sparkles",
          questions: [
            {
              prompt: "HTML nimaning qisqartmasi?",
              code: null,
              options: [
                "HyperText Markup Language",
                "High Tech Modern Language",
                "Home Tool Markup Language",
                "Hyperlink Text Model Language",
              ],
              answer: 0,
              explain:
                "HTML — HyperText Markup Language, ya'ni veb-sahifalarning tuzilishini belgilaydigan belgilash tili.",
            },
            {
              prompt: "Har bir HTML hujjati odatda qaysi teg bilan boshlanadi?",
              code: null,
              options: ["<html>", "<!DOCTYPE html>", "<head>", "<start>"],
              answer: 1,
              explain:
                "<!DOCTYPE html> brauzerga hujjat HTML5 formatida ekanini bildiradi va eng birinchi qatorda yoziladi.",
            },
            {
              prompt: "Sahifada ko'rinadigan barcha kontent qaysi teg ichida joylashadi?",
              code: "<html>\n  <head>...</head>\n  <___>\n    <h1>Salom</h1>\n  </___>\n</html>",
              options: ["<content>", "<main>", "<body>", "<view>"],
              answer: 2,
              explain: "<body> tegi sahifada foydalanuvchiga ko'rinadigan barcha kontentni o'z ichiga oladi.",
            },
          ],
        },
        {
          id: "html-2",
          title: "Teglar va elementlar",
          icon: "tags",
          questions: [
            {
              prompt: "Quyidagi kod nechta HTML elementidan iborat?",
              code: "<p>Salom, dunyo!</p>",
              options: ["1", "2", "3", "0"],
              answer: 0,
              explain: "<p>...</p> — bu bitta element: ochuvchi teg, kontent va yopuvchi teg.",
            },
            {
              prompt: "Qaysi teg o'zini yopmaydi (self-closing)?",
              code: null,
              options: ["<p>", "<div>", "<img>", "<span>"],
              answer: 2,
              explain: "<img> — bo'sh element (void element), unga yopuvchi teg kerak emas: <img src=\"...\" />.",
            },
            {
              prompt: "Bu kodda xatolik bormi?",
              code: "<h1>Sarlavha</p>",
              options: [
                "Yo'q, hammasi to'g'ri",
                "Ha, ochuvchi va yopuvchi teglar mos kelmayapti",
                "Ha, h1 tegi mavjud emas",
                "Ha, matn juda uzun",
              ],
              answer: 1,
              explain: "Ochuvchi teg <h1>, lekin yopuvchi teg </p> — ular bir xil bo'lishi kerak: <h1>...</h1>.",
            },
          ],
        },
        {
          id: "html-3",
          title: "Matn va sarlavhalar",
          icon: "text",
          questions: [
            {
              prompt: "Eng katta sarlavha darajasi qaysi teg?",
              code: null,
              options: ["<h6>", "<h1>", "<head>", "<title>"],
              answer: 1,
              explain: "<h1> — eng muhim va odatda eng katta sarlavha. Darajalar <h1> dan <h6> gacha kamayadi.",
            },
            {
              prompt: "Qalin (bold) matn uchun qaysi teg ishlatiladi?",
              code: '<p>Bu <___>muhim</___> so\'z.</p>',
              options: ["<i>", "<u>", "<strong>", "<small>"],
              answer: 2,
              explain: "<strong> matnni qalin qiladi va uning muhimligini bildiradi.",
            },
            {
              prompt: "Yangi qator (bo'sh joy) qo'shish uchun qaysi teg ishlatiladi?",
              code: null,
              options: ["<break>", "<newline>", "<br>", "<hr>"],
              answer: 2,
              explain: "<br> qatorni yangi qatorga o'tkazadi, <hr> esa gorizontal chiziq chizadi.",
            },
          ],
        },
        {
          id: "html-4",
          title: "Ro'yxatlar",
          icon: "list",
          questions: [
            {
              prompt: "Tartibsiz ro'yxat (bullet list) qaysi teg bilan boshlanadi?",
              code: null,
              options: ["<ol>", "<ul>", "<list>", "<li>"],
              answer: 1,
              explain: "<ul> — unordered list (tartibsiz ro'yxat), har bir band <li> tegida yoziladi.",
            },
            {
              prompt: "Bu kod natijasi nechta ro'yxat bandini chiqaradi?",
              code: "<ol>\n  <li>Non</li>\n  <li>Sut</li>\n  <li>Tuxum</li>\n</ol>",
              options: ["2", "3", "4", "1"],
              answer: 1,
              explain: "Uchta <li> elementi bor, demak natijada 1., 2., 3. tartibli ro'yxat chiqadi.",
            },
            {
              prompt: "<ol> va <ul> orasidagi farq nima?",
              code: null,
              options: [
                "Farqi yo'q",
                "<ol> raqamlangan, <ul> belgili ro'yxat yaratadi",
                "<ol> faqat rasm uchun",
                "<ul> faqat jadval uchun",
              ],
              answer: 1,
              explain: "<ol> — ordered list (raqamlangan), <ul> — unordered list (nuqta bilan belgilangan).",
            },
          ],
        },
        {
          id: "html-5",
          title: "Havolalar va rasmlar",
          icon: "link",
          questions: [
            {
              prompt: "Havola (link) yaratish uchun qaysi teg va atribut ishlatiladi?",
              code: '<___ ___="https://example.com">Bosing</___>',
              options: ['<a href="">', '<link src="">', '<a src="">', '<url href="">'],
              answer: 0,
              explain: '<a href="manzil">matn</a> — havola yaratishning to\'g\'ri usuli.',
            },
            {
              prompt: "Rasm qo'shish uchun qaysi atribut majburiy?",
              code: '<img ___="rasm.png" alt="Tavsif">',
              options: ["href", "link", "src", "path"],
              answer: 2,
              explain: "src atributi rasm faylining manzilini ko'rsatadi (source).",
            },
            {
              prompt: "alt atributi nima uchun kerak?",
              code: null,
              options: [
                "Rasmni kattalashtirish uchun",
                "Rasm yuklanmasa, o'rniga matn ko'rsatish va ekran o'quvchilar uchun",
                "Rasmni aylantirish uchun",
                "Hech qanday ahamiyati yo'q",
              ],
              answer: 1,
              explain: "alt — muqobil matn: rasm yuklanmasa yoki ekran o'quvchi dasturlar uchun tavsif beradi.",
            },
          ],
        },
        {
          id: "html-6",
          title: "Formalar",
          icon: "form",
          questions: [
            {
              prompt: "Foydalanuvchidan ma'lumot olish uchun asosiy teg qaysi?",
              code: null,
              options: ["<input>", "<form>", "<data>", "<get>"],
              answer: 0,
              explain: "<input> — matn, raqam, parol kabi ma'lumotlarni kiritish uchun asosiy element.",
            },
            {
              prompt: "Parol maydonini yaratish uchun type qanday bo'lishi kerak?",
              code: '<input type="___">',
              options: ["text", "hidden", "password", "secret"],
              answer: 2,
              explain: 'type="password" kiritilgan belgilarni nuqtalar bilan yashiradi.',
            },
            {
              prompt: "Formani serverga yuborish uchun tugma turi qaysi?",
              code: '<button type="___">Yuborish</button>',
              options: ["send", "submit", "post", "go"],
              answer: 1,
              explain: 'type="submit" tugmasi formani yuborish (submit) amalini bajaradi.',
            },
          ],
        },
      ],
    },
    {
      id: "css",
      title: "CSS asoslari",
      subtitle: "Sahifangizga rang va shakl bag'ishlashni o'rganing",
      color: "#1CB0F6",
      colorDark: "#0B8FCB",
      icon: "palette",
      lessons: [
        {
          id: "css-1",
          title: "CSS ga kirish",
          icon: "sparkles",
          questions: [
            {
              prompt: "CSS nimaning qisqartmasi?",
              code: null,
              options: [
                "Cascading Style Sheets",
                "Computer Style System",
                "Creative Style Syntax",
                "Colorful Style Sheets",
              ],
              answer: 0,
              explain: "CSS — Cascading Style Sheets, HTML elementlarining ko'rinishini (rang, shrift, joylashuv) belgilaydi.",
            },
            {
              prompt: "CSS ni HTML hujjatga ulashning eng toza yo'li qaysi?",
              code: null,
              options: [
                "Har bir tegga style atributi yozish",
                "<head> ichida <link rel=\"stylesheet\" href=\"style.css\">",
                "CSS kodni rasmga joylash",
                "CSS umuman ulanmaydi",
              ],
              answer: 1,
              explain: "Alohida .css faylni <link> orqali ulash kodni toza va qayta ishlatiladigan qiladi.",
            },
            {
              prompt: "Quyidagi qoida nima qiladi?",
              code: "p {\n  color: blue;\n}",
              options: [
                "Barcha <p> elementlar matnini ko'k qiladi",
                "Sahifa foni ko'k bo'ladi",
                "Faqat bitta paragrafni o'zgartiradi",
                "Xatolik beradi",
              ],
              answer: 0,
              explain: "Bu — selektor { xossa: qiymat; } shakli, barcha <p> elementlarga color: blue qo'llaydi.",
            },
          ],
        },
        {
          id: "css-2",
          title: "Selektorlar",
          icon: "target",
          questions: [
            {
              prompt: "Class bo'yicha tanlash uchun qaysi belgidan foydalaniladi?",
              code: 'HTML: <p class="katta">Matn</p>\nCSS: ___katta { font-size: 20px; }',
              options: ["#", ".", "@", "*"],
              answer: 1,
              explain: "Nuqta (.) bilan class nomi yoziladi: .katta — class=\"katta\" bo'lgan elementlarni tanlaydi.",
            },
            {
              prompt: "id bo'yicha tanlash uchun qaysi belgi ishlatiladi?",
              code: 'HTML: <div id="header">...</div>\nCSS: ___header { background: gray; }',
              options: [".", "#", "%", "&"],
              answer: 1,
              explain: "Hash (#) belgisi id bo'yicha tanlaydi: #header — id=\"header\" elementini tanlaydi.",
            },
            {
              prompt: "Sahifadagi BARCHA elementlarni tanlaydigan selektor qaysi?",
              code: null,
              options: ["all", "*", "%", "every"],
              answer: 1,
              explain: "Yulduzcha (*) — universal selektor, sahifadagi barcha elementlarga mos keladi.",
            },
          ],
        },
        {
          id: "css-3",
          title: "Rang va shrift",
          icon: "droplet",
          questions: [
            {
              prompt: "Matn rangini o'zgartiruvchi xossa qaysi?",
              code: null,
              options: ["background", "color", "text-color", "font-color"],
              answer: 1,
              explain: "color xossasi matn rangini belgilaydi. Fon rangi uchun esa background-color ishlatiladi.",
            },
            {
              prompt: "Fon rangini o'rnatish uchun qaysi xossa ishlatiladi?",
              code: "div {\n  ___: #FFD700;\n}",
              options: ["color", "background-color", "fill", "back"],
              answer: 1,
              explain: "background-color elementning orqa fon rangini belgilaydi.",
            },
            {
              prompt: "Shrift o'lchamini belgilaydigan xossa qaysi?",
              code: null,
              options: ["text-size", "font-weight", "font-size", "size"],
              answer: 2,
              explain: "font-size shrift o'lchamini (masalan, 16px yoki 1.2rem) belgilaydi.",
            },
          ],
        },
        {
          id: "css-4",
          title: "Box model",
          icon: "box",
          questions: [
            {
              prompt: "Box modelda elementning eng ichki qismi nima?",
              code: null,
              options: ["margin", "border", "padding", "content"],
              answer: 3,
              explain: "Tartib: content (kontent) → padding → border → margin — ichkaridan tashqariga.",
            },
            {
              prompt: "Element ichidagi kontent va chegara orasidagi bo'shliq qanday nomlanadi?",
              code: null,
              options: ["margin", "padding", "gap", "spacing"],
              answer: 1,
              explain: "padding — kontent bilan border orasidagi ichki bo'shliq.",
            },
            {
              prompt: "Elementlar orasidagi tashqi bo'shliq qanday nomlanadi?",
              code: "div {\n  ___: 20px;\n}",
              options: ["padding", "border", "margin", "outline"],
              answer: 2,
              explain: "margin — elementning tashqi chegarasidan boshqa elementlargacha bo'lgan bo'shliq.",
            },
          ],
        },
        {
          id: "css-5",
          title: "Flexbox",
          icon: "layout",
          questions: [
            {
              prompt: "Flexbox layoutini yoqish uchun qanday xossa yoziladi?",
              code: ".container {\n  display: ___;\n}",
              options: ["flex", "block", "flexbox", "row"],
              answer: 0,
              explain: "display: flex; konteynerni flex-konteyner qiladi va uning bolalarini moslashuvchan joylashtiradi.",
            },
            {
              prompt: "Elementlarni gorizontal markazga joylash uchun qaysi xossa ishlatiladi?",
              code: ".container {\n  display: flex;\n  ___: center;\n}",
              options: ["align-items", "justify-content", "text-align", "float"],
              answer: 1,
              explain: "justify-content: center; elementlarni asosiy o'q (odatda gorizontal) bo'yicha markazlaydi.",
            },
            {
              prompt: "flex-direction: column; nima qiladi?",
              code: null,
              options: [
                "Elementlarni gorizontal joylaydi",
                "Elementlarni vertikal (ustun) qilib joylaydi",
                "Elementlarni yashiradi",
                "Hech narsa o'zgartirmaydi",
              ],
              answer: 1,
              explain: "column qiymati flex elementlarini yuqoridan pastga, ustun shaklida joylashtiradi.",
            },
          ],
        },
        {
          id: "css-6",
          title: "Pozitsiya va chegaralar",
          icon: "move",
          questions: [
            {
              prompt: "Elementni burchaklarni yumaloqlash uchun qaysi xossa ishlatiladi?",
              code: "img {\n  ___: 12px;\n}",
              options: ["border-radius", "corner-radius", "round", "border-round"],
              answer: 0,
              explain: "border-radius elementning burchaklarini yumaloq qiladi.",
            },
            {
              prompt: "position: fixed; elementni qanday joylashtiradi?",
              code: null,
              options: [
                "Oddiy oqim bo'yicha",
                "Ota elementga nisbatan",
                "Sahifa aylantirilsa ham ekranga nisbatan qat'iy joyda qoladi",
                "Faqat chop etishda ko'rinadi",
              ],
              answer: 2,
              explain: "fixed — element brauzer oynasiga nisbatan mahkamlanadi va skroll qilinsa ham joyidan qo'zg'almaydi.",
            },
            {
              prompt: "Chegara chizig'ini qo'shish uchun to'g'ri sintaksis qaysi?",
              code: null,
              options: [
                "border: 2px solid black;",
                "border-line: 2px black;",
                "outline-style: 2px;",
                "edge: solid black 2px;",
              ],
              answer: 0,
              explain: "border: qalinlik uslub rang; — masalan, border: 2px solid black; to'g'ri sintaksis.",
            },
          ],
        },
      ],
    },
    {
      id: "javascript",
      title: "JavaScript asoslari",
      subtitle: "Sahifangizga harakat va mantiq qo'shishni o'rganing",
      color: "#F0B429",
      colorDark: "#B45309",
      icon: "code",
      comingSoon: true,
      lessons: [],
    },
    {
      id: "typescript",
      title: "TypeScript asoslari",
      subtitle: "JavaScript'ga turlar (types) qo'shib xavfsizroq yozishni o'rganing",
      color: "#3178C6",
      colorDark: "#1E4E8C",
      icon: "code",
      comingSoon: true,
      lessons: [],
    },
  ],
};

// Yordamchi funksiyalar
export function getAllLessons() {
  return COURSE.units.flatMap((u) => u.lessons.map((l) => ({ ...l, unitId: u.id, unitTitle: u.title, unitColor: u.color })));
}

export function findLessonById(lessonId) {
  for (const unit of COURSE.units) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { lesson, unit };
  }
  return null;
}

export const START_HEARTS = 5;