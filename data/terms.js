// Atamalar (glossary) — HTML va CSS bo'yicha asosiy tushunchalar va izohlar.

export const TERMS = [
  // ---------------- HTML ----------------
  {
    term: "HTML",
    category: "html",
    short: "HyperText Markup Language",
    explain:
      "Veb-sahifalarning tuzilishini (skeletini) yaratish uchun ishlatiladigan belgilash tili. Sarlavha, paragraf, rasm kabi elementlarni tavsiflaydi.",
    example: "<h1>Salom</h1>",
  },
  {
    term: "Teg (Tag)",
    category: "html",
    short: "Elementni belgilaydigan burchak qavslar ichidagi so'z",
    explain:
      "HTML elementining boshlanishi va tugashini bildiruvchi belgi. Odatda ochuvchi <teg> va yopuvchi </teg> shaklida keladi.",
    example: "<p>...</p>",
  },
  {
    term: "Element",
    category: "html",
    short: "Ochuvchi teg + kontent + yopuvchi teg",
    explain:
      "HTML hujjatining bir bo'lagi bo'lib, ochuvchi teg, ichidagi kontent (matn yoki boshqa elementlar) va yopuvchi tegdan iborat.",
    example: "<p>Bu element</p>",
  },
  {
    term: "Atribut (Attribute)",
    category: "html",
    short: "Elementga qo'shimcha ma'lumot beruvchi juftlik",
    explain:
      "Ochuvchi teg ichida yoziladigan nom=\"qiymat\" juftligi. Elementga qo'shimcha xususiyat yoki ma'lumot beradi.",
    example: '<img src="rasm.png" alt="Tavsif">',
  },
  {
    term: "DOCTYPE",
    category: "html",
    short: "Hujjat turini bildiruvchi deklaratsiya",
    explain:
      "Hujjatning eng boshida yoziladi va brauzerga bu HTML5 hujjati ekanini bildiradi. Yopuvchi tegi yo'q.",
    example: "<!DOCTYPE html>",
  },
  {
    term: "Semantik HTML",
    category: "html",
    short: "Ma'noga ega teglardan foydalanish",
    explain:
      "<div> o'rniga <header>, <nav>, <main>, <footer> kabi mazmunni aks ettiruvchi teglardan foydalanish. Bu SEO va ekran o'quvchilar uchun foydali.",
    example: "<header>, <main>, <footer>",
  },
  {
    term: "Void element (bo'sh element)",
    category: "html",
    short: "Yopuvchi tegi bo'lmagan element",
    explain:
      "Ichida kontent bo'lmagani uchun yopuvchi tegga muhtoj bo'lmagan elementlar. Masalan: <img>, <br>, <input>, <hr>.",
    example: "<br>",
  },
  {
    term: "Anchor (havola)",
    category: "html",
    short: "Boshqa sahifa yoki manzilga o'tuvchi havola",
    explain:
      "<a> tegi orqali yaratiladi, href atributi orqali manzil ko'rsatiladi. Foydalanuvchi bosganda o'sha manzilga o'tadi.",
    example: '<a href="https://example.com">Havola</a>',
  },
  {
    term: "Forma (Form)",
    category: "html",
    short: "Foydalanuvchi ma'lumotini yig'ish elementi",
    explain:
      "<form> tegi ichida input, textarea, select kabi elementlar joylashib, foydalanuvchidan ma'lumot qabul qilinadi va serverga yuboriladi.",
    example: "<form>...</form>",
  },
  {
    term: "id va class",
    category: "html",
    short: "Elementlarni belgilash uchun atributlar",
    explain:
      "id — sahifada bitta noyob elementni belgilaydi (takrorlanmaydi). class — bir nechta elementga bir xil nom berish uchun ishlatiladi, CSS va JavaScript'da tanlash uchun qulay.",
    example: '<div id="header" class="katta">',
  },

  // ---------------- CSS ----------------
  {
    term: "CSS",
    category: "css",
    short: "Cascading Style Sheets",
    explain:
      "HTML elementlarining tashqi ko'rinishini — rang, o'lcham, joylashuv, shrift kabi xususiyatlarni — boshqarish uchun ishlatiladigan til.",
    example: "p { color: blue; }",
  },
  {
    term: "Selektor (Selector)",
    category: "css",
    short: "Qaysi elementga stil qo'llanishini belgilaydi",
    explain:
      "CSS qoidasining birinchi qismi bo'lib, qaysi HTML elementlarga stil qo'llanishini ko'rsatadi. Teg nomi, class, id yoki boshqa turlarda bo'lishi mumkin.",
    example: ".katta { }",
  },
  {
    term: "Xossa va qiymat (Property & Value)",
    category: "css",
    short: "Stilning nima va qanday o'zgarishini belgilaydi",
    explain:
      "Selektordan keyingi jingalak qavs ichida xossa: qiymat; shaklida yoziladi. Masalan color — xossa, blue — qiymat.",
    example: "color: blue;",
  },
  {
    term: "Box model",
    category: "css",
    short: "Har bir elementning to'rtburchak tuzilishi",
    explain:
      "Har bir HTML element to'rtta qatlamdan iborat: content (kontent), padding (ichki bo'shliq), border (chegara) va margin (tashqi bo'shliq).",
    example: "content → padding → border → margin",
  },
  {
    term: "Padding",
    category: "css",
    short: "Kontent va chegara orasidagi ichki bo'shliq",
    explain:
      "Elementning ichki tarafida, kontent bilan uning chegarasi (border) orasidagi bo'sh joy miqdorini belgilaydi.",
    example: "padding: 16px;",
  },
  {
    term: "Margin",
    category: "css",
    short: "Elementning tashqi bo'shlig'i",
    explain:
      "Elementning chegarasidan tashqarida, uni qo'shni elementlardan ajratib turuvchi bo'sh joy.",
    example: "margin: 20px;",
  },
  {
    term: "Flexbox",
    category: "css",
    short: "Bir o'lchamli moslashuvchan joylashuv tizimi",
    explain:
      "display: flex; yordamida yoqiladigan layout usuli. Elementlarni qator yoki ustun shaklida, tekislab va bo'shliqlarni taqsimlab joylashtirish imkonini beradi.",
    example: "display: flex; justify-content: center;",
  },
  {
    term: "Grid",
    category: "css",
    short: "Ikki o'lchamli (satr va ustun) joylashuv tizimi",
    explain:
      "display: grid; yordamida sahifani satr va ustunlardan iborat to'r (grid) shaklida boshqarish mumkin bo'ladi.",
    example: "display: grid; grid-template-columns: 1fr 1fr;",
  },
  {
    term: "Pozitsiya (position)",
    category: "css",
    short: "Elementning sahifadagi joylashuv usuli",
    explain:
      "position xossasi elementning qanday joylashishini belgilaydi: static (oddiy), relative, absolute, fixed yoki sticky.",
    example: "position: fixed; top: 0;",
  },
  {
    term: "Kaskadlanish (Cascade)",
    category: "css",
    short: "Bir nechta qoida to'qnashganda qaysi ustun bo'lishini hal qiluvchi tartib",
    explain:
      "CSS nomidagi \"Cascading\" — bir elementga bir nechta stil qoidasi qo'llanganda, ularning tartibi, aniqligi (specificity) va manbaiga qarab qaysi biri ustun bo'lishini belgilaydi.",
    example: "!important, inline style, id, class, teg",
  },
  {
    term: "Pseudo-klass",
    category: "css",
    short: "Elementning maxsus holatini tanlash",
    explain:
      "Elementning holati (masalan sichqoncha ustida turganda) bo'yicha stil berish uchun ishlatiladi. Ikki nuqta (:) bilan boshlanadi.",
    example: "a:hover { color: red; }",
  },
  {
    term: "Responsive dizayn",
    category: "css",
    short: "Turli ekran o'lchamlariga moslashuvchi dizayn",
    explain:
      "Media query (@media) yordamida sahifa ko'rinishini telefon, planshet va kompyuter ekranlariga moslab o'zgartirish.",
    example: "@media (max-width: 600px) { ... }",
  },
];

export const TERM_CATEGORIES = [
  { id: "all", label: "Barchasi" },
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
];
