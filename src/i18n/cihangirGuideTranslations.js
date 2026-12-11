/**
 * Cihangir Food Guide Translations: 11 Languages
 * Eating across the day in Cihangir at Kardeşler, using only verified
 * restaurant facts and dishes the kitchen serves.
 * NO prices appear in this file: dish prices render from the live database
 * price map in the page component.
 */

const cihangirGuideTranslations = {
  // ENGLISH
  en: {
    metaTitle: "Eating in Cihangir: Breakfast, Lunch, Dinner and Late Night | Kardeşler Guide",
    metaDescription: "A full day of eating in Cihangir at Kardeşler: Turkish breakfast from 09:00, a soup and lahmacun lunch, kebab at dinner, and a kitchen open until 02:00, five minutes on foot from Taksim Square, with the funicular and metro routes in.",
    badge: "NEIGHBOURHOOD GUIDE",
    h1: "Eating in Cihangir, Hour by Hour",
    lead: "Cihangir is the quarter Istanbul artists and writers made their own: steep streets, old apartment houses, cats with tenure, and café tables on every corner. It is also, less famously, a serious eating neighbourhood, and Kardeşler has fed it from the same corner since long before the guidebooks arrived, from breakfast at nine in the morning to the last soup at two at night.",
    second: "This is the day as the kitchen lives it: what to eat in Cihangir at each hour, and how to get here.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    factsTitle: "The day in short",
    facts: [
      { label: "Open", value: "Every day 09:00 to 02:00" },
      { label: "Breakfast", value: "09:00 to 13:00" },
      { label: "From Taksim Square", value: "5 minutes on foot" },
      { label: "Kitchen", value: "Full menu until closing" },
    ],
    sections: [
      {
        title: "Morning: breakfast the Cihangir way",
        paras: [
          "The day here starts slowly and eats well. The full Turkish breakfast, serpme kahvaltı, covers the table with small plates: cheeses, olives, honey, kaymak, eggs, tomatoes, warm bread, and tea that keeps being refilled. It is served from 09:00 to 13:00, which tells you everything about the neighbourhood's relationship with mornings.",
          "For a smaller start, menemen, eggs scrambled in the pan with tomato and pepper, is the working breakfast of the quarter, eaten straight from the pan with bread torn for the purpose.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "The full breakfast story: our breakfast page" },
      },
      {
        title: "Midday: the light lunch",
        paras: [
          "Lunch in Cihangir is a pause, not an event. The neighbourhood order is soup and something from the stone oven: a bowl of ezogelin to open, then a lahmacun, thin, rolled, gone in minutes, or a pide shared across the table.",
          "It is the hour when the kitchen is calmest and the oven fastest, and when the people who work around the square come down the hill for the lunch they actually wanted.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Evening: kebab hour",
        paras: [
          "Dinner is when Kardeşler does what its name promises. The grill takes over: the Adana-Urfa plate for the pepper decision, lamb shish for the purists, hünkar beğendi for the palace table, mezes arriving first and künefe ordered as the plates are cleared.",
          "Cihangir eats late and lingers. There is no turn-the-table pressure here; the evening stretches, the tea keeps coming, and the street outside does its own slow show.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana vs Urfa: settle the pepper question" },
      },
      {
        title: "After midnight: the kitchen is still open",
        paras: [
          "Most of Cihangir's kitchens go dark early. Ours does not: the full menu runs until 02:00, so the late bowl of ezogelin, the lahmacun baked to order at one in the morning and the künefe that closes a long night are all cooked, not reheated.",
          "It makes Kardeşler the neighbourhood's landing place after concerts, late shifts and long evenings that started somewhere else.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "The late-night page: eating after midnight" },
      },
      {
        title: "Getting to Cihangir",
        paras: [
          "From Taksim Square it is a five-minute walk down Sıraselviler Avenue into the quarter; the restaurant stands on Firuzağa Camii Sok. at the Cihangir entrance of the neighbourhood. The M2 metro brings you to Taksim from either side of the city.",
          "From the waterfront, the F1 funicular climbs from Kabataş to Taksim in about three minutes, and Cihangir is the downhill walk from there. However you arrive, you arrive hungry in the right place: the kitchen is open until 02:00 every day.",
        ],
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        q: "Where should I eat breakfast in Cihangir?",
        a: "Kardeşler serves the full Turkish serpme breakfast in Cihangir from 09:00 to 13:00 every day, with menemen and the full spread of cheeses, olives, honey and eggs, five minutes on foot from Taksim Square.",
      },
      {
        q: "What time do restaurants in Cihangir close?",
        a: "Many close early. Kardeşler keeps its full menu until 02:00 every day, which makes it one of the few full kitchens in the neighbourhood still cooking after midnight.",
      },
      {
        q: "How do I get to Cihangir from Taksim?",
        a: "Walk: five minutes down Sıraselviler Avenue from Taksim Square. The M2 metro serves Taksim, and the F1 funicular climbs from Kabataş to Taksim in about three minutes.",
      },
      {
        q: "Is Cihangir a good area for dinner?",
        a: "Yes: it is one of Beyoğlu's established eating quarters, and at Kardeşler dinner means the full kebab menu, mezes, stone-oven pide and lahmacun, and künefe, served until late.",
      },
      {
        q: "Can I eat late at night in Cihangir?",
        a: "At Kardeşler, yes: the kitchen serves the complete menu, soups, kebabs, lahmacun and desserts included, until 02:00 every day.",
      },
    ],
    relatedTitle: "More from the menu",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Turkish breakfast in Cihangir" },
      { slug: "late-night-food-taksim", title: "Late-night food near Taksim" },
      { slug: "first-visit-kebab-guide", title: "First visit to a kebab house: what to order" },
      { slug: "adana-vs-urfa-kebab", title: "Adana vs Urfa kebab: the difference is the pepper" },
    ],
  },

  // TURKISH
  tr: {
    metaTitle: "Cihangir'de Yemek: Kahvaltı, Öğle, Akşam ve Gece | Kardeşler Rehberi",
    metaDescription: "Kardeşler'de Cihangir'de dolu bir gün: 09:00'den Türk kahvaltısı, çorba ve lahmacunla öğle, akşam kebap ve 02:00'ye kadar açık mutfak. Taksim Meydanı'ndan yürüyerek beş dakika; füniküler ve metro yollarıyla.",
    badge: "MAHALLE REHBERİ",
    h1: "Cihangir'de Yemek, Saat Saat",
    lead: "Cihangir, İstanbul'un sanatçılarının ve yazarlarının kendine yurt edindiği mahalle: dik sokaklar, eski apartmanlar, kadrolu kediler ve her köşede kafe masaları. Daha az bilineni, ciddi bir yemek mahallesi de olması; Kardeşler rehber kitapları gelmeden çok önce aynı köşeden onu besliyordu: sabah dokuzda kahvaltıdan gece ikide son çorbaya.",
    second: "İşte gün, mutfağın yaşadığı hâliyle: Cihangir'de her saat ne yenir ve buraya nasıl gelinir.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    factsTitle: "Gün, kısaca",
    facts: [
      { label: "Açık", value: "Her gün 09:00 ile 02:00" },
      { label: "Kahvaltı", value: "09:00 ile 13:00" },
      { label: "Taksim Meydanı'ndan", value: "Yürüyerek 5 dakika" },
      { label: "Mutfak", value: "Kapanışa kadar bütün menü" },
    ],
    sections: [
      {
        title: "Sabah: Cihangir usulü kahvaltı",
        paras: [
          "Gün burada yavaş başlar ve iyi yer. Serpme kahvaltı masayı küçük tabaklarla kaplar: peynirler, zeytinler, bal, kaymak, yumurta, domates, sıcak ekmek ve tazelendikçe tazelenen çay. 09:00 ile 13:00 arasında verilir; bu saatler mahallenin sabahlarla ilişkisini tek başına anlatır.",
          "Daha küçük bir başlangıç için menemen, tavada domates ve biberle pişmiş yumurta, mahallenin çalışan kahvaltısıdır; ekmek koparıla koparıla, tavadan yenir.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "Kahvaltının tam hikâyesi: kahvaltı sayfamız" },
      },
      {
        title: "Öğle: hafif yemek",
        paras: [
          "Cihangir'de öğle bir duraktır, olay değil. Mahallenin siparişi çorba ve taş fırından bir şeydir: açışa bir kâse ezogelin, sonra ince, dürülmüş, dakikalar içinde biten bir lahmacun ya da masada paylaşılan bir pide.",
          "Mutfağın en sakin, fırının en hızlı olduğu saattir; meydan çevresinde çalışanların gerçekten istedikleri öğle için tepeden aşağı indiği saat.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Akşam: kebap saati",
        paras: [
          "Akşam, Kardeşler'in adının sözünü tuttuğu zamandır. Izgara devralır: biber kararı için Adana-Urfa tabağı, sade sevenlere kuzu şiş, saray masasına hünkâr beğendi; mezeler önce gelir, künefe tabaklar kalkarken söylenir.",
          "Cihangir geç yer ve oyalanır. Burada masa çevirme baskısı yok; akşam uzar, çay gelmeye devam eder, dışarıdaki sokak kendi yavaş gösterisini yapar.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana mı Urfa mı: biber meselesini bitirin" },
      },
      {
        title: "Gece yarısından sonra: mutfak hâlâ açık",
        paras: [
          "Cihangir mutfaklarının çoğu erken kararır. Bizimki kararmaz: bütün menü 02:00'ye kadar sürer; geceki ezogelin kâsesi, gece birde sipariş üstüne pişen lahmacun ve uzun bir geceyi kapatan künefe, hepsi ısıtılmış değil pişirilmiştir.",
          "Bu, Kardeşler'i konserlerden, geç vardiyalardan ve başka yerde başlamış uzun akşamlardan sonra mahallenin iniş yeri yapar.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "Gece sayfası: gece yarısından sonra yemek" },
      },
      {
        title: "Cihangir'e ulaşım",
        paras: [
          "Taksim Meydanı'ndan Sıraselviler Caddesi'nden aşağı mahalleye beş dakikalık bir yürüyüş; lokanta Firuzağa Camii Sokak üstünde, mahallenin Cihangir girişinde durur. M2 metrosu sizi şehrin iki yanından da Taksim'e getirir.",
          "Sahil tarafından F1 füniküleri Kabataş'tan Taksim'e yaklaşık üç dakikada çıkar; Cihangir oradan aşağı yürüyüştür. Nasıl gelirseniz gelin, doğru yere aç gelirsiniz: mutfak her gün 02:00'ye kadar açık.",
        ],
      },
    ],
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      {
        q: "Cihangir'de kahvaltıyı nerede yapmalıyım?",
        a: "Kardeşler, Cihangir'de her gün 09:00 ile 13:00 arasında serpme Türk kahvaltısı verir; menemen ve peynir, zeytin, bal ve yumurtanın tam takımı ile. Taksim Meydanı'ndan yürüyerek beş dakika.",
      },
      {
        q: "Cihangir'de lokantalar kaçta kapanır?",
        a: "Çoğu erken kapanır. Kardeşler bütün menüsünü her gün 02:00'ye kadar verir; bu onu gece yarısından sonra hâlâ pişiren az sayıdaki tam mutfaktan biri yapar.",
      },
      {
        q: "Taksim'den Cihangir'e nasıl giderim?",
        a: "Yürüyerek: Taksim Meydanı'ndan Sıraselviler Caddesi'nden aşağı beş dakika. M2 metrosu Taksim'e çalışır ve F1 füniküleri Kabataş'tan Taksim'e yaklaşık üç dakikada çıkar.",
      },
      {
        q: "Cihangir akşam yemeği için iyi bir yer mi?",
        a: "Evet: Beyoğlu'nun yerleşik yemek mahallelerindendir ve Kardeşler'de akşam, tam kebap menüsü, mezeler, taş fırın pide ve lahmacun ve künefe demek; geç saate kadar verilir.",
      },
      {
        q: "Cihangir'de gece geç saatte yemek yiyebilir miyim?",
        a: "Kardeşler'de evet: mutfak çorba, kebap, lahmacun ve tatlılar dahil bütün menüyü her gün 02:00'ye kadar verir.",
      },
    ],
    relatedTitle: "Menüden devam",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Cihangir'de Türk kahvaltısı" },
      { slug: "late-night-food-taksim", title: "Taksim'de gece yemeği" },
      { slug: "first-visit-kebab-guide", title: "Kebapçıya ilk ziyaret: ne söylenir" },
      { slug: "adana-vs-urfa-kebab", title: "Adana mı Urfa mı: fark biberde" },
    ],
  },

  // ARABIC
  ar: {
    metaTitle: "الأكل في جيهانكير: إفطار وغداء وعشاء وآخر الليل | دليل كارديشلر",
    metaDescription: "يوم كامل من الأكل في جيهانكير عند كارديشلر: إفطار تركي من 09:00، وغداء شوربة ولحم بعجين، وكباب في العشاء، ومطبخ مفتوح حتى 02:00، خمس دقائق مشيًا من ميدان تقسيم، مع طرق الفونيكولار والمترو.",
    badge: "دليل الحي",
    h1: "الأكل في جيهانكير، ساعة بساعة",
    lead: "جيهانكير هو الحي الذي جعله فنانو إسطنبول وكتّابها حيّهم: شوارع شديدة الانحدار وبيوت قديمة وقطط بمقاعد ثابتة وطاولات مقاهٍ في كل زاوية. وهو أيضًا، وهو أقل شهرة، حي أكل جاد، وكارديشلر يطعمه من الزاوية نفسها منذ ما قبل كتب الأدلة بزمن: من الإفطار في التاسعة صباحًا إلى آخر شوربة في الثانية ليلًا.",
    second: "هذا هو اليوم كما يعيشه المطبخ: ماذا تأكل في جيهانكير في كل ساعة، وكيف تصل إلى هنا.",
    btnMenu: "اكتشف المنيو",
    btnDirections: "الاتجاهات",
    factsTitle: "اليوم باختصار",
    facts: [
      { label: "مفتوح", value: "كل يوم 09:00 إلى 02:00" },
      { label: "الإفطار", value: "09:00 إلى 13:00" },
      { label: "من ميدان تقسيم", value: "5 دقائق مشيًا" },
      { label: "المطبخ", value: "المنيو الكامل حتى الإغلاق" },
    ],
    sections: [
      {
        title: "الصباح: الإفطار على طريقة جيهانكير",
        paras: [
          "اليوم هنا يبدأ ببطء ويأكل جيدًا. الإفطار التركي الكامل، سيربه قهوالتي، يغطي الطاولة بأطباق صغيرة: أجبان وزيتون وعسل وقشطة وبيض وطماطم وخبز ساخن وشاي يُعاد ملؤه باستمرار. يُقدم من 09:00 إلى 13:00، وهذه الساعات وحدها تحكي علاقة الحي بالصباحات.",
          "ولبداية أصغر، المينيمين، بيض مخفوق في المقلاة مع الطماطم والفلفل، هو إفطار الحي العامل، يُؤكل من المقلاة مباشرة بخبز يُمزق لهذا الغرض.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "حكاية الإفطار الكاملة: صفحة إفطارنا" },
      },
      {
        title: "الظهيرة: الغداء الخفيف",
        paras: [
          "الغداء في جيهانكير وقفة، لا حدث. طلب الحي هو شوربة وشيء من الفرن الحجري: صحن إيزوغلين للافتتاح، ثم لحم بعجين رقيق ملفوف ينتهي في دقائق، أو بيدا تُشارك عبر الطاولة.",
          "إنها الساعة التي يكون فيها المطبخ أهدأ والفرن أسرع، والساعة التي ينزل فيها العاملون حول الميدان من التلة لأجل الغداء الذي أرادوه فعلًا.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "المساء: ساعة الكباب",
        paras: [
          "العشاء هو حين يفي كارديشلر بوعد اسمه. المشواة تتولى: صحن أضنة أورفا لقرار الفلفل، وشيش الضأن للأصوليين، وهونكار بيندي لطاولة القصر؛ المقبلات تصل أولًا والكنافة تُطلب حين تُرفع الأطباق.",
          "جيهانكير يأكل متأخرًا ويتمهل. لا ضغط هنا لقلب الطاولات؛ المساء يمتد والشاي يستمر في المجيء والشارع في الخارج يقدم عرضه البطيء الخاص.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "أضنة أم أورفا: احسم مسألة الفلفل" },
      },
      {
        title: "بعد منتصف الليل: المطبخ ما زال مفتوحًا",
        paras: [
          "أغلب مطابخ جيهانكير تظلم مبكرًا. مطبخنا لا يظلم: المنيو الكامل يعمل حتى 02:00، فصحن الإيزوغلين الليلي واللحم بعجين المخبوز عند الطلب في الواحدة فجرًا والكنافة التي تختم ليلة طويلة، كلها مطهوة لا مُعاد تسخينها.",
          "وهذا يجعل كارديشلر مكان هبوط الحي بعد الحفلات والورديات المتأخرة والأمسيات الطويلة التي بدأت في مكان آخر.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "الصفحة الليلية: الأكل بعد منتصف الليل" },
      },
      {
        title: "الوصول إلى جيهانكير",
        paras: [
          "من ميدان تقسيم مشي خمس دقائق نازلًا شارع سيرا سيلفيلر إلى الحي؛ المطعم يقف على شارع فيروز آغا جامي عند مدخل جيهانكير للحي. ومترو M2 يأتي بك إلى تقسيم من جانبي المدينة.",
          "ومن الواجهة المائية يصعد فونيكولار F1 من كاباتاش إلى تقسيم في نحو ثلاث دقائق، وجيهانكير هو المشي المنحدر من هناك. كيفما وصلت، تصل جائعًا إلى المكان الصحيح: المطبخ مفتوح حتى 02:00 كل يوم.",
        ],
      },
    ],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "أين آكل الإفطار في جيهانكير؟",
        a: "كارديشلر يقدم الإفطار التركي الكامل سيربه في جيهانكير من 09:00 إلى 13:00 كل يوم، مع المينيمين وطقم الأجبان والزيتون والعسل والبيض الكامل، خمس دقائق مشيًا من ميدان تقسيم.",
      },
      {
        q: "متى تغلق مطاعم جيهانكير؟",
        a: "كثير منها يغلق مبكرًا. كارديشلر يبقي منيوه الكامل حتى 02:00 كل يوم، ما يجعله من المطابخ الكاملة القليلة في الحي التي ما زالت تطهو بعد منتصف الليل.",
      },
      {
        q: "كيف أصل إلى جيهانكير من تقسيم؟",
        a: "مشيًا: خمس دقائق نازلًا شارع سيرا سيلفيلر من ميدان تقسيم. ومترو M2 يخدم تقسيم، وفونيكولار F1 يصعد من كاباتاش إلى تقسيم في نحو ثلاث دقائق.",
      },
      {
        q: "هل جيهانكير منطقة جيدة للعشاء؟",
        a: "نعم: إنها من أحياء الأكل الراسخة في بيه أوغلو، والعشاء عند كارديشلر يعني منيو الكباب الكامل والمقبلات وبيدا ولحم بعجين الفرن الحجري والكنافة، يُقدم حتى وقت متأخر.",
      },
      {
        q: "هل أستطيع الأكل في آخر الليل في جيهانكير؟",
        a: "عند كارديشلر نعم: المطبخ يقدم المنيو الكامل، الشوربات والكباب واللحم بعجين والحلويات ضمنه، حتى 02:00 كل يوم.",
      },
    ],
    relatedTitle: "المزيد من المنيو",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "الإفطار التركي في جيهانكير" },
      { slug: "late-night-food-taksim", title: "أكل آخر الليل قرب تقسيم" },
      { slug: "first-visit-kebab-guide", title: "أول زيارة لبيت كباب: ماذا تطلب" },
      { slug: "adana-vs-urfa-kebab", title: "أضنة أم أورفا: الفرق في الفلفل" },
    ],
  },

  // RUSSIAN
  ru: {
    metaTitle: "Еда в Джихангире: завтрак, обед, ужин и поздняя ночь | Гид Kardeşler",
    metaDescription: "Полный день еды в Джихангире в Kardeşler: турецкий завтрак с 09:00, обед из супа и лахмаджуна, кебаб на ужин и кухня, открытая до 02:00, в пяти минутах пешком от площади Таксим, с маршрутами фуникулёра и метро.",
    badge: "ГИД ПО РАЙОНУ",
    h1: "Еда в Джихангире, час за часом",
    lead: "Джихангир: квартал, который стамбульские художники и писатели сделали своим: крутые улицы, старые доходные дома, кошки со стажем и кафе-столики на каждом углу. Это ещё и, что менее известно, серьёзный съедобный район, а Kardeşler кормит его с того же угла задолго до путеводителей: от завтрака в девять утра до последнего супа в два ночи.",
    second: "Это день, как его живёт кухня: что есть в Джихангире в каждый час и как сюда добраться.",
    btnMenu: "Смотреть меню",
    btnDirections: "Как добраться",
    factsTitle: "День вкратце",
    facts: [
      { label: "Открыто", value: "Каждый день с 09:00 до 02:00" },
      { label: "Завтрак", value: "С 09:00 до 13:00" },
      { label: "От площади Таксим", value: "5 минут пешком" },
      { label: "Кухня", value: "Полное меню до закрытия" },
    ],
    sections: [
      {
        title: "Утро: завтрак по-джихангирски",
        paras: [
          "День здесь начинается медленно и ест хорошо. Полный турецкий завтрак, серпме кахвалты, покрывает стол маленькими тарелками: сыры, оливки, мёд, каймак, яйца, помидоры, тёплый хлеб и чай, который всё подливают. Его подают с 09:00 до 13:00, и эти часы рассказывают всё об отношении района к утрам.",
          "Для меньшего старта менемен, яйца, взбитые в сковороде с помидором и перцем, рабочий завтрак квартала, едят прямо со сковороды с хлебом, разрываемым для этой цели.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "Полная история завтрака: наша страница завтрака" },
      },
      {
        title: "Полдень: лёгкий обед",
        paras: [
          "Обед в Джихангире: пауза, а не событие. Заказ района: суп и что-нибудь из каменной печи: тарелка эзогелина открыть, затем лахмаджун, тонкий, свёрнутый, исчезнувший за минуты, или пиде, разделённое через стол.",
          "Это час, когда кухня спокойнее всего, а печь быстрее всего, и когда люди, работающие вокруг площади, спускаются с холма за обедом, которого действительно хотели.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Вечер: час кебаба",
        paras: [
          "Ужин: когда Kardeşler делает то, что обещает его имя. Гриль берёт верх: тарелка Адана-Урфа для перечного решения, бараний шиш для пуристов, хюнкар бегенди для дворцового стола; мезе приходят первыми, а кюнефе заказывают, когда убирают тарелки.",
          "Джихангир ест поздно и задерживается. Здесь нет давления оборота столов; вечер тянется, чай всё идёт, а улица снаружи делает своё медленное шоу.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Адана или Урфа: решите перечный вопрос" },
      },
      {
        title: "После полуночи: кухня всё ещё открыта",
        paras: [
          "Большинство кухонь Джихангира темнеют рано. Наша не темнеет: полное меню работает до 02:00, поэтому поздняя тарелка эзогелина, лахмаджун, испечённый под заказ в час ночи, и кюнефе, закрывающий долгую ночь, все приготовлены, а не разогреты.",
          "Это делает Kardeşler местом приземления района после концертов, поздних смен и долгих вечеров, начавшихся где-то ещё.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "Ночная страница: еда после полуночи" },
      },
      {
        title: "Как добраться до Джихангира",
        paras: [
          "От площади Таксим: пять минут пешком вниз по проспекту Сырасельвилер в квартал; ресторан стоит на Дефтердар Йокушу у джихангирского входа в район. Метро M2 привозит вас в Таксим с обеих сторон города.",
          "От набережной фуникулёр F1 поднимается из Кабаташа в Таксим примерно за три минуты, а Джихангир: спуск пешком оттуда. Как бы вы ни прибыли, вы прибываете голодными в правильное место: кухня открыта до 02:00 каждый день.",
        ],
      },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Где завтракать в Джихангире?",
        a: "Kardeşler подаёт полный турецкий завтрак серпме в Джихангире с 09:00 до 13:00 каждый день, с менеменом и полным набором сыров, оливок, мёда и яиц, в пяти минутах пешком от площади Таксим.",
      },
      {
        q: "Во сколько закрываются рестораны в Джихангире?",
        a: "Многие закрываются рано. Kardeşler держит полное меню до 02:00 каждый день, что делает его одной из немногих полных кухонь района, всё ещё готовящих после полуночи.",
      },
      {
        q: "Как добраться из Таксима в Джихангир?",
        a: "Пешком: пять минут вниз по проспекту Сырасельвилер от площади Таксим. Метро M2 обслуживает Таксим, а фуникулёр F1 поднимается из Кабаташа в Таксим примерно за три минуты.",
      },
      {
        q: "Джихангир: хорошее место для ужина?",
        a: "Да: это один из устоявшихся съедобных кварталов Бейоглу, а ужин в Kardeşler значит полное кебабное меню, мезе, пиде и лахмаджун из каменной печи и кюнефе, подаваемые допоздна.",
      },
      {
        q: "Можно ли поесть поздно ночью в Джихангире?",
        a: "В Kardeşler да: кухня подаёт полное меню, супы, кебабы, лахмаджун и десерты включённо, до 02:00 каждый день.",
      },
    ],
    relatedTitle: "Ещё из меню",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Турецкий завтрак в Джихангире" },
      { slug: "late-night-food-taksim", title: "Поздняя еда у Таксима" },
      { slug: "first-visit-kebab-guide", title: "Первый визит в кебабный дом: что заказать" },
      { slug: "adana-vs-urfa-kebab", title: "Адана или Урфа: разница в перце" },
    ],
  },

  // PERSIAN
  fa: {
    metaTitle: "غذا در جهانگیر: صبحانه، ناهار، شام و آخر شب | راهنمای کاردشلر",
    metaDescription: "روزی کامل از خوردن در جهانگیر در کاردشلر: صبحانه ترکی از ۰۹:۰۰، ناهار سوپ و لاهماجون، کباب در شام و آشپزخانه‌ای باز تا ۰۲:۰۰، پنج دقیقه پیاده از میدان تقسیم، با مسیرهای فونیکولار و مترو.",
    badge: "راهنمای محله",
    h1: "خوردن در جهانگیر، ساعت به ساعت",
    lead: "جهانگیر محله‌ای است که هنرمندان و نویسندگان استانبول از آن خودشان کردند: خیابان‌های تند، خانه‌های قدیمی، گربه‌های باسابقه و میزهای کافه در هر گوشه. و کمتر مشهور است که محله‌ای جدی برای خوردن هم هست، و کاردشلر از همان گوشه، خیلی پیش از کتاب‌های راهنما، غذایش می‌داد: از صبحانه ساعت نه صبح تا آخرین سوپ ساعت دو شب.",
    second: "این روز، همان‌طور که آشپزخانه زندگی‌اش می‌کند است: در جهانگیر هر ساعت چه بخوریم و چطور به اینجا برسیم.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیر دسترسی",
    factsTitle: "روز به اختصار",
    facts: [
      { label: "باز", value: "هر روز ۰۹:۰۰ تا ۰۲:۰۰" },
      { label: "صبحانه", value: "۰۹:۰۰ تا ۱۳:۰۰" },
      { label: "از میدان تقسیم", value: "۵ دقیقه پیاده" },
      { label: "آشپزخانه", value: "تمام منو تا بستن" },
    ],
    sections: [
      {
        title: "صبح: صبحانه به سبک جهانگیر",
        paras: [
          "روز اینجا آرام شروع می‌شود و خوب می‌خورد. صبحانه کامل ترکی، سرپمه، میز را با بشقاب‌های کوچک می‌پوشاند: پنیرها، زیتون‌ها، عسل، قیماق، تخم‌مرغ، گوجه، نان گرم و چایی که مدام پر می‌شود. از ۰۹:۰۰ تا ۱۳:۰۰ سرو می‌شود و همین ساعت‌ها همه‌چیز را درباره رابطه محله با صبح‌ها می‌گوید.",
          "برای شروعی کوچک‌تر، منمن، تخم‌مرغ در تابه با گوجه و فلفل، صبحانه کاری محله است؛ مستقیم از تابه با نانی که برای همین کار تکه می‌شود خورده می‌شود.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "داستان کامل صبحانه: صفحه صبحانه ما" },
      },
      {
        title: "ظهر: ناهار سبک",
        paras: [
          "ناهار در جهانگیر وقفه است، نه رویداد. سفارش محله سوپ و چیزی از تنور سنگی است: کاسه‌ای ازوگلین برای باز کردن، بعد لاهماجون، نازک و لوله‌شده و در چند دقیقه تمام، یا پیده‌ای شریک‌شده سر میز.",
          "ساعتی است که آشپزخانه آرام‌ترین و تنور سریع‌ترین است، و ساعتی که مردم کار دور میدان برای ناهاری که واقعاً می‌خواستند از تپه پایین می‌آیند.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "عصر: ساعت کباب",
        paras: [
          "شام وقتی است که کاردشلر به وعده اسمش عمل می‌کند. گریل فرمان را می‌گیرد: بشقاب آدانا اورفا برای تصمیم فلفل، شیش بره برای خالص‌گراها، هونکار بَیَندی برای میز قصر؛ مزه‌ها اول می‌آیند و کنافه وقتی بشقاب‌ها جمع می‌شوند سفارش داده می‌شود.",
          "جهانگیر دیر می‌خورد و می‌ماند. اینجا فشار چرخاندن میز نیست؛ عصر کش می‌آید، چای می‌آید و خیابان بیرون نمایش آرام خودش را می‌کند.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "آدانا یا اورفا: مسئله فلفل را تمام کنید" },
      },
      {
        title: "بعد از نیمه‌شب: آشپزخانه هنوز باز است",
        paras: [
          "بیشتر آشپزخانه‌های جهانگیر زود تاریک می‌شوند. مال ما نمی‌شود: تمام منو تا ۰۲:۰۰ می‌رود، پس کاسه آخر شب ازوگلین، لاهماجونی که ساعت یک بامداد به سفارش پخته می‌شود و کنافه‌ای که شب بلندی را می‌بندد، همه پخته‌اند نه دوباره گرم‌شده.",
          "این کاردشلر را جای فرود محله بعد از کنسرت‌ها، شیفت‌های دیر و عصرهای بلندی می‌کند که جای دیگری شروع شده‌اند.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "صفحه شبانه: خوردن بعد از نیمه‌شب" },
      },
      {
        title: "رسیدن به جهانگیر",
        paras: [
          "از میدان تقسیم پنج دقیقه پیاده پایین خیابان سیراسلویلر به داخل محله است؛ رستوران در خیابان فیروزآقا جامی در ورودی جهانگیر محله می‌ایستد. متروی M2 از هر دو طرف شهر شما را به تقسیم می‌آورد.",
          "از سمت آب، فونیکولار F1 از کاباتاش به تقسیم در حدود سه دقیقه بالا می‌رود و جهانگیر پیاده‌روی سرازیری از آنجاست. هرطور برسید، گرسنه به جای درست می‌رسید: آشپزخانه هر روز تا ۰۲:۰۰ باز است.",
        ],
      },
    ],
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      {
        q: "در جهانگیر صبحانه را کجا بخورم؟",
        a: "کاردشلر صبحانه کامل ترکی سرپمه را در جهانگیر هر روز از ۰۹:۰۰ تا ۱۳:۰۰ سرو می‌کند، با منمن و مجموعه کامل پنیر و زیتون و عسل و تخم‌مرغ، پنج دقیقه پیاده از میدان تقسیم.",
      },
      {
        q: "رستوران‌های جهانگیر چه ساعتی می‌بندند؟",
        a: "خیلی‌هایشان زود می‌بندند. کاردشلر تمام منویش را هر روز تا ۰۲:۰۰ نگه می‌دارد و از آشپزخانه‌های کامل کمی است که بعد از نیمه‌شب هنوز می‌پزد.",
      },
      {
        q: "از تقسیم چطور به جهانگیر بروم؟",
        a: "پیاده: پنج دقیقه پایین خیابان سیراسلویلر از میدان تقسیم. متروی M2 به تقسیم می‌رود و فونیکولار F1 از کاباتاش به تقسیم در حدود سه دقیقه بالا می‌رود.",
      },
      {
        q: "جهانگیر برای شام جای خوبی است؟",
        a: "بله: از محله‌های جاافتاده خوردن بی‌اوغلو است و شام در کاردشلر یعنی منوی کامل کباب، مزه‌ها، پیده و لاهماجون تنور سنگی و کنافه، سرو تا دیر وقت.",
      },
      {
        q: "در جهانگیر می‌توانم آخر شب غذا بخورم؟",
        a: "در کاردشلر بله: آشپزخانه تمام منو را، سوپ و کباب و لاهماجون و دسرها داخلش، هر روز تا ۰۲:۰۰ سرو می‌کند.",
      },
    ],
    relatedTitle: "بیشتر از منو",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "صبحانه ترکی در جهانگیر" },
      { slug: "late-night-food-taksim", title: "غذای آخر شب نزدیک تقسیم" },
      { slug: "first-visit-kebab-guide", title: "اولین بازدید از کباب‌خانه: چه سفارش بدهیم" },
      { slug: "adana-vs-urfa-kebab", title: "آدانا یا اورفا: تفاوت در فلفل است" },
    ],
  },

  // FRENCH
  fr: {
    metaTitle: "Manger à Cihangir : petit déjeuner, déjeuner, dîner et fin de nuit | Guide Kardeşler",
    metaDescription: "Une journée entière à manger à Cihangir chez Kardeşler : petit déjeuner turc dès 09h00, déjeuner soupe et lahmacun, kebab au dîner, et une cuisine ouverte jusqu'à 02h00, à cinq minutes à pied de la place Taksim, avec les accès funiculaire et métro.",
    badge: "GUIDE DE QUARTIER",
    h1: "Manger à Cihangir, heure par heure",
    lead: "Cihangir est le quartier que les artistes et écrivains d'Istanbul ont fait leur : rues raides, vieilles maisons, chats titulaires de leur poste et tables de café à chaque coin. C'est aussi, moins célèbrement, un quartier où l'on mange sérieusement, et Kardeşler le nourrit du même coin depuis bien avant les guides, du petit déjeuner à neuf heures du matin à la dernière soupe à deux heures de la nuit.",
    second: "Voici la journée telle que la cuisine la vit : quoi manger à Cihangir à chaque heure, et comment venir.",
    btnMenu: "Découvrir le menu",
    btnDirections: "Itinéraire",
    factsTitle: "La journée en bref",
    facts: [
      { label: "Ouvert", value: "Tous les jours de 09h00 à 02h00" },
      { label: "Petit déjeuner", value: "De 09h00 à 13h00" },
      { label: "Depuis la place Taksim", value: "5 minutes à pied" },
      { label: "Cuisine", value: "Toute la carte jusqu'à la fermeture" },
    ],
    sections: [
      {
        title: "Le matin : le petit déjeuner à la mode de Cihangir",
        paras: [
          "La journée commence ici lentement et mange bien. Le petit déjeuner turc complet, serpme kahvaltı, couvre la table de petites assiettes : fromages, olives, miel, kaymak, œufs, tomates, pain chaud et un thé qu'on ne cesse de remplir. Il est servi de 09h00 à 13h00, et ces horaires disent tout du rapport du quartier aux matinées.",
          "Pour un départ plus petit, le menemen, des œufs brouillés à la poêle avec tomate et poivron, est le petit déjeuner travailleur du quartier, mangé directement dans la poêle avec du pain déchiré pour cela.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "L'histoire complète du petit déjeuner : notre page petit déjeuner" },
      },
      {
        title: "Midi : le déjeuner léger",
        paras: [
          "Le déjeuner à Cihangir est une pause, pas un événement. La commande du quartier, c'est une soupe et quelque chose du four en pierre : un bol d'ezogelin pour ouvrir, puis un lahmacun, fin, roulé, parti en quelques minutes, ou un pide partagé à travers la table.",
          "C'est l'heure où la cuisine est la plus calme et le four le plus rapide, et où les gens qui travaillent autour de la place descendent la colline pour le déjeuner qu'ils voulaient vraiment.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Le soir : l'heure du kebab",
        paras: [
          "Le dîner est le moment où Kardeşler tient la promesse de son nom. Le gril prend la main : l'assiette Adana-Urfa pour la décision du piment, le shish d'agneau pour les puristes, le hünkar beğendi pour la table de palais ; les mezzés arrivent d'abord et le künefe se commande quand les assiettes sont débarrassées.",
          "Cihangir mange tard et s'attarde. Ici, pas de pression pour libérer la table ; la soirée s'étire, le thé continue d'arriver, et la rue dehors fait son propre spectacle lent.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana ou Urfa : tranchez la question du piment" },
      },
      {
        title: "Après minuit : la cuisine est encore ouverte",
        paras: [
          "La plupart des cuisines de Cihangir s'éteignent tôt. La nôtre non : toute la carte court jusqu'à 02h00, donc le bol tardif d'ezogelin, le lahmacun cuit à la commande à une heure du matin et le künefe qui ferme une longue nuit sont tous cuisinés, pas réchauffés.",
          "Cela fait de Kardeşler le point d'atterrissage du quartier après les concerts, les services tardifs et les longues soirées commencées ailleurs.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "La page de nuit : manger après minuit" },
      },
      {
        title: "Venir à Cihangir",
        paras: [
          "Depuis la place Taksim, c'est cinq minutes à pied en descendant l'avenue Sıraselviler dans le quartier ; le restaurant se tient sur Firuzağa Camii Sok., à l'entrée Cihangir du quartier. Le métro M2 vous amène à Taksim des deux côtés de la ville.",
          "Depuis le front de mer, le funiculaire F1 monte de Kabataş à Taksim en trois minutes environ, et Cihangir est la descente à pied depuis là. De quelque façon que vous arriviez, vous arrivez affamé au bon endroit : la cuisine est ouverte jusqu'à 02h00 tous les jours.",
        ],
      },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Où prendre le petit déjeuner à Cihangir ?",
        a: "Kardeşler sert le petit déjeuner turc complet serpme à Cihangir de 09h00 à 13h00 tous les jours, avec menemen et l'ensemble complet de fromages, olives, miel et œufs, à cinq minutes à pied de la place Taksim.",
      },
      {
        q: "À quelle heure ferment les restaurants de Cihangir ?",
        a: "Beaucoup ferment tôt. Kardeşler garde toute sa carte jusqu'à 02h00 tous les jours, ce qui en fait l'une des rares cuisines complètes du quartier encore en train de cuisiner après minuit.",
      },
      {
        q: "Comment aller de Taksim à Cihangir ?",
        a: "À pied : cinq minutes en descendant l'avenue Sıraselviler depuis la place Taksim. Le métro M2 dessert Taksim, et le funiculaire F1 monte de Kabataş à Taksim en trois minutes environ.",
      },
      {
        q: "Cihangir est-il un bon quartier pour dîner ?",
        a: "Oui : c'est l'un des quartiers de table établis de Beyoğlu, et chez Kardeşler le dîner veut dire toute la carte de kebab, mezzés, pide et lahmacun du four en pierre, et künefe, servis jusqu'à tard.",
      },
      {
        q: "Peut-on manger tard la nuit à Cihangir ?",
        a: "Chez Kardeşler, oui : la cuisine sert la carte complète, soupes, kebabs, lahmacun et desserts compris, jusqu'à 02h00 tous les jours.",
      },
    ],
    relatedTitle: "La suite de la carte",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Le petit déjeuner turc à Cihangir" },
      { slug: "late-night-food-taksim", title: "Manger tard près de Taksim" },
      { slug: "first-visit-kebab-guide", title: "Première visite dans une maison de kebab : quoi commander" },
      { slug: "adana-vs-urfa-kebab", title: "Adana ou Urfa : la différence, c'est le piment" },
    ],
  },

  // GERMAN
  de: {
    metaTitle: "Essen in Cihangir: Frühstück, Mittag, Abend und späte Nacht | Kardeşler Ratgeber",
    metaDescription: "Ein ganzer Esstag in Cihangir bei Kardeşler: türkisches Frühstück ab 09:00 Uhr, ein Mittag aus Suppe und Lahmacun, Kebab am Abend und eine Küche, die bis 02:00 Uhr offen ist, fünf Minuten zu Fuß vom Taksim-Platz, mit Funicular- und Metro-Wegen hinein.",
    badge: "STADTTEIL-RATGEBER",
    h1: "Essen in Cihangir, Stunde für Stunde",
    lead: "Cihangir ist das Viertel, das Istanbuls Künstler und Schriftsteller zu ihrem gemacht haben: steile Straßen, alte Häuser, Katzen mit Festanstellung und Cafétische an jeder Ecke. Es ist auch, weniger berühmt, ein ernstes Essviertel, und Kardeşler füttert es von derselben Ecke, lange bevor die Reiseführer kamen, vom Frühstück um neun Uhr morgens bis zur letzten Suppe um zwei Uhr nachts.",
    second: "Dies ist der Tag, wie die Küche ihn lebt: was man in Cihangir zu jeder Stunde isst und wie man herkommt.",
    btnMenu: "Speisekarte ansehen",
    btnDirections: "Anfahrt",
    factsTitle: "Der Tag in Kürze",
    facts: [
      { label: "Offen", value: "Jeden Tag 09:00 bis 02:00 Uhr" },
      { label: "Frühstück", value: "09:00 bis 13:00 Uhr" },
      { label: "Vom Taksim-Platz", value: "5 Minuten zu Fuß" },
      { label: "Küche", value: "Ganze Karte bis zur Schließung" },
    ],
    sections: [
      {
        title: "Morgens: Frühstück auf Cihangir-Art",
        paras: [
          "Der Tag beginnt hier langsam und isst gut. Das volle türkische Frühstück, Serpme Kahvaltı, bedeckt den Tisch mit kleinen Tellern: Käse, Oliven, Honig, Kaymak, Eier, Tomaten, warmes Brot und Tee, der immer nachgefüllt wird. Es wird von 09:00 bis 13:00 Uhr serviert, und diese Stunden erzählen alles über das Verhältnis des Viertels zu Morgenstunden.",
          "Für einen kleineren Start ist Menemen, in der Pfanne mit Tomate und Paprika gerührte Eier, das Arbeitsfrühstück des Viertels, direkt aus der Pfanne gegessen, mit Brot, das dafür gerissen wird.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "Die ganze Frühstücksgeschichte: unsere Frühstücksseite" },
      },
      {
        title: "Mittags: das leichte Mittagessen",
        paras: [
          "Mittagessen in Cihangir ist eine Pause, kein Ereignis. Die Bestellung des Viertels ist Suppe und etwas aus dem Steinofen: eine Schale Ezogelin zum Eröffnen, dann ein Lahmacun, dünn, gerollt, in Minuten weg, oder eine Pide, über den Tisch geteilt.",
          "Es ist die Stunde, in der die Küche am ruhigsten und der Ofen am schnellsten ist, und in der die Menschen, die um den Platz arbeiten, den Hügel herunterkommen für das Mittagessen, das sie wirklich wollten.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Abends: Kebabstunde",
        paras: [
          "Abendessen ist, wenn Kardeşler tut, was sein Name verspricht. Der Grill übernimmt: der Adana-Urfa-Teller für die Pfefferentscheidung, Lammspieß für die Puristen, Hünkar Beğendi für den Palasttisch; die Vorspeisen kommen zuerst, und Künefe wird bestellt, wenn die Teller abgeräumt werden.",
          "Cihangir isst spät und verweilt. Hier gibt es keinen Druck, den Tisch zu drehen; der Abend dehnt sich, der Tee kommt weiter, und die Straße draußen macht ihre eigene langsame Show.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana oder Urfa: entscheiden Sie die Pfefferfrage" },
      },
      {
        title: "Nach Mitternacht: Die Küche ist noch offen",
        paras: [
          "Die meisten Küchen von Cihangir gehen früh dunkel. Unsere nicht: Die ganze Karte läuft bis 02:00 Uhr, also sind die späte Schale Ezogelin, das um ein Uhr nachts auf Bestellung gebackene Lahmacun und das Künefe, das eine lange Nacht schließt, alle gekocht, nicht aufgewärmt.",
          "Das macht Kardeşler zum Landeplatz des Viertels nach Konzerten, späten Schichten und langen Abenden, die anderswo begonnen haben.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "Die Nachtseite: Essen nach Mitternacht" },
      },
      {
        title: "Nach Cihangir kommen",
        paras: [
          "Vom Taksim-Platz sind es fünf Minuten zu Fuß die Sıraselviler-Allee hinunter ins Viertel; das Restaurant steht an der Firuzağa Camii Sok. am Cihangir-Eingang des Viertels. Die Metro M2 bringt Sie von beiden Seiten der Stadt nach Taksim.",
          "Von der Wasserseite steigt die Standseilbahn F1 in etwa drei Minuten von Kabataş nach Taksim, und Cihangir ist der Abstieg zu Fuß von dort. Wie immer Sie ankommen, Sie kommen hungrig am richtigen Ort an: Die Küche ist jeden Tag bis 02:00 Uhr offen.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Wo sollte ich in Cihangir frühstücken?",
        a: "Kardeşler serviert das volle türkische Serpme-Frühstück in Cihangir jeden Tag von 09:00 bis 13:00 Uhr, mit Menemen und dem vollen Satz aus Käse, Oliven, Honig und Eiern, fünf Minuten zu Fuß vom Taksim-Platz.",
      },
      {
        q: "Wann schließen die Restaurants in Cihangir?",
        a: "Viele schließen früh. Kardeşler hält seine ganze Karte jeden Tag bis 02:00 Uhr, was es zu einer der wenigen vollen Küchen im Viertel macht, die nach Mitternacht noch kochen.",
      },
      {
        q: "Wie komme ich von Taksim nach Cihangir?",
        a: "Zu Fuß: fünf Minuten die Sıraselviler-Allee vom Taksim-Platz hinunter. Die Metro M2 bedient Taksim, und die Standseilbahn F1 steigt in etwa drei Minuten von Kabataş nach Taksim.",
      },
      {
        q: "Ist Cihangir eine gute Gegend zum Abendessen?",
        a: "Ja: Es ist eines der etablierten Essviertel von Beyoğlu, und bei Kardeşler bedeutet Abendessen die ganze Kebabkarte, Vorspeisen, Pide und Lahmacun aus dem Steinofen und Künefe, serviert bis spät.",
      },
      {
        q: "Kann ich in Cihangir spät in der Nacht essen?",
        a: "Bei Kardeşler ja: Die Küche serviert die komplette Karte, Suppen, Kebabs, Lahmacun und Desserts eingeschlossen, jeden Tag bis 02:00 Uhr.",
      },
    ],
    relatedTitle: "Mehr von der Karte",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Türkisches Frühstück in Cihangir" },
      { slug: "late-night-food-taksim", title: "Spätes Essen nahe Taksim" },
      { slug: "first-visit-kebab-guide", title: "Erster Besuch im Kebabhaus: was bestellen" },
      { slug: "adana-vs-urfa-kebab", title: "Adana oder Urfa: Der Unterschied ist der Pfeffer" },
    ],
  },

  // ITALIAN
  it: {
    metaTitle: "Mangiare a Cihangir: colazione, pranzo, cena e notte fonda | Guida Kardeşler",
    metaDescription: "Un'intera giornata di cibo a Cihangir da Kardeşler: colazione turca dalle 09:00, pranzo di zuppa e lahmacun, kebab a cena e una cucina aperta fino alle 02:00, a cinque minuti a piedi da piazza Taksim, con le vie di funicolare e metro.",
    badge: "GUIDA DI QUARTIERE",
    h1: "Mangiare a Cihangir, ora per ora",
    lead: "Cihangir è il quartiere che gli artisti e gli scrittori di Istanbul hanno fatto proprio: strade ripide, vecchie case, gatti con posto fisso e tavoli di caffè a ogni angolo. È anche, meno notoriamente, un quartiere dove si mangia sul serio, e Kardeşler lo nutre dallo stesso angolo da molto prima che arrivassero le guide, dalla colazione alle nove del mattino all'ultima zuppa alle due di notte.",
    second: "Ecco la giornata come la vive la cucina: cosa mangiare a Cihangir a ogni ora, e come arrivare.",
    btnMenu: "Scopri il menù",
    btnDirections: "Come arrivare",
    factsTitle: "La giornata in breve",
    facts: [
      { label: "Aperto", value: "Ogni giorno dalle 09:00 alle 02:00" },
      { label: "Colazione", value: "Dalle 09:00 alle 13:00" },
      { label: "Da piazza Taksim", value: "5 minuti a piedi" },
      { label: "Cucina", value: "Tutto il menù fino alla chiusura" },
    ],
    sections: [
      {
        title: "Mattina: la colazione alla maniera di Cihangir",
        paras: [
          "La giornata qui comincia piano e mangia bene. La colazione turca completa, serpme kahvaltı, copre la tavola di piattini: formaggi, olive, miele, kaymak, uova, pomodori, pane caldo e tè che continua a essere riempito. Si serve dalle 09:00 alle 13:00, e quegli orari dicono tutto del rapporto del quartiere con le mattine.",
          "Per una partenza più piccola, il menemen, uova strapazzate in padella con pomodoro e peperone, è la colazione di lavoro del quartiere, mangiata direttamente dalla padella con pane spezzato allo scopo.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "La storia completa della colazione: la nostra pagina colazione" },
      },
      {
        title: "Mezzogiorno: il pranzo leggero",
        paras: [
          "Il pranzo a Cihangir è una pausa, non un evento. L'ordine del quartiere è zuppa e qualcosa dal forno a pietra: una ciotola di ezogelin per aprire, poi un lahmacun, sottile, arrotolato, sparito in pochi minuti, o una pide condivisa attraverso la tavola.",
          "È l'ora in cui la cucina è più calma e il forno più veloce, e in cui la gente che lavora intorno alla piazza scende dalla collina per il pranzo che voleva davvero.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Sera: l'ora del kebab",
        paras: [
          "La cena è quando Kardeşler fa ciò che il suo nome promette. La griglia prende il comando: il piatto Adana-Urfa per la decisione sul peperone, lo spiedo d'agnello per i puristi, l'hünkar beğendi per la tavola di palazzo; i mezzé arrivano prima e il künefe si ordina mentre i piatti vengono sparecchiati.",
          "Cihangir mangia tardi e indugia. Qui non c'è pressione per girare i tavoli; la serata si allunga, il tè continua ad arrivare, e la strada fuori fa il suo spettacolo lento.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana o Urfa: chiudete la questione del peperone" },
      },
      {
        title: "Dopo mezzanotte: la cucina è ancora aperta",
        paras: [
          "La maggior parte delle cucine di Cihangir si spegne presto. La nostra no: tutto il menù corre fino alle 02:00, quindi la ciotola tardiva di ezogelin, il lahmacun cotto al momento all'una di notte e il künefe che chiude una lunga notte sono tutti cucinati, non riscaldati.",
          "Questo fa di Kardeşler il punto di atterraggio del quartiere dopo concerti, turni tardi e lunghe serate cominciate altrove.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "La pagina notturna: mangiare dopo mezzanotte" },
      },
      {
        title: "Arrivare a Cihangir",
        paras: [
          "Da piazza Taksim sono cinque minuti a piedi giù per il viale Sıraselviler nel quartiere; il ristorante sta su Firuzağa Camii Sok. all'ingresso Cihangir del quartiere. La metro M2 vi porta a Taksim da entrambi i lati della città.",
          "Dal lungomare, la funicolare F1 sale da Kabataş a Taksim in circa tre minuti, e Cihangir è la discesa a piedi da lì. Comunque arriviate, arrivate affamati nel posto giusto: la cucina è aperta fino alle 02:00 ogni giorno.",
        ],
      },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Dove dovrei fare colazione a Cihangir?",
        a: "Kardeşler serve la colazione turca completa serpme a Cihangir dalle 09:00 alle 13:00 ogni giorno, con menemen e il corredo completo di formaggi, olive, miele e uova, a cinque minuti a piedi da piazza Taksim.",
      },
      {
        q: "A che ora chiudono i ristoranti a Cihangir?",
        a: "Molti chiudono presto. Kardeşler tiene tutto il suo menù fino alle 02:00 ogni giorno, il che la rende una delle poche cucine complete del quartiere ancora a cucinare dopo mezzanotte.",
      },
      {
        q: "Come vado da Taksim a Cihangir?",
        a: "A piedi: cinque minuti giù per il viale Sıraselviler da piazza Taksim. La metro M2 serve Taksim, e la funicolare F1 sale da Kabataş a Taksim in circa tre minuti.",
      },
      {
        q: "Cihangir è una buona zona per cenare?",
        a: "Sì: è uno dei quartieri di tavola affermati di Beyoğlu, e da Kardeşler la cena vuol dire tutto il menù di kebab, mezzé, pide e lahmacun dal forno a pietra, e künefe, serviti fino a tardi.",
      },
      {
        q: "Posso mangiare a notte fonda a Cihangir?",
        a: "Da Kardeşler sì: la cucina serve il menù completo, zuppe, kebab, lahmacun e dolci inclusi, fino alle 02:00 ogni giorno.",
      },
    ],
    relatedTitle: "Altro dal menù",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "La colazione turca a Cihangir" },
      { slug: "late-night-food-taksim", title: "Cibo notturno vicino a Taksim" },
      { slug: "first-visit-kebab-guide", title: "Prima visita in una casa di kebab: cosa ordinare" },
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la differenza è il peperoncino" },
    ],
  },

  // SPANISH
  es: {
    metaTitle: "Comer en Cihangir: desayuno, comida, cena y madrugada | Guía Kardeşler",
    metaDescription: "Un día entero comiendo en Cihangir en Kardeşler: desayuno turco desde las 09:00, comida de sopa y lahmacun, kebab en la cena y una cocina abierta hasta las 02:00, a cinco minutos a pie de la plaza Taksim, con las rutas del funicular y el metro.",
    badge: "GUÍA DEL BARRIO",
    h1: "Comer en Cihangir, hora a hora",
    lead: "Cihangir es el barrio que los artistas y escritores de Estambul hicieron suyo: calles empinadas, casas viejas, gatos con plaza fija y mesas de café en cada esquina. También es, menos famosamente, un barrio de comida seria, y Kardeşler lo alimenta desde la misma esquina desde mucho antes de que llegaran las guías, del desayuno a las nueve de la mañana a la última sopa a las dos de la noche.",
    second: "Este es el día tal como lo vive la cocina: qué comer en Cihangir a cada hora, y cómo llegar.",
    btnMenu: "Ver el menú",
    btnDirections: "Cómo llegar",
    factsTitle: "El día en corto",
    facts: [
      { label: "Abierto", value: "Cada día de 09:00 a 02:00" },
      { label: "Desayuno", value: "De 09:00 a 13:00" },
      { label: "Desde la plaza Taksim", value: "5 minutos a pie" },
      { label: "Cocina", value: "Todo el menú hasta el cierre" },
    ],
    sections: [
      {
        title: "Mañana: el desayuno a la manera de Cihangir",
        paras: [
          "El día aquí empieza despacio y come bien. El desayuno turco completo, serpme kahvaltı, cubre la mesa de platitos: quesos, aceitunas, miel, kaymak, huevos, tomates, pan caliente y un té que no deja de rellenarse. Se sirve de 09:00 a 13:00, y esos horarios lo dicen todo sobre la relación del barrio con las mañanas.",
          "Para un comienzo más pequeño, el menemen, huevos revueltos en la sartén con tomate y pimiento, es el desayuno de trabajo del barrio, comido directamente de la sartén con pan partido para ello.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "La historia completa del desayuno: nuestra página de desayuno" },
      },
      {
        title: "Mediodía: la comida ligera",
        paras: [
          "La comida en Cihangir es una pausa, no un evento. El pedido del barrio es sopa y algo del horno de piedra: un cuenco de ezogelin para abrir, luego un lahmacun, fino, enrollado, ido en minutos, o una pide compartida a través de la mesa.",
          "Es la hora en que la cocina está más tranquila y el horno más rápido, y en que la gente que trabaja alrededor de la plaza baja la colina por la comida que de verdad quería.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "Tarde-noche: la hora del kebab",
        paras: [
          "La cena es cuando Kardeşler hace lo que su nombre promete. La parrilla toma el mando: el plato Adana-Urfa para la decisión del picante, el shish de cordero para los puristas, el hünkar beğendi para la mesa de palacio; los entrantes llegan primero y el künefe se pide cuando se retiran los platos.",
          "Cihangir come tarde y se demora. Aquí no hay presión por girar las mesas; la velada se estira, el té sigue llegando, y la calle de fuera hace su propio espectáculo lento.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana o Urfa: cierra la cuestión del picante" },
      },
      {
        title: "Después de medianoche: la cocina sigue abierta",
        paras: [
          "La mayoría de las cocinas de Cihangir se apagan temprano. La nuestra no: todo el menú corre hasta las 02:00, así que el cuenco tardío de ezogelin, el lahmacun horneado al momento a la una de la madrugada y el künefe que cierra una noche larga están todos cocinados, no recalentados.",
          "Eso hace de Kardeşler el lugar de aterrizaje del barrio tras conciertos, turnos tardíos y veladas largas que empezaron en otra parte.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "La página nocturna: comer después de medianoche" },
      },
      {
        title: "Llegar a Cihangir",
        paras: [
          "Desde la plaza Taksim son cinco minutos a pie bajando la avenida Sıraselviler hacia el barrio; el restaurante está en Firuzağa Camii Sok., en la entrada Cihangir del barrio. El metro M2 te trae a Taksim desde ambos lados de la ciudad.",
          "Desde el paseo marítimo, el funicular F1 sube de Kabataş a Taksim en unos tres minutos, y Cihangir es la bajada a pie desde allí. Llegues como llegues, llegas hambriento al sitio correcto: la cocina está abierta hasta las 02:00 cada día.",
        ],
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Dónde debería desayunar en Cihangir?",
        a: "Kardeşler sirve el desayuno turco completo serpme en Cihangir de 09:00 a 13:00 cada día, con menemen y el conjunto completo de quesos, aceitunas, miel y huevos, a cinco minutos a pie de la plaza Taksim.",
      },
      {
        q: "¿A qué hora cierran los restaurantes en Cihangir?",
        a: "Muchos cierran temprano. Kardeşler mantiene todo su menú hasta las 02:00 cada día, lo que lo convierte en una de las pocas cocinas completas del barrio aún cocinando después de medianoche.",
      },
      {
        q: "¿Cómo voy de Taksim a Cihangir?",
        a: "A pie: cinco minutos bajando la avenida Sıraselviler desde la plaza Taksim. El metro M2 sirve Taksim, y el funicular F1 sube de Kabataş a Taksim en unos tres minutos.",
      },
      {
        q: "¿Es Cihangir una buena zona para cenar?",
        a: "Sí: es uno de los barrios de mesa establecidos de Beyoğlu, y en Kardeşler la cena significa todo el menú de kebab, entrantes, pide y lahmacun del horno de piedra, y künefe, servidos hasta tarde.",
      },
      {
        q: "¿Puedo comer de madrugada en Cihangir?",
        a: "En Kardeşler sí: la cocina sirve el menú completo, sopas, kebabs, lahmacun y postres incluidos, hasta las 02:00 cada día.",
      },
    ],
    relatedTitle: "Más del menú",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "El desayuno turco en Cihangir" },
      { slug: "late-night-food-taksim", title: "Comida de madrugada cerca de Taksim" },
      { slug: "first-visit-kebab-guide", title: "Primera visita a una casa de kebab: qué pedir" },
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la diferencia está en el picante" },
    ],
  },

  // CHINESE
  zh: {
    metaTitle: "在 Cihangir 吃饭：早餐、午餐、晚餐和深夜 | Kardeşler 指南",
    metaDescription: "在 Cihangir 的 Kardeşler 吃满一天：09:00 起的土耳其早餐、汤和 lahmacun 午餐、晚餐的烤肉、营业到 02:00 的厨房，离塔克西姆广场步行五分钟，含缆车和地铁路线。",
    badge: "街区指南",
    h1: "在 Cihangir 吃饭，一个小时一个小时来",
    lead: "Cihangir 是伊斯坦布尔的艺术家和作家据为己有的街区：陡峭的街道、老公寓、有编制的猫、每个角落都有咖啡桌。它还有一个不那么出名的身份：认真的吃饭街区。Kardeşler 在指南书到来之前很久，就在同一个角落喂养它，从早上九点的早餐到凌晨两点最后一碗汤。",
    second: "这是厨房所经历的一天：在 Cihangir 每个时段吃什么，以及怎么到这里。",
    btnMenu: "查看菜单",
    btnDirections: "查看路线",
    factsTitle: "一天速览",
    facts: [
      { label: "营业", value: "每天 09:00 到 02:00" },
      { label: "早餐", value: "09:00 到 13:00" },
      { label: "从塔克西姆广场", value: "步行 5 分钟" },
      { label: "厨房", value: "全菜单供应到打烊" },
    ],
    sections: [
      {
        title: "早晨：Cihangir 式早餐",
        paras: [
          "这里的一天开始得很慢，吃得很好。完整的土耳其早餐 serpme kahvaltı 用小盘子盖满桌子：奶酪、橄榄、蜂蜜、kaymak 奶油、鸡蛋、西红柿、热面包和不停续杯的茶。供应时间 09:00 到 13:00，这个时间本身就说明了这个街区和早晨的关系。",
          "想要小一点的开始，menemen，鸡蛋在锅里和西红柿、辣椒一起炒，是这个街区的工作早餐，直接从锅里吃，面包撕着蘸。",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "早餐的完整故事：我们的早餐页面" },
      },
      {
        title: "中午：轻午餐",
        paras: [
          "Cihangir 的午餐是暂停，不是事件。这个街区的点法是汤加石炉出品：一碗 ezogelin 开场，然后一张 lahmacun，薄、卷起来、几分钟吃完，或者一张 pide 全桌分。",
          "这是厨房最安静、炉子最快的时段，也是广场周边工作的人下山来吃他们真正想吃的那顿午餐的时段。",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "晚上：烤肉时间",
        paras: [
          "晚餐是 Kardeşler 兑现其名字的时刻。烤架接管：Adana-Urfa 盘解决辣椒决定，羊肉串给纯粹主义者，hünkar beğendi 给宫廷桌；前菜先到，künefe 在撤盘时点。",
          "Cihangir 吃得晚，坐得久。这里没有翻台压力，夜晚拉长，茶一直上，门外的街道做它自己的慢节目。",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana 还是 Urfa：了结辣椒问题" },
      },
      {
        title: "午夜之后：厨房还开着",
        paras: [
          "Cihangir 大多数厨房早早熄火。我们这家不熄：全菜单营业到 02:00，所以深夜的一碗 ezogelin、凌晨一点现烤的 lahmacun、为长夜收尾的 künefe，都是现做的，不是热剩的。",
          "这让 Kardeşler 成为这个街区在演唱会、晚班和在别处开始的长夜之后的落脚点。",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "深夜页面：午夜之后吃饭" },
      },
      {
        title: "怎么到 Cihangir",
        paras: [
          "从塔克西姆广场沿 Sıraselviler 大道往下步行五分钟进入街区；餐厅位于 Firuzağa Camii Sok.，在街区的 Cihangir 入口处。M2 地铁从城市两侧都能把您带到塔克西姆。",
          "从水边，F1 缆车约三分钟从 Kabataş 爬到塔克西姆，Cihangir 就是从那里往下走。不管您怎么来，您都是饿着来到对的地方：厨房每天营业到 02:00。",
        ],
      },
    ],
    faqTitle: "常见问题",
    faq: [
      {
        q: "在 Cihangir 应该去哪吃早餐？",
        a: "Kardeşler 在 Cihangir 每天 09:00 到 13:00 供应完整的土耳其 serpme 早餐，有 menemen 和奶酪、橄榄、蜂蜜、鸡蛋的完整组合，离塔克西姆广场步行五分钟。",
      },
      {
        q: "Cihangir 的餐厅几点关门？",
        a: "很多关得很早。Kardeşler 每天把全菜单保留到 02:00，是这个街区少数午夜之后还在做饭的完整厨房之一。",
      },
      {
        q: "从塔克西姆怎么去 Cihangir？",
        a: "步行：从塔克西姆广场沿 Sıraselviler 大道往下五分钟。M2 地铁通塔克西姆，F1 缆车约三分钟从 Kabataş 爬到塔克西姆。",
      },
      {
        q: "Cihangir 适合吃晚餐吗？",
        a: "适合：它是 Beyoğlu 老牌的吃饭街区之一，在 Kardeşler，晚餐意味着完整的烤肉菜单、前菜、石炉 pide 和 lahmacun，以及 künefe，供应到很晚。",
      },
      {
        q: "在 Cihangir 深夜能吃饭吗？",
        a: "在 Kardeşler 可以：厨房每天供应完整菜单到 02:00，汤、烤肉、lahmacun 和甜点都在内。",
      },
    ],
    relatedTitle: "菜单更多内容",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Cihangir 的土耳其早餐" },
      { slug: "late-night-food-taksim", title: "塔克西姆附近的深夜食物" },
      { slug: "first-visit-kebab-guide", title: "第一次来烤肉店：点什么" },
      { slug: "adana-vs-urfa-kebab", title: "Adana 还是 Urfa：区别在辣椒" },
    ],
  },

  // KOREAN
  ko: {
    metaTitle: "지한기르에서 먹기: 아침, 점심, 저녁, 심야 | Kardeşler 가이드",
    metaDescription: "지한기르 Kardeşler에서 먹는 하루 전체입니다. 09:00부터의 터키식 아침, 수프와 라흐마준 점심, 저녁의 케밥, 그리고 02:00까지 여는 주방. 탁심 광장에서 걸어서 5분, 푸니쿨라와 지하철 길 안내 포함.",
    badge: "동네 가이드",
    h1: "지한기르에서 먹기, 시간마다",
    lead: "지한기르는 이스탄불의 예술가와 작가들이 자기 동네로 만든 곳입니다. 가파른 거리, 오래된 아파트, 자리를 지킨 고양이들, 모든 모퉁이의 카페 테이블. 덜 알려졌지만 진지하게 먹는 동네이기도 하고, Kardeşler는 가이드북이 오기 훨씬 전부터 같은 모퉁이에서 이 동네를 먹여 왔습니다. 아침 9시의 아침 식사부터 새벽 2시의 마지막 수프까지입니다.",
    second: "주방이 살아가는 하루가 이것입니다. 지한기르에서 시간마다 무엇을 먹고, 어떻게 오는지 정리했습니다.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    factsTitle: "하루 요약",
    facts: [
      { label: "영업", value: "매일 09:00부터 02:00까지" },
      { label: "아침 식사", value: "09:00부터 13:00까지" },
      { label: "탁심 광장에서", value: "걸어서 5분" },
      { label: "주방", value: "마감까지 전 메뉴" },
    ],
    sections: [
      {
        title: "아침: 지한기르식 아침 식사",
        paras: [
          "이곳의 하루는 천천히 시작해 잘 먹습니다. 온전한 터키식 아침인 세르프메 카흐발트는 작은 접시로 식탁을 덮습니다. 치즈, 올리브, 꿀, 카이막, 달걀, 토마토, 따뜻한 빵, 그리고 계속 리필되는 차입니다. 09:00부터 13:00까지 내는데, 그 시간만으로 이 동네와 아침의 관계를 다 말합니다.",
          "작게 시작하고 싶다면 메네멘, 토마토와 고추를 넣고 팬에서 볶은 달걀이 이 동네의 일하는 아침으로, 빵을 뜯어 팬째 먹습니다.",
        ],
        dishes: ["serpme_kahvalti", "menemen"],
        link: { slug: "turkish-breakfast-cihangir", label: "아침 식사의 온전한 이야기: 저희 아침 페이지" },
      },
      {
        title: "정오: 가벼운 점심",
        paras: [
          "지한기르의 점심은 행사가 아니라 멈춤입니다. 동네의 주문은 수프와 돌 오븐에서 무언가입니다. 시작은 에조겔린 한 그릇, 그다음 라흐마준, 얇고 말아서 몇 분이면 사라지거나, 식탁에서 나눌 피데입니다.",
          "주방이 가장 조용하고 오븐이 가장 빠른 시간이며, 광장 주변에서 일하는 사람들이 정말 원하던 점심을 먹으러 언덕을 내려오는 시간입니다.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kasarli_pide"],
      },
      {
        title: "저녁: 케밥 시간",
        paras: [
          "저녁은 Kardeşler가 그 이름의 약속을 지키는 때입니다. 그릴이 나섭니다. 고추 결정을 위한 아다나 우르파 접시, 순수주의자를 위한 양고기 시시, 궁정 식탁을 위한 휜카르 베옌디. 메제는 먼저 오고 퀴네페는 접시가 치워질 때 주문합니다.",
          "지한기르는 늦게 먹고 오래 머뭅니다. 여기에는 식탁을 돌리라는 압박이 없습니다. 저녁은 늘어나고, 차는 계속 오고, 밖의 거리는 자기 느린 쇼를 합니다.",
        ],
        dishes: ["adana_urfa", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "아다나 대 우르파: 고추 문제를 끝내세요" },
      },
      {
        title: "자정 이후: 주방은 아직 열려 있습니다",
        paras: [
          "지한기르 주방 대부분은 일찍 어두워집니다. 저희는 그렇지 않습니다. 전 메뉴가 02:00까지 돌아가, 늦은 에조겔린 한 그릇, 새벽 1시에 주문 즉시 굽는 라흐마준, 긴 밤을 닫는 퀴네페가 모두 데운 것이 아니라 요리된 것입니다.",
          "이것이 Kardeşler를 콘서트와 늦은 근무, 다른 곳에서 시작한 긴 저녁 뒤에 이 동네의 착륙지로 만듭니다.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "lahmacun_item", "kunefe"],
        link: { slug: "late-night-food-taksim", label: "심야 페이지: 자정 이후 먹기" },
      },
      {
        title: "지한기르 오시는 길",
        paras: [
          "탁심 광장에서 스라셀빌레르 대로를 따라 동네로 걸어서 5분 내려갑니다. 식당은 동네의 지한기르 입구인 데프테르다르 요쿠슈에 서 있습니다. M2 지하철은 도시 양쪽에서 탁심으로 데려옵니다.",
          "물가에서는 F1 푸니쿨라가 카바타슈에서 탁심까지 약 3분에 오르고, 지한기르는 거기서 내리막을 걷는 길입니다. 어떻게 오시든 배고픈 채로 맞는 곳에 도착합니다. 주방은 매일 02:00까지 엽니다.",
        ],
      },
    ],
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "지한기르에서 아침은 어디서 먹어야 하나요?",
        a: "Kardeşler는 지한기르에서 매일 09:00부터 13:00까지 온전한 터키식 세르프메 아침을 내며, 메네멘과 치즈, 올리브, 꿀, 달걀의 온전한 구성으로 탁심 광장에서 걸어서 5분입니다.",
      },
      {
        q: "지한기르 식당들은 몇 시에 닫나요?",
        a: "많은 곳이 일찍 닫습니다. Kardeşler는 매일 02:00까지 전 메뉴를 유지해, 자정 이후에도 여전히 요리하는 이 동네의 몇 안 되는 온전한 주방 중 하나입니다.",
      },
      {
        q: "탁심에서 지한기르까지 어떻게 가나요?",
        a: "걸어서 탁심 광장에서 스라셀빌레르 대로를 따라 5분 내려갑니다. M2 지하철이 탁심을 운행하고, F1 푸니쿨라는 카바타슈에서 탁심까지 약 3분에 오릅니다.",
      },
      {
        q: "지한기르는 저녁 식사에 좋은 동네인가요?",
        a: "네. 베요울루의 자리 잡은 식사 동네 중 하나이고, Kardeşler에서 저녁은 전 케밥 메뉴, 메제, 돌 오븐 피데와 라흐마준, 그리고 늦게까지 내는 퀴네페를 뜻합니다.",
      },
      {
        q: "지한기르에서 밤늦게 먹을 수 있나요?",
        a: "Kardeşler에서는 됩니다. 주방은 매일 02:00까지 수프, 케밥, 라흐마준, 디저트를 포함한 전 메뉴를 냅니다.",
      },
    ],
    relatedTitle: "메뉴에서 더",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "지한기르의 터키식 아침" },
      { slug: "late-night-food-taksim", title: "탁심 근처의 심야 음식" },
      { slug: "first-visit-kebab-guide", title: "케밥집 첫 방문: 무엇을 주문할까" },
      { slug: "adana-vs-urfa-kebab", title: "아다나 대 우르파: 차이는 고추" },
    ],
  },
};

export default cihangirGuideTranslations;
