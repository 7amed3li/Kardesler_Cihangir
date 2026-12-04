/**
 * Menu Prices Page Translations: 11 Languages
 * CHROME STRINGS ONLY. This file contains no prices and no dates: the page
 * body is rendered at request time from menuData structure plus the live
 * database price map (getLivePricesMap, the same source as /api/prices),
 * and the source note states that prices come straight from the
 * restaurant's own price list.
 */

const pricesTranslations = {
  // ENGLISH
  en: {
    metaTitle: "Kardeşler Menu Prices: The Full Price List, Live from the Restaurant | Cihangir",
    metaDescription: "The complete Kardeşler price list in Cihangir: breakfast, kebabs, pide, lahmacun, mezes, desserts and drinks, grouped by category. Every price on this page is drawn live from the restaurant's own price list, the same list used at the till.",
    badge: "PRICE LIST",
    h1: "Menu Prices, Straight from Our Price List",
    lead: "This page does not keep a copy of our prices. Every price below is drawn at the moment you open the page from the restaurant's own price list, the same list the kitchen and the till work from. When a price changes there, it changes here, with nothing in between.",
    sourceNote: "Prices come straight from the restaurant's price list. A dish listed without a price is on the menu; its price is confirmed in the restaurant.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        q: "Are these prices up to date?",
        a: "Yes. This page reads the restaurant's own price list directly when it loads, the same source behind the menu prices, so what you see here is the price list as it stands now, not a copied snapshot.",
      },
      {
        q: "Why do some dishes have no price shown?",
        a: "A small number of dishes are listed on the menu without a price on this page. Their price is confirmed in the restaurant; everything shown with a price comes from the live price list.",
      },
      {
        q: "Do the prices include everything?",
        a: "The prices shown are the menu prices for each dish as listed. The full menu, with descriptions, is on the menu page, and the kitchen serves it every day from 09:00 to 02:00.",
      },
    ],
    relatedTitle: "Plan the meal",
    related: [
      { slug: "first-visit-kebab-guide", title: "First visit: what to order, course by course" },
      { slug: "cihangir-food-guide", title: "Eating in Cihangir, hour by hour" },
      { slug: "late-night-food-taksim", title: "Late-night food near Taksim" },
      { slug: "turkish-breakfast-cihangir", title: "Turkish breakfast in Cihangir" },
    ],
  },

  // TURKISH
  tr: {
    metaTitle: "Kardeşler Menü Fiyatları: Tam Fiyat Listesi, Lokantadan Canlı | Cihangir",
    metaDescription: "Cihangir'de Kardeşler'in tam fiyat listesi: kahvaltı, kebaplar, pide, lahmacun, mezeler, tatlılar ve içecekler, kategoriye göre. Bu sayfadaki her fiyat lokantanın kendi fiyat listesinden canlı çekilir; kasada kullanılan listenin aynısı.",
    badge: "FİYAT LİSTESİ",
    h1: "Menü Fiyatları, Fiyat Listemizden Doğrudan",
    lead: "Bu sayfa fiyatlarımızın bir kopyasını tutmaz. Aşağıdaki her fiyat, sayfayı açtığınız anda lokantanın kendi fiyat listesinden çekilir; mutfağın ve kasanın çalıştığı listenin aynısı. Orada bir fiyat değişince burada da değişir, arada hiçbir şey olmadan.",
    sourceNote: "Fiyatlar doğrudan lokantanın fiyat listesinden gelir. Fiyatsız yazılan bir yemek menüdedir; fiyatı lokantada kesinleşir.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      {
        q: "Bu fiyatlar güncel mi?",
        a: "Evet. Bu sayfa yüklendiğinde lokantanın kendi fiyat listesini doğrudan okur; menü fiyatlarının arkasındaki kaynağın aynısı. Yani burada gördüğünüz, kopyalanmış bir görüntü değil, listenin şu anki hâlidir.",
      },
      {
        q: "Bazı yemeklerde neden fiyat yazmıyor?",
        a: "Az sayıda yemek bu sayfada menüde fiyatsız listelenir. Onların fiyatı lokantada kesinleşir; fiyatla gösterilen her şey canlı fiyat listesinden gelir.",
      },
      {
        q: "Fiyatlara her şey dahil mi?",
        a: "Gösterilen fiyatlar her yemeğin listelendiği menü fiyatlarıdır. Açıklamalarıyla tam menü menü sayfasındadır ve mutfak onu her gün 09:00 ile 02:00 arasında verir.",
      },
    ],
    relatedTitle: "Yemeği planlayın",
    related: [
      { slug: "first-visit-kebab-guide", title: "İlk ziyaret: sırasıyla ne söylenir" },
      { slug: "cihangir-food-guide", title: "Cihangir'de yemek, saat saat" },
      { slug: "late-night-food-taksim", title: "Taksim'de gece yemeği" },
      { slug: "turkish-breakfast-cihangir", title: "Cihangir'de Türk kahvaltısı" },
    ],
  },

  // ARABIC
  ar: {
    metaTitle: "أسعار منيو كارديشلر: قائمة الأسعار الكاملة، حية من المطعم | جيهانكير",
    metaDescription: "قائمة أسعار كارديشلر الكاملة في جيهانكير: الإفطار والكباب والبيدا ولحم بعجين والمقبلات والحلويات والمشروبات، مجمعة حسب الفئة. كل سعر في هذه الصفحة يُسحب حيًا من قائمة أسعار المطعم نفسها، القائمة المستخدمة عند الصندوق.",
    badge: "قائمة الأسعار",
    h1: "أسعار المنيو، مباشرة من قائمة أسعارنا",
    lead: "هذه الصفحة لا تحتفظ بنسخة من أسعارنا. كل سعر تحت يُسحب لحظة فتحك الصفحة من قائمة أسعار المطعم نفسها، القائمة التي يعمل بها المطبخ والصندوق. حين يتغير سعر هناك يتغير هنا، دون أي شيء بينهما.",
    sourceNote: "الأسعار تأتي مباشرة من قائمة أسعار المطعم. وطبق مكتوب دون سعر موجود في المنيو؛ سعره يُؤكد في المطعم.",
    btnMenu: "اكتشف المنيو",
    btnDirections: "الاتجاهات",
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "هل هذه الأسعار محدثة؟",
        a: "نعم. هذه الصفحة تقرأ قائمة أسعار المطعم نفسها مباشرة حين تُحمَّل، المصدر نفسه خلف أسعار المنيو، فما تراه هنا هو القائمة كما هي الآن، لا لقطة منسوخة.",
      },
      {
        q: "لماذا بعض الأطباق دون سعر؟",
        a: "عدد صغير من الأطباق مدرج في المنيو دون سعر في هذه الصفحة. سعرها يُؤكد في المطعم؛ وكل ما يظهر بسعر يأتي من قائمة الأسعار الحية.",
      },
      {
        q: "هل الأسعار تشمل كل شيء؟",
        a: "الأسعار المعروضة هي أسعار المنيو لكل طبق كما هو مدرج. والمنيو الكامل بأوصافه في صفحة المنيو، والمطبخ يقدمه كل يوم من 09:00 إلى 02:00.",
      },
    ],
    relatedTitle: "خطط للوجبة",
    related: [
      { slug: "first-visit-kebab-guide", title: "الزيارة الأولى: ماذا تطلب طبقًا طبقًا" },
      { slug: "cihangir-food-guide", title: "الأكل في جيهانكير ساعة بساعة" },
      { slug: "late-night-food-taksim", title: "أكل آخر الليل قرب تقسيم" },
      { slug: "turkish-breakfast-cihangir", title: "الإفطار التركي في جيهانكير" },
    ],
  },

  // RUSSIAN
  ru: {
    metaTitle: "Цены меню Kardeşler: полный прайс, вживую из ресторана | Джихангир",
    metaDescription: "Полный прайс Kardeşler в Джихангире: завтрак, кебабы, пиде, лахмаджун, мезе, десерты и напитки, сгруппированные по категориям. Каждая цена на этой странице берётся вживую из собственного прайса ресторана, того же, что работает на кассе.",
    badge: "ПРАЙС-ЛИСТ",
    h1: "Цены меню, прямо из нашего прайса",
    lead: "Эта страница не хранит копию наших цен. Каждая цена ниже берётся в момент, когда вы открываете страницу, из собственного прайса ресторана, того же списка, с которым работают кухня и касса. Когда цена меняется там, она меняется здесь, без ничего между.",
    sourceNote: "Цены приходят прямо из прайса ресторана. Блюдо, указанное без цены, есть в меню; его цена подтверждается в ресторане.",
    btnMenu: "Смотреть меню",
    btnDirections: "Как добраться",
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Эти цены актуальны?",
        a: "Да. Эта страница при загрузке читает собственный прайс ресторана напрямую, тот же источник, что стоит за ценами меню, поэтому то, что вы видите здесь, это прайс, как он есть сейчас, а не скопированный снимок.",
      },
      {
        q: "Почему у некоторых блюд нет цены?",
        a: "Небольшое число блюд указано в меню на этой странице без цены. Их цена подтверждается в ресторане; всё, что показано с ценой, приходит из живого прайса.",
      },
      {
        q: "Цены включают всё?",
        a: "Показанные цены: цены меню для каждого блюда, как указано. Полное меню с описаниями: на странице меню, а кухня подаёт его каждый день с 09:00 до 02:00.",
      },
    ],
    relatedTitle: "Спланируйте трапезу",
    related: [
      { slug: "first-visit-kebab-guide", title: "Первый визит: что заказать, блюдо за блюдом" },
      { slug: "cihangir-food-guide", title: "Еда в Джихангире, час за часом" },
      { slug: "late-night-food-taksim", title: "Поздняя еда у Таксима" },
      { slug: "turkish-breakfast-cihangir", title: "Турецкий завтрак в Джихангире" },
    ],
  },

  // PERSIAN
  fa: {
    metaTitle: "قیمت‌های منوی کاردشلر: فهرست کامل قیمت، زنده از رستوران | جهانگیر",
    metaDescription: "فهرست کامل قیمت کاردشلر در جهانگیر: صبحانه، کباب‌ها، پیده، لاهماجون، مزه‌ها، دسرها و نوشیدنی‌ها، گروه‌بندی‌شده بر اساس دسته. هر قیمت این صفحه زنده از فهرست قیمت خود رستوران کشیده می‌شود، همان فهرستی که صندوق با آن کار می‌کند.",
    badge: "فهرست قیمت",
    h1: "قیمت‌های منو، مستقیم از فهرست قیمت ما",
    lead: "این صفحه نسخه‌ای از قیمت‌های ما نگه نمی‌دارد. هر قیمت زیر در لحظه‌ای که صفحه را باز می‌کنید از فهرست قیمت خود رستوران کشیده می‌شود، همان فهرستی که آشپزخانه و صندوق با آن کار می‌کنند. قیمتی آنجا عوض شود اینجا هم عوض می‌شود، بی‌هیچ چیزی در میان.",
    sourceNote: "قیمت‌ها مستقیم از فهرست قیمت رستوران می‌آیند. غذایی که بدون قیمت نوشته شده در منو هست؛ قیمتش در رستوران قطعی می‌شود.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیر دسترسی",
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      {
        q: "این قیمت‌ها به‌روزند؟",
        a: "بله. این صفحه هنگام بارگذاری فهرست قیمت خود رستوران را مستقیم می‌خواند، همان منبعی که پشت قیمت‌های منوست، پس آنچه اینجا می‌بینید فهرست همان‌طور که اکنون هست، نه تصویری کپی‌شده.",
      },
      {
        q: "چرا بعضی غذاها قیمت ندارند؟",
        a: "تعداد کمی از غذاها در این صفحه در منو بدون قیمت فهرست شده‌اند. قیمتشان در رستوران قطعی می‌شود؛ هرچه با قیمت نشان داده شده از فهرست قیمت زنده می‌آید.",
      },
      {
        q: "قیمت‌ها همه‌چیز را شامل می‌شوند؟",
        a: "قیمت‌های نشان‌داده‌شده قیمت‌های منوی هر غذا همان‌طور که فهرست شده‌اند. منوی کامل با توضیحات در صفحه منوست و آشپزخانه هر روز از ۰۹:۰۰ تا ۰۲:۰۰ آن را سرو می‌کند.",
      },
    ],
    relatedTitle: "غذا را برنامه‌ریزی کنید",
    related: [
      { slug: "first-visit-kebab-guide", title: "بازدید اول: دوره به دوره چه سفارش بدهیم" },
      { slug: "cihangir-food-guide", title: "خوردن در جهانگیر، ساعت به ساعت" },
      { slug: "late-night-food-taksim", title: "غذای آخر شب نزدیک تقسیم" },
      { slug: "turkish-breakfast-cihangir", title: "صبحانه ترکی در جهانگیر" },
    ],
  },

  // FRENCH
  fr: {
    metaTitle: "Prix du menu Kardeşler : la liste complète, en direct du restaurant | Cihangir",
    metaDescription: "La liste complète des prix de Kardeşler à Cihangir : petit déjeuner, kebabs, pide, lahmacun, mezzés, desserts et boissons, groupés par catégorie. Chaque prix de cette page est tiré en direct de la propre liste de prix du restaurant, la même que celle utilisée en caisse.",
    badge: "LISTE DES PRIX",
    h1: "Les prix du menu, directement de notre liste",
    lead: "Cette page ne garde pas une copie de nos prix. Chaque prix ci-dessous est tiré, au moment où vous ouvrez la page, de la propre liste de prix du restaurant, la même liste avec laquelle travaillent la cuisine et la caisse. Quand un prix change là-bas, il change ici, sans rien entre les deux.",
    sourceNote: "Les prix viennent directement de la liste de prix du restaurant. Un plat indiqué sans prix est à la carte ; son prix se confirme au restaurant.",
    btnMenu: "Découvrir le menu",
    btnDirections: "Itinéraire",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Ces prix sont-ils à jour ?",
        a: "Oui. Cette page lit directement la propre liste de prix du restaurant quand elle se charge, la même source que derrière les prix de la carte : ce que vous voyez ici est la liste telle qu'elle est maintenant, pas une copie figée.",
      },
      {
        q: "Pourquoi certains plats n'ont-ils pas de prix affiché ?",
        a: "Un petit nombre de plats figurent à la carte sans prix sur cette page. Leur prix se confirme au restaurant ; tout ce qui est montré avec un prix vient de la liste de prix en direct.",
      },
      {
        q: "Les prix comprennent-ils tout ?",
        a: "Les prix montrés sont les prix de la carte pour chaque plat tel qu'il est listé. La carte complète, avec descriptions, est sur la page du menu, et la cuisine la sert tous les jours de 09h00 à 02h00.",
      },
    ],
    relatedTitle: "Préparez le repas",
    related: [
      { slug: "first-visit-kebab-guide", title: "Première visite : quoi commander, plat par plat" },
      { slug: "cihangir-food-guide", title: "Manger à Cihangir, heure par heure" },
      { slug: "late-night-food-taksim", title: "Manger tard près de Taksim" },
      { slug: "turkish-breakfast-cihangir", title: "Le petit déjeuner turc à Cihangir" },
    ],
  },

  // GERMAN
  de: {
    metaTitle: "Kardeşler Menüpreise: die volle Preisliste, live aus dem Restaurant | Cihangir",
    metaDescription: "Die komplette Preisliste von Kardeşler in Cihangir: Frühstück, Kebabs, Pide, Lahmacun, Vorspeisen, Desserts und Getränke, nach Kategorie gruppiert. Jeder Preis auf dieser Seite wird live aus der eigenen Preisliste des Restaurants gezogen, derselben Liste, mit der die Kasse arbeitet.",
    badge: "PREISLISTE",
    h1: "Menüpreise, direkt aus unserer Preisliste",
    lead: "Diese Seite hält keine Kopie unserer Preise. Jeder Preis unten wird in dem Moment, in dem Sie die Seite öffnen, aus der eigenen Preisliste des Restaurants gezogen, derselben Liste, mit der Küche und Kasse arbeiten. Ändert sich dort ein Preis, ändert er sich hier, ohne irgendetwas dazwischen.",
    sourceNote: "Die Preise kommen direkt aus der Preisliste des Restaurants. Ein Gericht, das ohne Preis steht, ist auf der Karte; sein Preis wird im Restaurant bestätigt.",
    btnMenu: "Speisekarte ansehen",
    btnDirections: "Anfahrt",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Sind diese Preise aktuell?",
        a: "Ja. Diese Seite liest beim Laden die eigene Preisliste des Restaurants direkt, dieselbe Quelle, die hinter den Menüpreisen steht, also ist das, was Sie hier sehen, die Liste, wie sie jetzt steht, keine kopierte Momentaufnahme.",
      },
      {
        q: "Warum haben manche Gerichte keinen Preis?",
        a: "Eine kleine Zahl von Gerichten steht auf dieser Seite ohne Preis auf der Karte. Ihr Preis wird im Restaurant bestätigt; alles, was mit Preis gezeigt wird, kommt aus der live Preisliste.",
      },
      {
        q: "Enthalten die Preise alles?",
        a: "Die gezeigten Preise sind die Menüpreise für jedes Gericht, wie gelistet. Die ganze Karte mit Beschreibungen steht auf der Menüseite, und die Küche serviert sie jeden Tag von 09:00 bis 02:00 Uhr.",
      },
    ],
    relatedTitle: "Planen Sie das Essen",
    related: [
      { slug: "first-visit-kebab-guide", title: "Erster Besuch: was bestellen, Gang für Gang" },
      { slug: "cihangir-food-guide", title: "Essen in Cihangir, Stunde für Stunde" },
      { slug: "late-night-food-taksim", title: "Spätes Essen nahe Taksim" },
      { slug: "turkish-breakfast-cihangir", title: "Türkisches Frühstück in Cihangir" },
    ],
  },

  // ITALIAN
  it: {
    metaTitle: "Prezzi del menù Kardeşler: il listino completo, dal vivo dal ristorante | Cihangir",
    metaDescription: "Il listino completo di Kardeşler a Cihangir: colazione, kebab, pide, lahmacun, mezzé, dolci e bevande, raggruppati per categoria. Ogni prezzo di questa pagina è tratto dal vivo dal listino del ristorante stesso, lo stesso usato in cassa.",
    badge: "LISTINO PREZZI",
    h1: "Prezzi del menù, direttamente dal nostro listino",
    lead: "Questa pagina non conserva una copia dei nostri prezzi. Ogni prezzo qui sotto è tratto, nel momento in cui aprite la pagina, dal listino del ristorante stesso, lo stesso con cui lavorano la cucina e la cassa. Quando un prezzo cambia lì, cambia qui, senza niente in mezzo.",
    sourceNote: "I prezzi vengono direttamente dal listino del ristorante. Un piatto indicato senza prezzo è nel menù; il suo prezzo si conferma al ristorante.",
    btnMenu: "Scopri il menù",
    btnDirections: "Come arrivare",
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Questi prezzi sono aggiornati?",
        a: "Sì. Questa pagina legge direttamente il listino del ristorante stesso quando si carica, la stessa fonte dietro i prezzi del menù, quindi ciò che vedete qui è il listino com'è adesso, non una copia scattata.",
      },
      {
        q: "Perché alcuni piatti non hanno il prezzo?",
        a: "Un piccolo numero di piatti è nel menù senza prezzo su questa pagina. Il loro prezzo si conferma al ristorante; tutto ciò che è mostrato con un prezzo viene dal listino dal vivo.",
      },
      {
        q: "I prezzi includono tutto?",
        a: "I prezzi mostrati sono i prezzi di menù di ogni piatto come elencato. Il menù completo, con le descrizioni, è sulla pagina del menù, e la cucina lo serve ogni giorno dalle 09:00 alle 02:00.",
      },
    ],
    relatedTitle: "Pianificate il pasto",
    related: [
      { slug: "first-visit-kebab-guide", title: "Prima visita: cosa ordinare, portata per portata" },
      { slug: "cihangir-food-guide", title: "Mangiare a Cihangir, ora per ora" },
      { slug: "late-night-food-taksim", title: "Cibo notturno vicino a Taksim" },
      { slug: "turkish-breakfast-cihangir", title: "La colazione turca a Cihangir" },
    ],
  },

  // SPANISH
  es: {
    metaTitle: "Precios del menú Kardeşler: la lista completa, en vivo desde el restaurante | Cihangir",
    metaDescription: "La lista completa de precios de Kardeşler en Cihangir: desayuno, kebabs, pide, lahmacun, entrantes, postres y bebidas, agrupados por categoría. Cada precio de esta página se extrae en vivo de la propia lista de precios del restaurante, la misma que se usa en caja.",
    badge: "LISTA DE PRECIOS",
    h1: "Precios del menú, directos de nuestra lista",
    lead: "Esta página no guarda una copia de nuestros precios. Cada precio de abajo se extrae en el momento en que abres la página, de la propia lista de precios del restaurante, la misma lista con la que trabajan la cocina y la caja. Cuando un precio cambia allí, cambia aquí, sin nada en medio.",
    sourceNote: "Los precios vienen directamente de la lista de precios del restaurante. Un plato indicado sin precio está en el menú; su precio se confirma en el restaurante.",
    btnMenu: "Ver el menú",
    btnDirections: "Cómo llegar",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Están actualizados estos precios?",
        a: "Sí. Esta página lee directamente la propia lista de precios del restaurante cuando se carga, la misma fuente que está detrás de los precios del menú, así que lo que ves aquí es la lista tal como está ahora, no una copia tomada.",
      },
      {
        q: "¿Por qué algunos platos no muestran precio?",
        a: "Un pequeño número de platos figura en el menú sin precio en esta página. Su precio se confirma en el restaurante; todo lo que se muestra con precio viene de la lista de precios en vivo.",
      },
      {
        q: "¿Los precios lo incluyen todo?",
        a: "Los precios mostrados son los precios de menú de cada plato tal como está listado. El menú completo, con descripciones, está en la página del menú, y la cocina lo sirve cada día de 09:00 a 02:00.",
      },
    ],
    relatedTitle: "Planifica la comida",
    related: [
      { slug: "first-visit-kebab-guide", title: "Primera visita: qué pedir, plato a plato" },
      { slug: "cihangir-food-guide", title: "Comer en Cihangir, hora a hora" },
      { slug: "late-night-food-taksim", title: "Comida de madrugada cerca de Taksim" },
      { slug: "turkish-breakfast-cihangir", title: "El desayuno turco en Cihangir" },
    ],
  },

  // CHINESE
  zh: {
    metaTitle: "Kardeşler 菜单价格：完整价目表，来自餐厅实时数据 | Cihangir",
    metaDescription: "Kardeşler 在 Cihangir 的完整价目表：早餐、烤肉、pide、lahmacun、前菜、甜点和饮品，按类别分组。本页每个价格都从餐厅自己的价目表实时读取，与收银台使用的是同一份。",
    badge: "价目表",
    h1: "菜单价格，直接来自我们的价目表",
    lead: "本页不保存我们价格的副本。下面每个价格都在您打开页面时从餐厅自己的价目表读取，厨房和收银台用的就是同一份。那里价格一变，这里就变，中间没有任何环节。",
    sourceNote: "价格直接来自餐厅的价目表。未标价格的菜品在菜单上，其价格在餐厅确认。",
    btnMenu: "查看菜单",
    btnDirections: "查看路线",
    faqTitle: "常见问题",
    faq: [
      {
        q: "这些价格是最新的吗？",
        a: "是的。本页在加载时直接读取餐厅自己的价目表，与菜单价格背后是同一个来源，所以您在这里看到的是价目表此刻的样子，不是复制的快照。",
      },
      {
        q: "为什么有些菜没有标价格？",
        a: "少数菜品在本页的菜单上没有标价。它们的价格在餐厅确认；所有标出的价格都来自实时价目表。",
      },
      {
        q: "价格包含一切吗？",
        a: "显示的价格是每道菜按菜单列出的价格。带描述的完整菜单在菜单页面，厨房每天 09:00 到 02:00 供应。",
      },
    ],
    relatedTitle: "计划这一餐",
    related: [
      { slug: "first-visit-kebab-guide", title: "第一次来：一道一道点什么" },
      { slug: "cihangir-food-guide", title: "在 Cihangir 吃饭，一个小时一个小时来" },
      { slug: "late-night-food-taksim", title: "塔克西姆附近的深夜食物" },
      { slug: "turkish-breakfast-cihangir", title: "Cihangir 的土耳其早餐" },
    ],
  },

  // KOREAN
  ko: {
    metaTitle: "Kardeşler 메뉴 가격: 전체 가격표, 레스토랑에서 실시간으로 | 지한기르",
    metaDescription: "지한기르 Kardeşler의 전체 가격표입니다. 아침 식사, 케밥, 피데, 라흐마준, 메제, 디저트, 음료를 카테고리별로 묶었습니다. 이 페이지의 모든 가격은 레스토랑 자체 가격표에서 실시간으로 가져오며, 계산대에서 쓰는 것과 같은 목록입니다.",
    badge: "가격표",
    h1: "메뉴 가격, 저희 가격표에서 직접",
    lead: "이 페이지는 저희 가격의 사본을 보관하지 않습니다. 아래 모든 가격은 페이지를 여는 순간 레스토랑 자체 가격표에서 가져오며, 주방과 계산대가 일하는 바로 그 목록입니다. 거기서 가격이 바뀌면 여기서도 바뀌고, 사이에 아무것도 없습니다.",
    sourceNote: "가격은 레스토랑의 가격표에서 직접 옵니다. 가격 없이 적힌 요리는 메뉴에 있으며, 가격은 레스토랑에서 확인됩니다.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "이 가격은 최신인가요?",
        a: "네. 이 페이지는 로드될 때 레스토랑 자체 가격표를 직접 읽으며, 메뉴 가격 뒤에 있는 것과 같은 출처입니다. 여기서 보시는 것은 복사된 스냅샷이 아니라 지금 그대로의 목록입니다.",
      },
      {
        q: "어떤 요리는 왜 가격이 없나요?",
        a: "소수의 요리가 이 페이지의 메뉴에 가격 없이 실려 있습니다. 그 가격은 레스토랑에서 확인됩니다. 가격과 함께 표시되는 모든 것은 실시간 가격표에서 옵니다.",
      },
      {
        q: "가격에 모든 것이 포함되나요?",
        a: "표시된 가격은 각 요리의 메뉴 가격 그대로입니다. 설명이 있는 전체 메뉴는 메뉴 페이지에 있고, 주방은 매일 09:00부터 02:00까지 냅니다.",
      },
    ],
    relatedTitle: "식사를 계획하세요",
    related: [
      { slug: "first-visit-kebab-guide", title: "첫 방문: 코스별로 무엇을 주문할까" },
      { slug: "cihangir-food-guide", title: "지한기르에서 먹기, 시간마다" },
      { slug: "late-night-food-taksim", title: "탁심 근처의 심야 음식" },
      { slug: "turkish-breakfast-cihangir", title: "지한기르의 터키식 아침" },
    ],
  },
};

export default pricesTranslations;
