// Qo'shimcha bo'limlar va savollar. `at` — qaysi bo'lim oldiga qo'shilishi (0 dan boshlab).
export const EXTRA = {
  withdraw: {
    at: 4,
    uz: {
      sections: [
        { h: "Pul yechishda ko‘p qilinadigan xatolar", ul: ["Verifikatsiyani oxirgi lahzaga qoldirish: pul kerak bo‘lganda hujjat tekshiruvi kutib qolasiz.", "O‘zingizga tegishli bo‘lmagan karta yoki hamyondan foydalanish.", "Hamyon manzili yoki karta raqamini xato kiritish. Kripto o‘tkazmalarini odatda qaytarib bo‘lmaydi.", "Ochiq pozitsiyalar borligini va marja kamayishini hisobga olmaslik.", "Tasdiqlash kodini boshqa odamga aytish."] },
        { h: "Pul yechishni oldindan rejalashtirish", p: ["Foydani muntazam ravishda, masalan, oyiga bir marta, yechib turish odatiy yaxshi amaliyot: yutuq faqat hisobda turganda u yana riskka qo‘yiladi.", "Hisob valyutasi va to‘lov usuli valyutasi farq qilsa, konvertatsiya xarajati bo‘lishi mumkin. Yakuniy summani so‘rov yuborishdan oldin ko‘ring.", "Savdo tarixi va o‘tkazmalar hisobotini saqlab qo‘ying. Daromad va soliq masalalari bo‘yicha mamlakatingiz qonunchiligini bilishingiz yoki mutaxassis bilan maslahatlashishingiz kerak."] },
        { h: "So‘rov bajarilmasa nima qilish kerak", ol: ["Kabinetda so‘rov holatini tekshiring.", "Bank yoki hamyon tomonida mablag‘ tushganini ko‘rib chiqing.", "Verifikatsiya va to‘lov ma’lumotlari mosligini tekshiring.", "Rasmiy qo‘llab-quvvatlashga yozing: so‘rov sanasi, summasi, usuli va skrinshotni ilova qiling.", "Faqat rasmiy kanallardan foydalaning, “tezlashtirib beramiz” degan begonalarga ishonmang."] },
      ],
      faq: [["Minimal yechish summasi qancha?", "U to‘lov usuliga qarab farq qiladi va rasmiy kabinetda ko‘rsatiladi."], ["Kripto bilan yechganda nimaga e’tibor berish kerak?", "To‘g‘ri tarmoq va hamyon manzilini tanlang. Xato yuborilgan o‘tkazmani qaytarish odatda juda qiyin yoki mumkin emas."]],
    },
    ru: {
      sections: [
        { h: "Частые ошибки при выводе", ul: ["Откладывать верификацию на последний момент: когда нужны деньги, приходится ждать проверки документов.", "Использовать карту или кошелёк, который вам не принадлежит.", "Ошибиться в адресе кошелька или номере карты. Криптопереводы обычно нельзя отменить.", "Не учитывать открытые позиции и снижение маржи.", "Сообщать код подтверждения другому человеку."] },
        { h: "Как планировать вывод заранее", p: ["Выводить прибыль регулярно, например раз в месяц, — хорошая практика: пока выигрыш лежит на счёте, он снова подвергается риску.", "Если валюта счёта и валюта платёжного способа отличаются, может взиматься плата за конвертацию. Смотрите итоговую сумму до отправки заявки.", "Сохраняйте историю сделок и выписки по переводам. Вопросы дохода и налогов зависят от законодательства вашей страны; изучите его или проконсультируйтесь со специалистом."] },
        { h: "Что делать, если заявка не исполнена", ol: ["Проверьте статус заявки в кабинете.", "Посмотрите, поступили ли средства на стороне банка или кошелька.", "Убедитесь, что верификация и платёжные данные совпадают.", "Напишите в официальную поддержку: укажите дату, сумму, способ и приложите скриншот.", "Пользуйтесь только официальными каналами и не верьте незнакомцам, обещающим «ускорить» вывод."] },
      ],
      faq: [["Какая минимальная сумма вывода?", "Она зависит от платёжного способа и указывается в официальном кабинете."], ["На что обратить внимание при выводе в криптовалюте?", "Выбирайте правильную сеть и адрес кошелька. Ошибочный перевод обычно очень трудно или невозможно вернуть."]],
    },
    en: {
      sections: [
        { h: "Common withdrawal mistakes", ul: ["Leaving verification to the last minute: when you need the money, you end up waiting for document checks.", "Using a card or wallet that does not belong to you.", "Mistyping a wallet address or card number. Crypto transfers usually cannot be reversed.", "Forgetting about open positions and falling margin.", "Sharing the confirmation code with another person."] },
        { h: "Planning withdrawals in advance", p: ["Withdrawing profit regularly, for example once a month, is a sound habit: while winnings stay in the account they are exposed to risk again.", "If the account currency and the payment-method currency differ, a conversion cost may apply. Check the final amount before submitting.", "Keep your trade history and transfer statements. Income and tax rules depend on your country, so learn them or consult a professional."] },
        { h: "What to do if a request is not completed", ol: ["Check the request status in your personal area.", "See whether the funds have arrived on the bank or wallet side.", "Confirm that verification and payment details match.", "Contact official support with the date, amount, method and a screenshot.", "Use official channels only and ignore strangers who promise to “speed up” a withdrawal."] },
      ],
      faq: [["What is the minimum withdrawal amount?", "It depends on the payment method and is shown in the official personal area."], ["What should I watch for when withdrawing in crypto?", "Choose the correct network and wallet address. A transfer sent by mistake is usually very hard or impossible to recover."]],
    },
  },

  broker: {
    at: 3,
    uz: {
      sections: [
        { h: "Amalda farq nimada: spred, komissiya, svop", p: ["Boshlovchi uchun “ECN” yoki “Market Maker” nomidan ko‘ra real xarajat muhimroq. Uni spred (sotib olish va sotish narxi farqi), komissiya, svop (pozitsiyani tunda ushlab turish uchun haq) va sirpanish (buyurtma kutilgan narxdan farqli narxda bajarilishi) tashkil qiladi.", "Yangiliklar chiqqan paytda spred kengayishi mumkin. Shuning uchun xarajatlarni faqat reklamadagi “eng past spred” bo‘yicha emas, o‘zingiz savdo qiladigan instrument va vaqt uchun solishtiring."] },
        { h: "Tartibga solish va mijoz mablag‘lari himoyasi", p: ["Nazorat qiluvchi organ (regulyator) brokerga litsenziya beradi va uning qoidalarga rioya qilishini tekshiradi. Litsenziya raqamini regulyatorning rasmiy reyestrida tekshirish mumkin.", "Yaxshi amaliyotlardan biri — mijoz mablag‘ini kompaniyaning o‘z mablag‘idan alohida hisobda saqlash. Ba’zi hududlarda kompensatsiya fondlari ham bor, lekin bu hamma joyda mavjud emas.", "Xalqaro brokerlarda bir nechta yuridik shaxs bo‘lishi mumkin. Sizga aynan qaysi kompaniya xizmat ko‘rsatishini mijoz shartnomasidan ko‘ring."] },
        { h: "Broker xizmatlarida ogohlantiruvchi belgilar", ul: ["Kafolatlangan foyda yoki “xavfsiz daromad” va’dasi.", "Litsenziya ko‘rsatilmagan yoki tekshirib bo‘lmaydi.", "Pul yechishda tushunarsiz to‘siqlar va doimiy yangi talablar.", "Bonusni olishga bosim va murakkab, yashirin shartlar.", "Shaxsiy “menejer” depozitni oshirishga undaydi."] },
        { h: "Boshlovchi treyder broker tanlash bosqichlari", ol: ["3–4 ta nomzod ro‘yxatini tuzing.", "Har birining litsenziyasini regulyator saytida tekshiring.", "Demo hisobda platformani sinab ko‘ring.", "Kichik depozit kiritib, pul yechishni ham sinang.", "Mijoz shartnomasi va xarajatlar jadvalini oxirigacha o‘qing."] },
      ],
      faq: [["Spred nima?", "Spred — aktivni sotib olish va sotish narxlari orasidagi farq. U savdo xarajatining asosiy qismidir."], ["Svop nima?", "Svop — pozitsiya bir kundan ortiq ushlab turilganda hisoblanadigan haq yoki to‘lov. U instrument va yo‘nalishga bog‘liq."]],
    },
    ru: {
      sections: [
        { h: "В чём разница на практике: спред, комиссия, своп", p: ["Новичку важнее не название «ECN» или «Market Maker», а реальные издержки. Их составляют спред (разница цен покупки и продажи), комиссия, своп (плата за перенос позиции через ночь) и проскальзывание (исполнение ордера по цене, отличной от ожидаемой).", "Во время выхода новостей спред может расширяться. Поэтому сравнивайте издержки не по рекламному «минимальному спреду», а по тому инструменту и времени, на которых торгуете вы."] },
        { h: "Регулирование и защита средств клиентов", p: ["Регулятор выдаёт брокеру лицензию и контролирует соблюдение правил. Номер лицензии можно проверить в официальном реестре регулятора.", "Хорошая практика — хранить деньги клиентов на счетах, отдельных от собственных средств компании. В некоторых регионах действуют компенсационные фонды, но не везде.", "У международных брокеров может быть несколько юридических лиц. Какая именно компания обслуживает вас, смотрите в клиентском соглашении."] },
        { h: "Тревожные признаки у брокера", ul: ["Обещания гарантированной прибыли или «безопасного дохода».", "Лицензия не указана или её невозможно проверить.", "Непонятные препятствия при выводе и постоянно новые требования.", "Давление с целью получить бонус и сложные скрытые условия.", "Личный «менеджер» уговаривает пополнить депозит."] },
        { h: "Как новичку выбрать брокера: этапы", ol: ["Составьте список из 3–4 кандидатов.", "Проверьте лицензию каждого на сайте регулятора.", "Опробуйте платформу на демо-счёте.", "Внесите небольшой депозит и проверьте также вывод.", "Прочитайте клиентское соглашение и таблицу издержек до конца."] },
      ],
      faq: [["Что такое спред?", "Спред — разница между ценой покупки и ценой продажи актива. Это основная часть торговых издержек."], ["Что такое своп?", "Своп — плата или начисление за удержание позиции дольше одного дня. Зависит от инструмента и направления."]],
    },
    en: {
      sections: [
        { h: "What differs in practice: spread, commission, swap", p: ["For a beginner, real cost matters more than the label “ECN” or “Market Maker”. It is made up of the spread (the gap between buy and sell prices), commission, swap (a fee for holding a position overnight) and slippage (an order filled at a price different from the expected one).", "Spreads can widen when news is released. So compare costs not by the advertised “lowest spread” but for the instrument and the hours you actually trade."] },
        { h: "Regulation and client-fund protection", p: ["A regulator issues the broker a licence and checks that it follows the rules. You can verify a licence number in the regulator’s official register.", "A good practice is keeping client money in accounts separate from the company’s own funds. Some regions also have compensation schemes, but not everywhere.", "International brokers may operate through several legal entities. Check the client agreement to see which company actually serves you."] },
        { h: "Warning signs in a broker", ul: ["Promises of guaranteed profit or “risk-free income”.", "No licence shown, or one that cannot be verified.", "Unclear obstacles at withdrawal and constantly new requirements.", "Pressure to claim a bonus and complicated, hidden terms.", "A personal “manager” pushing you to deposit more."] },
        { h: "Steps for a beginner to choose a broker", ol: ["Make a shortlist of 3–4 candidates.", "Verify each licence on the regulator’s website.", "Test the platform on a demo account.", "Deposit a small amount and test a withdrawal too.", "Read the client agreement and the cost table to the end."] },
      ],
      faq: [["What is a spread?", "The spread is the difference between the buy and sell price of an asset. It is the main part of trading costs."], ["What is a swap?", "A swap is a fee or credit for holding a position longer than one day. It depends on the instrument and direction."]],
    },
  },

  why: {
    at: 3,
    uz: {
      sections: [
        { h: "Hisob turini qanday tanlash kerak", p: ["Boshlovchilar uchun odatda komissiyasiz, oddiy hisob qulay: xarajat spredga kiradi va hisoblash oson. Tajribali treyderlar ba’zan spredi past, lekin komissiya olinadigan hisobni tanlaydi.", "Hisob turlarining nomlari va shartlari vaqt o‘tishi bilan o‘zgarishi mumkin, shuning uchun minimal depozit, spred va komissiyani doim rasmiy saytdan solishtiring. Avval demo hisobda mashq qilish tavsiya etiladi."] },
        { h: "Platformalar va qulaylik", p: ["MT4 va MT5 dunyoda eng keng tarqalgan savdo platformalari qatoriga kiradi, ular uchun ko‘plab o‘quv materiallari va indikatorlar mavjud. Mobil ilova orqali bitimlarni telefondan kuzatish mumkin.", "Platformani tanlashdan oldin uni demo rejimda sinab ko‘ring: buyurtma berish, stop-loss qo‘yish va grafikni o‘qish sizga qulay bo‘lishi kerak."] },
        { h: "Xavfsiz savdo uchun asosiy qoidalar", ul: ["Har bir bitimda depozitning kichik qismini, masalan 1–2% ni, riskka qo‘ying.", "Har doim stop-loss qo‘ying.", "Kredit yelkasini haddan oshirmang: u zararni ham kuchaytiradi.", "Faqat yo‘qotsangiz hayotingizga ta’sir qilmaydigan mablag‘ bilan savdo qiling.", "Zarardan keyin “qaytarib olish” uchun hissiyotga berilib savdo qilmang."] },
      ],
      faq: [["Boshlovchi uchun Exness mosmi?", "Ko‘plab boshlovchilar demo hisobdan boshlaydi. Muhimi — riskni tushunish va faqat yo‘qotishga tayyor mablag‘ bilan savdo qilish."], ["Demo hisob bormi?", "Rasmiy saytda demo hisob taklif qilinishi ko‘rsatilgan. Mavjudligi va shartlarini o‘zingiz tekshiring."]],
    },
    ru: {
      sections: [
        { h: "Как выбрать тип счёта", p: ["Новичкам обычно удобен простой счёт без комиссии: издержки входят в спред, и их легко считать. Опытные трейдеры иногда выбирают счёт с низким спредом, но с комиссией.", "Названия и условия типов счетов со временем могут меняться, поэтому минимальный депозит, спред и комиссию всегда сравнивайте на официальном сайте. Сначала рекомендуется потренироваться на демо-счёте."] },
        { h: "Платформы и удобство", p: ["MT4 и MT5 входят в число самых распространённых торговых платформ в мире, для них есть много обучающих материалов и индикаторов. Через мобильное приложение можно следить за сделками с телефона.", "Перед выбором платформы опробуйте её в демо-режиме: вам должно быть удобно ставить ордера, задавать стоп-лосс и читать график."] },
        { h: "Основные правила безопасной торговли", ul: ["Рискуйте в каждой сделке небольшой частью депозита, например 1–2%.", "Всегда ставьте стоп-лосс.", "Не злоупотребляйте кредитным плечом: оно усиливает и убытки.", "Торгуйте только теми средствами, потеря которых не изменит вашу жизнь.", "Не торгуйте на эмоциях, пытаясь «отыграться» после убытка."] },
      ],
      faq: [["Подходит ли Exness новичку?", "Многие новички начинают с демо-счёта. Главное — понимать риск и торговать только теми деньгами, которые готовы потерять."], ["Есть ли демо-счёт?", "На официальном сайте указано, что демо-счёт предлагается. Наличие и условия проверьте самостоятельно."]],
    },
    en: {
      sections: [
        { h: "How to choose an account type", p: ["Beginners usually find a simple commission-free account easier: the cost is built into the spread and is simple to calculate. Experienced traders sometimes prefer a low-spread account that charges a commission.", "Account names and terms can change over time, so always compare the minimum deposit, spread and commission on the official website. Practising on a demo account first is recommended."] },
        { h: "Platforms and ease of use", p: ["MT4 and MT5 are among the most widely used trading platforms in the world, with plenty of learning materials and indicators. A mobile app lets you follow your trades from your phone.", "Before settling on a platform, test it in demo mode: placing orders, setting a stop-loss and reading the chart should feel comfortable."] },
        { h: "Core rules for safer trading", ul: ["Risk only a small part of your deposit per trade, for example 1–2%.", "Always set a stop-loss.", "Do not overuse leverage: it magnifies losses too.", "Trade only with money whose loss would not change your life.", "Do not trade emotionally to “win back” a loss."] },
      ],
      faq: [["Is Exness suitable for beginners?", "Many beginners start with a demo account. What matters is understanding the risk and trading only with money you can afford to lose."], ["Is there a demo account?", "The official site states that a demo account is offered. Check its availability and terms yourself."]],
    },
  },
};
