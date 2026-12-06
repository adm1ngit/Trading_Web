// Sayt matnlari (UZ / RU / EN). Tahrirlash: shu fayl; keyin `node build.mjs`.
export const BRAND = "exnesstrading";
export const REF = "https://one.toexness.com/a/3pd8h5xhj3";
export const TG = "https://t.me/AShtrade_fx";
export const TG_NAME = "@AShtrade_fx";

export const ORDER = ["rebate", "how", "benefits", "withdraw", "broker", "why"];
export const ICON = { rebate: "percent", how: "steps", benefits: "gift", withdraw: "wallet", broker: "bank", why: "shield" };
export const SLUGS = {
  rebate: { uz: "qollanma/rebate-nima", ru: "rukovodstvo/chto-takoe-rebeyt", en: "guides/what-is-rebate" },
  how: { uz: "qollanma/rebate-olish", ru: "rukovodstvo/kak-poluchit-rebeyt", en: "guides/how-to-get-rebate" },
  benefits: { uz: "qollanma/biz-orqali-foyda", ru: "rukovodstvo/preimushchestva", en: "guides/benefits" },
  withdraw: { uz: "qollanma/pul-yechish", ru: "rukovodstvo/vyvod-deneg", en: "guides/withdrawal" },
  broker: { uz: "qollanma/broker-turlari", ru: "rukovodstvo/vidy-brokerov", en: "guides/broker-types" },
  why: { uz: "qollanma/exness-afzalliklari", ru: "rukovodstvo/plyusy-exness", en: "guides/exness-pros" },
};

export const UI = {
  uz: {
    home: "Bosh sahifa", guides: "Qo‘llanmalar", related: "Yana o‘qing", read: "Batafsil", min: "daqiqa o‘qish", updated: "Yangilangan",
    toc: "Mundarija", faq: "Ko‘p so‘raladigan savollar", menu: "Menyu", theme: "Kun / tun rejimi",
    nav: [["how", "Qanday ishlaydi"], ["calc", "Hisoblagich"], ["guides", "Qo‘llanmalar"], ["faq", "Savollar"]], reg: "Ro‘yxatdan o‘tish",
    ctaT: "Rebate bilan savdoni boshlang", ctaP: "Havolamiz orqali Exness’da hisob oching va rebate imkoniyatidan foydalaning.", ctaB: "Exness’da ro‘yxatdan o‘tish",
    foot: "Sayt Exness hamkorlik (referal) dasturi orqali ishlaydi. Savdo moliyaviy risk bilan bog‘liq.", rights: "Barcha huquqlar himoyalangan.",
    pop: { t: "Telegram kanalimizga qo‘shiling", p: "Yangiliklar, tahlillar va rebate bo‘yicha savollarga javoblar — bir joyda.", li: ["Har kungi tahlillar va yangiliklar", "Rebate bo‘yicha savol-javob", "Foydali maslahatlar va materiallar"], b: "Kanalga qo‘shilish", later: "Keyinroq", close: "Yopish" },
  },
  ru: {
    home: "Главная", guides: "Руководства", related: "Читайте также", read: "Подробнее", min: "мин чтения", updated: "Обновлено",
    toc: "Содержание", faq: "Частые вопросы", menu: "Меню", theme: "Тема: день / ночь",
    nav: [["how", "Как это работает"], ["calc", "Калькулятор"], ["guides", "Руководства"], ["faq", "Вопросы"]], reg: "Регистрация",
    ctaT: "Начните торговать с ребейтом", ctaP: "Откройте счёт на Exness по нашей ссылке и воспользуйтесь возможностью ребейта.", ctaB: "Зарегистрироваться на Exness",
    foot: "Сайт работает по партнёрской (реферальной) программе Exness. Торговля связана с финансовым риском.", rights: "Все права защищены.",
    pop: { t: "Подписывайтесь на наш Telegram-канал", p: "Новости, аналитика и ответы на вопросы о ребейте — в одном месте.", li: ["Ежедневная аналитика и новости", "Вопросы и ответы по ребейту", "Полезные советы и материалы"], b: "Подписаться на канал", later: "Позже", close: "Закрыть" },
  },
  en: {
    home: "Home", guides: "Guides", related: "Keep reading", read: "Read more", min: "min read", updated: "Updated",
    toc: "Contents", faq: "Frequently asked questions", menu: "Menu", theme: "Day / night mode",
    nav: [["how", "How it works"], ["calc", "Calculator"], ["guides", "Guides"], ["faq", "FAQ"]], reg: "Register",
    ctaT: "Start trading with a rebate", ctaP: "Open an Exness account through our link and use the rebate opportunity.", ctaB: "Register on Exness",
    foot: "This site works through the Exness partner (referral) programme. Trading involves financial risk.", rights: "All rights reserved.",
    pop: { t: "Join our Telegram channel", p: "News, analysis and answers about rebates, all in one place.", li: ["Daily analysis and news", "Rebate Q&A", "Useful tips and materials"], b: "Join the channel", later: "Maybe later", close: "Close" },
  },
};

export const HOME = {
  uz: {
    title: "Exness rebate: nima, qanday olinadi | exnesstrading",
    desc: "Exness rebate haqida to‘liq ma’lumot: u nima, qanday hisoblanadi va qanday olinadi. Havolamiz orqali ro‘yxatdan o‘tishning foydalari. O‘zbek, rus va ingliz tillarida.",
    badge: "Exness hamkori", h1a: "Savdo xarajatingizni", h1b: "rebate", h1c: "bilan kamaytiring",
    sub: "Rebate nima, qanday hisoblanadi va uni olish uchun nima qilish kerakligini sodda tilda tushuntiramiz. Keyin Exness’da hisob ochasiz.",
    cta2: "Rebate nima?", chips: ["3 tilda ma’lumot", "Qadamma-qadam yo‘riqnoma", "Telegram jamoasi"],
    howT: "Rebate qanday ishlaydi", howS: "Uchta oddiy qadam",
    how: [["Havolamiz orqali ro‘yxatdan o‘tasiz", "Exness hisobingiz hamkor havolasi orqali ochiladi."], ["Siz savdo qilasiz", "Har bir bitimning hajmi hisobga olinadi."], ["Rebate qaytadi", "Savdo xarajatingizning bir qismi sizga qaytariladi."]],
    calcT: "Rebate hisoblagich", calcS: "O‘zingizning rebate miqdoringiz va savdo hajmini kiriting, natijani darhol ko‘ring.",
    calcA: "Rebate (1 lot uchun, USD)", calcB: "Oylik savdo hajmi (lot)", calcR: "Taxminiy oylik rebate", calcN: "Misol uchun hisob. Aniq miqdor hamkorlik shartlariga bog‘liq.",
    whyT: "Biz orqali ro‘yxatdan o‘tishning afzalliklari", whyS: "Nima uchun havolamizdan foydalanish qulay",
    why: [["Rebate imkoniyati", "Savdo xarajatingizning bir qismi sizga qaytadi.", "percent"], ["Qo‘shimcha to‘lov yo‘q", "Hamkor havolasi orqali ochish hisob narxini oshirmaydi.", "shield"], ["Tayyor yo‘riqnoma", "Ro‘yxatdan o‘tishdan pul yechishgacha — uch tilda.", "steps"], ["Telegram jamoasi", "Kanalda yangiliklar va foydali materiallar.", "send"]],
    guidesT: "Foydali qo‘llanmalar", guidesS: "Hamma narsani boshidan tushuntiramiz",
    tgT: "Telegram kanalimizga qo‘shiling", tgP: "Yangiliklar, tahlillar va rebate bo‘yicha savollarga javoblar.", tgB: "Kanalga o‘tish",
    faqT: "Ko‘p so‘raladigan savollar",
    faq: [["Rebate nima?", "Rebate — savdo xarajatingizning bir qismini qaytarib beruvchi to‘lov. U odatda savdo hajmiga qarab hisoblanadi."], ["Rebate uchun alohida to‘lov kerakmi?", "Yo‘q. Hamkor havolasi orqali ro‘yxatdan o‘tish uchun qo‘shimcha to‘lov olinmaydi."], ["Mening Exness hisobim allaqachon bor, nima qilaman?", "Odatda mavjud hisobni boshqa hamkorga o‘tkazib bo‘lmaydi. Vaziyatingizni Telegram orqali yozing, birga ko‘rib chiqamiz."], ["Rebate qachon va qanday to‘lanadi?", "To‘lov davri va usuli kanalimizda e’lon qilinadi. Savollar bo‘lsa, @AShtrade_fx ga yozing."], ["Bu sayt Exness bilan qanday bog‘liq?", "Biz Exness hamkorlik (referal) dasturi orqali ishlaymiz. Hisob va savdo Exness’ning o‘z platformasida amalga oshadi."]],
    finT: "Tayyormisiz?", finP: "Havolamiz orqali Exness’da hisob oching va rebate imkoniyatidan foydalaning.",
  },
  ru: {
    title: "Ребейт Exness: что это и как получить | exnesstrading",
    desc: "Всё о ребейте Exness: что это, как считается и как его получить. Преимущества регистрации по нашей ссылке. На узбекском, русском и английском.",
    badge: "Партнёр Exness", h1a: "Снижайте торговые издержки с", h1b: "ребейтом", h1c: "",
    sub: "Простым языком объясняем, что такое ребейт, как он считается и что нужно сделать, чтобы его получить. Затем вы откроете счёт на Exness.",
    cta2: "Что такое ребейт?", chips: ["Информация на 3 языках", "Пошаговая инструкция", "Сообщество в Telegram"],
    howT: "Как работает ребейт", howS: "Три простых шага",
    how: [["Регистрируетесь по нашей ссылке", "Ваш счёт Exness открывается по партнёрской ссылке."], ["Вы торгуете", "Учитывается объём каждой сделки."], ["Ребейт возвращается", "Часть ваших торговых издержек возвращается вам."]],
    calcT: "Калькулятор ребейта", calcS: "Введите свой размер ребейта и объём торговли и сразу увидите результат.",
    calcA: "Ребейт (за 1 лот, USD)", calcB: "Объём торговли в месяц (лоты)", calcR: "Примерный ребейт за месяц", calcN: "Расчёт приведён для примера. Точная сумма зависит от условий сотрудничества.",
    whyT: "Преимущества регистрации через нас", whyS: "Чем удобна наша ссылка",
    why: [["Возможность ребейта", "Часть торговых издержек возвращается вам.", "percent"], ["Без дополнительной платы", "Открытие по партнёрской ссылке не удорожает счёт.", "shield"], ["Готовая инструкция", "От регистрации до вывода средств — на трёх языках.", "steps"], ["Сообщество в Telegram", "Новости и полезные материалы в канале.", "send"]],
    guidesT: "Полезные руководства", guidesS: "Объясняем всё с самого начала",
    tgT: "Подписывайтесь на наш Telegram-канал", tgP: "Новости, аналитика и ответы на вопросы о ребейте.", tgB: "Перейти в канал",
    faqT: "Частые вопросы",
    faq: [["Что такое ребейт?", "Ребейт — это выплата, которая возвращает часть ваших торговых издержек. Обычно он считается от объёма торговли."], ["Нужно ли платить за ребейт отдельно?", "Нет. За регистрацию по партнёрской ссылке дополнительная плата не взимается."], ["У меня уже есть счёт Exness, что делать?", "Обычно существующий счёт нельзя перевести к другому партнёру. Напишите о своей ситуации в Telegram, разберёмся вместе."], ["Когда и как выплачивается ребейт?", "Срок и способ выплаты публикуются в нашем канале. По вопросам пишите @AShtrade_fx."], ["Как этот сайт связан с Exness?", "Мы работаем по партнёрской (реферальной) программе Exness. Счёт и торговля находятся на платформе самого Exness."]],
    finT: "Готовы начать?", finP: "Откройте счёт на Exness по нашей ссылке и воспользуйтесь возможностью ребейта.",
  },
  en: {
    title: "Exness Rebate: What It Is and How to Get It | exnesstrading",
    desc: "Everything about the Exness rebate: what it is, how it is calculated and how to get it. Benefits of registering through our link. In Uzbek, Russian and English.",
    badge: "Exness partner", h1a: "Cut your trading costs with a", h1b: "rebate", h1c: "",
    sub: "We explain in plain language what a rebate is, how it is calculated and what you need to do to get it. Then you open your Exness account.",
    cta2: "What is a rebate?", chips: ["Info in 3 languages", "Step-by-step guide", "Telegram community"],
    howT: "How the rebate works", howS: "Three simple steps",
    how: [["You register through our link", "Your Exness account is opened via the partner link."], ["You trade", "The volume of every trade is counted."], ["The rebate comes back", "Part of your trading costs is returned to you."]],
    calcT: "Rebate calculator", calcS: "Enter your rebate rate and trading volume and see the result instantly.",
    calcA: "Rebate (per 1 lot, USD)", calcB: "Monthly trading volume (lots)", calcR: "Estimated monthly rebate", calcN: "Example calculation. The exact amount depends on the partnership terms.",
    whyT: "Benefits of registering through us", whyS: "Why our link is worth using",
    why: [["Rebate opportunity", "Part of your trading costs comes back to you.", "percent"], ["No extra fee", "Opening through a partner link does not make your account costlier.", "shield"], ["Ready-made guide", "From registration to withdrawal, in three languages.", "steps"], ["Telegram community", "News and useful materials in the channel.", "send"]],
    guidesT: "Helpful guides", guidesS: "We explain everything from the start",
    tgT: "Join our Telegram channel", tgP: "News, analysis and answers about rebates.", tgB: "Open the channel",
    faqT: "Frequently asked questions",
    faq: [["What is a rebate?", "A rebate is a payment that returns part of your trading costs. It is usually calculated from your trading volume."], ["Do I pay anything extra for the rebate?", "No. Registering through a partner link costs nothing extra."], ["I already have an Exness account. What now?", "An existing account usually cannot be moved to another partner. Tell us your situation on Telegram and we will look at it together."], ["When and how is the rebate paid?", "The payment period and method are announced in our channel. For questions, write to @AShtrade_fx."], ["How is this site connected to Exness?", "We work through the Exness partner (referral) programme. Your account and trading are on Exness’s own platform."]],
    finT: "Ready to start?", finP: "Open an Exness account through our link and use the rebate opportunity.",
  },
};

// ---- Yangi maqolalar (rebate mavzusi) ----
export const NEW = {
  rebate: {
    min: 4,
    uz: {
      nav: "Rebate nima", title: "Rebate nima? Oddiy tilda tushuntirish | exnesstrading",
      desc: "Rebate nima, u qanday hisoblanadi va nimaga bog‘liq. Rebate va bonus farqi, kimlarga foydali. Exness bo‘yicha oddiy tushuntirish.",
      h1: "Rebate nima? Oddiy tilda tushuntirish",
      lead: "Rebate — savdo xarajatingizning bir qismini sizga qaytarib beruvchi to‘lov. Ya’ni siz bitim ochganingiz sari brokerga to‘laydigan spred yoki komissiyaning bir qismi hisobingizga qaytadi.",
      sections: [
        { h: "Rebate qanday g‘oyaga asoslangan", p: ["Broker har bir bitimdan daromad oladi: spred yoki komissiya ko‘rinishida. Brokerning hamkorlari olib kelgan mijozlarining savdosidan mukofot oladi.", "Hamkor shu mukofotning bir qismini mijozning o‘ziga qaytarishi mumkin. Mana shu qaytarim rebate (keshbek) deb ataladi."] },
        { h: "Rebate nimaga bog‘liq", ul: ["Savdo hajmiga (lotlarga): ko‘proq savdo, ko‘proq rebate.", "Savdo qilinadigan instrumentga.", "Hisob turiga.", "Hamkorning belgilagan shartlariga."], p: ["Odatda rebate bitim foyda yoki zarar bilan yopilganidan qat’i nazar, bajarilgan savdo hajmidan hisoblanadi."] },
        { h: "Rebate va bonus: farqi nimada", p: ["Bonus — odatda brokerning shartli sovg‘asi bo‘lib, undan foydalanish yoki yechish uchun qo‘shimcha shartlar bo‘ladi. Rebate esa bajarilgan savdo uchun qaytariladigan xarajatning bir qismi."] },
        { h: "Rebate kimlarga foydali", ul: ["Ko‘p bitim ochadigan treyderlarga: skalping va kunlik savdo qiluvchilarga.", "Savdo xarajatini kamaytirishni istagan har bir kishiga.", "Uzoq muddatli, kam savdo qiluvchilarga ham: kichik bo‘lsa-da, qo‘shimcha qaytarim."] },
      ],
      faq: [["Rebatani kim to‘laydi?", "Exness mukofotni hamkorga to‘laydi. Sizga qaytarim hamkor, ya’ni biz tomondan to‘lanadi; shartlari kanalimizda e’lon qilinadi."], ["Rebate foyda kafolatlaydimi?", "Yo‘q. Rebate savdo xarajatingizni kamaytiradi, lekin savdo natijasini belgilamaydi."], ["Rebatani qanday olaman?", "Batafsil qadamlar “Rebate qanday olinadi” qo‘llanmasida."]],
    },
    ru: {
      nav: "Что такое ребейт", title: "Что такое ребейт: простое объяснение | exnesstrading",
      desc: "Что такое ребейт, как он считается и от чего зависит. Чем ребейт отличается от бонуса и кому он выгоден. Простое объяснение по Exness.",
      h1: "Что такое ребейт: простое объяснение",
      lead: "Ребейт — это выплата, которая возвращает вам часть торговых издержек. То есть часть спреда или комиссии, которую вы платите брокеру за каждую сделку, возвращается на ваш счёт или кошелёк.",
      sections: [
        { h: "На чём основан ребейт", p: ["Брокер зарабатывает на каждой сделке: на спреде или комиссии. Партнёры брокера получают вознаграждение от торговли привлечённых клиентов.", "Партнёр может вернуть часть этого вознаграждения самому клиенту. Такой возврат и называется ребейтом (кэшбэком)."] },
        { h: "От чего зависит ребейт", ul: ["От объёма торговли (лотов): больше торговли — больше ребейт.", "От торгуемого инструмента.", "От типа счёта.", "От условий, которые устанавливает партнёр."], p: ["Обычно ребейт считается от объёма совершённых сделок независимо от того, закрылась сделка с прибылью или с убытком."] },
        { h: "Ребейт и бонус: в чём разница", p: ["Бонус — это обычно условный подарок брокера, на использование или вывод которого действуют дополнительные условия. Ребейт — это возврат части издержек за уже совершённую торговлю."] },
        { h: "Кому выгоден ребейт", ul: ["Трейдерам, которые открывают много сделок: скальперам и дневным трейдерам.", "Любому, кто хочет снизить торговые издержки.", "Тем, кто торгует редко и надолго: возврат небольшой, но дополнительный."] },
      ],
      faq: [["Кто выплачивает ребейт?", "Exness платит вознаграждение партнёру. Возврат вам выплачивает партнёр, то есть мы; условия публикуются в нашем канале."], ["Гарантирует ли ребейт прибыль?", "Нет, ребейт снижает ваши торговые издержки, а результат торговли он не определяет."], ["Как получить ребейт?", "Подробные шаги — в руководстве «Как получить ребейт»."]],
    },
    en: {
      nav: "What is a rebate", title: "What Is a Rebate? A Plain-Language Explanation | exnesstrading",
      desc: "What a rebate is, how it is calculated and what it depends on. How a rebate differs from a bonus and who benefits. A simple explanation for Exness.",
      h1: "What is a rebate? A plain-language explanation",
      lead: "A rebate is a payment that returns part of your trading costs. In other words, part of the spread or commission you pay the broker on each trade comes back to your account or wallet.",
      sections: [
        { h: "The idea behind a rebate", p: ["A broker earns on every trade, through the spread or commission. The broker’s partners receive a reward from the trading of the clients they refer.", "A partner may return part of that reward to the client. That return is called a rebate (cashback)."] },
        { h: "What a rebate depends on", ul: ["Trading volume (lots): more trading, more rebate.", "The instrument you trade.", "The account type.", "The terms set by the partner."], p: ["A rebate is usually calculated from the volume traded, regardless of whether a trade closes in profit or loss."] },
        { h: "Rebate vs bonus: what is the difference", p: ["A bonus is usually a conditional gift from the broker, with extra terms for using or withdrawing it. A rebate is a refund of part of your costs for trading you have already done."] },
        { h: "Who benefits from a rebate", ul: ["Traders who open many trades: scalpers and day traders.", "Anyone who wants lower trading costs.", "Long-term, low-frequency traders too: a small but extra return."] },
      ],
      faq: [["Who pays the rebate?", "Exness pays the reward to the partner. The return to you is paid by the partner, that is us; the terms are announced in our channel."], ["Does a rebate guarantee profit?", "No, a rebate lowers your trading costs; it does not determine your trading result."], ["How do I get a rebate?", "See the step-by-step guide “How to get a rebate”."]],
    },
  },

  how: {
    min: 4,
    uz: {
      nav: "Rebate qanday olinadi", title: "Rebate qanday olinadi: qadamlar | exnesstrading",
      desc: "Exness rebate olish uchun nima qilish kerak: havola orqali ro‘yxatdan o‘tish, tasdiqlash, savdo va Telegram orqali aloqa. Bosqichma-bosqich yo‘riqnoma.",
      h1: "Rebate qanday olinadi va buning uchun nima qilish kerak",
      lead: "Rebate olish uchun murakkab narsa kerak emas. Eng muhimi — Exness’da hisobni hamkor havolasi orqali ochish. Quyida butun jarayon qadamma-qadam tushuntirilgan.",
      sections: [
        { h: "Rebate olish qadamlari", ol: ["Havolamiz orqali Exness ro‘yxatdan o‘tish sahifasini oching.", "Email va parol bilan yangi hisob yarating.", "Shaxsni tasdiqlang (hujjatni yuklang).", "Hisobni to‘ldiring va savdo qiling.", "Telegram kanalimizga qo‘shiling va rebate bo‘yicha biz bilan bog‘laning: @AShtrade_fx."] },
        { h: "Nima uchun havola orqali ochish muhim", p: ["Hisob ro‘yxatdan o‘tish paytida hamkorga bog‘lanadi. Shuning uchun avval havolani oching, keyin ro‘yxatdan o‘ting. Havolasiz ochilgan hisobni keyinchalik hamkorga bog‘lash odatda mumkin bo‘lmaydi."] },
        { h: "Mavjud hisobingiz bo‘lsa", p: ["Odatda mavjud Exness hisobini boshqa hamkorga o‘tkazib bo‘lmaydi. Bunday holda yangi hisob ochish kerak bo‘lishi mumkin. Vaziyatingizni Telegram orqali yozing, to‘g‘ri yo‘lni aytamiz."] },
        { h: "Rebate qachon va qanday to‘lanadi", p: ["To‘lov davri va usuli biz tomondan belgilanadi va Telegram kanalimizda e’lon qilinadi. Rebate bajarilgan savdo hajmiga qarab hisoblanadi."] },
        { h: "Ko‘p uchraydigan xatolar", ul: ["Havolasiz ro‘yxatdan o‘tib qo‘yish.", "Allaqachon hisobi bor holda yangi hisobni noto‘g‘ri bog‘lash.", "Telegram orqali bog‘lanmaslik va shartlarni so‘ramaslik."] },
      ],
      faq: [["Rebate olish uchun to‘lov kerakmi?", "Yo‘q, qo‘shimcha to‘lov olinmaydi."], ["Qancha vaqtda ro‘yxatdan o‘taman?", "Odatda bir necha daqiqa; tasdiqlash hujjatlarni tekshirish vaqtiga bog‘liq."], ["Savolim bo‘lsa kimga yozaman?", "Telegram: @AShtrade_fx."]],
    },
    ru: {
      nav: "Как получить ребейт", title: "Как получить ребейт: пошаговая инструкция | exnesstrading",
      desc: "Что нужно сделать, чтобы получать ребейт Exness: регистрация по ссылке, верификация, торговля и связь через Telegram. Пошаговая инструкция.",
      h1: "Как получить ребейт и что для этого нужно сделать",
      lead: "Для получения ребейта не нужно ничего сложного. Главное — открыть счёт на Exness по партнёрской ссылке. Ниже весь процесс по шагам.",
      sections: [
        { h: "Шаги для получения ребейта", ol: ["Откройте страницу регистрации Exness по нашей ссылке.", "Создайте новый аккаунт по email и паролю.", "Пройдите верификацию личности (загрузите документ).", "Пополните счёт и торгуйте.", "Подпишитесь на наш Telegram-канал и свяжитесь с нами по ребейту: @AShtrade_fx."] },
        { h: "Почему важно открывать счёт по ссылке", p: ["Счёт привязывается к партнёру в момент регистрации. Поэтому сначала откройте ссылку, а потом регистрируйтесь. Привязать к партнёру счёт, открытый без ссылки, обычно уже невозможно."] },
        { h: "Если у вас уже есть счёт", p: ["Обычно существующий счёт Exness нельзя перевести к другому партнёру. В таком случае может понадобиться новый счёт. Напишите о своей ситуации в Telegram, подскажем верный путь."] },
        { h: "Когда и как выплачивается ребейт", p: ["Срок и способ выплаты устанавливаются нами и публикуются в нашем Telegram-канале. Ребейт считается от объёма совершённой торговли."] },
        { h: "Частые ошибки", ul: ["Регистрация без перехода по ссылке.", "Неверная привязка нового счёта при наличии старого.", "Отсутствие связи через Telegram и невыясненные условия."] },
      ],
      faq: [["Нужно ли платить за получение ребейта?", "Нет, дополнительная плата не взимается."], ["Сколько времени займёт регистрация?", "Обычно несколько минут; верификация зависит от времени проверки документов."], ["Кому писать, если есть вопрос?", "В Telegram: @AShtrade_fx."]],
    },
    en: {
      nav: "How to get a rebate", title: "How to Get a Rebate: Step-by-Step Guide | exnesstrading",
      desc: "What to do to receive an Exness rebate: register through the link, verify, trade and contact us on Telegram. A step-by-step guide.",
      h1: "How to get a rebate and what you need to do",
      lead: "Getting a rebate needs nothing complicated. The key is to open your Exness account through the partner link. Here is the whole process step by step.",
      sections: [
        { h: "Steps to get a rebate", ol: ["Open the Exness registration page through our link.", "Create a new account with an email and password.", "Verify your identity (upload a document).", "Fund your account and trade.", "Join our Telegram channel and contact us about the rebate: @AShtrade_fx."] },
        { h: "Why opening through the link matters", p: ["An account is tied to a partner at the moment of registration. So open the link first, then register. An account opened without the link usually cannot be tied to a partner afterwards."] },
        { h: "If you already have an account", p: ["An existing Exness account usually cannot be moved to another partner. In that case you may need a new account. Tell us your situation on Telegram and we will point you to the right path."] },
        { h: "When and how the rebate is paid", p: ["The payment period and method are set by us and announced in our Telegram channel. The rebate is calculated from the volume you trade."] },
        { h: "Common mistakes", ul: ["Registering without opening the link.", "Linking a new account incorrectly when you already have one.", "Not contacting us on Telegram and leaving the terms unclear."] },
      ],
      faq: [["Do I pay anything to get a rebate?", "No, there is no extra fee."], ["How long does registration take?", "Usually a few minutes; verification depends on document review time."], ["Who do I contact with a question?", "On Telegram: @AShtrade_fx."]],
    },
  },

  benefits: {
    min: 4,
    uz: {
      nav: "Biz orqali foyda", title: "Biz orqali ro‘yxatdan o‘tishning foydalari | exnesstrading",
      desc: "Havolamiz orqali Exness’da ro‘yxatdan o‘tsangiz nimalarga ega bo‘lasiz: rebate, tayyor yo‘riqnoma, Telegram jamoasi va qo‘shimcha to‘lovsiz.",
      h1: "Biz orqali ro‘yxatdan o‘tishning foydalari",
      lead: "Exness’da hisobni istalgan yo‘l bilan ochish mumkin. Havolamiz orqali ochsangiz, bir qator qulayliklarga ega bo‘lasiz. Ularni quyida tartib bilan sanab o‘tamiz.",
      sections: [
        { h: "Nimalarga ega bo‘lasiz", ul: ["Rebate imkoniyati: savdo xarajatingizning bir qismi qaytadi.", "Qo‘shimcha to‘lov yo‘q: hamkor havolasi orqali ochish hisob narxini oshirmaydi.", "Uch tilda (UZ, RU, EN) tayyor yo‘riqnoma: ro‘yxatdan o‘tishdan pul yechishgacha.", "Telegram jamoasi: yangiliklar, tahlillar va savollarga javoblar."] },
        { h: "Havolasiz va havola orqali: taqqoslash", table: { head: ["", "Havolasiz", "Biz orqali"], rows: [["Rebate imkoniyati", "Yo‘q", "Bor (shartlarga ko‘ra)"], ["Tayyor yo‘riqnoma", "O‘zingiz qidirasiz", "Sayt va qo‘llanmalar"], ["Qo‘llab-quvvatlash", "Exness", "Exness + Telegram"], ["Qo‘shimcha xarajat", "—", "Yo‘q"]] } },
        { h: "Boshlash juda oson", ol: ["Quyidagi tugma orqali Exness sahifasini oching.", "Ro‘yxatdan o‘ting va hisobni tasdiqlang.", "Telegram kanalimizga qo‘shiling: @AShtrade_fx.", "Savdo qiling, rebate shartlari bo‘yicha biz bilan bog‘laning."] },
      ],
      faq: [["Biz orqali ochilgan hisob qimmatroq bo‘ladimi?", "Yo‘q, hamkor havolasi orqali ochish sizga qo‘shimcha to‘lov keltirmaydi."], ["Rebate shartlarini qayerdan bilaman?", "Telegram kanalimizdan yoki @AShtrade_fx ga yozib."]],
    },
    ru: {
      nav: "Преимущества", title: "Преимущества регистрации через нас | exnesstrading",
      desc: "Что вы получите, зарегистрировавшись на Exness по нашей ссылке: ребейт, готовая инструкция, сообщество в Telegram и никакой доплаты.",
      h1: "Преимущества регистрации через нас",
      lead: "Счёт на Exness можно открыть любым способом. Если открыть его по нашей ссылке, вы получите ряд удобств. Перечислим их по порядку.",
      sections: [
        { h: "Что вы получаете", ul: ["Возможность ребейта: часть торговых издержек возвращается.", "Без доплаты: открытие по партнёрской ссылке не удорожает счёт.", "Готовая инструкция на трёх языках (UZ, RU, EN): от регистрации до вывода средств.", "Сообщество в Telegram: новости, аналитика и ответы на вопросы."] },
        { h: "Без ссылки и по ссылке: сравнение", table: { head: ["", "Без ссылки", "Через нас"], rows: [["Возможность ребейта", "Нет", "Есть (по условиям)"], ["Готовая инструкция", "Ищете сами", "Сайт и руководства"], ["Поддержка", "Exness", "Exness + Telegram"], ["Доп. расходы", "—", "Нет"]] } },
        { h: "Начать очень просто", ol: ["Откройте страницу Exness по кнопке ниже.", "Зарегистрируйтесь и подтвердите счёт.", "Подпишитесь на наш Telegram-канал: @AShtrade_fx.", "Торгуйте и свяжитесь с нами по условиям ребейта."] },
      ],
      faq: [["Станет ли счёт дороже при открытии через вас?", "Нет, открытие по партнёрской ссылке не создаёт для вас дополнительных расходов."], ["Где узнать условия ребейта?", "В нашем Telegram-канале или написав @AShtrade_fx."]],
    },
    en: {
      nav: "Benefits", title: "Benefits of Registering Through Us | exnesstrading",
      desc: "What you get by registering on Exness through our link: a rebate, a ready-made guide, a Telegram community and no extra fee.",
      h1: "Benefits of registering through us",
      lead: "You can open an Exness account in any way. If you open it through our link, you get a number of conveniences. Here they are, in order.",
      sections: [
        { h: "What you get", ul: ["A rebate opportunity: part of your trading costs comes back.", "No extra fee: opening through a partner link does not make your account costlier.", "A ready-made guide in three languages (UZ, RU, EN): from registration to withdrawal.", "A Telegram community: news, analysis and answers to your questions."] },
        { h: "Without the link vs through us: a comparison", table: { head: ["", "Without the link", "Through us"], rows: [["Rebate opportunity", "No", "Yes (per the terms)"], ["Ready-made guide", "You search yourself", "Website and guides"], ["Support", "Exness", "Exness + Telegram"], ["Extra cost", "—", "None"]] } },
        { h: "Getting started is easy", ol: ["Open the Exness page with the button below.", "Register and verify your account.", "Join our Telegram channel: @AShtrade_fx.", "Trade and contact us about the rebate terms."] },
      ],
      faq: [["Will an account opened through you cost more?", "No, opening through a partner link creates no extra cost for you."], ["Where can I find the rebate terms?", "In our Telegram channel, or by writing to @AShtrade_fx."]],
    },
  },
};
