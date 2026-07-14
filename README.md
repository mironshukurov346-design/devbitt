# DevBit — Next.js (HTML/CSS o'quv ilovasi)

Duolingo uslubidagi dasturlash o'quv platformasi. Hozircha "Kompyuter asoslari"
kursi ichida HTML va CSS bo'limlari mavjud.

## Ishga tushirish

```bash
npm install
npm run dev
```

So'ng brauzerda http://localhost:3000 manzilini oching.

## Bo'limlar

- `/` — O'rganish (Learn): HTML va CSS darslari, Duolingo uslubidagi yo'l va o'ng panel
  (liga, kunlik maqsad, yutuq, do'stlar).
- `/lesson/[lessonId]` — Dars mashqi (savol-javob, yuraklar, gem/XP).
- `/terms` — Atamalar: HTML/CSS lug'ati, qidiruv va kategoriya bo'yicha filtr.
- `/profile` — To'liq profil: avatar/ism tahrirlash, statistika, kurs jarayoni, yutuqlar.
- `/login`, `/register` — Kirish va ro'yxatdan o'tish (demo, backend yo'q — ma'lumot
  brauzerning localStorage'ida saqlanadi).

## Tuzilma

- `data/lessons.js` — kurs, bo'lim va darslar kontenti (savollar).
- `data/terms.js` — atamalar lug'ati.
- `lib/store.jsx` — global holat (foydalanuvchi, gem, streak, yurak, tugallangan darslar),
  localStorage bilan sinxronlanadi.
- `components/` — Sidebar, TopBar, RightPanel, PathNode, UnitBanner, CodeBlock, LessonIcon.
- `app/(app)/` — sidebar bilan asosiy sahifalar (Learn, Terms, Profile, Lesson).
- `app/login`, `app/register` — sidebarsiz to'liq ekran sahifalar.

## Eslatma

Autentifikatsiya demo maqsadida faqat brauzer xotirasida (`localStorage`) ishlaydi —
real backend yoki ma'lumotlar bazasi ulanmagan. Productionga chiqarishdan oldin
haqiqiy auth (masalan NextAuth) va serverga ulash tavsiya etiladi.
