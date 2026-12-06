# Statistika paneli: sozlash

**Panel manzili (maxfiy, hech qayerda havola qilinmagan):**
`https://SIZNING-DOMEN/panel-cbacdd4503.html`

## 1. Maxsus kodni o'rnating (bir marta)
1. Netlify → saytingiz → **Site configuration → Environment variables**.
2. **Add a variable** → Key: `STATS_KEY`, Value: o'zingiz o'ylab topgan uzun kod (kamida 16 belgi, harf+raqam, masalan `Qk7-xP2m-91Zt-vL4w`).
3. Saqlang va saytni **qayta deploy** qiling (papkani qayta tashlang). Kod faqat shundan keyin kuchga kiradi.

## 2. Kirish
Panel manzilini oching → kodni kiriting. Brauzer yopilganda kod unutiladi (qayta so'raladi).
Kirganingizdan keyin shu brauzeringiz statistikaga **hisoblanmaydi** (o'z tashriflaringiz natijani buzmasligi uchun).

## Himoya qanday ishlaydi
- Kod saytning ochiq faylida emas, faqat Netlify serverida saqlanadi. Panel sahifasi kodsiz bo'sh ko'rinadi, ma'lumotni server beradi.
- 15 daqiqada 8 ta noto'g'ri urinishdan keyin shu qurilma 15 daqiqaga bloklanadi.
- Panel sahifasi qidiruv tizimlaridan yashirilgan (noindex), robots.txt va sitemap'da yozilmagan.
- Hodisalar anonim: IP, cookie va shaxsiy ma'lumot saqlanmaydi.

## Nimalar hisoblanadi
Tashrif (sessiya), noyob foydalanuvchi (brauzer), referal tugmasi va Telegram tugmasi bosilishi (popup, suzuvchi tugma, blok va hokazo qaysi joyda bosilgani bilan), manba, davlat, sahifa va til. Vaqt: Toshkent.

## Kodni almashtirish
Netlify'da `STATS_KEY` qiymatini o'zgartiring va qayta deploy qiling.
