/**
 * Serpme Story Page Translations: 11 Languages
 * Voice: each locale authored from that language's own phrasing family for
 * breakfast and shared-table talk. See
 * ~/workspace/kardesler-geo/native-phrasing-notes.md and story-sources.md.
 * NO prices appear in this file: dish prices render from the live database
 * price map in the page component.
 */

const serpmeTranslations = {
  // ═══════════════════════════════════════════════════════════════
  // ENGLISH
  // ═══════════════════════════════════════════════════════════════
  en: {
    metaTitle: "Serpme Kahvaltı in Cihangir: Turkish Breakfast for Two, 15+ Plates | Kardeşler",
    metaDescription: "Serpme means spread out: the whole Turkish breakfast laid across the table at once in small plates, shared from the middle. Over 15 items for two, served daily 09:00 to 13:00 at Kardeşler in Cihangir.",
    badge: "STORIES FROM THE MENU",
    h1: "Serpme Kahvaltı for Two: the Turkish Breakfast That Takes Over the Table",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Serpme kahvaltı for two at Kardeşler in Cihangir, small plates of cheese, olives, honey, kaymak, eggs and simit spread across the table", caption: "Our serpme for two in Cihangir: more than 15 small plates, eaten from the middle, every day from 09:00 to 13:00." },
    lead: "Serpme comes from serpmek, to scatter or spread out. That is the whole idea of the dish: instead of one plate per person, the entire breakfast is laid across the table at once, in many small plates, and everyone eats from the middle.",
    second: "It is how a Turkish breakfast is meant to be eaten: slowly, together, with a little of everything. At Kardeşler the spread is for two people, with over 15 items, and it is served every day from 09:00 to 13:00.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    sections: [
      {
        title: "A word that is the whole idea",
        paras: [
          "Serpmek means to scatter, to spread out. The name tells you how the meal works: nothing arrives in courses and nothing is plated for one person alone. The cheeses, the olives, the honey and clotted cream, the jams, the simit and the eggs all land on the table together, in small plates, and the table itself becomes the dish.",
          "It is a word you only really understand once you have sat in front of one. The first minute is a small shock of abundance. Then you stop counting the plates and start reaching for the middle, which is exactly how it is supposed to go.",
        ],
      },
      {
        title: "What is on the table",
        paras: [
          "Our serpme is for two people, with over 15 items: cheeses, olives, honey, clotted cream, eggs, jam varieties, simit, and more. Nothing on it is a garnish. Every plate is something you are meant to eat, and every plate is meant to be shared.",
          "The eggs come from the pan, the bread comes warm, and the honey and clotted cream sit side by side the way they always have. It is a big breakfast, but it never feels heavy, because you take a little from each plate and keep going.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Turkish breakfast table at Kardeşler with cheeses, olives, jams, honey and warm bread in small plates", caption: "Cold plates first, warm bread alongside: the table fills before anyone starts eating." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "The eggs",
        paras: [
          "A Turkish breakfast table is judged by its eggs, and the eggs are cooked to order. Menemen is eggs scrambled soft with tomato and pepper. Omlet is plain and simple. Sahanda yumurta is fried eggs in the pan. Sucuklu yumurta brings the spicy sausage in, and kavurmalı yumurta brings diced meat.",
          "Order one to go with the spread or order one on its own. Either way it comes hot from the pan, and it is the part of the table that disappears first.",
        ],
        image: { src: "/images/menemen.webp", alt: "Menemen in its pan at Kardeşler, eggs cooked soft with tomato and pepper", caption: "Menemen comes in the pan it was cooked in, soft, steaming and made to be shared." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "When to come",
        paras: [
          "Breakfast is served every day from 09:00 to 13:00. Come early for the quiet table and the first simit out of the oven, or come late for a slow morning that runs into lunch.",
          "Walk-ins are welcome and no reservation is needed. And if the morning runs long, the full menu is available from 09:00 to 02:00, so the table can keep going after breakfast ends.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Our full breakfast page" },
      },
      {
        title: "Where to find it",
        paras: [
          "Kardeşler Kebap and Breakfast has been in Cihangir since 1998, at Firuzağa Camii Sok. No:1/A, five minutes on foot from Taksim Square. Walk down from the square and you are there before the coffee has gone cold.",
          "The spread is served at the same tables as everything else we make, in the same room, with the same stone oven behind it. Breakfast here is not a separate place. It is the same kitchen, earlier in the day.",
        ],
        link: { slug: "late-night-food-taksim", label: "Eating late near Taksim: our late-night page" },
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        q: "What is serpme kahvaltı and how many people is it for?",
        a: "Serpme Kahvaltı is a traditional Turkish breakfast spread with over 15 items including cheeses, olives, honey, clotted cream, eggs, jam varieties, simit, and more. Our Serpme is served for 2 people.",
      },
      {
        q: "What time is breakfast served?",
        a: "Breakfast is served daily from 09:00 to 13:00. The full menu is available from 09:00 to 02:00.",
      },
      {
        q: "Do I need a reservation?",
        a: "No. Walk-ins are welcome and no reservation is needed.",
      },
      {
        q: "What egg dishes are on the breakfast menu?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta and kavurmalı yumurta. Each is cooked to order, and each can be ordered on its own or with the spread.",
      },
      {
        q: "Where is Kardeşler?",
        a: "At Firuzağa Camii Sok. No:1/A in Cihangir, Beyoğlu, five minutes on foot from Taksim Square. We have been here since 1998.",
      },
    ],
    relatedTitle: "More stories from the menu",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Turkish breakfast in Cihangir: the full guide" },
      { slug: "late-night-food-taksim", title: "Late-night food near Taksim" },
      { slug: "lahmacun-story", title: "Lahmacun: meat with dough" },
      { slug: "kunefe-story", title: "Künefe: Antakya's hot cheese dessert" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // TURKISH
  // ═══════════════════════════════════════════════════════════════
  tr: {
    metaTitle: "Cihangir'de Serpme Kahvaltı: 2 Kişilik, 15'ten Fazla Çeşit | Kardeşler",
    metaDescription: "Serpme, sermekten gelir: bütün kahvaltı bir anda, küçük tabaklarla masanın ortasına kurulur. 2 kişilik, 15'ten fazla çeşit, her gün 09.00 ile 13.00 arasında Kardeşler Cihangir'de.",
    badge: "MENÜDEN HİKÂYELER",
    h1: "2 Kişilik Serpme Kahvaltı: Masayı Kaplayan Türk Kahvaltısı",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Kardeşler Cihangir'de 2 kişilik serpme kahvaltı, masaya yayılmış küçük tabaklarda peynir, zeytin, bal, kaymak, yumurta ve simit", caption: "Cihangir'de 2 kişilik serpme: 15'ten fazla küçük tabak, ortadan yenir, her gün 09.00 ile 13.00 arasında." },
    lead: "Serpme, serpmekten gelir: saçmak, sermek. Yemeğin mantığı da tam olarak bu: kişi başına bir tabak değil, kahvaltının tamamı bir anda, küçük tabaklarla masanın ortasına kurulur ve herkes ortadan yer.",
    second: "Türk kahvaltısı böyle yenir: yavaş yavaş, birlikte, her şeyden azar azar. Kardeşler'de serpme 2 kişiliktir, 15'ten fazla çeşidi vardır ve her gün 09.00 ile 13.00 arasında servis edilir.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    sections: [
      {
        title: "Adı, yemeğin ta kendisi",
        paras: [
          "Serpmek; saçmak, sermek demek. İsim, yemeğin nasıl işlediğini söylüyor: ne sırayla gelir ne de tek kişiye tabaklanır. Peynirler, zeytinler, bal kaymak, reçeller, simit ve yumurtalar hep birlikte, küçük tabaklarla masaya gelir; masanın kendisi tabak olur.",
          "Bu kelimeyi, bir serpmenin karşısına oturmadan tam anlamazsınız. İlk dakika küçük bir bolluk şoku yaşarsınız. Sonra tabakları saymayı bırakıp ortaya uzanmaya başlarsınız; zaten olması gereken de budur.",
        ],
      },
      {
        title: "Masada ne var",
        paras: [
          "Serpmemiz 2 kişiliktir ve 15'ten fazla çeşidi vardır: peynirler, zeytinler, bal, kaymak, yumurta, reçel çeşitleri, simit ve daha fazlası. Üstünde süs diye bir şey yoktur. Her tabak yenmek içindir ve her tabak paylaşılmak içindir.",
          "Yumurta tavadan gelir, ekmek sıcak gelir, bal ile kaymak hep olduğu gibi yan yana durur. Büyük bir kahvaltıdır ama ağır gelmez; çünkü her tabaktan azar azar alır, devam edersiniz.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Kardeşler'de peynirler, zeytinler, reçeller, bal ve sıcak ekmekle küçük tabaklarda Türk kahvaltısı masası", caption: "Önce soğuk tabaklar, yanında sıcak ekmek: kimse başlamadan masa dolar." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Yumurtalar",
        paras: [
          "Türk kahvaltısı yumurtasıyla ölçülür ve yumurtalar sipariş üstüne pişer. Menemen; domates ve biberle yumuşak pişmiş yumurtadır. Omlet sade ve basittir. Sahanda yumurta tavada kızarmış yumurtadır. Sucuklu yumurtada baharatlı sucuk, kavurmalı yumurtada kavrulmuş et vardır.",
          "Serpmenin yanına bir tane söyleyin ya da tek başına söyleyin. Her hâlükârda tavadan sıcak gelir ve masada ilk biten de odur.",
        ],
        image: { src: "/images/menemen.webp", alt: "Kardeşler'de tavasında menemen, domates ve biberle yumuşak pişmiş yumurta", caption: "Menemen piştiği tavayla gelir; yumuşak, buharı üstünde ve paylaşmak için." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Ne zaman gelmeli",
        paras: [
          "Kahvaltı her gün 09.00 ile 13.00 arasında servis edilir. Erken gelin, sakin masayı ve fırından ilk çıkan simidi yakalayın; ya da geç gelin, öğlene uzanan yavaş bir sabah yaşayın.",
          "Rezervasyonsuz gelebilirsiniz; çat kapı gelmek serbesttir. Sabah uzarsa dert değil: tam menü 09.00'dan 02.00'ye kadar açıktır, kahvaltı bitse bile masa devam eder.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Kahvaltı sayfamızın tamamı" },
      },
      {
        title: "Nerede",
        paras: [
          "Kardeşler Kebap ve Kahvaltı, 1998'den beri Cihangir'de; Firuzağa Camii Sok. No:1/A, Taksim Meydanı'na beş dakika yürüme mesafesinde. Meydandan aşağı inin, kahveniz soğumadan varırsınız.",
          "Serpme, diğer her şeyle aynı masalarda, aynı salonda, arkasında aynı taş fırınla servis edilir. Buradaki kahvaltı ayrı bir yer değildir; aynı mutfaktır, günün erken saatlerinde.",
        ],
        link: { slug: "late-night-food-taksim", label: "Taksim'de gece yemek: gece sayfamız" },
      },
    ],
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      {
        q: "Serpme kahvaltı nedir, kaç kişiliktir?",
        a: "Serpme Kahvaltı, peynir, zeytin, bal-kaymak, reçel çeşitleri, yumurta, simit ve daha fazlasını içeren 15'ten fazla çeşitli geleneksel Türk kahvaltısıdır. Serpme kahvaltımız 2 kişiliktir.",
      },
      {
        q: "Kahvaltı saat kaçta servis ediliyor?",
        a: "Kahvaltı her gün 09.00 ile 13.00 arasında servis edilir. Tam menü 09.00'dan 02.00'ye kadar açıktır.",
      },
      {
        q: "Rezervasyon gerekli mi?",
        a: "Hayır. Rezervasyonsuz gelebilirsiniz; çat kapı gelmek serbesttir.",
      },
      {
        q: "Kahvaltı menüsünde hangi yumurta çeşitleri var?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta ve kavurmalı yumurta. Hepsi sipariş üstüne pişer; serpmenin yanına ya da tek başına söyleyebilirsiniz.",
      },
      {
        q: "Kardeşler nerede?",
        a: "Cihangir, Beyoğlu'nda, Firuzağa Camii Sok. No:1/A adresinde; Taksim Meydanı'na beş dakika yürüme mesafesinde. 1998'den beri buradayız.",
      },
    ],
    relatedTitle: "Menüden başka hikâyeler",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Cihangir'de Türk kahvaltısı: tam rehber" },
      { slug: "late-night-food-taksim", title: "Taksim'de gece yemeği" },
      { slug: "lahmacun-story", title: "Lahmacun: et ve hamur" },
      { slug: "kunefe-story", title: "Künefe: Antakya'nın sıcak peynirli tatlısı" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ARABIC
  // ═══════════════════════════════════════════════════════════════
  ar: {
    metaTitle: "سربمه كهفالتي في جيهانكير: إفطار تركي لشخصين، أكثر من 15 صنفًا | كارديشلر",
    metaDescription: "سربمه تعني مبسوط ومفروش: الإفطار التركي كله يُفرش على الطاولة دفعة واحدة في أطباق صغيرة، ويُؤكل من الوسط. أكثر من 15 صنفًا لشخصين، يوميًا من 09:00 إلى 13:00 في كارديشلر جيهانكير.",
    badge: "حكايات من المنيو",
    h1: "سربمه كهفالتي لشخصين: الإفطار التركي الذي يستولي على الطاولة",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "سربمه كهفالتي لشخصين عند كارديشلر في جيهانكير، أطباق صغيرة من الجبن والزيتون والعسل والقشطة والبيض والسميت مفروشة على الطاولة", caption: "سربمه لشخصين في جيهانكير: أكثر من 15 طبقًا صغيرًا يؤكل من الوسط، كل يوم من التاسعة حتى الواحدة." },
    lead: "سربمه من الفعل التركي سربمك، أي يفرش وينثر. وهذه فكرة الطبق كلها: بدل طبق لكل شخص، يُفرش الإفطار كله على الطاولة دفعة واحدة، في أطباق صغيرة كثيرة، ويأكل الجميع من الوسط.",
    second: "هكذا يُؤكل الإفطار التركي: ببطء، معًا، وقليل من كل شيء. عند كارديشلر تكفي السربمه شخصين، فيها أكثر من 15 صنفًا، وتُقدم كل يوم من التاسعة صباحًا حتى الواحدة ظهرًا.",
    btnMenu: "اكتشف المنيو",
    btnDirections: "الاتجاهات",
    sections: [
      {
        title: "اسم هو الفكرة كلها",
        paras: [
          "سربمك يعني أن تفرش وأن تنثر. والاسم يخبرك كيف يعمل الطبق: لا أطباق تصل تباعًا ولا طبق يُقدَّم لشخص واحد وحده. الأجبان والزيتون والعسل والقشطة والمربيات والسميت والبيض، كلها تصل معًا إلى الطاولة في أطباق صغيرة، وتصبح الطاولة نفسها هي الطبق.",
          "هذه الكلمة لا تفهمها حقًا إلا حين تجلس أمام مائدة سربمه. الدقيقة الأولى صدمة صغيرة من الوفرة، ثم تتوقف عن عدّ الأطباق وتبدأ بالمدّ نحو الوسط، وهذا بالضبط ما يجب أن يحدث.",
        ],
      },
      {
        title: "ماذا على الطاولة؟",
        paras: [
          "سربمه عندنا تكفي شخصين وتضم أكثر من 15 صنفًا: أجبان وزيتون وعسل وقشطة وبيض وأنواع مربى وسميت وغيرها. ولا شيء فيها للزينة. كل طبق موجود لتأكله، وكل طبق موجود لتتشاركه.",
          "البيض يأتي من المقلاة، والخبز يأتي ساخنًا، والعسل والقشطة يجلسان جنبًا إلى جنب كما كانا دائمًا. إفطار كبير، لكنه لا يثقل أبدًا، لأنك تأخذ قليلًا من كل طبق وتواصل.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "طاولة إفطار تركي عند كارديشلر فيها أجبان وزيتون ومربيات وعسل وخبز ساخن في أطباق صغيرة", caption: "الأطباق الباردة أولًا والخبز الساخن بجانبها: تمتلئ الطاولة قبل أن يبدأ أحد." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "البيض",
        paras: [
          "مائدة الإفطار التركي تُقاس ببيضها، والبيض يُطهى عند الطلب. المينيمين بيض يُطهى طريًا مع الطماطم والفلفل. الأومليت بسيط وسادة. صحن البيض المقلي يُقدَّم في المقلاة. وبيض السجق يجلب السجق الحار، وبيض الكاورما يجلب اللحم المقطع.",
          "اطلب واحدًا مع السربمه أو اطلبه وحده. في الحالتين يصل ساخنًا من المقلاة، وهو أول ما يختفي عن الطاولة.",
        ],
        image: { src: "/images/menemen.webp", alt: "مينيمين في مقلاته عند كارديشلر، بيض مطهو طريًا مع الطماطم والفلفل", caption: "المينيمين يصل في المقلاة التي طُهي فيها، طريًا يتصاعد بخاره ومصنوعًا للمشاركة." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "متى تأتي؟",
        paras: [
          "الإفطار يُقدَّم كل يوم من التاسعة صباحًا حتى الواحدة ظهرًا. تعال مبكرًا لتجد طاولة هادئة وأول سميت يخرج من الفرن، أو تعال متأخرًا لتعيش صباحًا بطيئًا يمتد حتى الغداء.",
          "تفضّلوا في أي وقت، من دون حجز. وإن طال الصباح فلا مشكلة: المنيو الكامل متاح من التاسعة صباحًا حتى الثانية فجرًا، فتبقى الطاولة عامرة بعد انتهاء الإفطار.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "صفحة الإفطار الكاملة" },
      },
      {
        title: "أين تجدها؟",
        paras: [
          "كارديشلر كباب وإفطار في جيهانكير منذ 1998، في شارع فيروز آغا جامي رقم 1/أ، على بعد خمس دقائق مشيًا من ميدان تقسيم. انزل من الميدان وستصل قبل أن تبرد قهوتك.",
          "تُقدَّم السربمه على الطاولات نفسها التي تُقدَّم عليها بقية أطباقنا، في القاعة نفسها، وخلفها الفرن الحجري نفسه. الإفطار هنا ليس مكانًا منفصلًا؛ إنه المطبخ نفسه في ساعات الصباح الأولى.",
        ],
        link: { slug: "late-night-food-taksim", label: "طعام آخر الليل قرب تقسيم: صفحتنا الليلية" },
      },
    ],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "ما هو سربمه كهفالتي وكم شخص يكفي؟",
        a: "سربمه كهفالتي هو إفطار تركي تقليدي يضم أكثر من 15 صنفاً منها الأجبان والزيتون والعسل والقشطة والبيض والمربيات والسميت وغيرها. إفطارنا يكفي لشخصين.",
      },
      {
        q: "متى يُقدَّم الإفطار؟",
        a: "يُقدَّم الإفطار يوميًا من التاسعة صباحًا حتى الواحدة ظهرًا. والمنيو الكامل متاح من التاسعة صباحًا حتى الثانية فجرًا.",
      },
      {
        q: "هل أحتاج إلى حجز؟",
        a: "لا. تفضّلوا في أي وقت، من دون حجز.",
      },
      {
        q: "ما أطباق البيض في منيو الإفطار؟",
        a: "مينيمين وأومليت وصحن البيض المقلي وبيض السجق وبيض الكاورما. كلها تُطهى عند الطلب، ويمكن طلبها مع السربمه أو وحدها.",
      },
      {
        q: "أين يقع كارديشلر؟",
        a: "في شارع فيروز آغا جامي رقم 1/أ في جيهانكير، بيوغلو، على بعد خمس دقائق مشيًا من ميدان تقسيم. ونحن هنا منذ 1998.",
      },
    ],
    relatedTitle: "حكايات أخرى من المنيو",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "الإفطار التركي في جيهانكير: الدليل الكامل" },
      { slug: "late-night-food-taksim", title: "طعام آخر الليل قرب تقسيم" },
      { slug: "lahmacun-story", title: "لحم بعجين: لحم وعجين" },
      { slug: "kunefe-story", title: "الكنافة: حلوى هاتاي بالجبن الساخن" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // RUSSIAN
  // ═══════════════════════════════════════════════════════════════
  ru: {
    metaTitle: "Серпме кахвалты в Джихангире: турецкий завтрак на двоих, 15+ тарелок | Kardeşler",
    metaDescription: "Серпме значит «расставленный»: весь турецкий завтрак сразу на столе, в маленьких тарелках, едят из середины. Больше 15 позиций на двоих, ежедневно с 09:00 до 13:00 в Kardeşler в Джихангире.",
    badge: "ИСТОРИИ ИЗ МЕНЮ",
    h1: "Серпме кахвалты на двоих: турецкий завтрак, который занимает весь стол",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Серпме кахвалты на двоих в Kardeşler в Джихангире, маленькие тарелки с сыром, оливками, мёдом, каймаком, яйцами и симитом по всему столу", caption: "Наш серпме на двоих в Джихангире: больше 15 маленьких тарелок, едят из середины, каждый день с 09:00 до 13:00." },
    lead: "Серпме идёт от глагола серпмек, расставлять, рассыпать. В этом и вся суть блюда: вместо тарелки на каждого весь завтрак сразу расставляют по столу в маленьких тарелках, и все едят из середины.",
    second: "Так и едят турецкий завтрак: медленно, вместе, понемногу от всего. У нас в Kardeşler серпме рассчитан на двоих, в нём больше 15 позиций, и подают его каждый день с 09:00 до 13:00.",
    btnMenu: "Смотреть меню",
    btnDirections: "Как добраться",
    sections: [
      {
        title: "Слово, в котором вся суть",
        paras: [
          "Серпмек значит рассыпать, расставлять. Имя само говорит, как устроен обед: ничего не приносят по очереди и ничего не сервируют на одного. Сыры, оливки, мёд и каймак, джемы, симит и яйца появляются на столе все сразу, в маленьких тарелках, и сам стол становится блюдом.",
          "Это слово по-настоящему понимаешь, только сев за такой стол. Первая минута: маленькое потрясение от изобилия. Потом перестаёшь считать тарелки и начинаешь тянуться к середине, а это именно то, как всё и должно идти.",
        ],
      },
      {
        title: "Что на столе",
        paras: [
          "Наш серпме рассчитан на двоих и включает больше 15 позиций: сыры, оливки, мёд, каймак, яйца, джемы, симит и многое другое. Здесь нет ничего для украшения. Каждая тарелка для того, чтобы её съели, и каждая для того, чтобы её разделили.",
          "Яйца идут со сковороды, хлеб подают тёплым, а мёд и каймак стоят рядом, как стояли всегда. Завтрак большой, но тяжёлым не кажется, потому что от каждой тарелки берёшь понемногу и продолжаешь.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Стол турецкого завтрака в Kardeşler: сыры, оливки, джемы, мёд и тёплый хлеб в маленьких тарелках", caption: "Сначала холодные тарелки и тёплый хлеб рядом: стол заполняется до того, как кто-то начнёт есть." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Яйца",
        paras: [
          "Турецкий завтрак судят по яйцам, а яйца готовят под заказ. Менемен: яйца, мягко взбитые с помидором и перцем. Омлет: простой и без лишнего. Саханда юмурта: жареные яйца в сковороде. Суджуклу юмурта: с острой колбасой суджук, а кавурмалы юмурта: с тушёным мясом.",
          "Закажите одно к серпме или одно само по себе. В любом случае оно придёт горячим со сковороды, и именно оно исчезает со стола первым.",
        ],
        image: { src: "/images/menemen.webp", alt: "Менемен в своей сковороде в Kardeşler, яйца, мягко приготовленные с помидором и перцем", caption: "Менемен приходит в сковороде, в которой готовился: мягкий, парящий и созданный, чтобы делиться." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Когда приходить",
        paras: [
          "Завтрак подают каждый день с 09:00 до 13:00. Приходите пораньше ради тихого столика и первого симита из печи или попозже ради медленного утра, переходящего в обед.",
          "Заходите просто так, без брони. А если утро затянется, не беда: полное меню работает с 09:00 до двух ночи, так что стол продолжается и после завтрака.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Наша полная страница завтрака" },
      },
      {
        title: "Где это",
        paras: [
          "Kardeşler Кебаб и Завтрак в Джихангире с 1998 года, на Дефтердар Йокушу 1/А, в пяти минутах ходьбы от площади Таксим. Спуститесь от площади, и вы на месте раньше, чем остынет кофе.",
          "Серпме подают за теми же столами, что и всё остальное, в том же зале, с той же каменной печью за спиной. Завтрак здесь не отдельное место. Это та же кухня, только раньше утром.",
        ],
        link: { slug: "late-night-food-taksim", label: "Еда после полуночи у Таксима: наша ночная страница" },
      },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Что такое серпме кахвалты и на сколько он человек?",
        a: "Серпме кахвалты: традиционный турецкий завтрак с более чем 15 позициями: сыры, оливки, мёд, каймак, яйца, джемы, симит и многое другое. Наш серпме рассчитан на 2 персоны.",
      },
      {
        q: "Во сколько подают завтрак?",
        a: "Завтрак подают ежедневно с 09:00 до 13:00. Полное меню доступно с 09:00 до двух ночи.",
      },
      {
        q: "Нужно ли бронировать?",
        a: "Нет. Заходите просто так, без брони.",
      },
      {
        q: "Какие яичные блюда в меню завтрака?",
        a: "Менемен, омлет, саханда юмурта, суджуклу юмурта и кавурмалы юмурта. Каждое готовят под заказ, можно заказать к серпме или отдельно.",
      },
      {
        q: "Где находится Kardeşler?",
        a: "На Дефтердар Йокушу 1/А в Джихангире, Бейоглу, в пяти минутах ходьбы от площади Таксим. Мы здесь с 1998 года.",
      },
    ],
    relatedTitle: "Ещё истории из меню",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Турецкий завтрак в Джихангире: полный гид" },
      { slug: "late-night-food-taksim", title: "Ночная еда у Таксима" },
      { slug: "lahmacun-story", title: "Лахмаджун: мясо с тестом" },
      { slug: "kunefe-story", title: "Кюнефе: горячий сырный десерт из Антакьи" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // PERSIAN
  // ═══════════════════════════════════════════════════════════════
  fa: {
    metaTitle: "سرپمه کهوالتی در جهانگیر: صبحانه ترکی برای دو نفر، بیش از ۱۵ بشقاب | کاردشلر",
    metaDescription: "سرپمه یعنی پهن‌شده: کل صبحانه ترکی یک‌جا روی میز، در بشقاب‌های کوچک، و همه از وسط می‌خورند. بیش از ۱۵ مورد برای دو نفر، هر روز از ۹ تا ۱۳ در کاردشلر جهانگیر.",
    badge: "داستان‌هایی از منو",
    h1: "سرپمه کهوالتی برای دو نفر: صبحانه ترکی که کل میز را می‌گیرد",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "سرپمه کهوالتی برای دو نفر در کاردشلر جهانگیر، بشقاب‌های کوچک پنیر، زیتون، عسل، قیماق، تخم‌مرغ و سمیت پهن‌شده روی میز", caption: "سرپمه دو نفره ما در جهانگیر: بیش از ۱۵ بشقاب کوچک که از وسط خورده می‌شود، هر روز از ساعت ۹ تا ۱۳." },
    lead: "سرپمه از فعل سرپمک می‌آید، یعنی پهن کردن و پراکندن. و همین تمام منطق غذاست: به جای یک بشقاب برای هر نفر، کل صبحانه یک‌جا، در بشقاب‌های کوچک، روی میز چیده می‌شود و همه از وسط می‌خورند.",
    second: "صبحانه ترکی همین‌طور خورده می‌شود: آرام، با هم، و کمی از همه‌چیز. سرپمه ما برای دو نفر است، بیش از ۱۵ مورد دارد و هر روز از ساعت ۹ تا ۱۳ سرو می‌شود.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیر دسترسی",
    sections: [
      {
        title: "کلمه‌ای که خود منطق غذاست",
        paras: [
          "سرپمک یعنی پهن کردن، پراکندن. اسم خودش می‌گوید غذا چطور کار می‌کند: نه چیزی نوبتی می‌آید و نه چیزی فقط برای یک نفر بشقاب می‌شود. پنیرها و زیتون‌ها و عسل و قیماق و مرباها و سمیت و تخم‌مرغ‌ها همه با هم، در بشقاب‌های کوچک، روی میز می‌آیند و خود میز می‌شود بشقاب.",
          "این کلمه را واقعاً وقتی می‌فهمی که جلوی یک سرپمه نشسته باشی. دقیقه اول یک شوک کوچک از فراوانی است. بعد شمردن بشقاب‌ها را رها می‌کنی و دست به وسط میز دراز می‌کنی؛ دقیقاً همان کاری که باید بکنی.",
        ],
      },
      {
        title: "روی میز چه هست؟",
        paras: [
          "سرپمه ما برای دو نفر است و بیش از ۱۵ مورد دارد: پنیرها، زیتون‌ها، عسل، قیماق، تخم‌مرغ، انواع مربا، سمیت و بیشتر. هیچ‌چیز روی آن برای تزئین نیست. هر بشقاب برای خوردن است و هر بشقاب برای شریک شدن.",
          "تخم‌مرغ از تابه می‌آید، نان گرم می‌آید و عسل و قیماق مثل همیشه کنار هم می‌نشینند. صبحانه بزرگی است، اما سنگین حس نمی‌شود؛ چون از هر بشقاب کمی برمی‌داری و ادامه می‌دهی.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "میز صبحانه ترکی در کاردشلر با پنیرها، زیتون‌ها، مرباها، عسل و نان گرم در بشقاب‌های کوچک", caption: "اول بشقاب‌های سرد و نان گرم کنارشان: میز پیش از شروع خوردن پر می‌شود." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "تخم‌مرغ‌ها",
        paras: [
          "صبحانه ترکی را با تخم‌مرغش می‌سنجند و تخم‌مرغ‌ها به سفارش پخته می‌شوند. منمن تخم‌مرغی است که با گوجه و فلفل نرم پخته می‌شود. املت ساده و بی‌ادعاست. ساهاندا یومورتا تخم‌مرغ سرخ‌شده در تابه است. سوچوکلو یومورتا سوسیس تند دارد و کاوورمالی یومورتا گوشت تفت‌داده.",
          "یکی را کنار سرپمه سفارش بده یا تنها سفارش بده. به هر حال داغ از تابه می‌آید و اولین چیزی است که از روی میز ناپدید می‌شود.",
        ],
        image: { src: "/images/menemen.webp", alt: "منمن در تابه خودش در کاردشلر، تخم‌مرغی که با گوجه و فلفل نرم پخته شده است", caption: "منمن با همان تابه‌ای می‌آید که در آن پخته شده: نرم، بخارکنان و ساخته‌شده برای شریک شدن." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "کی بیاییم؟",
        paras: [
          "صبحانه هر روز از ساعت ۹ تا ۱۳ سرو می‌شود. زود بیایید تا میز آرام و اولین سمیت از تنور را بگیرید، یا دیر بیایید تا صبحی آرام داشته باشید که تا ناهار کش می‌آید.",
          "بدون رزرو سر بزنید؛ خوش‌آمدید. و اگر صبح کش آمد، اشکالی ندارد: منوی کامل از ۹ صبح تا ۲ بامداد باز است، پس میز بعد از پایان صبحانه هم ادامه دارد.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "صفحه کامل صبحانه ما" },
      },
      {
        title: "کجاست؟",
        paras: [
          "کاردشلر کباب و صبحانه از ۱۹۹۸ در جهانگیر است، خیابان فیروزآقا جامی شماره ۱/آ، پنج دقیقه پیاده تا میدان تقسیم. از میدان پایین بیایید؛ پیش از سرد شدن قهوه‌تان رسیده‌اید.",
          "سرپمه روی همان میزهایی سرو می‌شود که بقیه غذاهایمان، در همان سالن، با همان تنور سنگی پشت سر. صبحانه اینجا جای جداگانه‌ای نیست؛ همان آشپزخانه است، فقط زودتر در روز.",
        ],
        link: { slug: "late-night-food-taksim", label: "غذای بعد از نیمه‌شب نزدیک تقسیم: صفحه شبانه ما" },
      },
    ],
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      {
        q: "سرپمه کهوالتی چیست و برای چند نفر است؟",
        a: "سرپمه کهوالتی صبحانه سنتی ترکی است با بیش از ۱۵ مورد شامل پنیرها، زیتون‌ها، عسل، قیماق، تخم‌مرغ، انواع مربا، سمیت و بیشتر. سرپمه ما برای دو نفر است.",
      },
      {
        q: "صبحانه چه ساعتی سرو می‌شود؟",
        a: "صبحانه هر روز از ساعت ۹ تا ۱۳ سرو می‌شود. منوی کامل از ۹ صبح تا ۲ بامداد در دسترس است.",
      },
      {
        q: "رزرو لازم است؟",
        a: "نه. بدون رزرو سر بزنید.",
      },
      {
        q: "در منوی صبحانه چه غذاهای تخم‌مرغی هست؟",
        a: "منمن، املت، ساهاندا یومورتا، سوچوکلو یومورتا و کاوورمالی یومورتا. هرکدام به سفارش پخته می‌شوند و می‌شود کنار سرپمه یا تنها سفارششان داد.",
      },
      {
        q: "کاردشلر کجاست؟",
        a: "در خیابان فیروزآقا جامی شماره ۱/آ در جهانگیر، بی‌اوغلو، پنج دقیقه پیاده تا میدان تقسیم. از ۱۹۹۸ اینجا هستیم.",
      },
    ],
    relatedTitle: "داستان‌های دیگر از منو",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "صبحانه ترکی در جهانگیر: راهنمای کامل" },
      { slug: "late-night-food-taksim", title: "غذای آخر شب نزدیک تقسیم" },
      { slug: "lahmacun-story", title: "لاهماجون: گوشت با خمیر" },
      { slug: "kunefe-story", title: "کنافه: دسر داغ پنیری آنتاکیا" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // FRENCH
  // ═══════════════════════════════════════════════════════════════
  fr: {
    metaTitle: "Serpme Kahvaltı à Cihangir : petit-déjeuner turc pour deux, plus de 15 assiettes | Kardeşler",
    metaDescription: "Serpme veut dire étalé : tout le petit-déjeuner turc posé sur la table d'un coup, en petites assiettes, à partager depuis le milieu. Plus de 15 plats pour deux, tous les jours de 9 h à 13 h chez Kardeşler à Cihangir.",
    badge: "HISTOIRES DU MENU",
    h1: "Serpme Kahvaltı pour deux : le petit-déjeuner turc qui prend toute la table",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Serpme kahvaltı pour deux chez Kardeşler à Cihangir, petites assiettes de fromage, olives, miel, kaymak, œufs et simit étalées sur la table", caption: "Notre serpme pour deux à Cihangir : plus de 15 petites assiettes, mangées depuis le milieu, tous les jours de 9 h à 13 h." },
    lead: "Serpme vient de serpmek, étaler, répandre. C'est toute l'idée du plat : au lieu d'une assiette par personne, tout le petit-déjeuner est posé sur la table d'un coup, en petites assiettes, et tout le monde se sert depuis le milieu.",
    second: "C'est comme ça que se mange un petit-déjeuner turc : lentement, ensemble, un peu de tout. Chez Kardeşler, le serpme est pour deux personnes, avec plus de 15 plats, et il est servi tous les jours de 9 h à 13 h.",
    btnMenu: "Découvrir le menu",
    btnDirections: "Itinéraire",
    sections: [
      {
        title: "Un mot qui est toute l'idée",
        paras: [
          "Serpmek veut dire étaler, répandre. Le nom dit comment le repas fonctionne : rien n'arrive en plusieurs services et rien n'est dressé pour une seule personne. Les fromages, les olives, le miel et le kaymak, les confitures, le simit et les œufs arrivent ensemble sur la table, en petites assiettes, et la table elle-même devient le plat.",
          "C'est un mot qu'on ne comprend vraiment qu'une fois assis devant un serpme. La première minute est un petit choc d'abondance. Puis on arrête de compter les assiettes et on commence à se servir au milieu, ce qui est exactement comme il faut.",
        ],
      },
      {
        title: "Ce qu'il y a sur la table",
        paras: [
          "Notre serpme est pour deux personnes, avec plus de 15 plats : fromages, olives, miel, kaymak, œufs, confitures, simit, et plus encore. Rien n'est là pour décorer. Chaque assiette est faite pour être mangée, et chaque assiette est faite pour être partagée.",
          "Les œufs sortent de la poêle, le pain arrive chaud, et le miel et le kaymak sont côte à côte, comme toujours. C'est un grand petit-déjeuner, mais il ne pèse jamais, parce qu'on prend un peu de chaque assiette et on continue.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Table de petit-déjeuner turc chez Kardeşler avec fromages, olives, confitures, miel et pain chaud en petites assiettes", caption: "Les assiettes froides d'abord, le pain chaud à côté : la table se remplit avant que quiconque commence." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Les œufs",
        paras: [
          "Une table de petit-déjeuner turc se juge à ses œufs, et les œufs sont cuisinés à la commande. Le menemen, ce sont des œufs brouillés doucement avec tomate et poivron. L'omlet est simple et sans façon. Le sahanda yumurta, ce sont des œufs frits à la poêle. Le sucuklu yumurta amène la saucisse épicée, et le kavurmalı yumurta la viande en dés.",
          "Commandez-en un avec le serpme, ou un tout seul. Dans tous les cas il arrive chaud de la poêle, et c'est la partie de la table qui disparaît en premier.",
        ],
        image: { src: "/images/menemen.webp", alt: "Menemen dans sa poêle chez Kardeşler, œufs cuits doucement avec tomate et poivron", caption: "Le menemen arrive dans la poêle où il a cuit, souple, fumant et fait pour être partagé." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Quand venir",
        paras: [
          "Le petit-déjeuner est servi tous les jours de 9 h à 13 h. Venez tôt pour la table calme et le premier simit sorti du four, ou venez tard pour un matin lent qui glisse vers le déjeuner.",
          "Sans réservation, entrez. Et si le matin s'éternise, pas de souci : la carte complète est servie de 9 h à 2 h du matin, donc la table continue après la fin du petit-déjeuner.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Notre page petit-déjeuner complète" },
      },
      {
        title: "Où le trouver",
        paras: [
          "Kardeşler Kebap et Petit-déjeuner est à Cihangir depuis 1998, au Firuzağa Camii Sok. No:1/A, à cinq minutes à pied de la place Taksim. Descendez de la place et vous y êtes avant que le café refroidisse.",
          "Le serpme est servi aux mêmes tables que tout le reste, dans la même salle, avec le même four en pierre derrière. Le petit-déjeuner ici n'est pas un lieu à part. C'est la même cuisine, plus tôt dans la journée.",
        ],
        link: { slug: "late-night-food-taksim", label: "Manger tard près de Taksim : notre page de nuit" },
      },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Qu'est-ce que le serpme kahvaltı, et pour combien de personnes ?",
        a: "Le Serpme Kahvaltı est un petit-déjeuner turc traditionnel avec plus de 15 plats : fromages, olives, miel, kaymak, œufs, confitures, simit et plus encore. Notre Serpme est servi pour 2 personnes.",
      },
      {
        q: "À quelle heure est servi le petit-déjeuner ?",
        a: "Le petit-déjeuner est servi tous les jours de 9 h à 13 h. La carte complète est disponible de 9 h à 2 h du matin.",
      },
      {
        q: "Faut-il réserver ?",
        a: "Non. Sans réservation, entrez.",
      },
      {
        q: "Quels plats aux œufs sont à la carte du petit-déjeuner ?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta et kavurmalı yumurta. Chacun est cuisiné à la commande, et chacun peut se commander seul ou avec le serpme.",
      },
      {
        q: "Où est Kardeşler ?",
        a: "Au Firuzağa Camii Sok. No:1/A à Cihangir, Beyoğlu, à cinq minutes à pied de la place Taksim. Nous sommes là depuis 1998.",
      },
    ],
    relatedTitle: "D'autres histoires du menu",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Le petit-déjeuner turc à Cihangir : le guide complet" },
      { slug: "late-night-food-taksim", title: "Manger tard près de Taksim" },
      { slug: "lahmacun-story", title: "Lahmacun : de la viande sur une pâte" },
      { slug: "kunefe-story", title: "Künefe : le dessert chaud au fromage d'Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // GERMAN
  // ═══════════════════════════════════════════════════════════════
  de: {
    metaTitle: "Serpme Kahvaltı in Cihangir: türkisches Frühstück für zwei, über 15 Teller | Kardeşler",
    metaDescription: "Serpme heißt ausgebreitet: das ganze türkische Frühstück auf einmal auf dem Tisch, in kleinen Tellern, geteilt aus der Mitte. Über 15 Gerichte für zwei, täglich 09:00 bis 13:00 bei Kardeşler in Cihangir.",
    badge: "GESCHICHTEN VON DER KARTE",
    h1: "Serpme Kahvaltı für zwei: das türkische Frühstück, das den ganzen Tisch übernimmt",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Serpme Kahvaltı für zwei bei Kardeşler in Cihangir, kleine Teller mit Käse, Oliven, Honig, Kaymak, Eiern und Simit über den Tisch ausgebreitet", caption: "Unser Serpme für zwei in Cihangir: über 15 kleine Teller, aus der Mitte gegessen, jeden Tag von 09:00 bis 13:00 Uhr." },
    lead: "Serpme kommt von serpmek, ausbreiten, verstreuen. Das ist die ganze Idee des Gerichts: Statt eines Tellers pro Person wird das ganze Frühstück auf einmal auf den Tisch gestellt, in vielen kleinen Tellern, und alle essen aus der Mitte.",
    second: "So isst man ein türkisches Frühstück: langsam, zusammen, von allem ein bisschen. Bei Kardeşler ist das Serpme für zwei Personen, mit über 15 Gerichten, und es wird jeden Tag von 09:00 bis 13:00 serviert.",
    btnMenu: "Speisekarte entdecken",
    btnDirections: "Anfahrt",
    sections: [
      {
        title: "Ein Wort, das die ganze Idee ist",
        paras: [
          "Serpmek heißt ausbreiten, verstreuen. Der Name sagt, wie das Essen funktioniert: Nichts kommt in Gängen, und nichts wird für eine Person allein angerichtet. Käse, Oliven, Honig und Kaymak, Marmeladen, Simit und Eier kommen alle zusammen auf den Tisch, in kleinen Tellern, und der Tisch selbst wird zum Teller.",
          "Dieses Wort versteht man erst richtig, wenn man einmal vor einem Serpme gesessen hat. Die erste Minute ist ein kleiner Schock der Fülle. Dann hört man auf, die Teller zu zählen, und greift in die Mitte, und genau so soll es sein.",
        ],
      },
      {
        title: "Was auf dem Tisch steht",
        paras: [
          "Unser Serpme ist für zwei Personen, mit über 15 Gerichten: Käse, Oliven, Honig, Kaymak, Eier, Marmeladensorten, Simit und mehr. Nichts davon ist Deko. Jeder Teller ist zum Essen da, und jeder Teller ist zum Teilen da.",
          "Die Eier kommen aus der Pfanne, das Brot kommt warm, und Honig und Kaymak stehen nebeneinander, wie sie es immer getan haben. Es ist ein großes Frühstück, aber es liegt nie schwer, weil man von jedem Teller ein bisschen nimmt und weitermacht.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Türkischer Frühstückstisch bei Kardeşler mit Käse, Oliven, Marmeladen, Honig und warmem Brot in kleinen Tellern", caption: "Zuerst die kalten Teller, warmes Brot daneben: Der Tisch füllt sich, bevor jemand anfängt." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Die Eier",
        paras: [
          "Ein türkischer Frühstückstisch wird an seinen Eiern gemessen, und die Eier werden auf Bestellung zubereitet. Menemen sind Eier, weich gerührt mit Tomate und Paprika. Omlet ist schlicht und einfach. Sahanda Yumurta sind Spiegeleier aus der Pfanne. Sucuklu Yumurta bringt die würzige Sucuk-Wurst dazu, und Kavurmalı Yumurta gewürfeltes Fleisch.",
          "Bestellen Sie eines zum Serpme dazu oder eines für sich allein. So oder so kommt es heiß aus der Pfanne, und es ist der Teil des Tisches, der als Erster verschwindet.",
        ],
        image: { src: "/images/menemen.webp", alt: "Menemen in seiner Pfanne bei Kardeşler, Eier weich gekocht mit Tomate und Paprika", caption: "Menemen kommt in der Pfanne, in der es gekocht wurde: weich, dampfend und zum Teilen gemacht." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Wann man kommen sollte",
        paras: [
          "Frühstück gibt es jeden Tag von 09:00 bis 13:00. Kommen Sie früh für den ruhigen Tisch und den ersten Simit aus dem Ofen, oder kommen Sie spät für einen langsamen Morgen, der ins Mittagessen übergeht.",
          "Einfach reinkommen, ohne Reservierung. Und wenn der Morgen länger wird, kein Problem: Die volle Karte gibt es von 09:00 bis 02:00 Uhr, der Tisch geht also auch nach dem Frühstück weiter.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Unsere komplette Frühstücksseite" },
      },
      {
        title: "Wo man es findet",
        paras: [
          "Kardeşler Kebap und Frühstück ist seit 1998 in Cihangir, Firuzağa Camii Sok. Nr. 1/A, fünf Gehminuten vom Taksim-Platz. Gehen Sie vom Platz herunter, und Sie sind da, bevor der Kaffee kalt wird.",
          "Das Serpme wird an denselben Tischen serviert wie alles andere, im selben Raum, mit demselben Steinofen dahinter. Das Frühstück hier ist kein eigener Ort. Es ist dieselbe Küche, nur früher am Tag.",
        ],
        link: { slug: "late-night-food-taksim", label: "Spät essen am Taksim: unsere Nachtseite" },
      },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Was ist Serpme Kahvaltı, und für wie viele Personen ist es?",
        a: "Serpme Kahvaltı ist ein traditionelles türkisches Frühstück mit über 15 Gerichten: Käse, Oliven, Honig, Kaymak, Eier, Marmeladensorten, Simit und mehr. Unser Serpme wird für 2 Personen serviert.",
      },
      {
        q: "Wann wird das Frühstück serviert?",
        a: "Frühstück gibt es täglich von 09:00 bis 13:00. Die volle Karte ist von 09:00 bis 02:00 Uhr verfügbar.",
      },
      {
        q: "Brauche ich eine Reservierung?",
        a: "Nein. Einfach reinkommen, ohne Reservierung.",
      },
      {
        q: "Welche Eiergerichte stehen auf der Frühstückskarte?",
        a: "Menemen, Omlet, Sahanda Yumurta, Sucuklu Yumurta und Kavurmalı Yumurta. Jedes wird auf Bestellung zubereitet und kann zum Serpme dazu oder allein bestellt werden.",
      },
      {
        q: "Wo ist Kardeşler?",
        a: "Firuzağa Camii Sok. Nr. 1/A in Cihangir, Beyoğlu, fünf Gehminuten vom Taksim-Platz. Wir sind seit 1998 hier.",
      },
    ],
    relatedTitle: "Weitere Geschichten von der Karte",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Türkisches Frühstück in Cihangir: der komplette Guide" },
      { slug: "late-night-food-taksim", title: "Spät essen am Taksim" },
      { slug: "lahmacun-story", title: "Lahmacun: Fleisch mit Teig" },
      { slug: "kunefe-story", title: "Künefe: das warme Käsedessert aus Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ITALIAN
  // ═══════════════════════════════════════════════════════════════
  it: {
    metaTitle: "Serpme Kahvaltı a Cihangir: colazione turca per due, oltre 15 piattini | Kardeşler",
    metaDescription: "Serpme vuol dire steso sul tavolo: tutta la colazione turca in una volta, in tanti piattini, da condividere dal centro. Oltre 15 portate per due persone, ogni giorno dalle 09:00 alle 13:00 da Kardeşler a Cihangir.",
    badge: "STORIE DAL MENÙ",
    h1: "Serpme Kahvaltı per due: la colazione turca che si prende tutto il tavolo",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Serpme kahvaltı per due da Kardeşler a Cihangir, piattini di formaggio, olive, miele, kaymak, uova e simit stesi sul tavolo", caption: "Il nostro serpme per due a Cihangir: oltre 15 piattini, mangiati dal centro, ogni giorno dalle 09:00 alle 13:00." },
    lead: "Serpme viene da serpmek, stendere, spargere. È tutta l'idea del piatto: invece di un piatto a persona, l'intera colazione arriva sul tavolo in una volta, in tanti piattini, e tutti mangiano dal centro.",
    second: "Così si mangia una colazione turca: piano piano, insieme, un po' di tutto. Da Kardeşler il serpme è per due persone, con oltre 15 portate, e viene servito ogni giorno dalle 09:00 alle 13:00.",
    btnMenu: "Scopri il menù",
    btnDirections: "Come arrivare",
    sections: [
      {
        title: "Una parola che è tutta l'idea",
        paras: [
          "Serpmek vuol dire stendere, spargere. Il nome dice come funziona il pasto: niente arriva in portate e niente viene impiattato per una sola persona. Formaggi, olive, miele e kaymak, marmellate, simit e uova arrivano tutti insieme sul tavolo, in piattini, e il tavolo stesso diventa il piatto.",
          "È una parola che si capisce davvero solo quando ci si siede davanti a un serpme. Il primo minuto è un piccolo shock di abbondanza. Poi si smette di contare i piattini e si comincia ad allungare la mano verso il centro, ed è proprio così che deve andare.",
        ],
      },
      {
        title: "Cosa c'è sul tavolo",
        paras: [
          "Il nostro serpme è per due persone, con oltre 15 portate: formaggi, olive, miele, kaymak, uova, marmellate, simit e altro ancora. Niente è lì per decorare. Ogni piattino è fatto per essere mangiato, e ogni piattino è fatto per essere condiviso.",
          "Le uova arrivano dalla padella, il pane arriva caldo, e miele e kaymak stanno vicini come sempre. È una colazione grande, ma non pesa mai, perché da ogni piattino se ne prende un po' e si va avanti.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Tavolo di colazione turca da Kardeşler con formaggi, olive, marmellate, miele e pane caldo in piattini", caption: "Prima i piattini freddi, il pane caldo accanto: il tavolo si riempie prima che qualcuno cominci." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Le uova",
        paras: [
          "Un tavolo di colazione turca si giudica dalle uova, e le uova si cucinano su ordinazione. Il menemen sono uova morbide con pomodoro e peperone. L'omlet è semplice e senza fronzoli. Il sahanda yumurta sono uova fritte in padella. Il sucuklu yumurta porta la salsiccia piccante, e il kavurmalı yumurta la carne a dadini.",
          "Ordinatene uno con il serpme, o uno da solo. In ogni caso arriva caldo dalla padella, ed è la parte del tavolo che sparisce per prima.",
        ],
        image: { src: "/images/menemen.webp", alt: "Menemen nella sua padella da Kardeşler, uova cotte morbide con pomodoro e peperone", caption: "Il menemen arriva nella padella in cui è stato cucinato, morbido, fumante e fatto per essere condiviso." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Quando venire",
        paras: [
          "La colazione viene servita ogni giorno dalle 09:00 alle 13:00. Venite presto per il tavolo tranquillo e il primo simit uscito dal forno, o venite tardi per una mattina lenta che scivola verso il pranzo.",
          "Entrate pure, senza prenotazione. E se la mattina si allunga, nessun problema: il menù completo è disponibile dalle 09:00 alle 02:00, quindi il tavolo continua anche dopo la colazione.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "La nostra pagina colazione completa" },
      },
      {
        title: "Dove trovarlo",
        paras: [
          "Kardeşler Kebap e Colazione è a Cihangir dal 1998, in Firuzağa Camii Sok. No:1/A, a due passi da piazza Taksim. Scendete dalla piazza e ci arrivate prima che il caffè si raffreddi.",
          "Il serpme viene servito agli stessi tavoli di tutto il resto, nella stessa sala, con lo stesso forno in pietra dietro. La colazione qui non è un posto a parte. È la stessa cucina, prima nel corso della giornata.",
        ],
        link: { slug: "late-night-food-taksim", label: "Mangiare a tarda notte vicino a Taksim: la nostra pagina notturna" },
      },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Cos'è il serpme kahvaltı, e per quante persone è?",
        a: "Il Serpme Kahvaltı è una colazione turca tradizionale con oltre 15 portate: formaggi, olive, miele, kaymak, uova, marmellate, simit e altro ancora. Il nostro Serpme è servito per 2 persone.",
      },
      {
        q: "A che ora viene servita la colazione?",
        a: "La colazione viene servita ogni giorno dalle 09:00 alle 13:00. Il menù completo è disponibile dalle 09:00 alle 02:00.",
      },
      {
        q: "Serve prenotare?",
        a: "No. Entrate pure, senza prenotazione.",
      },
      {
        q: "Quali piatti a base di uova ci sono nel menù della colazione?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta e kavurmalı yumurta. Ognuno viene cucinato su ordinazione e si può ordinare con il serpme o da solo.",
      },
      {
        q: "Dov'è Kardeşler?",
        a: "In Firuzağa Camii Sok. No:1/A a Cihangir, Beyoğlu, a due passi da piazza Taksim. Siamo qui dal 1998.",
      },
    ],
    relatedTitle: "Altre storie dal menù",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Colazione turca a Cihangir: la guida completa" },
      { slug: "late-night-food-taksim", title: "Mangiare a tarda notte vicino a Taksim" },
      { slug: "lahmacun-story", title: "Lahmacun: carne e pasta" },
      { slug: "kunefe-story", title: "Künefe: il dolce caldo al formaggio di Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // SPANISH
  // ═══════════════════════════════════════════════════════════════
  es: {
    metaTitle: "Serpme Kahvaltı en Cihangir: desayuno turco para dos, más de 15 platitos | Kardeşler",
    metaDescription: "Serpme quiere decir extendido: todo el desayuno turco sobre la mesa de una vez, en platitos, para compartir desde el centro. Más de 15 platos para dos, cada día de 09:00 a 13:00 en Kardeşler, Cihangir.",
    badge: "HISTORIAS DEL MENÚ",
    h1: "Serpme Kahvaltı para dos: el desayuno turco que se adueña de la mesa",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Serpme kahvaltı para dos en Kardeşler en Cihangir, platitos de queso, aceitunas, miel, kaymak, huevos y simit extendidos sobre la mesa", caption: "Nuestro serpme para dos en Cihangir: más de 15 platitos, comidos desde el centro, todos los días de 09:00 a 13:00." },
    lead: "Serpme viene de serpmek, extender, esparcir. Esa es toda la idea del plato: en lugar de un plato por persona, todo el desayuno llega a la mesa de una vez, en muchos platitos, y todos comen desde el centro.",
    second: "Así se come un desayuno turco: despacio, juntos, un poco de todo. En Kardeşler el serpme es para dos personas, con más de 15 platos, y se sirve todos los días de 09:00 a 13:00.",
    btnMenu: "Ver el menú",
    btnDirections: "Cómo llegar",
    sections: [
      {
        title: "Una palabra que es toda la idea",
        paras: [
          "Serpmek quiere decir extender, esparcir. El nombre dice cómo funciona la comida: nada llega en tiempos y nada se sirve para una sola persona. Los quesos, las aceitunas, la miel y el kaymak, las mermeladas, el simit y los huevos llegan todos juntos a la mesa, en platitos, y la mesa misma se convierte en el plato.",
          "Es una palabra que solo se entiende de verdad cuando te sientas frente a un serpme. El primer minuto es un pequeño shock de abundancia. Luego dejas de contar los platitos y empiezas a servirte del centro, que es justo como debe ser.",
        ],
      },
      {
        title: "Qué hay sobre la mesa",
        paras: [
          "Nuestro serpme es para dos personas, con más de 15 platos: quesos, aceitunas, miel, kaymak, huevos, mermeladas, simit y más. Nada está ahí de adorno. Cada platito está para comerse, y cada platito está para compartirse.",
          "Los huevos salen de la sartén, el pan llega caliente, y la miel y el kaymak van lado a lado, como siempre. Es un desayuno grande, pero nunca pesa, porque tomas un poco de cada platito y sigues.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Mesa de desayuno turco en Kardeşler con quesos, aceitunas, mermeladas, miel y pan caliente en platitos", caption: "Primero los platitos fríos y el pan caliente al lado: la mesa se llena antes de que nadie empiece." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "Los huevos",
        paras: [
          "Una mesa de desayuno turco se juzga por sus huevos, y los huevos se preparan al momento. El menemen son huevos revueltos suaves con tomate y pimiento. El omlet es sencillo y sin vueltas. El sahanda yumurta son huevos fritos en la sartén. El sucuklu yumurta trae la salchicha picante, y el kavurmalı yumurta la carne en dados.",
          "Pide uno con el serpme, o uno solo. De cualquier modo llega caliente de la sartén, y es la parte de la mesa que desaparece primero.",
        ],
        image: { src: "/images/menemen.webp", alt: "Menemen en su sartén en Kardeşler, huevos cocidos suaves con tomate y pimiento", caption: "El menemen llega en la sartén en la que se cocinó, suave, humeante y hecho para compartir." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "Cuándo venir",
        paras: [
          "El desayuno se sirve todos los días de 09:00 a 13:00. Ven temprano por la mesa tranquila y el primer simit salido del horno, o ven tarde por una mañana lenta que se alarga hasta el almuerzo.",
          "Sin reserva, entra. Y si la mañana se alarga, no hay problema: el menú completo está disponible de 09:00 a 02:00, así que la mesa sigue después del desayuno.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "Nuestra página completa de desayuno" },
      },
      {
        title: "Dónde encontrarlo",
        paras: [
          "Kardeşler Kebap y Desayuno está en Cihangir desde 1998, en Firuzağa Camii Sok. n.º 1/A, a cinco minutos a pie de la plaza de Taksim. Baja desde la plaza y llegas antes de que se enfríe el café.",
          "El serpme se sirve en las mismas mesas que todo lo demás, en la misma sala, con el mismo horno de piedra detrás. El desayuno aquí no es un lugar aparte. Es la misma cocina, más temprano en el día.",
        ],
        link: { slug: "late-night-food-taksim", label: "Comida de madrugada cerca de Taksim: nuestra página nocturna" },
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué es el serpme kahvaltı y para cuántas personas es?",
        a: "El Serpme Kahvaltı es un desayuno turco tradicional con más de 15 platos: quesos, aceitunas, miel, kaymak, huevos, mermeladas, simit y más. Nuestro Serpme se sirve para 2 personas.",
      },
      {
        q: "¿A qué hora se sirve el desayuno?",
        a: "El desayuno se sirve todos los días de 09:00 a 13:00. El menú completo está disponible de 09:00 a 02:00.",
      },
      {
        q: "¿Necesito reservar?",
        a: "No. Sin reserva, entra.",
      },
      {
        q: "¿Qué platos de huevo hay en el menú del desayuno?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta y kavurmalı yumurta. Cada uno se prepara al momento y se puede pedir con el serpme o solo.",
      },
      {
        q: "¿Dónde está Kardeşler?",
        a: "En Firuzağa Camii Sok. n.º 1/A, Cihangir, Beyoğlu, a cinco minutos a pie de la plaza de Taksim. Estamos aquí desde 1998.",
      },
    ],
    relatedTitle: "Más historias del menú",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Desayuno turco en Cihangir: la guía completa" },
      { slug: "late-night-food-taksim", title: "Comida de madrugada cerca de Taksim" },
      { slug: "lahmacun-story", title: "Lahmacun: carne y masa" },
      { slug: "kunefe-story", title: "Künefe: el postre caliente de queso de Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // CHINESE
  // ═══════════════════════════════════════════════════════════════
  zh: {
    metaTitle: "Cihangir 的 Serpme Kahvaltı：两人份土耳其早餐，15 多道小碟 | Kardeşler",
    metaDescription: "Serpme的意思是铺开：整份土耳其早餐一次摆满桌子，用许多小碟子，大家从中间一起吃。两人份，15道以上，每天09:00到13:00，在Cihangir的Kardeşler供应。",
    badge: "菜单背后的故事",
    h1: "两人份 Serpme Kahvaltı：占满整张桌子的土耳其早餐",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Kardeşler 在 Cihangir 的两人份 serpme kahvaltı，奶酪、橄榄、蜂蜜、卡伊马克、鸡蛋和西米特小碟铺满桌子", caption: "我们在 Cihangir 的两人份 serpme：15 多道小碟，从桌子中间吃，每天 09:00 到 13:00。" },
    lead: "Serpme来自动词serpmek，意思是铺开、摆开。这就是这道菜的全部意思：不是每人一份，而是整份早餐一次摆上桌子，用许多小碟子，大家从中间一起吃。",
    second: "土耳其早餐就该这样吃：慢慢吃，一起吃，每样吃一点。在Kardeşler，这份拼盘是两人份，15道以上，每天09:00到13:00供应。",
    btnMenu: "查看菜单",
    btnDirections: "导航前往",
    sections: [
      {
        title: "一个词就是全部意思",
        paras: [
          "Serpmek是铺开、摆开的意思。这个名字就说明了这顿饭怎么吃：没有什么一道一道上，也没有什么只给一个人摆盘。奶酪、橄榄、蜂蜜和凝脂奶油、果酱、simit和鸡蛋，一起用小碟子摆上桌子，桌子本身就成了盘子。",
          "只有真正坐在一份serpme面前，才会明白这个词。第一分钟会被满桌的丰盛小小震撼一下。然后你就不再数碟子，开始伸手往中间夹，这正是它该有的样子。",
        ],
      },
      {
        title: "桌子上有什么",
        paras: [
          "我们的serpme是两人份，15道以上：奶酪、橄榄、蜂蜜、凝脂奶油、鸡蛋、各种果酱、simit等等。桌上没有一样是摆设。每一碟都是拿来吃的，每一碟都是拿来分享的。",
          "鸡蛋从平底锅里出来，面包热着上桌，蜂蜜和凝脂奶油像往常一样并排摆着。这是一顿丰盛的早餐，但吃起来一点也不腻，因为每碟只取一点，慢慢吃下去。",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Kardeşler 的土耳其早餐桌，小碟里有奶酪、橄榄、果酱、蜂蜜和热面包", caption: "先上冷碟，旁边配热面包：还没人动筷，桌子已经满了。" },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "鸡蛋",
        paras: [
          "土耳其早餐的水平看鸡蛋，鸡蛋都是现点现做。Menemen是番茄青椒炒嫩蛋。Omlet简单纯粹。Sahanda yumurta是平底锅煎蛋。Sucuklu yumurta加了辣香肠，kavurmalı yumurta加了切丁的肉。",
          "可以点一份配着拼盘吃，也可以单独点一份。不管怎样，都是热腾腾地从锅里端上来，也是桌上最先吃完的部分。",
        ],
        image: { src: "/images/menemen.webp", alt: "Kardeşler 的 menemen 盛在锅里，鸡蛋与番茄和辣椒一起煮得柔软", caption: "Menemen 用煮它的锅端上来，柔软冒热气，天生是用来分享的。" },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "什么时候来",
        paras: [
          "早餐每天09:00到13:00供应。早点来，可以坐到安静的桌子，吃到第一炉出炉的simit；晚点来，可以享受一个慢慢拖到午饭的悠闲早晨。",
          "不用预约，直接来就好。如果早晨拖长了也没关系：整份菜单从09:00供应到凌晨02:00，早餐结束之后，桌子还可以继续。",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "我们的完整早餐页面" },
      },
      {
        title: "在哪里",
        paras: [
          "Kardeşler Kebap and Breakfast自1998年起就在Cihangir，地址是Firuzağa Camii Sok. 1/A号，从塔克西姆广场走路五分钟就到。从广场往下走，咖啡还没凉就到了。",
          "Serpme和我们其他菜一样，在同样的桌子、同样的餐厅里供应，身后是同样的石窑。这里的早餐不是另外一个地方，就是同一间厨房，只是在一天更早的时候。",
        ],
        link: { slug: "late-night-food-taksim", label: "塔克西姆附近的深夜美食：我们的深夜页面" },
      },
    ],
    faqTitle: "常见问题",
    faq: [
      {
        q: "什么是serpme kahvaltı，够几个人吃？",
        a: "Serpme Kahvaltı是传统的土耳其早餐拼盘，15道以上，包括奶酪、橄榄、蜂蜜、凝脂奶油、鸡蛋、各种果酱、simit等等。我们的Serpme是两人份。",
      },
      {
        q: "早餐几点供应？",
        a: "早餐每天09:00到13:00供应。整份菜单从09:00供应到凌晨02:00。",
      },
      {
        q: "需要预约吗？",
        a: "不需要。不用预约，直接来就好。",
      },
      {
        q: "早餐菜单上有哪些鸡蛋菜？",
        a: "Menemen、omlet、sahanda yumurta、sucuklu yumurta和kavurmalı yumurta。每道都是现点现做，可以配着拼盘点，也可以单独点。",
      },
      {
        q: "Kardeşler在哪里？",
        a: "在Cihangir，Beyoğlu，Firuzağa Camii Sok. 1/A号，从塔克西姆广场走路五分钟就到。我们自1998年起就在这里。",
      },
    ],
    relatedTitle: "菜单背后的更多故事",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Cihangir的土耳其早餐：完整指南" },
      { slug: "late-night-food-taksim", title: "塔克西姆附近的深夜美食" },
      { slug: "lahmacun-story", title: "Lahmacun：肉与面" },
      { slug: "kunefe-story", title: "Künefe：安塔基亚的热芝士甜点" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // KOREAN
  // ═══════════════════════════════════════════════════════════════
  ko: {
    metaTitle: "Cihangir의 Serpme Kahvaltı: 2인분 터키식 아침식사, 15가지 넘는 작은 접시 | Kardeşler",
    metaDescription: "Serpme는 펼쳐놓는다는 뜻: 터키식 아침식사 전체를 작은 접시들에 한 번에 펼쳐놓고 가운데에서 나눠 먹어요. 2인분, 15가지 이상, 매일 09:00부터 13:00까지 Cihangir의 Kardeşler에서.",
    badge: "메뉴에 담긴 이야기",
    h1: "2인분 Serpme Kahvaltı: 탁자를 가득 채우는 터키식 아침식사",
    heroImage: { src: "/images/Serpme-Kahvalti-2-Kisilik.webp", alt: "Cihangir Kardeşler의 2인분 serpme kahvaltı, 치즈와 올리브, 꿀, 카이막, 계란, 시미트가 담긴 작은 접시들이 탁자 위에 펼쳐져 있다", caption: "Cihangir에서 내는 2인분 serpme: 15가지 넘는 작은 접시를 가운데서 나눠 먹어요. 매일 09:00부터 13:00까지." },
    lead: "Serpme는 serpmek, 펼치다, 흩뿌리다에서 왔어요. 이게 이 음식의 전부예요: 한 사람당 한 접시가 아니라 아침식사 전체를 작은 접시들에 한 번에 탁자 위에 펼쳐놓고, 모두가 가운데에서 나눠 먹어요.",
    second: "터키식 아침식사는 이렇게 먹는 거예요: 천천히, 함께, 이것저것 조금씩. Kardeşler의 serpme는 2인분, 15가지 이상이고 매일 09:00부터 13:00까지 나와요.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    sections: [
      {
        title: "단어 하나가 전부예요",
        paras: [
          "Serpmek는 펼치다, 흩뿌리다라는 뜻이에요. 이름 자체가 식사가 어떻게 진행되는지 말해줘요: 코스별로 나오는 것도 없고, 한 사람만을 위해 담는 접시도 없어요. 치즈, 올리브, 꿀과 카이막, 잼, 시미트, 계란이 작은 접시들에 함께 탁자 위에 오르고, 탁자 자체가 접시가 돼요.",
          "이 단어는 serpme 앞에 앉아봐야 진짜로 알 수 있어요. 첫 1분은 풍성함에 살짝 놀라고, 그다음엔 접시 세는 걸 그만두고 가운데로 손을 뻗기 시작해요. 그게 바로 이 식사가 흘러가야 하는 방식이에요.",
        ],
      },
      {
        title: "탁자 위에 뭐가 있을까요",
        paras: [
          "저희 serpme는 2인분, 15가지 이상이에요: 치즈, 올리브, 꿀, 카이막, 계란, 여러 가지 잼, 시미트 등등. 장식용은 하나도 없어요. 모든 접시는 먹기 위한 거고, 모든 접시는 나누기 위한 거예요.",
          "계란은 팬에서 바로 나오고, 빵은 따뜻하게 나오고, 꿀과 카이막은 늘 그랬듯 나란히 놓여 있어요. 푸짐한 아침식사지만 절대 무겁지 않아요. 각 접시에서 조금씩 집어 먹으며 계속 이어가니까요.",
        ],
        image: { src: "/images/kahvalti.webp", alt: "Kardeşler의 터키식 아침식사 탁자, 작은 접시에 담긴 치즈, 올리브, 잼, 꿀과 따뜻한 빵", caption: "차가운 접시가 먼저, 따뜻한 빵이 곁에: 아무도 시작하기 전에 탁자가 가득 차요." },
        dishes: ["serpme_kahvalti"],
      },
      {
        title: "계란 요리",
        paras: [
          "터키식 아침식사는 계란으로 판가름 나요. 계란은 주문이 들어오면 바로 조리해요. Menemen은 토마토와 고추를 넣어 부드럽게 볶은 계란, omlet은 심플하고 담백해요. Sahanda yumurta는 팬에 구운 계란 프라이, sucuklu yumurta는 매운 수주크 소시지를, kavurmalı yumurta는 깍둑썬 고기를 곁들여요.",
          "Serpme와 함께 하나 시켜도 좋고, 따로 하나만 시켜도 좋아요. 어느 쪽이든 팬에서 뜨겁게 나와요. 그리고 탁자에서 제일 먼저 사라지는 부분이기도 해요.",
        ],
        image: { src: "/images/menemen.webp", alt: "Kardeşler의 팬에 담긴 menemen, 토마토와 고추와 함께 부드럽게 익힌 계란", caption: "Menemen은 익힌 팬 그대로 나와요. 부드럽고 김이 오르며, 나눠 먹기 위해 만든 음식이에요." },
        dishes: ["menemen", "omlet", "sahanda_yumurta", "sucuklu_yumurta", "kavurmali_yumurta"],
      },
      {
        title: "언제 오면 좋을까요",
        paras: [
          "아침식사는 매일 09:00부터 13:00까지 나와요. 일찍 오면 조용한 자리와 오븐에서 갓 나온 첫 시미트를 만날 수 있고, 늦게 오면 점심까지 이어지는 느긋한 아침을 즐길 수 있어요.",
          "예약 없이 오셔도 됩니다. 아침이 길어져도 괜찮아요. 전체 메뉴는 09:00부터 새벽 02:00까지 계속 나오니까, 아침식사가 끝나도 탁자는 이어져요.",
        ],
        link: { slug: "turkish-breakfast-cihangir", label: "저희 아침식사 페이지 전체 보기" },
      },
      {
        title: "어디에 있나요",
        paras: [
          "Kardeşler Kebap and Breakfast는 1998년부터 Cihangir에 있어요. Firuzağa Camii Sok. 1/A, 탁심 광장에서 걸어서 5분 거리예요. 광장에서 내려오면 커피가 식기 전에 도착해요.",
          "Serpme는 다른 모든 음식과 같은 탁자, 같은 공간, 뒤에 같은 석재 오븐과 함께 나와요. 이곳의 아침식사는 별도의 공간이 아니에요. 같은 주방이, 하루 중 조금 더 이른 시간에 문을 여는 거예요.",
        ],
        link: { slug: "late-night-food-taksim", label: "탁심 근처 심야 음식: 저희 심야 페이지" },
      },
    ],
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "Serpme kahvaltı가 뭐예요, 몇 인분이에요?",
        a: "Serpme Kahvaltı는 15가지 이상의 전통 터키식 아침식사예요. 치즈, 올리브, 꿀, 카이막, 계란, 여러 가지 잼, 시미트 등이 들어 있어요. 저희 Serpme는 2인분이에요.",
      },
      {
        q: "아침식사는 몇 시에 나와요?",
        a: "아침식사는 매일 09:00부터 13:00까지 나와요. 전체 메뉴는 09:00부터 새벽 02:00까지 나와요.",
      },
      {
        q: "예약이 필요해요?",
        a: "아니요. 예약 없이 오셔도 됩니다.",
      },
      {
        q: "아침식사 메뉴에 계란 요리는 뭐가 있어요?",
        a: "Menemen, omlet, sahanda yumurta, sucuklu yumurta, kavurmalı yumurta가 있어요. 모두 주문이 들어오면 바로 조리하고, serpme와 함께 또는 따로 시킬 수 있어요.",
      },
      {
        q: "Kardeşler는 어디에 있어요?",
        a: "Cihangir, Beyoğlu, Firuzağa Camii Sok. 1/A에 있어요. 탁심 광장에서 걸어서 5분 거리예요. 1998년부터 이곳에 있어요.",
      },
    ],
    relatedTitle: "메뉴에 담긴 다른 이야기",
    related: [
      { slug: "turkish-breakfast-cihangir", title: "Cihangir의 터키식 아침식사: 완벽 가이드" },
      { slug: "late-night-food-taksim", title: "탁심 근처 심야 음식" },
      { slug: "lahmacun-story", title: "Lahmacun: 고기와 반죽" },
      { slug: "kunefe-story", title: "Künefe: 안타키아의 따뜻한 치즈 디저트" },
    ],
  },
};

export default serpmeTranslations;
