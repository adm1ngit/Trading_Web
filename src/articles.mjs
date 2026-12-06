import { EXTRA } from "./articles-extra.mjs";
// Maqolalar matni. Tahrirlash: shu fayldagi matnni o'zgartiring va `node build-seo.mjs` ni ishga tushiring.
// Bo'lim: { h, p:[...], ul:[...], ol:[...], note }
export const ORDER = ["withdraw", "broker", "why"];

export const SLUGS = {
  withdraw: { uz: "qollanma/pul-yechish", ru: "rukovodstvo/vyvod-deneg", en: "guides/withdrawal" },
  broker: { uz: "qollanma/broker-turlari", ru: "rukovodstvo/vidy-brokerov", en: "guides/broker-types" },
  why: { uz: "qollanma/exness-afzalliklari", ru: "rukovodstvo/plyusy-exness", en: "guides/exness-pros" },
};

export const UI = {
  uz: {
    home: "Bosh sahifa", guides: "Qo‘llanmalar", related: "Yana o‘qing", read: "O‘qish", min: "daqiqa o‘qish", updated: "Yangilangan",
    toc: "Mundarija", faq: "Ko‘p so‘raladigan savollar",
    ctaT: "Exness’da hisob ochishga tayyormisiz?", ctaP: "Rasmiy sahifada ro‘yxatdan o‘ting va keshbek shartlarini oldindan o‘qib chiqing.", ctaB: "Ro‘yxatdan o‘tish",
    risk: "Risk ogohlantirishi: Forex va CFD savdosi yuqori risk bilan bog‘liq, mablag‘ingizning bir qismini yoki barchasini yo‘qotishingiz mumkin. Maqola moliyaviy maslahat emas.",
    disc: "Hamkorlik haqida: sayt Exness hamkorlik (referal) dasturi orqali ishlaydi; ro‘yxatdan o‘tsangiz, biz mukofot olamiz. Sizdan qo‘shimcha to‘lov olinmaydi.",
    guidesTitle: "Foydali qo‘llanmalar", guidesSub: "Boshlashdan oldin bilish kerak bo‘lgan asosiy mavzular",
    tagline: "Moliyaviy savodxonlik va ro‘yxatdan o‘tish bo‘yicha mustaqil qo‘llanma.", rights: "Barcha huquqlar himoyalangan.",
  },
  ru: {
    home: "Главная", guides: "Руководства", related: "Читайте также", read: "Читать", min: "мин чтения", updated: "Обновлено",
    toc: "Содержание", faq: "Частые вопросы",
    ctaT: "Готовы открыть счёт на Exness?", ctaP: "Зарегистрируйтесь на официальной странице и заранее изучите условия кэшбэка.", ctaB: "Зарегистрироваться",
    risk: "Предупреждение о рисках: торговля Forex и CFD сопряжена с высоким риском, вы можете потерять часть или все средства. Статья не является финансовой рекомендацией.",
    disc: "О сотрудничестве: сайт работает по партнёрской (реферальной) программе Exness; при регистрации мы получаем вознаграждение. С вас дополнительная плата не взимается.",
    guidesTitle: "Полезные руководства", guidesSub: "Основные темы, которые стоит изучить перед началом",
    tagline: "Независимое руководство по финансовой грамотности и регистрации.", rights: "Все права защищены.",
  },
  en: {
    home: "Home", guides: "Guides", related: "Keep reading", read: "Read", min: "min read", updated: "Updated",
    toc: "Contents", faq: "Frequently asked questions",
    ctaT: "Ready to open an Exness account?", ctaP: "Register on the official page and read the cashback terms first.", ctaB: "Register now",
    risk: "Risk warning: Forex and CFD trading carries a high level of risk and you may lose some or all of your capital. This article is not financial advice.",
    disc: "Partnership note: this site works through the Exness partner (referral) programme; we earn a reward if you register. You pay nothing extra.",
    guidesTitle: "Helpful guides", guidesSub: "Key topics worth reading before you start",
    tagline: "An independent guide to financial literacy and registration.", rights: "All rights reserved.",
  },
};

export const ARTICLES = {
  withdraw: {
    icon: "💸", min: 5,
    uz: {
      nav: "Pul yechish", title: "Exness’dan pul yechish: qadamlar va shartlar | TradeGuide",
      desc: "Exness hisobidan pul yechish tartibi: tasdiqlash, usul tanlash, kechikish sabablari va xavfsizlik. Bosqichma-bosqich qo‘llanma.",
      h1: "Exness’dan pul yechish: bosqichma-bosqich qo‘llanma",
      lead: "Pul yechish — treyder uchun eng muhim jarayonlardan biri. Quyida umumiy tartib tushuntirilgan. Aniq usullar, limitlar va muddatlar mamlakatingiz va hisob turiga qarab farq qiladi, shuning uchun ularni doim shaxsiy kabinetda tekshiring.",
      sections: [
        { h: "Boshlashdan oldin nima tayyor bo‘lishi kerak", ul: ["Shaxsni tasdiqlash (verifikatsiya) yakunlangan bo‘lishi kerak.", "Hisobda yetarli bo‘sh mablag‘ bo‘lishi kerak: ochiq pozitsiyalar uchun marja ushlab turiladi.", "To‘lov usuli sizning nomingizga rasmiylashtirilgan bo‘lishi kerak."] },
        { h: "Pul yechish qadamlari", ol: ["Shaxsiy kabinetga kiring va “Yechib olish” bo‘limini oching.", "Hisobni va to‘lov usulini tanlang.", "Summani kiriting; komissiya va yakuniy summani tekshiring.", "SMS yoki email orqali kelgan tasdiqlash kodini kiriting.", "So‘rov holatini kabinetda kuzatib boring."] },
        { h: "Qaysi usul bilan yechiladi", p: ["Odatda mablag‘ avval qaysi usul bilan kiritilgan bo‘lsa, o‘sha usulga qaytariladi; foyda esa boshqa mavjud usullarga chiqarilishi mumkin. Bu qoida to‘lov tizimlari va xavfsizlik talablariga bog‘liq.", "Mavjud usullar (bank kartalari, elektron hamyonlar, kripto va boshqalar) mintaqangizga qarab o‘zgaradi. Ro‘yxatni faqat rasmiy kabinetda ko‘ring."] },
        { h: "Kechikishning ko‘p uchraydigan sabablari", ul: ["Verifikatsiya hali yakunlanmagan.", "To‘lov ma’lumotlaridagi ism hisob egasi bilan mos kelmaydi.", "Summa minimal yoki maksimal limitga to‘g‘ri kelmaydi.", "Ochiq pozitsiyalar tufayli bo‘sh marja yetarli emas.", "Kechikish to‘lov tizimi yoki bank tomonida."] },
        { h: "Xavfsizlik qoidalari", p: ["Faqat rasmiy exness.com kabinetidan foydalaning. Parol va tasdiqlash kodini hech kimga bermang. “Pulingizni yechib beramiz” deb yozgan begona shaxslarga ishonmang — bu firibgarlik belgisi."] },
      ],
      faq: [["Pul yechishda komissiya bormi?", "Komissiya usulga qarab farq qiladi. Yakuniy summa so‘rov yuborishdan oldin ko‘rsatiladi; rasmiy shartlarni tekshiring."], ["Pul qancha vaqtda tushadi?", "Muddat usulga bog‘liq: ba’zilari tez, boshqalari bir necha ish kuni oladi. Aniq muddatni kafolatlay olmaymiz."], ["Tasdiqlashsiz pul yechish mumkinmi?", "Ko‘pincha verifikatsiya talab qilinadi, shuning uchun uni oldindan yakunlash tavsiya etiladi."]],
    },
    ru: {
      nav: "Вывод средств", title: "Вывод средств с Exness: шаги и условия | TradeGuide",
      desc: "Как вывести деньги со счёта Exness: верификация, выбор способа, причины задержек и безопасность. Пошаговое руководство.",
      h1: "Вывод средств с Exness: пошаговое руководство",
      lead: "Вывод средств — один из важнейших процессов для трейдера. Ниже описан общий порядок. Конкретные способы, лимиты и сроки зависят от вашей страны и типа счёта, поэтому всегда проверяйте их в личном кабинете.",
      sections: [
        { h: "Что подготовить заранее", ul: ["Должна быть завершена верификация личности.", "На счёте должно быть достаточно свободных средств: под открытые позиции удерживается маржа.", "Платёжный способ должен быть оформлен на ваше имя."] },
        { h: "Шаги для вывода", ol: ["Войдите в личный кабинет и откройте раздел «Вывод».", "Выберите счёт и способ оплаты.", "Укажите сумму; проверьте комиссию и итоговую сумму.", "Введите код подтверждения из SMS или email.", "Следите за статусом заявки в кабинете."] },
        { h: "Каким способом выводить", p: ["Обычно средства возвращаются тем способом, которым вы пополняли счёт, а прибыль можно вывести другими доступными способами. Это правило связано с требованиями платёжных систем и безопасности.", "Доступные способы (банковские карты, электронные кошельки, криптовалюта и др.) зависят от региона. Смотрите список только в официальном кабинете."] },
        { h: "Частые причины задержек", ul: ["Верификация ещё не завершена.", "Имя в платёжных данных не совпадает с именем владельца счёта.", "Сумма не соответствует минимальному или максимальному лимиту.", "Недостаточно свободной маржи из-за открытых позиций.", "Задержка на стороне платёжной системы или банка."] },
        { h: "Правила безопасности", p: ["Пользуйтесь только официальным кабинетом exness.com. Никому не сообщайте пароль и коды подтверждения. Не доверяйте незнакомцам, которые пишут «выведем ваши деньги» — это признак мошенничества."] },
      ],
      faq: [["Есть ли комиссия за вывод?", "Комиссия зависит от способа. Итоговая сумма показывается до отправки заявки; проверьте официальные условия."], ["Как быстро придут деньги?", "Срок зависит от способа: одни быстрые, другие занимают несколько рабочих дней. Точный срок гарантировать нельзя."], ["Можно ли вывести без верификации?", "Чаще всего верификация требуется, поэтому лучше пройти её заранее."]],
    },
    en: {
      nav: "Withdrawals", title: "How to Withdraw Money from Exness | TradeGuide",
      desc: "How Exness withdrawals work: verification, choosing a method, common causes of delays and safety tips. A step-by-step guide.",
      h1: "How to withdraw money from Exness: a step-by-step guide",
      lead: "Withdrawing funds is one of the most important processes for any trader. This guide explains the general flow. Exact methods, limits and timing vary by country and account type, so always confirm them in your personal area.",
      sections: [
        { h: "What to prepare first", ul: ["Identity verification should be completed.", "You need enough free funds: margin is held for open positions.", "The payment method must be registered in your own name."] },
        { h: "Withdrawal steps", ol: ["Log in to your personal area and open the Withdrawal section.", "Choose the account and the payment method.", "Enter the amount and check the fee and final sum.", "Enter the confirmation code sent by SMS or email.", "Track the request status in your personal area."] },
        { h: "Which method to use", p: ["Funds are usually returned via the method used to deposit, while profit can often go to other available methods. This rule comes from payment-system and security requirements.", "Available methods (bank cards, e-wallets, crypto and others) depend on your region. Check the list only in the official personal area."] },
        { h: "Common causes of delays", ul: ["Verification is not yet complete.", "The name on the payment details does not match the account holder.", "The amount is outside the minimum or maximum limit.", "Free margin is too low because of open positions.", "A delay on the payment system or bank side."] },
        { h: "Safety rules", p: ["Use only the official exness.com personal area. Never share your password or verification codes. Do not trust strangers offering to “recover” or “withdraw” your money — it is a classic scam sign."] },
      ],
      faq: [["Is there a withdrawal fee?", "Fees depend on the method. The final amount is shown before you submit the request; check the official terms."], ["How long does a withdrawal take?", "It depends on the method: some are fast, others take several business days. We cannot guarantee exact timing."], ["Can I withdraw without verification?", "Verification is usually required, so it is best to complete it in advance."]],
    },
  },

  broker: {
    icon: "🏦", min: 6,
    uz: {
      nav: "Broker nima", title: "Broker nima va brokerlarning turlari | TradeGuide",
      desc: "Broker nima, u qanday ishlaydi va qanday turlari bor: Market Maker, ECN, STP, NDD. Broker tanlashda nimalarga e’tibor berish kerak.",
      h1: "Broker nima va brokerlarning turlari",
      lead: "Broker — treyder va bozor o‘rtasidagi vositachi. U buyurtmalaringizni bajaradi, savdo platformasi va hisob xizmatlarini taqdim etadi. To‘g‘ri broker tanlash savdo xarajatlari va mablag‘ xavfsizligiga bevosita ta’sir qiladi.",
      sections: [
        { h: "Broker qanday ishlaydi", p: ["Siz platformada “sotib olish” yoki “sotish” buyrug‘ini berasiz, broker uni bozorga (likvidlik provayderlariga) uzatadi yoki o‘zi qarama-qarshi tomon bo‘ladi. Broker daromadi asosan spred, komissiya va svopdan iborat."] },
        { h: "Ish modeli bo‘yicha turlari", ul: ["Market Maker (dealing desk): broker buyurtmalarni o‘zi qabul qiladi, spred odatda barqaror; manfaatlar to‘qnashuvi ehtimoli bor.", "ECN: buyurtmalar to‘g‘ridan-to‘g‘ri likvidlik provayderlariga boradi, spred kam bo‘lishi mumkin, lekin komissiya olinadi.", "STP: buyurtmalar provayderga uzatiladi, daromad odatda spredga qo‘shilgan marjadan olinadi.", "NDD: “dealing desk yo‘q” ma’nosidagi umumiy atama, ECN va STP shu guruhga kiradi."] },
        { h: "Xizmat turi bo‘yicha", ul: ["To‘liq xizmatli (full-service) brokerlar: maslahat va boshqaruv xizmatlari, odatda qimmatroq.", "Diskont/onlayn brokerlar: mustaqil savdo, past xarajat.", "Birja brokerlari (aksiyalar, obligatsiyalar) va Forex/CFD brokerlari — turli bozor va tartibga solish."] },
        { h: "Broker tanlashda nimalarga qarash kerak", ul: ["Litsenziya va nazorat qiluvchi organ.", "Mijoz mablag‘lari alohida saqlanishi.", "Xarajatlar: spred, komissiya, svop.", "Pul kiritish va yechish shartlari.", "Savdo platformasi (masalan, MT4/MT5) va qo‘llab-quvvatlash.", "Demo hisob mavjudligi."] },
      ],
      faq: [["Broker va birja farqi nima?", "Birja — savdo bo‘ladigan joy, broker esa sizni shu bozorga ulaydigan vositachi."], ["Forex broker orqali savdo qonuniymi?", "Bu mamlakat qonunchiligiga bog‘liq. Savdo boshlashdan oldin o‘z hududingizdagi talablarni tekshiring."], ["Demo hisob kerakmi?", "Ha, haqiqiy pul tikishdan oldin platforma va strategiyani demo hisobda sinab ko‘rish tavsiya etiladi."]],
    },
    ru: {
      nav: "Что такое брокер", title: "Что такое брокер и какие бывают виды | TradeGuide",
      desc: "Что такое брокер, как он работает и какие бывают виды: Market Maker, ECN, STP, NDD. На что смотреть при выборе брокера.",
      h1: "Что такое брокер и какие бывают виды брокеров",
      lead: "Брокер — посредник между трейдером и рынком. Он исполняет ваши ордера и предоставляет торговую платформу и услуги по счёту. Выбор брокера напрямую влияет на торговые издержки и безопасность средств.",
      sections: [
        { h: "Как работает брокер", p: ["Вы отдаёте в платформе команду «купить» или «продать», а брокер передаёт её на рынок (поставщикам ликвидности) либо сам становится противоположной стороной. Доход брокера — это в основном спред, комиссия и своп."] },
        { h: "Виды по модели работы", ul: ["Market Maker (dealing desk): брокер принимает ордера сам, спред обычно стабильный; возможен конфликт интересов.", "ECN: ордера идут напрямую поставщикам ликвидности, спред может быть низким, но берётся комиссия.", "STP: ордера передаются поставщику, доход обычно в виде наценки к спреду.", "NDD: общий термин «без дилингового центра», сюда относятся ECN и STP."] },
        { h: "Виды по типу услуг", ul: ["Полносервисные брокеры: консультации и управление, обычно дороже.", "Дисконтные/онлайн-брокеры: самостоятельная торговля, низкие издержки.", "Биржевые брокеры (акции, облигации) и Forex/CFD-брокеры — разные рынки и регулирование."] },
        { h: "На что смотреть при выборе", ul: ["Лицензия и регулятор.", "Раздельное хранение средств клиентов.", "Издержки: спред, комиссия, своп.", "Условия пополнения и вывода.", "Платформа (например, MT4/MT5) и поддержка.", "Наличие демо-счёта."] },
      ],
      faq: [["Чем брокер отличается от биржи?", "Биржа — место, где проходят торги, а брокер — посредник, который подключает вас к этому рынку."], ["Законна ли торговля через Forex-брокера?", "Это зависит от законодательства страны. Перед началом проверьте требования в вашем регионе."], ["Нужен ли демо-счёт?", "Да, перед реальной торговлей лучше проверить платформу и стратегию на демо-счёте."]],
    },
    en: {
      nav: "What is a broker", title: "What Is a Broker? Types of Brokers Explained | TradeGuide",
      desc: "What a broker is, how it works and the main types: Market Maker, ECN, STP, NDD. What to check when choosing a broker.",
      h1: "What is a broker and what types of brokers exist",
      lead: "A broker is an intermediary between a trader and the market. It executes your orders and provides a trading platform and account services. Choosing the right broker directly affects your trading costs and the safety of your funds.",
      sections: [
        { h: "How a broker works", p: ["You place a “buy” or “sell” order on the platform, and the broker either passes it to the market (liquidity providers) or takes the opposite side itself. A broker earns mainly from spreads, commissions and swaps."] },
        { h: "Types by business model", ul: ["Market Maker (dealing desk): the broker handles orders itself, spreads are usually stable; a conflict of interest is possible.", "ECN: orders go straight to liquidity providers, spreads can be tight, but a commission is charged.", "STP: orders are routed to a provider, earnings usually come from a markup on the spread.", "NDD: a general term meaning “no dealing desk”; ECN and STP fall under it."] },
        { h: "Types by service level", ul: ["Full-service brokers: advice and management, usually costlier.", "Discount/online brokers: self-directed trading, lower costs.", "Exchange brokers (stocks, bonds) and Forex/CFD brokers: different markets and regulation."] },
        { h: "What to check when choosing", ul: ["Licence and regulator.", "Segregation of client funds.", "Costs: spread, commission, swap.", "Deposit and withdrawal terms.", "Trading platform (e.g. MT4/MT5) and support.", "Availability of a demo account."] },
      ],
      faq: [["How is a broker different from an exchange?", "An exchange is where trading takes place; a broker is the intermediary that connects you to that market."], ["Is trading through a Forex broker legal?", "That depends on the law in your country. Check the requirements in your region before you start."], ["Do I need a demo account?", "Yes, it is wise to test the platform and your strategy on a demo account before using real money."]],
    },
  },

  why: {
    icon: "⭐", min: 5,
    uz: {
      nav: "Nega Exness", title: "Nega Exness? Afzalliklari va e’tibor kerak jihatlar | TradeGuide",
      desc: "Treyderlar Exness’ni nima uchun tanlaydi: hisob turlari, platformalar, qo‘llab-quvvatlash. Shuningdek, kimga mos kelmasligi va tanlashdan oldingi tekshiruv ro‘yxati.",
      h1: "Nima uchun Exness’ni tanlash kerak?",
      lead: "Exness — xalqaro onlayn broker bo‘lib, Forex va CFD savdosi uchun xizmat ko‘rsatadi. Quyida treyderlar uni nima uchun tanlashi va qaysi jihatlarga e’tibor berish kerakligi muvozanatli tarzda keltirilgan. Ma’lumotlarni qaror qilishdan oldin rasmiy saytdan tekshiring.",
      sections: [
        { h: "Treyderlar nimalarni qadrlaydi", ul: ["Turli ehtiyojlarga mo‘ljallangan bir nechta hisob turlari.", "Mashhur platformalar (masalan, MT4 va MT5) va mobil ilova.", "Haqiqiy pulsiz mashq qilish uchun demo hisob.", "Rasmiy saytda e’lon qilingan tez pul kiritish va yechish imkoniyatlari.", "Ko‘p tilli qo‘llab-quvvatlash va 24/7 xizmat."] },
        { h: "Kimga mos kelmasligi mumkin", ul: ["Yuqori kredit yelkasi zararni ham kuchaytiradi — yangi boshlovchilar uchun xavfli.", "Xizmatlar, shartlar va litsenziyalangan kompaniya yashash mamlakatingizga bog‘liq.", "Aniq spred va komissiyalar hisob turi va instrumentga qarab farq qiladi: boshqa brokerlar bilan solishtiring."] },
        { h: "Biz orqali ro‘yxatdan o‘tishning farqi", p: ["Hamkorlik havolamiz orqali hisob ochsangiz, dastur shartlariga muvofiq keshbek imkoniyati mavjud. Keshbek nimadan hisoblanishi, qachon to‘lanishi va qanday cheklovlar borligi bosh sahifadagi “Keshbek qanday ishlaydi?” bo‘limida tushuntirilgan. U foyda kafolati emas."] },
        { h: "Tanlashdan oldin tekshiruv ro‘yxati", ol: ["Hududingizda xizmat mavjudligini rasmiy saytdan tekshiring.", "Litsenziya va mijoz mablag‘lari himoyasi haqidagi ma’lumotni o‘qing.", "Spred, komissiya va svopni o‘zingiz savdo qiladigan instrumentlar uchun ko‘ring.", "Avval demo hisobda mashq qiling.", "Kichik summadan boshlang va riskni boshqarish qoidalarini belgilang."] },
      ],
      faq: [["Bu sayt Exness bilan qanday bog‘liq?", "Biz Exness hamkorlik (referal) dasturi orqali ishlaymiz: havolamiz orqali ro‘yxatdan o‘tsangiz, biz mukofot olamiz, sizdan esa qo‘shimcha to‘lov olinmaydi."], ["Exness’da ro‘yxatdan o‘tish pullikmi?", "Bizning saytimiz ro‘yxatdan o‘tish uchun pul olmaydi. Exness’ning o‘z shartlarini rasmiy manbadan tekshiring."], ["Exness foyda kafolatlaydimi?", "Yo‘q. Hech bir broker foyda kafolatlay olmaydi; Forex va CFD savdosi yuqori risk bilan bog‘liq."]],
    },
    ru: {
      nav: "Почему Exness", title: "Почему Exness: плюсы и на что обратить внимание | TradeGuide",
      desc: "Почему трейдеры выбирают Exness: типы счетов, платформы, поддержка. А также кому он может не подойти и чек-лист перед выбором.",
      h1: "Почему стоит выбрать Exness?",
      lead: "Exness — международный онлайн-брокер для торговли Forex и CFD. Ниже сбалансированно описано, за что его выбирают трейдеры и на что стоит обратить внимание. Перед решением проверьте данные на официальном сайте.",
      sections: [
        { h: "Что ценят трейдеры", ul: ["Несколько типов счетов под разные задачи.", "Популярные платформы (например, MT4 и MT5) и мобильное приложение.", "Демо-счёт для практики без реальных денег.", "Заявленные на официальном сайте быстрые пополнение и вывод.", "Многоязычная поддержка и сервис 24/7."] },
        { h: "Кому может не подойти", ul: ["Высокое кредитное плечо усиливает и убытки — это опасно для новичков.", "Услуги, условия и лицензируемая компания зависят от вашей страны.", "Точные спреды и комиссии различаются по типу счёта и инструменту: сравните с другими брокерами."] },
        { h: "Чем отличается регистрация через нас", p: ["Если открыть счёт по нашей партнёрской ссылке, доступна возможность кэшбэка по условиям программы. Что является базой расчёта, когда он выплачивается и какие есть ограничения — описано в разделе «Как работает кэшбэк?» на главной. Это не гарантия прибыли."] },
        { h: "Чек-лист перед выбором", ol: ["Проверьте доступность сервиса в вашем регионе на официальном сайте.", "Изучите информацию о лицензии и защите средств клиентов.", "Посмотрите спред, комиссию и своп по тем инструментам, которыми будете торговать.", "Сначала потренируйтесь на демо-счёте.", "Начните с небольшой суммы и задайте правила управления рисками."] },
      ],
      faq: [["Как этот сайт связан с Exness?", "Мы работаем по партнёрской (реферальной) программе Exness: если вы регистрируетесь по нашей ссылке, мы получаем вознаграждение, а с вас дополнительная плата не взимается."], ["Платна ли регистрация на Exness?", "Наш сайт не берёт плату за регистрацию. Условия самого Exness проверьте в официальных источниках."], ["Гарантирует ли Exness прибыль?", "Нет. Ни один брокер не может гарантировать прибыль; торговля Forex и CFD связана с высоким риском."]],
    },
    en: {
      nav: "Why Exness", title: "Why Choose Exness? Pros and What to Check | TradeGuide",
      desc: "Why traders choose Exness: account types, platforms, support. Plus who it may not suit and a checklist to use before you decide.",
      h1: "Why choose Exness?",
      lead: "Exness is an international online broker for Forex and CFD trading. Below is a balanced look at why traders choose it and what to watch out for. Confirm all details on the official website before you decide.",
      sections: [
        { h: "What traders value", ul: ["Several account types for different needs.", "Popular platforms (such as MT4 and MT5) and a mobile app.", "A demo account to practise without real money.", "Fast deposits and withdrawals as advertised on the official site.", "Multilingual support and 24/7 service."] },
        { h: "Who it may not suit", ul: ["High leverage magnifies losses too, which is risky for beginners.", "Services, terms and the licensed entity depend on your country of residence.", "Exact spreads and commissions differ by account type and instrument: compare with other brokers."] },
        { h: "What registering through us changes", p: ["If you open an account through our partner link, a cashback option is available under the programme terms. What it is based on, when it is paid and which limits apply is explained in the “How does cashback work?” section on the home page. It is not a guarantee of profit."] },
        { h: "Checklist before you choose", ol: ["Check on the official site that the service is available in your region.", "Read about the licence and protection of client funds.", "Look at spreads, commissions and swaps for the instruments you will trade.", "Practise on a demo account first.", "Start with a small amount and set risk-management rules."] },
      ],
      faq: [["How is this site connected to Exness?", "We work through the Exness partner (referral) programme: if you register through our link we earn a reward, and you pay nothing extra."], ["Does registration cost anything?", "Our site does not charge for registration. Check Exness’s own terms through official sources."], ["Does Exness guarantee profit?", "No. No broker can guarantee profit; Forex and CFD trading carries a high level of risk."]],
    },
  },
};

// Qo'shimcha bo'limlarni (articles-extra.mjs) asosiy matnga qo'shish va o'qish vaqtini hisoblash
for (const key of ORDER) {
  const A = ARTICLES[key], ex = EXTRA[key];
  for (const lang of ["uz", "ru", "en"]) {
    const a = A[lang];
    a.sections.splice(ex.at, 0, ...ex[lang].sections);
    a.faq.push(...ex[lang].faq);
  }
  const words = JSON.stringify(A.uz.sections).split(/\s+/).length;
  A.min = Math.max(4, Math.round(words / 180));
}

// Klon: keshbek va "TradeGuide" haqidagi qismlarni olib tashlash
const CB = /keshbek|кэшбэк|cashback/i;
for (const key of ORDER) for (const lang of ["uz", "ru", "en"]) {
  const a = ARTICLES[key][lang];
  a.sections = a.sections.filter((x) => !CB.test(JSON.stringify(x)));
  a.faq = a.faq.filter(([q, an]) => !CB.test(q + an));
  a.title = a.title.replace("TradeGuide", "exnesstrading");
  a.desc = a.desc.replace(/\s*keshbek[^.]*\./i, ".");
}
