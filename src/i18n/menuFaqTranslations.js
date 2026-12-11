// Visible FAQ for the menu pages, in all 11 site languages. The same
// entries feed the FAQPage schema in MenuServer, so the structured data
// always matches the text a visitor can open on the page. No price figure
// lives here: prices render from the live database on the menu itself.
const menuFaqTranslations = {
  en: {
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "Where can I eat authentic lahmacun near Taksim Square?", a: "At Kardeşler Kebap in Cihangir, a five minute walk from Taksim Square. Our lahmacun comes out of the stone oven crisp, topped with fresh minced lamb and beef and herbs, and it is served with sumac onions and fresh lemon." },
      { q: "What are the signature dishes at Kardeşler Kebap?", a: "Guests come back most for the mixed kebab feast, Adana kebab, sucuk and kashar pide from the stone oven, crispy lahmacun, Mardin kebab and the serpme Turkish breakfast served for two." },
      { q: "What are the opening hours, and where are the current prices?", a: "We are open every day from 09:00 to 02:00, and the full menu runs until closing. Current prices are shown on this page next to every dish, and you can call +90 543 923 36 96 to order or ask." },
    ],
  },
  tr: {
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      { q: "Taksim Meydanı yakınında gerçek lahmacun nerede yenir?", a: "Cihangir'deki Kardeşler Kebap'ta, Taksim Meydanı'na beş dakika yürüme mesafesinde. Lahmacunumuz taş fırından çıtır çıkar; üzerinde taze çekilmiş kuzu ve dana kıyması ile yeşillik olur, yanında sumaklı soğan ve taze limonla servis edilir." },
      { q: "Kardeşler Kebap'ın imza yemekleri hangileri?", a: "Misafirlerimizin en çok döndüğü tabaklar karışık kebap, Adana kebap, taş fırında sucuklu kaşarlı pide, çıtır lahmacun, Mardin kebabı ve iki kişilik serpme kahvaltıdır." },
      { q: "Çalışma saatleri nedir, güncel fiyatlar nerede?", a: "Her gün 09.00 ile 02.00 arasında açığız ve tüm menü kapanışa kadar servis edilir. Güncel fiyatlar bu sayfada her yemeğin yanında yazar; sipariş veya bilgi için +90 543 923 36 96 numarasından arayabilirsiniz." },
    ],
  },
  ar: {
    faqTitle: "الأسئلة الشائعة",
    faq: [
      { q: "أين أجد لحم بعجين أصيلاً قرب ميدان تقسيم؟", a: "عند مطعم كارديشلر في جيهانكير، على بعد خمس دقائق مشياً من ميدان تقسيم. يخرج اللحم بعجين عندنا من الفرن الحجري مقرمشاً، فوقه لحم ضأن وبقر مفروم طازج مع الأعشاب، ويُقدَّم مع بصل بالسماق وليمون طازج." },
      { q: "ما هي أطباق كارديشلر الأشهر؟", a: "أكثر ما يطلبه ضيوفنا: المشويات المشكلة، كباب أضنة، بيدا السجق والجبن من الفرن الحجري، اللحم بعجين المقرمش، كباب ماردين، وفطور السربمه التركي لشخصين." },
      { q: "ما هي ساعات العمل، وأين أجد الأسعار الحالية؟", a: "نفتح كل يوم من 09:00 حتى 02:00 بعد منتصف الليل، والمنيو الكامل متاح حتى الإغلاق. الأسعار الحالية مكتوبة في هذه الصفحة بجانب كل طبق، ويمكنك الاتصال على ‎+90 543 923 36 96‎ للطلب أو الاستفسار." },
    ],
  },
  ru: {
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Где поесть настоящий лахмаджун рядом с площадью Таксим?", a: "В Kardeşler Kebap в Джихангире, в пяти минутах ходьбы от площади Таксим. Наш лахмаджун выходит из каменной печи хрустящим, со свежим фаршем из баранины и говядины и зеленью, а подаётся с луком с сумахом и свежим лимоном." },
      { q: "Какие блюда фирменные в Kardeşler Kebap?", a: "Гости чаще всего возвращаются за ассорти кебабов, кебабом Адана, пиде с суджуком и сыром из каменной печи, хрустящим лахмаджуном, кебабом Мардин и турецким завтраком серпме на двоих." },
      { q: "Какие часы работы и где посмотреть актуальные цены?", a: "Мы открыты каждый день с 09:00 до 02:00, и всё меню действует до закрытия. Актуальные цены указаны на этой странице рядом с каждым блюдом, а заказать или спросить можно по телефону +90 543 923 36 96." },
    ],
  },
  fa: {
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      { q: "نزدیک میدان تقسیم کجا لاهماجون اصیل بخورم؟", a: "در رستوران کاردشلر در جهانگیر، پنج دقیقه پیاده تا میدان تقسیم. لاهماجون ما ترد از تنور سنگی بیرون می‌آید، رویش گوشت چرخ‌کرده تازه گوسفند و گاو و سبزی است و با پیاز سماقی و لیموی تازه سرو می‌شود." },
      { q: "غذاهای معروف کاردشلر کدام‌اند؟", a: "مهمان‌ها بیشتر برای کباب مخلوط، کباب آدانا، پیده سوجوک و پنیر از تنور سنگی، لاهماجون ترد، کباب ماردین و صبحانه ترکی سرپمه دونفره برمی‌گردند." },
      { q: "ساعت کاری چیست و قیمت‌های روز کجاست؟", a: "هر روز از ۰۹:۰۰ تا ۰۲:۰۰ باز هستیم و کل منو تا وقت بستن سرو می‌شود. قیمت‌های روز در همین صفحه کنار هر غذا نوشته شده و برای سفارش یا پرسش می‌توانید با ‎+90 543 923 36 96‎ تماس بگیرید." },
    ],
  },
  fr: {
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Où manger un vrai lahmacun près de la place Taksim ?", a: "Chez Kardeşler Kebap à Cihangir, à cinq minutes à pied de la place Taksim. Notre lahmacun sort croustillant du four en pierre, garni d'agneau et de bœuf hachés frais et d'herbes, servi avec des oignons au sumac et du citron frais." },
      { q: "Quels sont les plats signatures de Kardeşler Kebap ?", a: "Nos clients reviennent surtout pour le plateau de kebabs assortis, le kebab d'Adana, le pide au sucuk et au fromage du four en pierre, le lahmacun croustillant, le kebab de Mardin et le petit-déjeuner turc serpme pour deux." },
      { q: "Quels sont les horaires et où voir les prix actuels ?", a: "Nous sommes ouverts tous les jours de 09h00 à 02h00, et toute la carte est servie jusqu'à la fermeture. Les prix actuels sont indiqués sur cette page à côté de chaque plat, et vous pouvez appeler le +90 543 923 36 96 pour commander ou poser une question." },
    ],
  },
  de: {
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Wo gibt es echtes Lahmacun in der Nähe des Taksim-Platzes?", a: "Bei Kardeşler Kebap in Cihangir, fünf Gehminuten vom Taksim-Platz. Unser Lahmacun kommt knusprig aus dem Steinofen, mit frisch gehacktem Lamm und Rind und Kräutern, serviert mit Sumach-Zwiebeln und frischer Zitrone." },
      { q: "Was sind die Spezialitäten von Kardeşler Kebap?", a: "Unsere Gäste kommen vor allem für die gemischte Kebab-Platte, Adana Kebab, Sucuk-Käse-Pide aus dem Steinofen, knuspriges Lahmacun, Mardin Kebab und das Serpme-Frühstück für zwei zurück." },
      { q: "Wie sind die Öffnungszeiten und wo stehen die aktuellen Preise?", a: "Wir haben täglich von 09:00 bis 02:00 Uhr geöffnet, und die ganze Speisekarte gilt bis zum Schluss. Die aktuellen Preise stehen auf dieser Seite bei jedem Gericht, und unter +90 543 923 36 96 können Sie bestellen oder nachfragen." },
    ],
  },
  it: {
    faqTitle: "Domande frequenti",
    faq: [
      { q: "Dove mangiare un vero lahmacun vicino a piazza Taksim?", a: "Da Kardeşler Kebap a Cihangir, a cinque minuti a piedi da piazza Taksim. Il nostro lahmacun esce croccante dal forno in pietra, con agnello e manzo macinati freschi ed erbe, servito con cipolle al sommacco e limone fresco." },
      { q: "Quali sono i piatti simbolo di Kardeşler Kebap?", a: "I nostri ospiti tornano soprattutto per il piatto misto di kebab, il kebab di Adana, la pide con sucuk e formaggio dal forno in pietra, il lahmacun croccante, il kebab di Mardin e la colazione turca serpme per due." },
      { q: "Quali sono gli orari e dove trovo i prezzi aggiornati?", a: "Siamo aperti ogni giorno dalle 09:00 alle 02:00 e tutto il menu è disponibile fino alla chiusura. I prezzi aggiornati sono su questa pagina accanto a ogni piatto, e puoi chiamare il +90 543 923 36 96 per ordinare o chiedere." },
    ],
  },
  es: {
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Dónde comer lahmacun auténtico cerca de la plaza Taksim?", a: "En Kardeşler Kebap, en Cihangir, a cinco minutos a pie de la plaza Taksim. Nuestro lahmacun sale crujiente del horno de piedra, con cordero y ternera picados frescos y hierbas, y se sirve con cebolla al zumaque y limón fresco." },
      { q: "¿Cuáles son los platos estrella de Kardeşler Kebap?", a: "Nuestros clientes vuelven sobre todo por la bandeja mixta de kebab, el kebab de Adana, el pide de sucuk y queso del horno de piedra, el lahmacun crujiente, el kebab de Mardin y el desayuno turco serpme para dos." },
      { q: "¿Cuál es el horario y dónde están los precios actuales?", a: "Abrimos todos los días de 09:00 a 02:00 y toda la carta se sirve hasta el cierre. Los precios actuales están en esta página junto a cada plato, y puedes llamar al +90 543 923 36 96 para pedir o preguntar." },
    ],
  },
  zh: {
    faqTitle: "常见问题",
    faq: [
      { q: "塔克西姆广场附近哪里能吃到正宗的 Lahmacun？", a: "在 Cihangir 的 Kardeşler Kebap，步行五分钟就到塔克西姆广场。我们的 Lahmacun 从石炉里烤出来酥脆可口，上面是新鲜的羊肉牛肉碎和香草，配盐肤木洋葱和新鲜柠檬一起上桌。" },
      { q: "Kardeşler Kebap 的招牌菜有哪些？", a: "客人最常回来点的是混合烤肉拼盘、阿达纳烤肉、石炉烤的香肠奶酪 Pide、酥脆的 Lahmacun、马尔丁烤肉，还有双人土耳其 Serpme 早餐。" },
      { q: "营业时间是几点，现在的价格在哪里看？", a: "我们每天 09:00 到 02:00 营业，全部菜单供应到打烊。现在的价格就写在本页每道菜旁边，也可以打 +90 543 923 36 96 点餐或咨询。" },
    ],
  },
  ko: {
    faqTitle: "자주 묻는 질문",
    faq: [
      { q: "탁심 광장 근처에서 정통 라흐마준은 어디서 먹을 수 있나요?", a: "탁심 광장에서 걸어서 5분 거리인 Cihangir의 Kardeşler Kebap에서요. 저희 라흐마준은 돌 오븐에서 바삭하게 구워져 나오고, 신선한 양고기와 소고기 다짐육에 허브를 얹어 수막 양파와 신선한 레몬과 함께 냅니다." },
      { q: "Kardeşler Kebap의 대표 메뉴는 무엇인가요?", a: "손님들이 가장 자주 다시 찾는 메뉴는 모둠 케밥, 아다나 케밥, 돌 오븐에서 구운 수죽 치즈 피데, 바삭한 라흐마준, 마르딘 케밥, 그리고 2인용 터키식 세르프메 아침 식사예요." },
      { q: "영업시간과 현재 가격은 어디서 확인하나요?", a: "매일 09:00부터 02:00까지 열고, 전체 메뉴는 마감까지 주문할 수 있어요. 현재 가격은 이 페이지의 각 메뉴 옆에 적혀 있고, 주문이나 문의는 +90 543 923 36 96으로 전화하시면 됩니다." },
    ],
  },
};

export default menuFaqTranslations;
