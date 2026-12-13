/**
 * First-Visit Kebab Guide Translations: 11 Languages
 * Course-by-course ordering path built only from dishes Kardeşler serves.
 * NO prices appear in this file: dish prices render from the live database
 * price map in the page component.
 */

const firstVisitTranslations = {
  // ENGLISH
  en: {
    metaTitle: "First Time at a Turkish Kebab House? What to Order in Cihangir | Kardeşler",
    metaDescription: "A course-by-course path for your first Turkish kebab meal: ezogelin soup, mezes, the Adana or Urfa decision, lahmacun and pide from the stone oven, künefe, ayran and Turkish tea, all from the real menu at Kardeşler in Cihangir.",
    badge: "FIRST-VISIT GUIDE",
    h1: "Your First Kebab in Istanbul, Ordered Like a Local",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Mixed kebab plate with grilled meats, bulgur pilaf, tomato and onion salad and flatbread at Kardeşler in Cihangir", caption: "Karışık kebab: several grills on one plate, the fastest way for a first table to taste its way around the ocak." },
    lead: "A Turkish kebab menu can run to a hundred dishes, and a first-timer's fear is ordering wrong. The good news: the meal has a shape, and once you know it, the menu reads itself. Soup opens, mezes gather, the kebab is the decision, the stone oven is the joy, and künefe closes, if you left room.",
    second: "This is the path we would walk a friend through at Kardeşler, using only dishes this kitchen actually serves. Follow it in order, share everything, and argue about the pepper question like you were born here.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    sections: [
      {
        title: "First: soup",
        paras: [
          "A kebab meal starts with soup, always. The classic first-timer's bowl is ezogelin, red lentils with rice and bulgur, pepper paste and mint butter, the bride's soup from Gaziantep. It warms you up without filling you up, which is exactly its job.",
          "If you want something gentler, the chicken soup with vermicelli is the mild road. Either way, squeeze the lemon. It is not optional in spirit, whatever the menu says.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "The story inside the soup: Ezogelin" },
      },
      {
        title: "While you decide: mezes and warm bread",
        paras: [
          "Mezes are not a course so much as the table filling up while the real decisions get made. Hummus and the spicy tomato ezme are the cold openers; içli köfte, the stuffed bulgur shell with spiced meat inside, arrives hot and is the one to fight over. A mixed meze plate solves the choosing problem by refusing to choose.",
          "Order fewer than you think. Everything here is a prelude, and the grill has not spoken yet.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "The decision: your kebab",
        image: { src: "/images/adana.webp", alt: "Adana kebab on flatbread with bulgur pilaf, tomato and onion salad and a grilled green pepper", caption: "Adana, with the red pepper kneaded into the meat. Unsure about the heat? Say az acılı, or take the Urfa side." },
        paras: [
          "This is the centre of the meal, and the first question is the pepper question: Adana, hot with red pepper, or Urfa, mild with isot's dark sweetness. At Kardeşler both live on one plate, the Adana-Urfa kebab, so a first-timer can take both and settle a national argument at one table.",
          "Around it: beyti, minced meat wrapped in lavash with yoghurt and tomato sauce, for those who want their kebab dressed; lamb shish, cubed and charred at the edges, for purists; and hünkar beğendi, sautéed meat over smoked aubergine purée, when you want the palace instead of the grill. One kebab per person is the standard unit; sharing a second between the table is the standard upgrade.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana vs Urfa: the difference, properly explained" },
      },
      {
        title: "From the stone oven: lahmacun and pide",
        paras: [
          "Do not skip the oven. A lahmacun, the paper-thin round with its film of meat, rolled up with parsley, onion and lemon, is the lightest full flavour in the building, and one between two people alongside the kebabs is the correct first-visit move.",
          "Pide is the oven's other voice: thicker, boat-shaped, with toppings like melted kaşar cheese or the minced-meat Konya style. If the table is big, order one pide for the middle and let it be demolished.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun: what it is and how to eat it" },
      },
      {
        title: "Dessert: the künefe rule",
        image: { src: "/images/kunefe.webp", alt: "Künefe in a round metal pan, topped with crushed pistachio", caption: "Künefe, ordered as the mains are cleared and eaten the moment it lands, while the cheese still stretches." },
        paras: [
          "The rule is simple: if the table can still move, order künefe. It is baked to order, shredded kadayıf over melting unsalted cheese under syrup, so order it when the mains are cleared and take tea while it bakes. When it lands, stop talking and eat; it does not wait.",
          "The gentler closing is fırın sütlaç, baked rice pudding with its bronzed skin, the dessert of a thousand childhoods. There is no wrong answer, only a full one.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe: the dessert that cannot wait" },
      },
      {
        title: "What to drink with it",
        paras: [
          "Ayran, the salted yoghurt drink, is the kebab's oldest partner: cold, sour, built for smoke and pepper. Şalgam, the fermented black carrot juice from Adana, is the connoisseur's choice with kebab, sharp and purple and not for the faint-hearted. Water is fine. Nobody will judge.",
          "After the meal, the glasses shrink: a small tea, then perhaps another, and a Turkish coffee to close the evening properly. Tea in this country is not a drink so much as punctuation, and the end of a kebab meal takes two or three sentences of it.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Practical notes for the first visit",
        paras: [
          "Kardeşler sits in Cihangir, five minutes on foot from Taksim Square, and the kitchen is open every day from 09:00 to 02:00 with the full menu until closing. Walk-ins are welcome; you do not need a reservation, and you do not need to dress up. Kebab houses are family rooms with better food.",
          "Order for the table, not for yourself: dishes here are built to be shared, tasted across, and argued over. And if you are stuck at any point, ask for the Adana-Urfa plate and a lahmacun. Thousands of first visits have started exactly there.",
        ],
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        q: "What should I order first at a Turkish kebab restaurant?",
        a: "Start with ezogelin soup, take hummus, ezme and içli köfte as mezes, make the Adana or Urfa kebab your main, share a lahmacun from the stone oven, and close with künefe and tea. That path covers the whole tradition in one meal.",
      },
      {
        q: "How much food should we order?",
        a: "One kebab per person, mezes and one lahmacun or pide to share, is the standard first-visit amount. Portions are built for sharing, and you can always order more: the kitchen runs until 02:00.",
      },
      {
        q: "What if I do not like spicy food?",
        a: "Order the Urfa side: it is the mild kebab, seasoned with isot for depth rather than heat. Ezogelin soup has only a gentle warmth, and beyti and lamb shish are not hot dishes either.",
      },
      {
        q: "Are there vegetarian options at a kebab house?",
        a: "Yes: the meze table is largely vegetarian, hummus, ezme, salads and stuffed vegetables among them, and the stone oven makes cheese pide. A kebab house feeds vegetarians better than its name suggests.",
      },
      {
        q: "Do I need a reservation at Kardeşler?",
        a: "No. Walk-ins are welcome every day from 09:00 to 02:00, five minutes on foot from Taksim Square.",
      },
    ],
    relatedTitle: "Go deeper",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana vs Urfa kebab: the difference is the pepper" },
      { slug: "lahmacun-story", title: "Lahmacun: meat with dough" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: the bride's soup" },
      { slug: "kunefe-story", title: "Künefe: Antakya's hot cheese dessert" },
    ],
  },

  // TURKISH
  tr: {
    metaTitle: "Kebapçıda İlk Kez mi? Cihangir'de Ne Söylenir, Nasıl Söylenir | Kardeşler",
    metaDescription: "İlk Türk kebap yemeğiniz için sırasıyla bir yol: ezogelin çorbası, mezeler, Adana mı Urfa mı kararı, taş fırından lahmacun ve pide, künefe, ayran ve çay; hepsi Kardeşler'in gerçek menüsünden.",
    badge: "İLK ZİYARET REHBERİ",
    h1: "İlk Kebabınızı Yerlisi Gibi Söyleyin",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Kardeşler Cihangir'de bulgur pilavı, domatesli soğan salatası ve pideyle servis edilen karışık kebap tabağı", caption: "Karışık kebap: tek tabakta birkaç ızgara, ilk masanın ocağı tanımasının en hızlı yolu." },
    lead: "Bir Türk kebap menüsü yüz yemeğe koşabilir ve ilk gelenin korkusu yanlış söylemektir. İyi haber: yemeğin bir şekli var ve onu bilince menü kendini okur. Çorba açar, mezeler toplanır, kebap karardır, taş fırın keyiftir ve yer bıraktıysanız künefe kapatır.",
    second: "Bu, bir arkadaşımızı Kardeşler'de gezdireceğimiz yol; sadece bu mutfağın gerçekten verdiği yemeklerle. Sırayla izleyin, her şeyi paylaşın ve biber meselesini burada doğmuş gibi tartışın.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    sections: [
      {
        title: "Önce: çorba",
        paras: [
          "Kebap yemeği çorbayla başlar, her zaman. İlk gelenin klasik kâsesi ezogelindir: kırmızı mercimek, pirinç ve bulgur, biber salçası ve nane yağı; Gaziantep'in gelin çorbası. Doyurmadan ısıtır, işi de tam budur.",
          "Daha sakin bir şey isterseniz şehriyeli tavuk çorbası yumuşak yoldur. Her durumda limonu sıkın. Menü ne derse desin, ruhen isteğe bağlı değildir.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "Çorbanın içindeki hikâye: Ezogelin" },
      },
      {
        title: "Karar verirken: mezeler ve sıcak ekmek",
        paras: [
          "Mezeler bir sıra olmaktan çok, asıl kararlar verilirken masanın dolmasıdır. Humus ve acılı domates ezmesi soğuk açılışlardır; içli köfte, içinde baharatlı et taşıyan bulgur kabuğu, sıcak gelir ve üstüne kavga edilen odur. Karışık meze tabağı seçme sorununu, seçmeyi reddederek çözer.",
          "Düşündüğünüzden az söyleyin. Bunların hepsi bir giriş; ızgara henüz konuşmadı.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "Karar: kebabınız",
        image: { src: "/images/adana.webp", alt: "Lavaş üstünde Adana kebabı, yanında bulgur pilavı, domatesli soğan salatası ve közlenmiş yeşil biber", caption: "Adana'da kırmızı biber etin içine yoğrulur. Acıdan emin değilseniz az acılı deyin ya da Urfa yanını alın." },
        paras: [
          "Yemeğin merkezi burası ve ilk soru biber sorusu: kırmızı biberle acı Adana mı, isot'un koyu tatlılığıyla sakin Urfa mı? Kardeşler'de ikisi tek tabakta yaşar, Adana-Urfa kebabı; ilk gelen ikisini de alıp millî bir tartışmayı tek masada bitirebilir.",
          "Çevresinde: beyti, kıymanın lavaşa sarılmış, yoğurt ve domates soslu hâli, kebabını giyinik isteyenlere; kuzu şiş, kuşbaşı ve kenarları közlenmiş, sade sevenlere; hünkâr beğendi, köz patlıcan püresi üstünde sote et, ızgara yerine sarayı istediğinizde. Kişi başı bir kebap standart birimdir; masaya ikinci bir kebap paylaşmak standart yükseltmedir.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana mı Urfa mı: fark, doğru anlatımıyla" },
      },
      {
        title: "Taş fırından: lahmacun ve pide",
        paras: [
          "Fırını atlamayın. Lahmacun, üstünde et zarı taşıyan incecik yuvarlak, maydanoz, soğan ve limonla dürülür; binadaki en hafif tam lezzettir ve kebapların yanında iki kişiye bir tane, ilk ziyaretin doğru hamlesidir.",
          "Pide fırının öteki sesidir: daha kalın, kayık biçimli; üstünde erimiş kaşar ya da kıymalı Konya usulü gibi malzemeler. Masa büyükse ortaya bir pide söyleyin ve yıkılışını izleyin.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun: nedir, nasıl yenir" },
      },
      {
        title: "Tatlı: künefe kuralı",
        image: { src: "/images/kunefe.webp", alt: "Yuvarlak metal tepside, üstü Antep fıstığıyla kaplı künefe", caption: "Künefe ana yemekler kalkarken söylenir ve indiği anda yenir; peyniri hâlâ uzarken." },
        paras: [
          "Kural basit: masa hâlâ kıpırdayabiliyorsa künefe söyleyin. Sipariş üstüne pişer: eriyen tuzsuz peynirin üstünde tel kadayıf, üstünde şerbet. Ana yemekler kalkarken söyleyin, pişerken çay için. İndiğinde konuşmayı bırakıp yiyin; o beklemez.",
          "Daha sakin kapanış fırın sütlaçtır: üstü kızarmış kabuğuyla, binlerce çocukluğun tatlısı. Yanlış cevap yok, sadece dolu cevap var.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe: bekleyemeyen tatlı" },
      },
      {
        title: "Yanına ne içilir?",
        paras: [
          "Ayran, tuzlu yoğurt içeceği, kebabın en eski ortağıdır: soğuk, ekşi, is ve biber için yapılmış. Şalgam, Adana'dan gelen fermente kara havuç suyu, kebapla işin ehlinin seçimidir; keskin, mor ve yüreksizlere göre değil. Su da olur. Kimse yargılamaz.",
          "Yemekten sonra bardaklar küçülür: küçük bir çay, belki bir tane daha ve akşamı doğru kapatmak için bir Türk kahvesi. Bu ülkede çay bir içecekten çok noktalamadır ve bir kebap yemeğinin sonu ondan iki üç cümle alır.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "İlk ziyaret için pratik notlar",
        paras: [
          "Kardeşler Cihangir'de, Taksim Meydanı'ndan yürüyerek beş dakika; mutfak her gün 09:00'den 02:00'ye açık ve kapanışa kadar bütün menüyü verir. Rezervasyonsuz gelinir; rezervasyona da şık giyinmeye de gerek yok. Kebapçılar, yemeği daha iyi aile odalarıdır.",
          "Kendinize değil masaya söyleyin: buradaki yemekler paylaşılmak, aralarında tadılmak ve üstlerine tartışılmak için yapılır. Bir yerde takılırsanız Adana-Urfa tabağıyla bir lahmacun isteyin. Binlerce ilk ziyaret tam oradan başladı.",
        ],
      },
    ],
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      {
        q: "Bir Türk kebapçısında önce ne söylemeliyim?",
        a: "Ezogelin çorbasıyla başlayın; meze olarak humus, ezme ve içli köfte alın; ana olarak Adana ya da Urfa kebabını seçin; taş fırından bir lahmacun paylaşın; künefe ve çayla kapatın. Bu yol bütün geleneği tek yemekte gezer.",
      },
      {
        q: "Ne kadar yemek söylemeliyiz?",
        a: "Kişi başı bir kebap, paylaşmak için mezeler ve bir lahmacun ya da pide, standart ilk ziyaret miktarıdır. Porsiyonlar paylaşmak için yapılır ve her zaman daha fazlasını söyleyebilirsiniz: mutfak 02:00'ye kadar çalışır.",
      },
      {
        q: "Acı sevmiyorsam ne olacak?",
        a: "Urfa yanını söyleyin: sakin kebaptır, isot'la ısı için değil derinlik için baharatlanır. Ezogelin çorbasının da hafif bir sıcaklığı vardır sadece; beyti ve kuzu şiş de acı yemekler değildir.",
      },
      {
        q: "Kebapçıda vejetaryen seçenek var mı?",
        a: "Var: meze masası büyük ölçüde vejetaryendir; humus, ezme, salatalar ve dolmalar aralarında. Taş fırın kaşarlı pide de yapar. Kebapçı, vejetaryenleri adının düşündürdüğünden iyi besler.",
      },
      {
        q: "Kardeşler'de rezervasyon gerekir mi?",
        a: "Hayır. Her gün 09:00 ile 02:00 arasında rezervasyonsuz gelinir; Taksim Meydanı'ndan yürüyerek beş dakika.",
      },
    ],
    relatedTitle: "Derine inin",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana mı Urfa mı: fark biberde" },
      { slug: "lahmacun-story", title: "Lahmacun: et ve hamur" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: gelinin çorbası" },
      { slug: "kunefe-story", title: "Künefe: Antakya'nın sıcak peynirli tatlısı" },
    ],
  },

  // ARABIC
  ar: {
    metaTitle: "أول مرة في مطعم كباب تركي؟ ماذا تطلب في جيهانكير وكيف تطلبه | كارديشلر",
    metaDescription: "طريق طبقًا طبقًا لأول وجبة كباب تركية: شوربة إيزوغلين، المقبلات، قرار أضنة أم أورفا، لحم بعجين وبيدا من الفرن الحجري، الكنافة، العيران والشاي التركي، كلها من منيو كارديشلر الحقيقي في جيهانكير.",
    badge: "دليل الزيارة الأولى",
    h1: "أول كباب لك في إسطنبول، اطلبه كأهل البلد",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "طبق كباب مشكل مع مشويات وبرغل وسلطة طماطم وبصل وخبز في كارديشلر بجيهانكير", caption: "الكباب المشكل: عدة مشويات في صحن واحد، أسرع طريقة لطاولة أولى تتذوق بها المشواة كلها." },
    lead: "منيو الكباب التركي قد يصل إلى مئة طبق، وخوف الزائر الأول أن يطلب خطأ. الخبر الجيد: للوجبة شكل، وحين تعرفه يقرأ المنيو نفسه. الشوربة تفتح، والمقبلات تتجمع، والكباب هو القرار، والفرن الحجري هو المتعة، والكنافة تختم إن تركت مكانًا.",
    second: "هذا هو الطريق الذي نمشي فيه صديقًا عند كارديشلر، بأطباق يخدمها هذا المطبخ فعلًا فقط. اتبعه بالترتيب، شارك كل شيء، وتجادل في مسألة الفلفل كأنك وُلدت هنا.",
    btnMenu: "اكتشف المنيو",
    btnDirections: "الاتجاهات",
    sections: [
      {
        title: "أولًا: الشوربة",
        paras: [
          "وجبة الكباب تبدأ بشوربة، دائمًا. وصحن الزائر الأول الكلاسيكي هو إيزوغلين: عدس أحمر مع أرز وبرغل ومعجون فلفل وزبدة نعناع، شوربة العروس من غازي عنتاب. تدفئك دون أن تملأك، وهذا بالضبط عملها.",
          "وإن أردت شيئًا ألطف، شوربة الدجاج بالشعيرية هي الطريق الهادئ. في الحالتين اعصر الليمون. إنه ليس اختياريًا بالروح، مهما قال المنيو.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "الحكاية داخل الشوربة: إيزوغلين" },
      },
      {
        title: "بينما تقرر: المقبلات والخبز الساخن",
        paras: [
          "المقبلات ليست طبقًا بقدر ما هي امتلاء الطاولة بينما تُتخذ القرارات الحقيقية. الحمص وإيزمه الطماطم الحارة هما الافتتاح البارد؛ والكبة المحشية، قشرة البرغل المحشوة باللحم المتبل، تصل ساخنة وهي التي يُتقاتل عليها. وطبق المقبلات المشكل يحل مشكلة الاختيار برفضه الاختيار.",
          "اطلب أقل مما تظن. كل هذا مقدمة، والمشواة لم تتكلم بعد.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "القرار: كبابك",
        image: { src: "/images/adana.webp", alt: "كباب أضنة على خبز مع برغل وسلطة طماطم وبصل وفلفل أخضر مشوي", caption: "الأضنة وفلفله الأحمر معجون في اللحم. غير متأكد من الحرارة؟ قل az acılı أو خذ جانب أورفا." },
        paras: [
          "هذا مركز الوجبة، والسؤال الأول هو سؤال الفلفل: أضنة الحار بالفلفل الأحمر أم أورفا الهادئ بحلاوة الإيسوت الداكنة. عند كارديشلر يعيش الاثنان في صحن واحد، كباب أضنة أورفا، فيأخذ الزائر الأول الاثنين ويحسم جدلًا وطنيًا على طاولة واحدة.",
          "وحوله: البيتِي، لحم مفروم ملفوف في اللافاش مع الزبادي وصلصة الطماطم، لمن يريد كبابه ملبّسًا؛ وشيش الضأن، مكعبات متفحمة الحواف، للأصوليين؛ وهونكار بيندي، لحم مقلي فوق مهروس باذنجان مشوي، حين تريد القصر بدل المشواة. كباب واحد لكل شخص هو الوحدة القياسية، ومشاركة ثانٍ على الطاولة هي الترقية القياسية.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "أضنة أم أورفا: الفرق مشروحًا كما يجب" },
      },
      {
        title: "من الفرن الحجري: لحم بعجين وبيدا",
        paras: [
          "لا تتخطَّ الفرن. لحم بعجين، القرص الورقي الرقة بغشاء لحمه، ملفوفًا مع البقدونس والبصل والليمون، هو أخف نكهة كاملة في المكان، وواحد بين شخصين إلى جانب الكباب هو حركة الزيارة الأولى الصحيحة.",
          "والبيدا هي صوت الفرن الآخر: أسمك، على شكل قارب، بحشوات مثل جبن الكاشار الذائب أو طريقة قونيا باللحم المفروم. إن كانت الطاولة كبيرة، اطلب بيدا واحدة للوسط واتركها تُقضى عليها.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "لحم بعجين: ما هو وكيف يؤكل" },
      },
      {
        title: "الحلوى: قاعدة الكنافة",
        image: { src: "/images/kunefe.webp", alt: "كنافة في صينية معدنية مستديرة يعلوها فستق مطحون", caption: "الكنافة تُطلب حين تُرفع الأطباق الرئيسية وتؤكل لحظة وصولها والجبن ما زال يتمدد." },
        paras: [
          "القاعدة بسيطة: إن كانت الطاولة ما زالت تتحرك، اطلب الكنافة. تُخبز عند الطلب، عجينة قطائف مبشورة فوق جبن غير مملح ذائب تحت القطر، فاطلبها حين تُرفع الأطباق الرئيسية وخذ الشاي وهي تُخبز. وحين تنزل، توقف عن الكلام وكُل؛ إنها لا تنتظر.",
          "والخاتمة الألطف هي سوتلاج الفرن، أرز بالحليب مخبوز بقشرته المبرنزة، حلوى آلاف الطفولات. لا توجد إجابة خاطئة، توجد إجابة ممتلئة فقط.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "الكنافة: الحلوى التي لا تنتظر" },
      },
      {
        title: "ماذا تشرب معها",
        paras: [
          "العيران، شراب الزبادي المملح، هو أقدم شريك للكباب: بارد وحامض ومصنوع للدخان والفلفل. والشالغام، عصير الجزر الأسود المخمر من أضنة، هو اختيار الخبير مع الكباب، حاد وبنفسجي وليس لضعاف القلوب. والماء مقبول. لن يحكم أحد.",
          "وبعد الوجبة تصغر الكؤوس: شاي صغير، ثم ربما آخر، وقهوة تركية لختم الأمسية كما يجب. الشاي في هذا البلد ليس شرابًا بقدر ما هو ترقيم، ونهاية وجبة كباب تأخذ منه جملتين أو ثلاثًا.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "ملاحظات عملية للزيارة الأولى",
        paras: [
          "كارديشلر في جيهانكير، خمس دقائق مشيًا من ميدان تقسيم، والمطبخ مفتوح كل يوم من 09:00 إلى 02:00 بالمنيو الكامل حتى الإغلاق. الدخول بلا حجز مرحب به؛ لا تحتاج حجزًا ولا تحتاج أن تتأنق. بيوت الكباب غرف عائلية بطعام أفضل.",
          "اطلب للطاولة لا لنفسك: الأطباق هنا مبنية لتُشارك وتُذاق عبر الطاولة ويُتجادل عليها. وإن علقت في أي نقطة، اطلب صحن أضنة أورفا ولحم بعجين. آلاف الزيارات الأولى بدأت هناك بالضبط.",
        ],
      },
    ],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "ماذا أطلب أولًا في مطعم كباب تركي؟",
        a: "ابدأ بشوربة إيزوغلين، خذ الحمص والإيزمه والكبة المحشية مقبلات، اجعل كباب أضنة أو أورفا طبقك الرئيسي، شارك لحم بعجين من الفرن الحجري، واختم بالكنافة والشاي. هذا الطريق يغطي التقليد كله في وجبة واحدة.",
      },
      {
        q: "كم طعامًا يجب أن نطلب؟",
        a: "كباب واحد لكل شخص ومقبلات ولحم بعجين واحد أو بيدا للمشاركة هو مقدار الزيارة الأولى القياسي. الحصص مبنية للمشاركة، وتستطيع دائمًا طلب المزيد: المطبخ يعمل حتى 02:00.",
      },
      {
        q: "ماذا لو كنت لا أحب الحار؟",
        a: "اطلب جانب أورفا: إنه الكباب الهادئ، متبل بالإيسوت للعمق لا للحرارة. وشوربة إيزوغلين فيها دفء لطيف فقط، والبيتي وشيش الضأن ليسا طبقين حارين أيضًا.",
      },
      {
        q: "هل توجد خيارات نباتية في بيت كباب؟",
        a: "نعم: طاولة المقبلات نباتية بمعظمها، الحمص والإيزمه والسلطات والمحاشي بينها، والفرن الحجري يصنع بيدا بالجبن. بيت الكباب يطعم النباتيين أفضل مما يوحي اسمه.",
      },
      {
        q: "هل أحتاج حجزًا عند كارديشلر؟",
        a: "لا. الدخول بلا حجز مرحب به كل يوم من 09:00 إلى 02:00، خمس دقائق مشيًا من ميدان تقسيم.",
      },
    ],
    relatedTitle: "تعمق أكثر",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "أضنة أم أورفا: الفرق في الفلفل" },
      { slug: "lahmacun-story", title: "لحم بعجين: لحم وعجين" },
      { slug: "ezogelin-soup-story", title: "إيزوغلين: شوربة العروس" },
      { slug: "kunefe-story", title: "الكنافة: حلوى هاتاي بالجبن الساخن" },
    ],
  },

  // RUSSIAN
  ru: {
    metaTitle: "Первый раз в турецкой кебабной? Что заказать в Джихангире | Kardeşler",
    metaDescription: "Путь по блюдам для первой турецкой кебабной трапезы: суп эзогелин, мезе, решение Адана или Урфа, лахмаджун и пиде из каменной печи, кюнефе, айран и турецкий чай, всё из настоящего меню Kardeşler в Джихангире.",
    badge: "ГИД ПЕРВОГО ВИЗИТА",
    h1: "Ваш первый кебаб в Стамбуле: закажите как местный",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Тарелка ассорти кебабов с мясом на гриле, булгуром, салатом из томатов и лука и лепёшкой в Kardeşler в Джихангире", caption: "Karışık kebab: несколько видов гриля на одной тарелке, самый быстрый способ для первого стола познакомиться с очагом." },
    lead: "Турецкое кебабное меню может дойти до сотни блюд, и страх новичка: заказать неправильно. Хорошая новость: у трапезы есть форма, и когда её знаешь, меню читается само. Суп открывает, мезе собираются, кебаб: решение, каменная печь: радость, а кюнефе закрывает, если вы оставили место.",
    second: "Это путь, которым мы провели бы друга в Kardeşler, только по блюдам, которые эта кухня действительно подаёт. Идите по порядку, делите всё и спорьте о перечном вопросе так, будто родились здесь.",
    btnMenu: "Смотреть меню",
    btnDirections: "Как добраться",
    sections: [
      {
        title: "Сначала: суп",
        paras: [
          "Кебабная трапеза начинается с супа, всегда. Классическая тарелка новичка: эзогелин, красная чечевица с рисом и булгуром, перечная паста и мятное масло, суп невесты из Газиантепа. Он согревает, не насыщая, а это ровно его работа.",
          "Если хотите что-то мягче, куриный суп с вермишелью: тихая дорога. В любом случае выжмите лимон. По духу это не по желанию, что бы ни говорило меню.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "История внутри супа: эзогелин" },
      },
      {
        title: "Пока решаете: мезе и тёплый хлеб",
        paras: [
          "Мезе: не столько блюдо, сколько стол, который наполняется, пока принимаются настоящие решения. Хумус и острая томатная эзме: холодные открыватели; ичли кёфте, булгурная оболочка с пряным мясом внутри, приходит горячим, и за него дерутся. Смешанная тарелка мезе решает проблему выбора, отказываясь выбирать.",
          "Заказывайте меньше, чем думаете. Всё это прелюдия, а гриль ещё не высказался.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "Решение: ваш кебаб",
        image: { src: "/images/adana.webp", alt: "Кебаб Адана на лепёшке с булгуром, салатом из томатов и лука и печёным зелёным перцем", caption: "Адана, где красный перец вмешан прямо в мясо. Не уверены в остроте, скажите az acılı или возьмите сторону Урфа." },
        paras: [
          "Это центр трапезы, и первый вопрос: перечный вопрос: Адана, горячий с красным перцем, или Урфа, мягкий с тёмной сладостью исота. В Kardeşler оба живут на одной тарелке, кебаб Адана-Урфа, так что новичок может взять оба и завершить национальный спор за одним столом.",
          "Вокруг него: бейти, фарш, завёрнутый в лаваш с йогуртом и томатным соусом, для тех, кто хочет кебаб одетым; бараний шиш, кубиками и обугленный по краям, для пуристов; и хюнкар бегенди, обжаренное мясо на пюре из дымного баклажана, когда хотите дворец вместо гриля. Один кебаб на человека: стандартная единица; второй на стол в складчину: стандартное улучшение.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Адана или Урфа: разница, объяснённая как следует" },
      },
      {
        title: "Из каменной печи: лахмаджун и пиде",
        paras: [
          "Печь не пропускайте. Лахмаджун, тончайший круг с плёнкой мяса, свёрнутый с петрушкой, луком и лимоном, самый лёгкий полный вкус в здании, и один на двоих рядом с кебабами: правильный ход первого визита.",
          "Пиде: другой голос печи: толще, лодочкой, с начинками вроде расплавленного сыра кашар или по-коньински с фаршем. Если стол большой, закажите одно пиде на середину и дайте ему быть уничтоженным.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Лахмаджун: что это и как его едят" },
      },
      {
        title: "Десерт: правило кюнефе",
        image: { src: "/images/kunefe.webp", alt: "Кюнефе в круглой металлической форме, посыпанный измельчённой фисташкой", caption: "Кюнефе заказывают, когда уносят основные блюда, и едят сразу, пока сыр ещё тянется." },
        paras: [
          "Правило простое: если стол ещё может двигаться, закажите кюнефе. Его пекут под заказ, измельчённый кадаиф над тающим несолёным сыром под сиропом, поэтому закажите его, когда унесут основные блюда, и пейте чай, пока он печётся. Когда он приземлится, перестаньте разговаривать и ешьте; он не ждёт.",
          "Более мягкое закрытие: фырын сютлач, запечённый рисовый пудинг с бронзовой корочкой, десерт тысячи детств. Неправильного ответа нет, есть только полный.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Кюнефе: десерт, который не может ждать" },
      },
      {
        title: "Что пить с этим",
        paras: [
          "Айран, солёный йогуртовый напиток, старейший партнёр кебаба: холодный, кислый, построенный для дыма и перца. Шалгам, ферментированный сок чёрной моркови из Аданы, выбор знатока к кебабу, острый, фиолетовый и не для слабонервных. Вода тоже годится. Никто не осудит.",
          "После трапезы стаканы уменьшаются: маленький чай, потом, может быть, ещё один, и турецкий кофе, чтобы закрыть вечер как следует. Чай в этой стране: не столько напиток, сколько пунктуация, и конец кебабной трапезы берёт из него два-три предложения.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Практические заметки для первого визита",
        paras: [
          "Kardeşler стоит в Джихангире, в пяти минутах пешком от площади Таксим, а кухня открыта каждый день с 09:00 до 02:00 с полным меню до закрытия. Без брони заходить можно; бронь не нужна, и наряжаться не нужно. Кебабные дома: семейные комнаты с лучшей едой.",
          "Заказывайте на стол, а не на себя: блюда здесь построены, чтобы делиться, пробовать через стол и спорить о них. А если застряли в какой-то точке, попросите тарелку Адана-Урфа и лахмаджун. Тысячи первых визитов начались ровно там.",
        ],
      },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Что заказать первым в турецком кебабном ресторане?",
        a: "Начните с супа эзогелин, возьмите хумус, эзме и ичли кёфте как мезе, сделайте кебаб Адана или Урфа главным, разделите лахмаджун из каменной печи и закройте кюнефе и чаем. Этот путь покрывает всю традицию за одну трапезу.",
      },
      {
        q: "Сколько еды заказывать?",
        a: "Один кебаб на человека, мезе и один лахмаджун или пиде на всех: стандартное количество первого визита. Порции построены для деления, а заказать ещё можно всегда: кухня работает до 02:00.",
      },
      {
        q: "Что, если я не люблю острое?",
        a: "Закажите сторону Урфа: это мягкий кебаб, приправленный исотом для глубины, а не для жара. У супа эзогелин тоже лишь мягкое тепло, а бейти и бараний шиш: не острые блюда.",
      },
      {
        q: "Есть ли вегетарианские варианты в кебабном доме?",
        a: "Да: стол мезе в основном вегетарианский, хумус, эзме, салаты и фаршированные овощи среди них, а каменная печь делает пиде с сыром. Кебабный дом кормит вегетарианцев лучше, чем предполагает его имя.",
      },
      {
        q: "Нужна ли бронь в Kardeşler?",
        a: "Нет. Без брони можно каждый день с 09:00 до 02:00, в пяти минутах пешком от площади Таксим.",
      },
    ],
    relatedTitle: "Глубже",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Адана или Урфа: разница в перце" },
      { slug: "lahmacun-story", title: "Лахмаджун: мясо с тестом" },
      { slug: "ezogelin-soup-story", title: "Эзогелин: суп невесты" },
      { slug: "kunefe-story", title: "Кюнефе: горячий сырный десерт из Антакьи" },
    ],
  },

  // PERSIAN
  fa: {
    metaTitle: "اولین بار در کباب‌خانه ترکی؟ در جهانگیر چه سفارش بدهیم | کاردشلر",
    metaDescription: "مسیری دوره به دوره برای اولین غذای کباب ترکی: سوپ ازوگلین، مزه‌ها، تصمیم آدانا یا اورفا، لاهماجون و پیده از تنور سنگی، کنافه، دوغ و چای ترکی، همه از منوی واقعی کاردشلر در جهانگیر.",
    badge: "راهنمای بازدید اول",
    h1: "اولین کبابتان در استانبول را مثل اهل محل سفارش دهید",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "بشقاب کباب مخلوط با گوشت‌های کبابی، بلغور، سالاد گوجه و پیاز و نان در کاردشلر جهانگیر", caption: "کباب مخلوط: چند نوع کبابی در یک بشقاب، سریع‌ترین راه برای میز اول تا با اجاق آشنا شود." },
    lead: "منوی کباب ترکی می‌تواند به صد غذا برسد و ترس تازه‌وارد این است که اشتباه سفارش بدهد. خبر خوب این است: غذا شکلی دارد و وقتی آن را بدانید منو خودش خوانده می‌شود. سوپ باز می‌کند، مزه‌ها جمع می‌شوند، کباب تصمیم است، تنور سنگی لذت است و کنافه می‌بندد، اگر جا گذاشته باشید.",
    second: "این مسیری است که یک دوست را در کاردشلر از آن می‌بریم، فقط با غذاهایی که این آشپزخانه واقعاً سرو می‌کند. به ترتیب دنبالش کنید، همه‌چیز را شریک شوید و سر مسئله فلفل طوری بحث کنید که انگار همین‌جا به دنیا آمده‌اید.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیر دسترسی",
    sections: [
      {
        title: "اول: سوپ",
        paras: [
          "غذای کباب با سوپ شروع می‌شود، همیشه. کاسه کلاسیک تازه‌وارد ازوگلین است: عدس قرمز با برنج و بلغور، رب فلفل و کره نعناع، سوپ عروس غازی‌آنتپ. گرم‌تان می‌کند بی‌آنکه پرتان کند و کارش دقیقاً همین است.",
          "اگر چیزی ملایم‌تر می‌خواهید، سوپ مرغ با رشته راه آرام است. در هر حال لیمو را بچلانید. به روح، اختیاری نیست، منو هرچه بگوید.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "داستان داخل سوپ: ازوگلین" },
      },
      {
        title: "تا تصمیم می‌گیرید: مزه‌ها و نان گرم",
        paras: [
          "مزه‌ها آن‌قدرها دوره نیستند که پر شدن میزند تا تصمیم‌های واقعی گرفته شود. حمص و ازمه تند گوجه آغازهای سردند؛ ایچلی کوفته، پوسته بلغور با گوشت مزه‌دار داخلش، داغ می‌آید و همان است که سرش دعوا می‌شود. بشقاب مزه مخلوط مسئله انتخاب را با رد کردن انتخاب حل می‌کند.",
          "کمتر از آنچه فکر می‌کنید سفارش بدهید. همه این‌ها پیش‌درآمد است و گریل هنوز حرفش را نزده.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "تصمیم: کباب شما",
        image: { src: "/images/adana.webp", alt: "کباب آدانا روی نان با بلغور، سالاد گوجه و پیاز و فلفل سبز کبابی", caption: "در آدانا فلفل قرمز داخل خود گوشت ورز داده می‌شود. از تندی مطمئن نیستید؟ بگویید az acılı یا طرف اورفا را بگیرید." },
        paras: [
          "این مرکز غذاست و سؤال اول سؤال فلفل است: آدانا، تند با فلفل قرمز، یا اورفا، ملایم با شیرینی تیره ایسوت. در کاردشلر هر دو در یک بشقاب زندگی می‌کنند، کباب آدانا اورفا، پس تازه‌وارد می‌تواند هر دو را بگیرد و دعوایی ملی را سر یک میز تمام کند.",
          "دورش: بیتی، گوشت چرخ‌کرده پیچیده در لواش با ماست و سس گوجه، برای کسانی که کبابشان را پوشیده می‌خواهند؛ شیش بره، مکعبی و لبه‌سوخته، برای خالص‌گراها؛ و هونکار بَیَندی، گوشت تفت‌داده روی پوره بادمجان دودی، وقتی به جای گریل قصر را می‌خواهید. یک کباب برای هر نفر واحد استاندارد است؛ شریک شدن دومی سر میز ارتقای استاندارد.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "آدانا یا اورفا: تفاوت، درست توضیح داده‌شده" },
      },
      {
        title: "از تنور سنگی: لاهماجون و پیده",
        paras: [
          "تنور را رد نکنید. لاهماجون، دایره کاغذنازک با لایه گوشتش، لوله‌شده با جعفری و پیاز و لیمو، سبک‌ترین طعم کامل ساختمان است و یکی میان دو نفر کنار کباب‌ها حرکت درست بازدید اول است.",
          "پیده صدای دیگر تنور است: کلفت‌تر، قایقی، با موادی مثل پنیر کاشار ذوب‌شده یا سبک قونیا با گوشت چرخ‌کرده. اگر میز بزرگ است، یک پیده برای وسط سفارش بدهید و بگذارید نابود شود.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "لاهماجون: چیست و چطور خورده می‌شود" },
      },
      {
        title: "دسر: قانون کنافه",
        image: { src: "/images/kunefe.webp", alt: "کنافه در ظرف فلزی گرد با پسته خردشده روی آن", caption: "کنافه را وقتی غذاهای اصلی جمع می‌شوند سفارش می‌دهند و همان لحظه می‌خورند، تا پنیر هنوز کش می‌آید." },
        paras: [
          "قانون ساده است: اگر میز هنوز می‌تواند تکان بخورد، کنافه سفارش بدهید. به سفارش پخته می‌شود، کاداییف رشته‌ای روی پنیر بی‌نمک ذوب‌شونده زیر شربت، پس وقتی غذاهای اصلی جمع شدند سفارشش بدهید و تا می‌پزد چای بخورید. وقتی نشست، حرف را قطع کنید و بخورید؛ صبر نمی‌کند.",
          "بستن ملایم‌تر فیرین سوتلاچ است، پودینگ برنج تنوری با پوست برنزه‌اش، دسر هزار کودکی. پاسخ اشتباهی نیست، فقط پاسخ پر هست.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "کنافه: دسری که نمی‌تواند صبر کند" },
      },
      {
        title: "همراهش چه بنوشیم",
        paras: [
          "دوغ، نوشیدنی ماست شور، قدیمی‌ترین شریک کباب است: سرد، ترش، ساخته‌شده برای دود و فلفل. شالغام، آب هویج سیاه تخمیرشده از آدانا، انتخاب خبره با کباب است، تیز و بنفش و نه برای کم‌دل‌ها. آب هم خوب است. هیچ‌کس قضاوت نمی‌کند.",
          "بعد از غذا لیوان‌ها کوچک می‌شوند: یک چای کوچک، بعد شاید یکی دیگر و یک قهوه ترک برای بستن درست شب. چای در این کشور آن‌قدرها نوشیدنی نیست که نقطه‌گذاری است و پایان غذای کباب دو سه جمله از آن می‌گیرد.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "یادداشت‌های عملی برای بازدید اول",
        paras: [
          "کاردشلر در جهانگیر است، پنج دقیقه پیاده از میدان تقسیم، و آشپزخانه هر روز از ۰۹:۰۰ تا ۰۲:۰۰ با تمام منو تا بستن باز است. بدون رزرو خوش آمدید؛ نه رزرو لازم است نه لباس رسمی. کباب‌خانه‌ها اتاق‌های خانوادگی با غذای بهترند.",
          "برای میز سفارش بدهید نه برای خودتان: غذاهای اینجا ساخته شده‌اند که شریک شوند، از آن‌طرف میز چشیده شوند و سرشان بحث شود. و اگر جایی گیر کردید، بشقاب آدانا اورفا و یک لاهماجون بخواهید. هزاران بازدید اول دقیقاً از همان‌جا شروع شده‌اند.",
        ],
      },
    ],
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      {
        q: "در رستوران کباب ترکی اول چه سفارش بدهم؟",
        a: "با سوپ ازوگلین شروع کنید، حمص و ازمه و ایچلی کوفته را مزه بگیرید، کباب آدانا یا اورفا را غذای اصلی کنید، یک لاهماجون از تنور سنگی شریک شوید و با کنافه و چای ببندید. این مسیر تمام سنت را در یک غذا می‌پوشاند.",
      },
      {
        q: "چقدر غذا سفارش بدهیم؟",
        a: "یک کباب برای هر نفر، مزه‌ها و یک لاهماجون یا پیده برای شریک شدن، مقدار استاندارد بازدید اول است. اندازه‌ها برای شریک شدن ساخته شده‌اند و همیشه می‌توانید بیشتر سفارش بدهید: آشپزخانه تا ۰۲:۰۰ کار می‌کند.",
      },
      {
        q: "اگر غذای تند دوست نداشته باشم چه؟",
        a: "طرف اورفا را سفارش بدهید: کباب ملایم است، با ایسوت برای عمق مزه‌دار شده نه گرما. سوپ ازوگلین هم فقط گرمایی ملایم دارد و بیتی و شیش بره هم غذاهای تندی نیستند.",
      },
      {
        q: "در کباب‌خانه گزینه گیاهی هست؟",
        a: "بله: میز مزه بیشترش گیاهی است، حمص و ازمه و سالادها و سبزیجات پرشده میانشان، و تنور سنگی پیده پنیری می‌سازد. کباب‌خانه گیاه‌خواران را بهتر از آنچه اسمش نشان می‌دهد غذا می‌دهد.",
      },
      {
        q: "در کاردشلر رزرو لازم است؟",
        a: "نه. هر روز از ۰۹:۰۰ تا ۰۲:۰۰ بدون رزرو خوش آمدید، پنج دقیقه پیاده از میدان تقسیم.",
      },
    ],
    relatedTitle: "عمیق‌تر شوید",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "آدانا یا اورفا: تفاوت در فلفل است" },
      { slug: "lahmacun-story", title: "لاهماجون: گوشت با خمیر" },
      { slug: "ezogelin-soup-story", title: "ازوگلین: سوپ عروس" },
      { slug: "kunefe-story", title: "کنافه: دسر داغ پنیری آنتاکیا" },
    ],
  },

  // FRENCH
  fr: {
    metaTitle: "Première fois dans un kebab turc ? Que commander à Cihangir | Kardeşler",
    metaDescription: "Un parcours plat par plat pour un premier repas de kebab turc : soupe ezogelin, mezzés, la décision Adana ou Urfa, lahmacun et pide du four en pierre, künefe, ayran et thé turc, le tout tiré de la vraie carte de Kardeşler à Cihangir.",
    badge: "GUIDE DE PREMIÈRE VISITE",
    h1: "Votre premier kebab à Istanbul, commandé comme un habitué",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Assiette de kebab mixte avec viandes grillées, boulgour, salade de tomates et oignons et pain plat chez Kardeşler à Cihangir", caption: "Le karışık kebab : plusieurs grillades sur une assiette, le moyen le plus rapide pour une première table de découvrir le foyer." },
    lead: "Une carte de kebab turque peut courir à cent plats, et la peur du nouveau venu est de mal commander. La bonne nouvelle : le repas a une forme, et quand on la connaît, la carte se lit toute seule. La soupe ouvre, les mezzés se rassemblent, le kebab est la décision, le four en pierre est la joie, et le künefe ferme, si vous avez gardé de la place.",
    second: "C'est le parcours que nous ferions suivre à un ami chez Kardeşler, avec uniquement des plats que cette cuisine sert vraiment. Suivez-le dans l'ordre, partagez tout, et débattez de la question du piment comme si vous étiez né ici.",
    btnMenu: "Découvrir le menu",
    btnDirections: "Itinéraire",
    sections: [
      {
        title: "D'abord : la soupe",
        paras: [
          "Un repas de kebab commence par une soupe, toujours. Le bol classique du nouveau venu est l'ezogelin, lentilles corail avec riz et boulgour, concentré de poivron et beurre à la menthe, la soupe de la mariée de Gaziantep. Elle réchauffe sans remplir, et c'est exactement son travail.",
          "Si vous voulez quelque chose de plus doux, la soupe de poulet aux vermicelles est la route tranquille. Dans les deux cas, pressez le citron. Dans l'esprit, ce n'est pas facultatif, quoi que dise la carte.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "L'histoire dans la soupe : Ezogelin" },
      },
      {
        title: "Pendant que vous décidez : mezzés et pain chaud",
        paras: [
          "Les mezzés ne sont pas tant un plat que la table qui se remplit pendant que les vraies décisions se prennent. Le houmous et l'ezme épicée à la tomate sont les ouvertures froides ; l'içli köfte, la coque de boulgour farcie de viande épicée, arrive chaud et c'est celui pour lequel on se bat. Une assiette de mezzés mixtes résout le problème du choix en refusant de choisir.",
          "Commandez moins que vous ne pensez. Tout ceci est un prélude, et le gril n'a pas encore parlé.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "La décision : votre kebab",
        image: { src: "/images/adana.webp", alt: "Kebab Adana sur pain plat avec boulgour, salade de tomates et oignons et poivron vert grillé", caption: "L'Adana, piment rouge malaxé dans la viande. Un doute sur le feu ? Dites az acılı, ou prenez le côté Urfa." },
        paras: [
          "C'est le centre du repas, et la première question est la question du piment : Adana, fort au poivron rouge, ou Urfa, doux avec la douceur sombre de l'isot. Chez Kardeşler, les deux vivent sur une même assiette, le kebab Adana-Urfa : un nouveau venu peut prendre les deux et régler un débat national à une seule table.",
          "Autour : le beyti, viande hachée roulée dans le lavash avec yaourt et sauce tomate, pour ceux qui veulent leur kebab habillé ; le shish d'agneau, en dés et grillé aux bords, pour les puristes ; et le hünkar beğendi, viande sautée sur purée d'aubergine fumée, quand vous voulez le palais plutôt que le gril. Un kebab par personne est l'unité standard ; un second à partager pour la table est l'amélioration standard.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana ou Urfa : la différence, expliquée comme il faut" },
      },
      {
        title: "Du four en pierre : lahmacun et pide",
        paras: [
          "Ne sautez pas le four. Un lahmacun, le disque ultrafin avec son film de viande, roulé avec persil, oignon et citron, est la saveur complète la plus légère de la maison, et un pour deux à côté des kebabs est le bon geste de première visite.",
          "Le pide est l'autre voix du four : plus épais, en barque, avec des garnitures comme le fromage kaşar fondu ou le style de Konya à la viande hachée. Si la table est grande, commandez un pide pour le milieu et laissez-le être démoli.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun : ce que c'est et comment le manger" },
      },
      {
        title: "Le dessert : la règle du künefe",
        image: { src: "/images/kunefe.webp", alt: "Künefe dans un plat métallique rond, couvert de pistache concassée", caption: "Le künefe se commande quand on débarrasse les plats et se mange dès son arrivée, pendant que le fromage file encore." },
        paras: [
          "La règle est simple : si la table peut encore bouger, commandez un künefe. Il est cuit à la commande, kadayıf effiloché sur fromage non salé fondant sous le sirop : commandez-le quand les plats principaux sont débarrassés et prenez un thé pendant qu'il cuit. Quand il arrive, arrêtez de parler et mangez ; il n'attend pas.",
          "La fermeture plus douce est le fırın sütlaç, le riz au lait cuit au four avec sa peau bronzée, le dessert de mille enfances. Il n'y a pas de mauvaise réponse, seulement une réponse pleine.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe : le dessert qui ne peut pas attendre" },
      },
      {
        title: "Quoi boire avec",
        paras: [
          "L'ayran, la boisson au yaourt salé, est le plus vieux partenaire du kebab : froid, acidulé, bâti pour la fumée et le piment. Le şalgam, le jus fermenté de carotte noire d'Adana, est le choix du connaisseur avec le kebab, vif, violet, et pas pour les âmes sensibles. L'eau va très bien. Personne ne jugera.",
          "Après le repas, les verres rétrécissent : un petit thé, puis peut-être un autre, et un café turc pour fermer la soirée comme il faut. Le thé, dans ce pays, est moins une boisson qu'une ponctuation, et la fin d'un repas de kebab en prend deux ou trois phrases.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Notes pratiques pour la première visite",
        paras: [
          "Kardeşler est à Cihangir, à cinq minutes à pied de la place Taksim, et la cuisine est ouverte tous les jours de 09h00 à 02h00 avec toute la carte jusqu'à la fermeture. Les clients sans réservation sont les bienvenus ; pas besoin de réserver, ni de s'habiller. Les maisons de kebab sont des pièces de famille avec une meilleure cuisine.",
          "Commandez pour la table, pas pour vous : les plats ici sont faits pour être partagés, goûtés à travers la table et débattus. Et si vous bloquez quelque part, demandez l'assiette Adana-Urfa et un lahmacun. Des milliers de premières visites ont commencé exactement là.",
        ],
      },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Que commander en premier dans un restaurant de kebab turc ?",
        a: "Commencez par la soupe ezogelin, prenez houmous, ezme et içli köfte en mezzés, faites du kebab Adana ou Urfa votre plat principal, partagez un lahmacun du four en pierre, et fermez par un künefe et un thé. Ce parcours couvre toute la tradition en un repas.",
      },
      {
        q: "Quelle quantité commander ?",
        a: "Un kebab par personne, des mezzés et un lahmacun ou un pide à partager : c'est la quantité standard de première visite. Les portions sont faites pour partager, et vous pouvez toujours commander davantage : la cuisine tourne jusqu'à 02h00.",
      },
      {
        q: "Et si je n'aime pas le piquant ?",
        a: "Commandez le côté Urfa : c'est le kebab doux, assaisonné à l'isot pour la profondeur plutôt que pour le feu. La soupe ezogelin n'a aussi qu'une douce chaleur, et le beyti et le shish d'agneau ne sont pas des plats forts non plus.",
      },
      {
        q: "Y a-t-il des options végétariennes dans une maison de kebab ?",
        a: "Oui : la table de mezzés est largement végétarienne, houmous, ezme, salades et légumes farcis parmi eux, et le four en pierre fait des pides au fromage. Une maison de kebab nourrit les végétariens mieux que son nom ne le suggère.",
      },
      {
        q: "Faut-il réserver chez Kardeşler ?",
        a: "Non. Les clients sans réservation sont les bienvenus tous les jours de 09h00 à 02h00, à cinq minutes à pied de la place Taksim.",
      },
    ],
    relatedTitle: "Aller plus loin",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana ou Urfa : la différence, c'est le piment" },
      { slug: "lahmacun-story", title: "Lahmacun : de la viande sur une pâte" },
      { slug: "ezogelin-soup-story", title: "Ezogelin : la soupe de la mariée" },
      { slug: "kunefe-story", title: "Künefe : le dessert chaud au fromage d'Antakya" },
    ],
  },

  // GERMAN
  de: {
    metaTitle: "Zum ersten Mal im türkischen Kebaphaus? Was man in Cihangir bestellt | Kardeşler",
    metaDescription: "Ein Weg Gang für Gang für Ihr erstes türkisches Kebabessen: Ezogelin-Suppe, Vorspeisen, die Entscheidung Adana oder Urfa, Lahmacun und Pide aus dem Steinofen, Künefe, Ayran und türkischer Tee, alles von der echten Karte von Kardeşler in Cihangir.",
    badge: "RATGEBER FÜR DEN ERSTEN BESUCH",
    h1: "Ihr erster Kebap in Istanbul, bestellt wie ein Einheimischer",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Gemischte Kebapplatte mit Grillfleisch, Bulgur, Tomaten-Zwiebel-Salat und Fladenbrot bei Kardeşler in Cihangir", caption: "Karışık Kebap: mehrere Grillsachen auf einem Teller, der schnellste Weg für einen ersten Tisch, den Herd kennenzulernen." },
    lead: "Eine türkische Kebabkarte kann auf hundert Gerichte laufen, und die Angst des Neulings ist, falsch zu bestellen. Die gute Nachricht: Das Essen hat eine Form, und wer sie kennt, dem liest sich die Karte von selbst. Suppe eröffnet, Vorspeisen sammeln sich, der Kebab ist die Entscheidung, der Steinofen ist die Freude, und Künefe schließt, wenn Sie Platz gelassen haben.",
    second: "Dies ist der Weg, auf dem wir einen Freund bei Kardeşler führen würden, nur mit Gerichten, die diese Küche wirklich serviert. Folgen Sie ihm der Reihe nach, teilen Sie alles, und streiten Sie über die Pfefferfrage, als wären Sie hier geboren.",
    btnMenu: "Speisekarte ansehen",
    btnDirections: "Anfahrt",
    sections: [
      {
        title: "Zuerst: Suppe",
        paras: [
          "Ein Kebabessen beginnt mit Suppe, immer. Die klassische Schale des Neulings ist Ezogelin, rote Linsen mit Reis und Bulgur, Paprikamark und Minzbutter, die Brautsuppe aus Gaziantep. Sie wärmt, ohne zu füllen, und das ist genau ihre Aufgabe.",
          "Wollen Sie etwas Sanfteres, ist die Hühnersuppe mit Fadennudeln der milde Weg. In jedem Fall drücken Sie die Zitrone aus. Im Geist ist das nicht freiwillig, was immer die Karte sagt.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "Die Geschichte in der Suppe: Ezogelin" },
      },
      {
        title: "Während Sie entscheiden: Vorspeisen und warmes Brot",
        paras: [
          "Vorspeisen sind weniger ein Gang als der Tisch, der sich füllt, während die echten Entscheidungen fallen. Hummus und die scharfe Tomaten-Ezme sind die kalten Eröffner; İçli Köfte, die mit gewürztem Fleisch gefüllte Bulgurhülle, kommt heiß und ist das, um das man kämpft. Ein gemischter Vorspeisenteller löst das Auswahlproblem, indem er sich weigert zu wählen.",
          "Bestellen Sie weniger, als Sie denken. All das ist ein Vorspiel, und der Grill hat noch nicht gesprochen.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "Die Entscheidung: Ihr Kebab",
        image: { src: "/images/adana.webp", alt: "Adana Kebap auf Fladenbrot mit Bulgur, Tomaten-Zwiebel-Salat und gegrillter grüner Paprika", caption: "Adana, mit der roten Chili ins Fleisch geknetet. Unsicher wegen der Schärfe? Sagen Sie az acılı oder nehmen Sie die Urfa-Seite." },
        paras: [
          "Dies ist die Mitte des Essens, und die erste Frage ist die Pfefferfrage: Adana, scharf mit rotem Pfeffer, oder Urfa, mild mit der dunklen Süße des Isot. Bei Kardeşler leben beide auf einem Teller, dem Adana-Urfa-Kebab, also kann ein Neuling beide nehmen und einen nationalen Streit an einem Tisch beenden.",
          "Drumherum: Beyti, in Lavash gewickeltes Hackfleisch mit Joghurt und Tomatensauce, für alle, die ihren Kebab angezogen wollen; Lammspieß, gewürfelt und an den Rändern geröstet, für Puristen; und Hünkar Beğendi, sautiertes Fleisch auf Püree aus geräucherter Aubergine, wenn Sie den Palast statt des Grills wollen. Ein Kebab pro Person ist die Standardeinheit; ein zweiter zum Teilen für den Tisch ist die Standardaufrüstung.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana oder Urfa: der Unterschied, richtig erklärt" },
      },
      {
        title: "Aus dem Steinofen: Lahmacun und Pide",
        paras: [
          "Überspringen Sie den Ofen nicht. Ein Lahmacun, der hauchdünne Fladen mit seinem Fleischfilm, gerollt mit Petersilie, Zwiebel und Zitrone, ist der leichteste volle Geschmack im Haus, und einer für zwei neben den Kebabs ist der richtige Zug beim ersten Besuch.",
          "Pide ist die andere Stimme des Ofens: dicker, schiffchenförmig, mit Belägen wie geschmolzenem Kaşar-Käse oder der Art von Konya mit Hackfleisch. Ist der Tisch groß, bestellen Sie eine Pide für die Mitte und lassen Sie sie vernichten.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun: was es ist und wie man es isst" },
      },
      {
        title: "Dessert: die Künefe-Regel",
        image: { src: "/images/kunefe.webp", alt: "Künefe in einer runden Metallform, bestreut mit gehackter Pistazie", caption: "Künefe bestellt man, wenn die Hauptgerichte abgeräumt werden, und isst ihn sofort, solange der Käse noch zieht." },
        paras: [
          "Die Regel ist einfach: Kann der Tisch sich noch bewegen, bestellen Sie Künefe. Es wird auf Bestellung gebacken, zerrupfter Kadayıf über schmelzendem ungesalzenem Käse unter Sirup, also bestellen Sie es, wenn die Hauptgänge abgeräumt sind, und trinken Sie Tee, während es bäckt. Wenn es landet, hören Sie auf zu reden und essen Sie; es wartet nicht.",
          "Der sanftere Schluss ist Fırın Sütlaç, gebackener Milchreis mit seiner gebräunten Haut, das Dessert von tausend Kindheiten. Es gibt keine falsche Antwort, nur eine volle.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe: das Dessert, das nicht warten kann" },
      },
      {
        title: "Was dazu trinken",
        paras: [
          "Ayran, das salzige Joghurtgetränk, ist der älteste Partner des Kebabs: kalt, sauer, gebaut für Rauch und Pfeffer. Şalgam, der fermentierte Saft der schwarzen Karotte aus Adana, ist die Wahl des Kenners zum Kebab, scharf, violett und nichts für Zartbesaitete. Wasser ist in Ordnung. Niemand wird urteilen.",
          "Nach dem Essen schrumpfen die Gläser: ein kleiner Tee, dann vielleicht noch einer, und ein türkischer Kaffee, um den Abend richtig zu schließen. Tee ist in diesem Land weniger ein Getränk als Zeichensetzung, und das Ende eines Kebabessens nimmt zwei, drei Sätze davon.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Praktische Hinweise für den ersten Besuch",
        paras: [
          "Kardeşler liegt in Cihangir, fünf Minuten zu Fuß vom Taksim-Platz, und die Küche ist jeden Tag von 09:00 bis 02:00 Uhr offen, mit der ganzen Karte bis zur Schließung. Gäste ohne Reservierung sind willkommen; Sie brauchen keine Reservierung und müssen sich nicht herausputzen. Kebabhäuser sind Familienzimmer mit besserem Essen.",
          "Bestellen Sie für den Tisch, nicht für sich: Die Gerichte hier sind gebaut, um geteilt, über den Tisch gekostet und diskutiert zu werden. Und wenn Sie irgendwo festhängen, verlangen Sie den Adana-Urfa-Teller und ein Lahmacun. Tausende erste Besuche haben genau dort begonnen.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Was sollte ich in einem türkischen Kebabrestaurant zuerst bestellen?",
        a: "Beginnen Sie mit Ezogelin-Suppe, nehmen Sie Hummus, Ezme und İçli Köfte als Vorspeisen, machen Sie den Adana- oder Urfa-Kebab zu Ihrem Hauptgang, teilen Sie ein Lahmacun aus dem Steinofen und schließen Sie mit Künefe und Tee. Dieser Weg deckt die ganze Tradition in einem Essen ab.",
      },
      {
        q: "Wie viel Essen sollten wir bestellen?",
        a: "Ein Kebab pro Person, Vorspeisen und ein Lahmacun oder eine Pide zum Teilen ist die Standardmenge des ersten Besuchs. Die Portionen sind zum Teilen gebaut, und Sie können immer mehr bestellen: Die Küche läuft bis 02:00 Uhr.",
      },
      {
        q: "Was, wenn ich Scharfes nicht mag?",
        a: "Bestellen Sie die Urfa-Seite: Das ist der milde Kebab, mit Isot für Tiefe gewürzt statt für Schärfe. Ezogelin-Suppe hat auch nur eine sanfte Wärme, und Beyti und Lammspieß sind ebenfalls keine scharfen Gerichte.",
      },
      {
        q: "Gibt es in einem Kebabhaus vegetarische Optionen?",
        a: "Ja: Der Vorspeisentisch ist weitgehend vegetarisch, Hummus, Ezme, Salate und gefülltes Gemüse darunter, und der Steinofen macht Käse-Pide. Ein Kebabhaus füttert Vegetarier besser, als sein Name vermuten lässt.",
      },
      {
        q: "Brauche ich bei Kardeşler eine Reservierung?",
        a: "Nein. Gäste ohne Reservierung sind jeden Tag von 09:00 bis 02:00 Uhr willkommen, fünf Minuten zu Fuß vom Taksim-Platz.",
      },
    ],
    relatedTitle: "Tiefer gehen",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana oder Urfa: Der Unterschied ist der Pfeffer" },
      { slug: "lahmacun-story", title: "Lahmacun: Fleisch mit Teig" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: die Suppe der Braut" },
      { slug: "kunefe-story", title: "Künefe: Antakyas heißes Käsedessert" },
    ],
  },

  // ITALIAN
  it: {
    metaTitle: "Prima volta in un kebab turco? Cosa ordinare a Cihangir | Kardeşler",
    metaDescription: "Un percorso portata per portata per il primo pasto di kebab turco: zuppa ezogelin, mezzé, la decisione Adana o Urfa, lahmacun e pide dal forno a pietra, künefe, ayran e tè turco, tutto dal vero menù di Kardeşler a Cihangir.",
    badge: "GUIDA ALLA PRIMA VISITA",
    h1: "Il vostro primo kebab a Istanbul, ordinato come gente del posto",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Piatto di kebab misto con carni alla griglia, bulgur, insalata di pomodori e cipolle e pane piatto da Kardeşler a Cihangir", caption: "Karışık kebab: diverse grigliate in un piatto, il modo più rapido per un primo tavolo di conoscere il focolare." },
    lead: "Un menù di kebab turco può correre a cento piatti, e la paura del nuovo arrivato è ordinare male. La buona notizia: il pasto ha una forma, e quando la conosci il menù si legge da solo. La zuppa apre, i mezzé si radunano, il kebab è la decisione, il forno a pietra è la gioia, e il künefe chiude, se avete lasciato spazio.",
    second: "Questo è il percorso su cui porteremmo un amico da Kardeşler, usando solo piatti che questa cucina serve davvero. Seguitelo in ordine, condividete tutto, e discutete sulla questione del peperone come se foste nati qui.",
    btnMenu: "Scopri il menù",
    btnDirections: "Come arrivare",
    sections: [
      {
        title: "Prima: la zuppa",
        paras: [
          "Un pasto di kebab comincia con una zuppa, sempre. La ciotola classica del nuovo arrivato è l'ezogelin, lenticchie rosse con riso e bulgur, concentrato di peperone e burro alla menta, la zuppa della sposa di Gaziantep. Scalda senza riempire, ed è esattamente il suo lavoro.",
          "Se volete qualcosa di più gentile, la zuppa di pollo con vermicelli è la strada morbida. In ogni caso spremete il limone. Nello spirito non è facoltativo, qualunque cosa dica il menù.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "La storia dentro la zuppa: Ezogelin" },
      },
      {
        title: "Mentre decidete: mezzé e pane caldo",
        paras: [
          "I mezzé non sono tanto una portata quanto la tavola che si riempie mentre si prendono le decisioni vere. L'hummus e l'ezme piccante di pomodoro sono le aperture fredde; l'içli köfte, il guscio di bulgur ripieno di carne speziata, arriva caldo ed è quello per cui si litiga. Un piatto di mezzé misti risolve il problema della scelta rifiutandosi di scegliere.",
          "Ordinate meno di quanto pensate. Tutto questo è un preludio, e la griglia non ha ancora parlato.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "La decisione: il vostro kebab",
        image: { src: "/images/adana.webp", alt: "Kebab Adana su pane piatto con bulgur, insalata di pomodori e cipolle e peperone verde grigliato", caption: "L'Adana, con il peperoncino rosso impastato nella carne. Dubbi sul fuoco? Dite az acılı, oppure prendete il lato Urfa." },
        paras: [
          "Questo è il centro del pasto, e la prima domanda è la questione del peperone: Adana, forte col peperone rosso, o Urfa, mite con la dolcezza scura dell'isot. Da Kardeşler entrambi vivono su un solo piatto, il kebab Adana-Urfa, così un nuovo arrivato può prenderli entrambi e chiudere un dibattito nazionale a una sola tavola.",
          "Intorno: il beyti, carne macinata arrotolata nel lavash con yogurt e salsa di pomodoro, per chi vuole il kebab vestito; lo spiedo d'agnello, a cubetti e bruciacchiato ai bordi, per i puristi; e l'hünkar beğendi, carne saltata su purea di melanzana affumicata, quando volete il palazzo invece della griglia. Un kebab a persona è l'unità standard; un secondo da condividere per la tavola è il miglioramento standard.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana o Urfa: la differenza, spiegata come si deve" },
      },
      {
        title: "Dal forno a pietra: lahmacun e pide",
        paras: [
          "Non saltate il forno. Un lahmacun, il disco sottilissimo con la sua pellicola di carne, arrotolato con prezzemolo, cipolla e limone, è il sapore completo più leggero della casa, e uno in due accanto ai kebab è la mossa giusta della prima visita.",
          "La pide è l'altra voce del forno: più spessa, a barchetta, con condimenti come il formaggio kaşar fuso o lo stile di Konya con la carne macinata. Se la tavola è grande, ordinate una pide per il centro e lasciate che venga demolita.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun: cos'è e come si mangia" },
      },
      {
        title: "Il dolce: la regola del künefe",
        image: { src: "/images/kunefe.webp", alt: "Künefe in una teglia metallica rotonda, coperto di pistacchio tritato", caption: "Il künefe si ordina mentre si sparecchiano i piatti principali e si mangia appena arriva, finché il formaggio fila ancora." },
        paras: [
          "La regola è semplice: se la tavola riesce ancora a muoversi, ordinate il künefe. Si cuoce al momento, kadayıf sfilacciato su formaggio non salato fondente sotto lo sciroppo, quindi ordinatelo quando i piatti principali vengono sparecchiati e prendete un tè mentre cuoce. Quando arriva, smettete di parlare e mangiate; non aspetta.",
          "La chiusura più gentile è il fırın sütlaç, il riso al latte cotto al forno con la sua pelle abbronzata, il dolce di mille infanzie. Non c'è una risposta sbagliata, solo una risposta piena.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe: il dolce che non può aspettare" },
      },
      {
        title: "Cosa bere con tutto questo",
        paras: [
          "L'ayran, la bevanda allo yogurt salato, è il partner più antico del kebab: freddo, acidulo, costruito per il fumo e il peperone. Lo şalgam, il succo fermentato di carota nera di Adana, è la scelta del conoscitore col kebab, pungente, viola e non per i deboli di cuore. L'acqua va benissimo. Nessuno giudicherà.",
          "Dopo il pasto i bicchieri si restringono: un tè piccolo, poi forse un altro, e un caffè turco per chiudere la serata come si deve. Il tè, in questo paese, è meno una bevanda che una punteggiatura, e la fine di un pasto di kebab ne prende due o tre frasi.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Note pratiche per la prima visita",
        paras: [
          "Kardeşler è a Cihangir, a cinque minuti a piedi da piazza Taksim, e la cucina è aperta ogni giorno dalle 09:00 alle 02:00 con tutto il menù fino alla chiusura. Chi arriva senza prenotazione è benvenuto; non serve prenotare e non serve vestirsi eleganti. Le case di kebab sono stanze di famiglia con cibo migliore.",
          "Ordinate per la tavola, non per voi: i piatti qui sono fatti per essere condivisi, assaggiati attraverso la tavola e discussi. E se vi bloccate da qualche parte, chiedete il piatto Adana-Urfa e un lahmacun. Migliaia di prime visite sono cominciate esattamente lì.",
        ],
      },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Cosa dovrei ordinare per primo in un ristorante di kebab turco?",
        a: "Cominciate con la zuppa ezogelin, prendete hummus, ezme e içli köfte come mezzé, fate del kebab Adana o Urfa il vostro piatto principale, condividete un lahmacun dal forno a pietra e chiudete con künefe e tè. Questo percorso copre tutta la tradizione in un pasto.",
      },
      {
        q: "Quanto cibo dovremmo ordinare?",
        a: "Un kebab a persona, mezzé e un lahmacun o una pide da condividere è la quantità standard della prima visita. Le porzioni sono fatte per condividere, e potete sempre ordinare di più: la cucina gira fino alle 02:00.",
      },
      {
        q: "E se non mi piace il piccante?",
        a: "Ordinate il lato Urfa: è il kebab mite, condito con isot per la profondità invece che per il calore. Anche la zuppa ezogelin ha solo un calore gentile, e il beyti e lo spiedo d'agnello non sono piatti piccanti.",
      },
      {
        q: "Ci sono opzioni vegetariane in una casa di kebab?",
        a: "Sì: la tavola dei mezzé è in gran parte vegetariana, hummus, ezme, insalate e verdure ripiene tra loro, e il forno a pietra fa la pide al formaggio. Una casa di kebab nutre i vegetariani meglio di quanto il suo nome suggerisca.",
      },
      {
        q: "Serve prenotare da Kardeşler?",
        a: "No. Chi arriva senza prenotazione è benvenuto ogni giorno dalle 09:00 alle 02:00, a cinque minuti a piedi da piazza Taksim.",
      },
    ],
    relatedTitle: "Andare più a fondo",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la differenza è il peperoncino" },
      { slug: "lahmacun-story", title: "Lahmacun: carne con impasto" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: la zuppa della sposa" },
      { slug: "kunefe-story", title: "Künefe: il dolce caldo al formaggio di Antakya" },
    ],
  },

  // SPANISH
  es: {
    metaTitle: "¿Primera vez en un kebab turco? Qué pedir en Cihangir | Kardeşler",
    metaDescription: "Un camino plato a plato para tu primera comida de kebab turco: sopa ezogelin, entrantes, la decisión Adana o Urfa, lahmacun y pide del horno de piedra, künefe, ayran y té turco, todo del menú real de Kardeşler en Cihangir.",
    badge: "GUÍA DE PRIMERA VISITA",
    h1: "Tu primer kebab en Estambul, pedido como uno de aquí",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Plato de kebab mixto con carnes a la parrilla, bulgur, ensalada de tomate y cebolla y pan plano en Kardeşler, Cihangir", caption: "Karışık kebab: varias parrillas en un plato, la forma más rápida de que una primera mesa conozca el fogón." },
    lead: "Un menú de kebab turco puede correr hasta cien platos, y el miedo del recién llegado es pedir mal. La buena noticia: la comida tiene una forma, y cuando la conoces el menú se lee solo. La sopa abre, los entrantes se reúnen, el kebab es la decisión, el horno de piedra es la alegría, y el künefe cierra, si dejaste sitio.",
    second: "Este es el camino por el que llevaríamos a un amigo en Kardeşler, usando solo platos que esta cocina sirve de verdad. Síguelo en orden, comparte todo, y discute la cuestión del picante como si hubieras nacido aquí.",
    btnMenu: "Ver el menú",
    btnDirections: "Cómo llegar",
    sections: [
      {
        title: "Primero: la sopa",
        paras: [
          "Una comida de kebab empieza con sopa, siempre. El cuenco clásico del recién llegado es la ezogelin, lentejas rojas con arroz y bulgur, concentrado de pimiento y mantequilla de menta, la sopa de la novia de Gaziantep. Calienta sin llenar, y ese es exactamente su trabajo.",
          "Si quieres algo más suave, la sopa de pollo con fideos es el camino tranquilo. En cualquier caso, exprime el limón. En espíritu no es opcional, diga lo que diga el menú.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "La historia dentro de la sopa: Ezogelin" },
      },
      {
        title: "Mientras decides: entrantes y pan caliente",
        paras: [
          "Los entrantes no son tanto un plato como la mesa llenándose mientras se toman las decisiones de verdad. El hummus y la ezme picante de tomate son las aperturas frías; el içli köfte, la cáscara de bulgur rellena de carne especiada, llega caliente y es el que se disputa. Un plato de entrantes mixtos resuelve el problema de elegir negándose a elegir.",
          "Pide menos de lo que piensas. Todo esto es un preludio, y la parrilla aún no ha hablado.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "La decisión: tu kebab",
        image: { src: "/images/adana.webp", alt: "Kebab Adana sobre pan plano con bulgur, ensalada de tomate y cebolla y pimiento verde a la brasa", caption: "El Adana, con el chile rojo amasado dentro de la carne. ¿Dudas con el fuego? Di az acılı o toma el lado Urfa." },
        paras: [
          "Este es el centro de la comida, y la primera pregunta es la cuestión del picante: Adana, fuerte con pimiento rojo, o Urfa, suave con la dulzura oscura del isot. En Kardeşler ambos viven en un solo plato, el kebab Adana-Urfa, así que un recién llegado puede tomar los dos y cerrar un debate nacional en una sola mesa.",
          "Alrededor: el beyti, carne picada envuelta en lavash con yogur y salsa de tomate, para quien quiere su kebab vestido; el shish de cordero, en dados y tostado por los bordes, para puristas; y el hünkar beğendi, carne salteada sobre puré de berenjena ahumada, cuando quieres el palacio en vez de la parrilla. Un kebab por persona es la unidad estándar; un segundo para compartir en la mesa es la mejora estándar.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana o Urfa: la diferencia, explicada como se debe" },
      },
      {
        title: "Del horno de piedra: lahmacun y pide",
        paras: [
          "No te saltes el horno. Un lahmacun, el disco finísimo con su película de carne, enrollado con perejil, cebolla y limón, es el sabor completo más ligero del local, y uno entre dos junto a los kebabs es el movimiento correcto de primera visita.",
          "La pide es la otra voz del horno: más gruesa, en forma de barca, con coberturas como el queso kaşar fundido o el estilo de Konya con carne picada. Si la mesa es grande, pide una pide para el centro y deja que sea demolida.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun: qué es y cómo se come" },
      },
      {
        title: "El postre: la regla del künefe",
        image: { src: "/images/kunefe.webp", alt: "Künefe en una bandeja metálica redonda, cubierto de pistacho picado", caption: "El künefe se pide cuando se retiran los platos principales y se come al momento, mientras el queso aún se estira." },
        paras: [
          "La regla es simple: si la mesa aún puede moverse, pide künefe. Se hornea al momento, kadayıf deshilachado sobre queso sin sal fundente bajo almíbar, así que pídelo cuando se retiren los platos principales y toma té mientras se hornea. Cuando aterrice, deja de hablar y come; no espera.",
          "El cierre más suave es el fırın sütlaç, el arroz con leche al horno con su piel bronceada, el postre de mil infancias. No hay respuesta equivocada, solo una respuesta llena.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe: el postre que no puede esperar" },
      },
      {
        title: "Qué beber con todo esto",
        paras: [
          "El ayran, la bebida de yogur salado, es el socio más antiguo del kebab: frío, ácido, construido para el humo y el picante. El şalgam, el zumo fermentado de zanahoria negra de Adana, es la elección del conocedor con el kebab, punzante, morado y no para los de corazón débil. El agua está bien. Nadie juzgará.",
          "Después de la comida los vasos se encogen: un té pequeño, luego quizá otro, y un café turco para cerrar la velada como se debe. El té, en este país, es menos una bebida que una puntuación, y el final de una comida de kebab toma dos o tres frases de él.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "Notas prácticas para la primera visita",
        paras: [
          "Kardeşler está en Cihangir, a cinco minutos a pie de la plaza Taksim, y la cocina está abierta cada día de 09:00 a 02:00 con todo el menú hasta el cierre. Quien llega sin reserva es bienvenido; no necesitas reservar ni vestirte de gala. Las casas de kebab son salas familiares con mejor comida.",
          "Pide para la mesa, no para ti: los platos aquí están hechos para compartirse, probarse a través de la mesa y discutirse. Y si te atascas en algún punto, pide el plato Adana-Urfa y un lahmacun. Miles de primeras visitas empezaron exactamente ahí.",
        ],
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué debería pedir primero en un restaurante de kebab turco?",
        a: "Empieza con la sopa ezogelin, toma hummus, ezme e içli köfte como entrantes, haz del kebab Adana o Urfa tu plato principal, comparte un lahmacun del horno de piedra y cierra con künefe y té. Ese camino cubre toda la tradición en una comida.",
      },
      {
        q: "¿Cuánta comida deberíamos pedir?",
        a: "Un kebab por persona, entrantes y un lahmacun o una pide para compartir es la cantidad estándar de primera visita. Las porciones están hechas para compartir, y siempre puedes pedir más: la cocina funciona hasta las 02:00.",
      },
      {
        q: "¿Y si no me gusta el picante?",
        a: "Pide el lado Urfa: es el kebab suave, condimentado con isot para la profundidad en vez del calor. La sopa ezogelin también tiene solo un calor suave, y el beyti y el shish de cordero tampoco son platos picantes.",
      },
      {
        q: "¿Hay opciones vegetarianas en una casa de kebab?",
        a: "Sí: la mesa de entrantes es en gran parte vegetariana, hummus, ezme, ensaladas y verduras rellenas entre ellos, y el horno de piedra hace pide de queso. Una casa de kebab alimenta a los vegetarianos mejor de lo que sugiere su nombre.",
      },
      {
        q: "¿Necesito reserva en Kardeşler?",
        a: "No. Quien llega sin reserva es bienvenido cada día de 09:00 a 02:00, a cinco minutos a pie de la plaza Taksim.",
      },
    ],
    relatedTitle: "Profundiza",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la diferencia está en el picante" },
      { slug: "lahmacun-story", title: "Lahmacun: carne con masa" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: la sopa de la novia" },
      { slug: "kunefe-story", title: "Künefe: el postre caliente de queso de Antakya" },
    ],
  },

  // CHINESE
  zh: {
    metaTitle: "第一次吃土耳其烤肉？在 Cihangir 点什么、怎么点 | Kardeşler",
    metaDescription: "第一次吃土耳其烤肉的一道一道路线：ezogelin 汤、前菜、Adana 还是 Urfa 的决定、石炉的 lahmacun 和 pide、künefe、ayran 和土耳其茶，全部来自 Kardeşler 在 Cihangir 的真实菜单。",
    badge: "初次到访指南",
    h1: "在伊斯坦布尔的第一顿烤肉，像本地人一样点",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "Kardeşler Cihangir 的混合烤肉拼盘，有烤肉、布格麦、番茄洋葱沙拉和扁面包", caption: "Karışık kebab 混合烤肉：一盘多种烤品，是第一桌客人认识烤炉最快的方式。" },
    lead: "土耳其烤肉菜单可以长达上百道菜，新手最怕点错。好消息是：这顿饭有形状，知道了形状，菜单自己会读。汤开场，前菜聚拢，烤肉是决定，石炉是乐趣，künefe 收尾，如果您留了肚子的话。",
    second: "这是我们会带朋友在 Kardeşler 走的路线，只用这家厨房真正供应的菜。按顺序走，什么都分着吃，像生在这里一样争论辣椒问题。",
    btnMenu: "查看菜单",
    btnDirections: "查看路线",
    sections: [
      {
        title: "第一道：汤",
        paras: [
          "烤肉餐以汤开始，永远如此。新手的经典一碗是 ezogelin，红扁豆配大米和碾碎小麦、辣椒酱和薄荷黄油，来自加济安泰普的新娘汤。它让您暖起来又不撑着您，这正是它的工作。",
          "如果想要更温和的，粉丝鸡汤是安静的路。无论哪碗，挤柠檬。从精神上说这不是可选项，不管菜单怎么说。",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "汤里的故事：Ezogelin" },
      },
      {
        title: "做决定时：前菜和热面包",
        paras: [
          "前菜与其说是一道菜，不如说是真正的决定在做时桌面在填满。鹰嘴豆泥和辣番茄 ezme 是冷开场；内馅 köfte，碾碎小麦壳里包着香料肉，热着上桌，是要争的那一个。混合前菜拼盘用拒绝选择的方式解决选择问题。",
          "比您想的点得少一点。这一切都是序曲，烤架还没开口。",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "决定：您的烤肉",
        image: { src: "/images/adana.webp", alt: "扁面包上的 Adana 烤肉，配布格麦、番茄洋葱沙拉和烤青椒", caption: "Adana 的红辣椒是揉进肉里的。拿不准辣度？说 az acılı，或者选 Urfa 那一侧。" },
        paras: [
          "这是这顿饭的中心，第一个问题是辣椒问题：红辣椒的辣 Adana，还是 isot 深色甜味的温和 Urfa。在 Kardeşler，两者活在同一盘里，Adana-Urfa 烤肉，所以新手可以两个都要，在一张桌上结束一场全国争论。",
          "它周围：beyti，肉末卷在 lavash 里配酸奶和番茄酱，给想把烤肉穿戴整齐的人；羊肉串，肉丁边缘烤焦，给纯粹主义者；还有 hünkar beğendi，烟熏茄子泥上的炒肉，当您想要宫廷而不是烤架时。每人一份烤肉是标准单位，全桌再分一份是标准升级。",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "Adana 还是 Urfa：区别，正经讲清" },
      },
      {
        title: "石炉出品：lahmacun 和 pide",
        paras: [
          "别跳过炉子。一张 lahmacun，薄如纸的圆饼带着它的肉膜，卷上欧芹、洋葱和柠檬，是这栋楼里最轻盈的完整味道，在烤肉旁边两人分一张是第一次到访的正确动作。",
          "Pide 是炉子的另一个声音：更厚，船形，上面有融化的 kaşar 奶酪或科尼亚式肉末等配料。如果桌子大，点一份 pide 放中间，让它被消灭。",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "Lahmacun：它是什么，怎么吃" },
      },
      {
        title: "甜点：künefe 规则",
        image: { src: "/images/kunefe.webp", alt: "圆形金属盘中的 künefe，表面撒着开心果碎", caption: "Künefe 在撤主菜时点，一上桌就吃，趁奶酪还能拉丝。" },
        paras: [
          "规则很简单：如果桌子还能动，就点 künefe。它现点现烤，细丝 kadayıf 盖在糖浆下融化的无盐奶酪上，所以主菜撤下时就点它，烤的时候喝茶。它一到，停下谈话开吃，它不等。",
          "更温和的收尾是 fırın sütlaç，烤米布丁带着它古铜色的皮，是上千个童年的甜点。没有错误答案，只有吃饱的答案。",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "Künefe：不能等的甜点" },
      },
      {
        title: "配什么喝",
        paras: [
          "Ayran，咸酸奶饮，是烤肉最老的伙伴：凉的、酸的、为烟和辣椒而生。Şalgam，来自 Adana 的发酵黑胡萝卜汁，是行家配烤肉的选择，尖锐、紫色，不适合胆小的人。水也可以。没人会评判。",
          "饭后杯子变小：一小杯茶，然后也许再来一杯，再来一杯土耳其咖啡把夜晚正确地收尾。在这个国家，茶与其说是饮料不如说是标点，一顿烤肉餐的结尾要用它两三句话。",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "第一次到访的实用提醒",
        paras: [
          "Kardeşler 在 Cihangir，离塔克西姆广场步行五分钟，厨房每天 09:00 到 02:00 营业，全菜单供应到打烊。不预约也欢迎，不需要订位，也不需要盛装。烤肉店是食物更好的家庭房间。",
          "为桌子点菜，不为自己：这里的菜生来就是要分享、隔着桌子尝、为之争论的。如果您在哪一步卡住，就要 Adana-Urfa 盘和一张 lahmacun。上千次第一次到访正是从那里开始的。",
        ],
      },
    ],
    faqTitle: "常见问题",
    faq: [
      {
        q: "在土耳其烤肉店应该先点什么？",
        a: "从 ezogelin 汤开始，前菜要鹰嘴豆泥、ezme 和内馅 köfte，主菜选 Adana 或 Urfa 烤肉，分一张石炉 lahmacun，以 künefe 和茶收尾。这条路线一顿饭走完整个传统。",
      },
      {
        q: "我们应该点多少？",
        a: "每人一份烤肉，前菜加一张 lahmacun 或 pide 分享，是第一次到访的标准量。份量是为分享做的，您随时可以再加：厨房营业到 02:00。",
      },
      {
        q: "如果我不喜欢辣怎么办？",
        a: "点 Urfa 那一边：它是温和的烤肉，用 isot 调味取深度而不是辣度。Ezogelin 汤也只有温和的暖意，beyti 和羊肉串也不是辣菜。",
      },
      {
        q: "烤肉店有素食选择吗？",
        a: "有：前菜桌大部分是素的，鹰嘴豆泥、ezme、沙拉和酿蔬菜都在其中，石炉还做奶酪 pide。烤肉店喂素食者比它的名字听起来要好。",
      },
      {
        q: "在 Kardeşler 需要订位吗？",
        a: "不需要。每天 09:00 到 02:00 不预约也欢迎，离塔克西姆广场步行五分钟。",
      },
    ],
    relatedTitle: "深入了解",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana 还是 Urfa：区别在辣椒" },
      { slug: "lahmacun-story", title: "Lahmacun：肉与面团" },
      { slug: "ezogelin-soup-story", title: "Ezogelin：新娘的汤" },
      { slug: "kunefe-story", title: "Künefe：安塔基亚的热奶酪甜点" },
    ],
  },

  // KOREAN
  ko: {
    metaTitle: "터키 케밥집이 처음이라면? 지한기르에서 무엇을 어떻게 주문할까 | Kardeşler",
    metaDescription: "첫 터키 케밥 식사를 위한 코스별 길입니다. 에조겔린 수프, 메제, 아다나와 우르파의 결정, 돌 오븐의 라흐마준과 피데, 퀴네페, 아이란과 터키 차까지, 모두 지한기르 Kardeşler의 실제 메뉴에서 가져왔습니다.",
    badge: "첫 방문 가이드",
    h1: "이스탄불에서의 첫 케밥, 현지인처럼 주문하기",
    heroImage: { src: "/images/27-Karisik-Kebap_1.webp", alt: "지한기르 Kardeşler의 구운 고기, 불가르, 토마토 양파 샐러드와 납작빵이 담긴 모둠 케밥 접시", caption: "Karışık kebab 모둠 케밥: 한 접시에 여러 구이, 첫 테이블이 화덕을 알아가는 가장 빠른 길입니다." },
    lead: "터키 케밥 메뉴는 백 가지까지 갈 수 있고, 처음 오는 사람의 두려움은 잘못 주문하는 것입니다. 좋은 소식은 식사에 형태가 있다는 것입니다. 그 형태를 알면 메뉴가 스스로 읽힙니다. 수프가 열고, 메제가 모이고, 케밥이 결정이고, 돌 오븐이 기쁨이며, 자리를 남겼다면 퀴네페가 닫습니다.",
    second: "이것은 Kardeşler에서 친구를 안내할 길로, 이 주방이 실제로 내는 요리만으로 구성했습니다. 순서대로 따라가고, 모든 것을 나누고, 고추 문제를 여기서 태어난 사람처럼 논쟁하세요.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    sections: [
      {
        title: "첫째: 수프",
        paras: [
          "케밥 식사는 수프로 시작합니다. 언제나 그렇습니다. 처음 오는 사람의 고전적인 한 그릇은 에조겔린입니다. 붉은 렌틸에 쌀과 불구르, 고추 페이스트와 민트 버터, 가지안테프의 신부 수프입니다. 배를 채우지 않고 몸을 덥히는데, 그것이 정확히 그 일입니다.",
          "더 순한 것을 원하면 실국수 닭 수프가 조용한 길입니다. 어느 쪽이든 레몬을 짜세요. 메뉴가 뭐라 하든, 정신으로는 선택 사항이 아닙니다.",
        ],
        dishes: ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi"],
        link: { slug: "ezogelin-soup-story", label: "수프 속 이야기: 에조겔린" },
      },
      {
        title: "결정하는 동안: 메제와 따뜻한 빵",
        paras: [
          "메제는 코스라기보다 진짜 결정이 내려지는 동안 식탁이 채워지는 것입니다. 후무스와 매운 토마토 에즈메가 차가운 시작이고, 양념한 고기를 넣은 불구르 껍질인 이칠리 쾨프테는 뜨겁게 나와 다투는 대상입니다. 모둠 메제 접시는 선택을 거부함으로써 선택 문제를 해결합니다.",
          "생각보다 적게 주문하세요. 이 모든 것은 전주곡이고, 그릴은 아직 말하지 않았습니다.",
        ],
        dishes: ["humus", "ezme_salata", "icli_kofte", "karisik_meze_tabagi"],
      },
      {
        title: "결정: 당신의 케밥",
        image: { src: "/images/adana.webp", alt: "납작빵 위의 아다나 케밥과 불가르, 토마토 양파 샐러드, 구운 풋고추", caption: "아다나는 붉은 고추를 고기에 치대 넣습니다. 맵기가 걱정되면 az acılı라고 하거나 우르파 쪽을 고르세요." },
        paras: [
          "이곳이 식사의 중심이고, 첫 질문은 고추 문제입니다. 붉은 고추로 매운 아다나인가, 이소트의 어두운 단맛으로 순한 우르파인가. Kardeşler에서는 둘이 한 접시에 삽니다. 아다나 우르파 케밥이라, 처음 오는 사람은 둘 다 가져가 한 식탁에서 전국적 논쟁을 끝낼 수 있습니다.",
          "그 둘레에는 베티, 요구르트와 토마토 소스를 곁들인 라바슈에 싼 다진 고기로 케밥을 차려입혀 원하는 분께, 양고기 시시, 깍둑 썰어 가장자리를 그을린 것으로 순수주의자께, 그리고 휜카르 베옌디, 훈제 가지 퓌레 위의 볶은 고기로 그릴 대신 궁정을 원할 때가 있습니다. 1인당 케밥 하나가 표준 단위이고, 식탁이 나눌 두 번째가 표준 업그레이드입니다.",
        ],
        dishes: ["adana_urfa", "beyti_kebap", "kuzu_sis_kebap", "hunkarbegendi"],
        link: { slug: "adana-vs-urfa-kebab", label: "아다나 대 우르파: 차이, 제대로 설명하면" },
      },
      {
        title: "돌 오븐에서: 라흐마준과 피데",
        paras: [
          "오븐을 건너뛰지 마세요. 라흐마준, 고기 막을 얹은 종잇장 같은 원형을 파슬리와 양파, 레몬으로 말면 건물에서 가장 가벼운 온전한 맛이고, 케밥 곁에 두 사람이 하나를 나누는 것이 첫 방문의 올바른 수입니다.",
          "피데는 오븐의 또 다른 목소리입니다. 더 두껍고 배 모양이며, 녹인 카샤르 치즈나 다진 고기의 콘야 스타일 같은 토핑이 올라갑니다. 식탁이 크면 가운데에 피데 하나를 주문하고 무너지는 것을 두세요.",
        ],
        dishes: ["lahmacun_item", "kasarli_pide", "etli_konya"],
        link: { slug: "lahmacun-story", label: "라흐마준: 무엇이고 어떻게 먹는가" },
      },
      {
        title: "디저트: 퀴네페 규칙",
        image: { src: "/images/kunefe.webp", alt: "둥근 금속 팬에 담기고 다진 피스타치오를 올린 퀴네페", caption: "퀴네페는 메인 접시를 치울 때 주문하고, 치즈가 아직 늘어날 때 바로 먹습니다." },
        paras: [
          "규칙은 간단합니다. 식탁이 아직 움직일 수 있으면 퀴네페를 주문하세요. 주문 즉시 굽습니다. 시럽 아래 녹는 무염 치즈 위의 찢은 카다이프라, 메인이 치워질 때 주문하고 굽는 동안 차를 마시세요. 내려앉으면 말을 멈추고 드세요. 기다리지 않습니다.",
          "더 부드러운 마무리는 프른 쉬틀라치, 황갈색 껍질을 가진 구운 쌀 푸딩으로 수천 어린 시절의 디저트입니다. 틀린 답은 없고, 배부른 답만 있습니다.",
        ],
        dishes: ["kunefe", "firin_sutlac"],
        link: { slug: "kunefe-story", label: "퀴네페: 기다릴 수 없는 디저트" },
      },
      {
        title: "곁들여 마실 것",
        paras: [
          "소금 요구르트 음료인 아이란은 케밥의 가장 오래된 파트너입니다. 차갑고 시고, 연기와 고추를 위해 만들어졌습니다. 아다나의 발효 검은 당근 주스인 샬감은 케밥과 함께 아는 사람의 선택으로, 날카롭고 보라색이며 심장 약한 사람용이 아닙니다. 물도 괜찮습니다. 아무도 판단하지 않습니다.",
          "식사 뒤에는 잔이 작아집니다. 작은 차 한 잔, 그다음 아마 한 잔 더, 그리고 저녁을 제대로 닫을 터키 커피 한 잔입니다. 이 나라에서 차는 음료라기보다 구두점에 가깝고, 케밥 식사의 끝은 그것으로 두세 문장을 가져갑니다.",
        ],
        dishes: ["ayran_kucuk", "salgam", "kucuk_cay", "turk_kahvesi"],
      },
      {
        title: "첫 방문을 위한 실용 메모",
        paras: [
          "Kardeşler는 지한기르에 있고 탁심 광장에서 걸어서 5분이며, 주방은 매일 09:00부터 02:00까지 마감까지 전 메뉴를 냅니다. 예약 없이 오셔도 환영합니다. 예약도, 차려입는 것도 필요 없습니다. 케밥집은 음식이 더 좋은 가족의 방입니다.",
          "자신이 아니라 식탁을 위해 주문하세요. 이곳 요리는 나누고, 식탁 건너 맛보고, 논쟁하기 위해 만들어졌습니다. 어딘가에서 막히면 아다나 우르파 접시와 라흐마준을 요청하세요. 수천 번의 첫 방문이 정확히 거기서 시작했습니다.",
        ],
      },
    ],
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "터키 케밥 식당에서 먼저 무엇을 주문해야 하나요?",
        a: "에조겔린 수프로 시작하고, 후무스와 에즈메, 이칠리 쾨프테를 메제로 가져가고, 아다나나 우르파 케밥을 메인으로 삼고, 돌 오븐의 라흐마준을 나누고, 퀴네페와 차로 닫으세요. 이 길이 한 끼로 전통 전체를 덮습니다.",
      },
      {
        q: "음식을 얼마나 주문해야 하나요?",
        a: "1인당 케밥 하나, 메제와 나눌 라흐마준이나 피데 하나가 첫 방문의 표준 양입니다. 양은 나누기 위해 만들어졌고, 언제든 더 주문할 수 있습니다. 주방은 02:00까지 돕니다.",
      },
      {
        q: "매운 음식을 좋아하지 않으면요?",
        a: "우르파 쪽을 주문하세요. 순한 케밥으로, 열이 아니라 깊이를 위해 이소트로 양념합니다. 에조겔린 수프도 부드러운 온기만 있고, 베티와 양고기 시시도 매운 요리가 아닙니다.",
      },
      {
        q: "케밥집에 채식 옵션이 있나요?",
        a: "있습니다. 메제 식탁은 대체로 채식으로, 후무스와 에즈메, 샐러드와 속을 채운 채소가 그 안에 있고, 돌 오븐은 치즈 피데를 만듭니다. 케밥집은 이름이 암시하는 것보다 채식주의자를 잘 먹입니다.",
      },
      {
        q: "Kardeşler에 예약이 필요한가요?",
        a: "아니요. 매일 09:00부터 02:00까지 예약 없이 환영하며, 탁심 광장에서 걸어서 5분입니다.",
      },
    ],
    relatedTitle: "더 깊이",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "아다나 대 우르파: 차이는 고추" },
      { slug: "lahmacun-story", title: "라흐마준: 고기와 반죽" },
      { slug: "ezogelin-soup-story", title: "에조겔린: 신부의 수프" },
      { slug: "kunefe-story", title: "퀴네페: 안타키아의 뜨거운 치즈 디저트" },
    ],
  },
};

export default firstVisitTranslations;
