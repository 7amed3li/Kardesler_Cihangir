/**
 * Lahmacun Story Page Translations: 11 Languages
 * Voice: each locale authored from that language's own phrasing family for
 * dish names, origins and how-to-eat questions. See
 * ~/workspace/kardesler-geo/native-phrasing-notes.md and story-sources.md.
 * NO prices appear in this file: dish prices render from the live database
 * price map in the page component.
 */

const lahmacunTranslations = {
  // ═══════════════════════════════════════════════════════════════
  // ENGLISH
  // ═══════════════════════════════════════════════════════════════
  en: {
    metaTitle: "Lahmacun in Cihangir, Istanbul: Stone-Oven Thin, Rolled by Hand | Kardeşler",
    metaDescription: "Lahmacun means meat with dough: a paper-thin round spread with spiced minced meat, baked in a stone oven, then rolled with parsley, onion and lemon. What it is, how to eat it, how it differs from pide, and lahmacun at Kardeşler in Cihangir.",
    badge: "STORIES FROM THE MENU",
    h1: "Lahmacun, Rolled Hot from the Stone Oven",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Thin stone-oven lahmacun topped with spiced minced meat, served with parsley, sumac onion and lemon at Kardeşler in Cihangir, Istanbul",
      caption: "Out of the stone oven, dressed with parsley, sumac onion and lemon, then rolled and eaten by hand.",
    },
    lead: "Some dishes hide behind their names. Lahmacun does the opposite: its name is its recipe. It comes from the Arabic lahm bi ajin, meat with dough, and that is exactly what arrives at the table: a round of dough stretched almost to transparency, carrying a thin film of seasoned minced meat.",
    second: "It is one of the oldest fast foods of southeastern Anatolia and the Levant, baked in minutes and eaten in your hands. Here is what it is, how to eat it properly, and why it is not pide, and not pizza either.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    sections: [
      {
        title: "A name that is just the recipe",
        paras: [
          "Lahm is meat, ajin is dough. The name travelled with the dish out of the Arab-influenced kitchens of the southeast, where Şanlıurfa and Gaziantep still argue over whose round is best. The Ottoman traveller Evliya Çelebi was already describing a meat-topped dough, lahm-ı acinli börek, in the 17th century.",
          "For most of its life lahmacun stayed a southeastern food. It reached Istanbul late, barely known there before the mid-20th century, and spread across the country after the 1950s as people moved west from Gaziantep and Şanlıurfa, carrying their ovens with them.",
        ],
      },
      {
        title: "What it is",
        paras: [
          "A ball of dough is rolled out until it is nearly translucent, then spread right to the rim with a wet paste of finely minced lamb, tomato, pepper, onion and parsley. Dough and raw topping go into a fiercely hot stone oven together and come out a minute or two later as one thing: the meat set into the surface like a seasoned skin, the rim blistered and crisp, the centre still soft enough to bend.",
          "There is nowhere to hide in a lahmacun. Too thick and it eats like bread with a smear on top; topping piled too heavy and it steams instead of setting. And there is no cheese. Whatever you may have heard, a classic lahmacun has never had cheese on it.",
        ],
      },
      {
        title: "How to eat it",
        paras: [
          "It arrives with its dressing on the side: a handful of flat parsley, sliced onion rubbed with sumac, and lemon wedges. Scatter the parsley and onion over the hot round, squeeze the lemon hard over everything, then roll the whole thing into a tube and eat it from your hand.",
          "The first bite should crackle at the edge and then give: warm spiced meat, sharp raw onion, the sour lift of lemon, the green hit of parsley. It eats light for something so savoury, because there is so little dough under the meat. The classic drink beside it is a cold glass of ayran.",
        ],
      },
      {
        title: "Lahmacun or pide?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Kıymalı pide, the thicker boat-shaped bread topped with minced meat, from the stone oven at Kardeşler",
          caption: "Kıymalı pide is thicker and boat-shaped, eaten flat. If it rolls, it is lahmacun.",
        },
        paras: [
          "They share an oven and not much else. Pide is a thicker, boat-shaped bread with chunky toppings, cubed meat, vegetables or melted cheese, and it is eaten flat, sliced or folded, often with a knife and fork nearby. Lahmacun is a thin round with a film of meat, no cheese, and it is rolled up whole and eaten by hand.",
          "The quick test: if you can roll it, it is lahmacun. If it needs a plate and a plan, it is pide. Both come out of our stone oven all day, so the argument can be settled empirically.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "The other great argument: Adana vs Urfa" },
      },
      {
        title: "From our stone oven",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Özel Lahmacun with a generous layer of pure minced meat and no onion, baked in the wood-fired stone oven at Kardeşler",
          caption: "Özel Lahmacun carries extra pure minced meat and skips the onion entirely.",
        },
        paras: [
          "Kardeşler bakes its lahmacun the old way, in the wood-fired stone oven, and the standard round is the Çıtır Fırın Lahmacun: crisp, thin, served with parsley, sumac onions and lemon. The Özel Lahmacun carries a larger amount of pure minced meat and is made completely without onion, for those who want the meat uninterrupted. And the Peymacun is the kitchen's own cousin of the dish, the thin round baked with a melted cheese and herb blend.",
          "The oven stays lit until closing, so a lahmacun at one in the morning is baked to order exactly like one at lunch.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Lahmacun after midnight: our late-night page" },
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faq: [
      {
        q: "Is lahmacun Turkish pizza?",
        a: "It gets called that, but the comparison misleads. Lahmacun has no cheese and no separate sauce, the meat is a thin film baked into a paper-thin dough, and it is rolled up and eaten by hand rather than sliced.",
      },
      {
        q: "Does lahmacun contain cheese?",
        a: "A classic lahmacun does not. The topping is minced meat with tomato, pepper, onion and parsley. Cheese belongs to pide, and to our Peymacun, the kitchen's cheese-baked variation on the thin round.",
      },
      {
        q: "How do you eat lahmacun?",
        a: "Scatter parsley and sumac onion over the hot round, squeeze lemon over it, roll it into a tube and eat it by hand. A glass of ayran beside it is the classic pairing.",
      },
      {
        q: "What is the difference between lahmacun and pide?",
        a: "Lahmacun is a thin round spread with a film of minced meat and rolled to eat; pide is a thicker boat-shaped bread with chunkier toppings, often cheese, eaten flat or folded. If you can roll it, it is lahmacun.",
      },
      {
        q: "Where does lahmacun come from?",
        a: "From southeastern Anatolia and the Levant. Its name is Arabic, lahm bi ajin, meat with dough, and the cities most associated with it are Şanlıurfa and Gaziantep. It spread across Turkey after the 1950s.",
      },
    ],
    relatedTitle: "More stories from the menu",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana vs Urfa kebab: the difference is the pepper" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: the bride's soup" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi: the sultan liked it" },
      { slug: "kunefe-story", title: "Künefe: Antakya's hot cheese dessert" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // TURKISH
  // ═══════════════════════════════════════════════════════════════
  tr: {
    metaTitle: "Cihangir'de Lahmacun: Taş Fırında İncecik, Elle Dürülen | Kardeşler",
    metaDescription: "Lahmacun, adıyla tarifi bir arada: lahm et, acin hamur demek. İncecik hamur, üstünde kıymalı harç, taş fırın, sonra maydanoz, soğan, limon ve dürüm. Nedir, nasıl yenir, pideyle farkı ne, Kardeşler'de lahmacun.",
    badge: "MENÜDEN HİKÂYELER",
    h1: "İncecik Hamur, Kızgın Taş, Elle Dürülen Lahmacun",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Kardeşler Cihangir'de baharatlı kıymalı, incecik taş fırın lahmacunu; yanında maydanoz, sumaklı soğan ve limon",
      caption: "Taş fırından çıkar, maydanoz, sumaklı soğan ve limonla buluşur, dürülüp elle yenir.",
    },
    lead: "Bazı yemekler adının arkasına saklanır. Lahmacun tam tersini yapar: adı, tarifidir. Arapça lahm bi acin'den gelir; lahm et, acin hamur demektir. Masaya gelen de tam olarak budur: neredeyse saydam açılacak kadar inceltilmiş bir hamur ve üstünde baharatlı kıymadan ince bir tabaka.",
    second: "Güneydoğu Anadolu'nun ve Levant'ın en eski hızlı yemeklerinden biri; dakikalar içinde pişer, elde yenir. Neymiş, nasıl yenirmiş, pideyle ve pizzayla neden aynı şey değilmiş, anlattık.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    sections: [
      {
        title: "Adı, tarifin ta kendisi",
        paras: [
          "Lahm et demek, acin hamur. İsim, yemeğin güneydoğunun Arap etkisi taşıyan mutfaklarından çıkışıyla birlikte yol aldı; Şanlıurfa ile Gaziantep hâlâ kimin lahmacunu daha iyi diye tartışır. Evliya Çelebi, 17. yüzyılda lahm-ı acinli böreği, yani üstü etli hamuru çoktan yazmıştı.",
          "Lahmacun ömrünün çoğunda güneydoğu yemeği olarak kaldı. İstanbul'a geç geldi; 20. yüzyılın ortasına kadar orada pek bilinmezdi. 1950'lerden sonra Gaziantep ve Şanlıurfa'dan batıya göçenler fırınlarını da yanlarında getirince bütün ülkeye yayıldı.",
        ],
      },
      {
        title: "Nedir bu lahmacun?",
        paras: [
          "Bir hamur topu neredeyse saydam olana kadar açılır; üstüne kenarına kadar ince kıyılmış kuzu kıyması, domates, biber, soğan ve maydanozdan ıslak bir harç yayılır. Hamurla çiğ harç kızgın taş fırına birlikte girer, bir iki dakika sonra tek bir şey olarak çıkar: et, yüzeye baharatlı bir zar gibi tutunmuş; kenar kabarmış ve çıtır, orta hâlâ bükülebilecek kadar yumuşak.",
          "Lahmacunda saklanacak yer yoktur. Hamur kalın olursa üstü sürülmüş ekmek gibi olur; harç kalın olursa buharlaşır, tutmaz. Ve peynir yoktur. Ne duyarsanız duyun, klasik lahmacunda peynir olmaz.",
        ],
      },
      {
        title: "Nasıl yenir?",
        paras: [
          "Yanında süsüyle gelir: bir avuç maydanoz, sumakla ovulmuş dilim soğan ve limon dilimleri. Maydanozla soğanı sıcak lahmacunun üstüne serpin, limonu üstüne güzelce sıkın, sonra hepsini dürüm yapıp elinizle yiyin.",
          "İlk ısırık kenarda çıtırdamalı, sonra yumuşamalı: sıcak baharatlı et, keskin çiğ soğan, limonun ekşi ferahlığı, maydanozun yeşil vuruşu. Bu kadar lezzetli bir şey için hafif yenir, çünkü etin altında hamur pek azdır. Yanına klasik eşlikçi, soğuk bir bardak ayrandır.",
        ],
      },
      {
        title: "Lahmacun mu, pide mi?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Kardeşler taş fırınından kıymalı pide: kalın, kayık biçimli, üstü kıymalı hamur",
          caption: "Kıymalı pide kalındır, kayık biçimlidir, düz yenir. Dürülebiliyorsa lahmacundur.",
        },
        paras: [
          "Aynı fırını paylaşırlar, o kadar. Pide daha kalın, kayık biçimli bir hamurdur; üstünde kuşbaşı et, sebze ya da erimiş peynir gibi iri malzemeler olur, düz yenir, dilimlenir ya da katlanır, yanında çatal bıçak da olabilir. Lahmacun ise ince, yuvarlak, üstünde et zarı taşıyan bir hamurdur; peyniri yoktur, bütün olarak dürülür ve elde yenir.",
          "Hızlı test şu: dürülebiliyorsa lahmacundur. Tabak ve plan gerektiriyorsa pidedir. İkisi de taş fırınımızdan gün boyu çıkıyor; tartışma deneyerek de bitebilir.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "Öteki büyük tartışma: Adana mı Urfa mı" },
      },
      {
        title: "Taş fırınımızdan",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Kardeşler odun ateşli taş fırınında bol saf kıymalı, soğansız Özel Lahmacun",
          caption: "Özel Lahmacun'da saf kıyma bol, soğan hiç yok.",
        },
        paras: [
          "Kardeşler lahmacununu eski usul, odun ateşli taş fırında pişirir. Klasik yuvarlağımız Çıtır Fırın Lahmacun'dur: çıtır, ince; maydanoz, sumaklı soğan ve limonla gelir. Özel Lahmacun daha bol saf kıyma taşır ve soğansız yapılır; eti kesintisiz isteyenlere. Peymacun ise mutfağın bu işteki kendi kuzeni: ince hamur, üstünde erimiş peynir ve ot karışımı.",
          "Fırın kapanışa kadar yanar; gece birdeki lahmacun da öğlenki gibi sipariş üstüne pişer.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Gece yarısından sonra lahmacun: gece sayfamız" },
      },
    ],
    faqTitle: "Sık Sorulan Sorular",
    faq: [
      {
        q: "Lahmacun Türk pizzası mı?",
        a: "Öyle deniyor ama benzetme yanıltıyor. Lahmacunda peynir ve ayrı bir sos yoktur; et, incecik hamura zar gibi pişer ve lahmacun dilimlenmez, dürülüp elde yenir.",
      },
      {
        q: "Lahmacunda peynir olur mu?",
        a: "Klasik lahmacunda olmaz. Harç; domates, biber, soğan ve maydanozlu kıymadır. Peynir pideye aittir, bir de ince hamurun peynirli kuzeni olan Peymacun'umuza.",
      },
      {
        q: "Lahmacun nasıl yenir?",
        a: "Sıcak lahmacunun üstüne maydanoz ve sumaklı soğan serpin, limon sıkın, dürüm yapıp elinizle yiyin. Yanına bir bardak ayran klasik eşlikçidir.",
      },
      {
        q: "Lahmacun ile pide arasındaki fark nedir?",
        a: "Lahmacun üstüne kıyma zarı yayılmış ince, yuvarlak bir hamurdur ve dürülerek yenir. Pide daha kalın, kayık biçimlidir; üstünde iri malzemeler, çoğu zaman peynir olur, düz ya da katlanarak yenir. Dürülebiliyorsa lahmacundur.",
      },
      {
        q: "Lahmacun nereden gelir?",
        a: "Güneydoğu Anadolu'dan ve Levant'tan. Adı Arapçadır: lahm bi acin, et ve hamur. En çok anıldığı şehirler Şanlıurfa ve Gaziantep'tir. Türkiye'ye yayılması 1950'lerden sonradır.",
      },
    ],
    relatedTitle: "Menüden başka hikâyeler",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana mı Urfa mı: fark biberde" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: gelinin çorbası" },
      { slug: "hunkar-begendi-story", title: "Hünkâr Beğendi: sultan beğenmiş" },
      { slug: "kunefe-story", title: "Künefe: Antakya'nın sıcak peynirli tatlısı" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ARABIC
  // ═══════════════════════════════════════════════════════════════
  ar: {
    metaTitle: "لحم بعجين في جيهانغير إسطنبول: رقيق من الفرن الحجري ويُلف باليد | كارديشلر",
    metaDescription: "لحم بعجين يعني لحمًا وعجينًا: قرص رقيق جدًا عليه طبقة لحم مفروم متبل، يُخبز في فرن حجري ثم يُلف مع البقدونس والبصل والليمون. ما هو وكيف يؤكل وما فرقه عن البيدا، ولحم بعجين كارديشلر في جيهانكير.",
    badge: "حكايات من المنيو",
    h1: "لحم بعجين ساخن من الفرن الحجري، يُلف ويُؤكل باليد",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "لحم بعجين رقيق من الفرن الحجري عليه لحم مفروم متبل، يقدم مع البقدونس وبصل السماق والليمون في كارديشلر جيهانغير إسطنبول",
      caption: "يخرج من الفرن الحجري، يزين بالبقدونس وبصل السماق والليمون، ثم يلف ويؤكل باليد.",
    },
    lead: "أطباق تختبئ خلف أسمائها، ولحم بعجين يفعل العكس: اسمه هو وصفته. من العربية «لحم بعجين»، وهذا بالضبط ما يصل إلى الطاولة: قرص عجين ممدود حتى يكاد يكون شفافًا، يحمل طبقة رقيقة من اللحم المفروم المتبل.",
    second: "إنه من أقدم أكلات الشارع في جنوب شرق الأناضول والمشرق، يُخبز في دقائق ويُؤكل باليد. هذه حكايته، وكيف يُؤكل كما يجب، ولماذا ليس بيدا وليس بيتزا أيضًا.",
    btnMenu: "اكتشف المنيو",
    btnDirections: "الاتجاهات",
    sections: [
      {
        title: "اسم هو الوصفة نفسها",
        paras: [
          "لحم يعني لحمًا، وعجين يعني عجينًا. سافر الاسم مع الطبق من مطابخ الجنوب الشرقي المتأثرة بالعرب، حيث لا تزال شانلي أورفا وغازي عنتاب تتجادلان أيهما قرصه أفضل. والرحالة العثماني أوليا جلبي كان يصف في القرن السابع عشر فطيرًا يعلوه اللحم.",
          "وبقي لحم بعجين أغلب عمره طعامًا جنوبيًا شرقيًا. وصل إلى إسطنبول متأخرًا، لم يكن معروفًا فيها قبل منتصف القرن العشرين، ثم انتشر في البلاد بعد الخمسينيات حين انتقل أهل غازي عنتاب وشانلي أورفا غربًا حاملين أفرانهم معهم.",
        ],
      },
      {
        title: "ما هو لحم بعجين؟",
        paras: [
          "تُمدّ كرة عجين حتى تكاد تكون شفافة، ثم تُدهن حتى الحافة بمعجون رطب من لحم ضأن مفروم ناعمًا وطماطم وفلفل وبصل وبقدونس. يدخل العجين وحشوته النيئة فرنًا حجريًا شديد الحرارة معًا ويخرجان بعد دقيقة أو دقيقتين شيئًا واحدًا: اللحم تثبّت على السطح كجلد متبل، والحافة منتفخة ومقرمشة، والوسط ما زال طريًا ينثني.",
          "وفي لحم بعجين لا مكان للاختباء. إن سَمُك صار خبزًا عليه مسحة، وإن كثُرت الحشوة تبخّرت ولم تتماسك. ولا يوجد جبن. مهما سمعت، لحم بعجين الكلاسيكي لم يعرف الجبن أبدًا.",
        ],
      },
      {
        title: "كيف يُؤكل؟",
        paras: [
          "يصل مع زينته على جنب: حفنة بقدونس، وبصل مقطع مُدلَّك بالسماق، وشرائح ليمون. انثر البقدونس والبصل فوق القرص الساخن، اعصر الليمون فوق كل شيء بقوة، ثم لفّ القرص كله أنبوبًا وكُله بيدك.",
          "القضمة الأولى يجب أن تقرمش عند الحافة ثم تلين: لحم دافئ متبل، وبصل نيئ حاد، ورفعة الليمون الحامضة، وضربة البقدونس الخضراء. يأكله المرء خفيفًا رغم غناه، لأن العجين تحت اللحم قليل جدًا. والشراب الكلاسيكي بجانبه كأس عيران بارد.",
        ],
      },
      {
        title: "لحم بعجين أم بيدا؟",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "بيدا باللحم المفروم من فرن كارديشلر الحجري: خبز أسمك على شكل قارب تعلوه طبقة لحم مفروم",
          caption: "البيدا باللحم أسمك وعلى شكل قارب وتؤكل مسطحة. إن استطعت لفها فهي لحم بعجين.",
        },
        paras: [
          "يتقاسمان الفرن ولا شيء آخر تقريبًا. البيدا خبز أسمك على شكل قارب، حشواته قطع كبيرة: لحم مكعبات أو خضار أو جبن ذائب، ويُؤكل مسطحًا مقطعًا أو مطويًا، وكثيرًا ما تكون الشوكة والسكين قريبتين. أما لحم بعجين فقرص رقيق عليه غشاء لحم، بلا جبن، يُلفّ كاملًا ويُؤكل باليد.",
          "الاختبار السريع: إن استطعت لفّه فهو لحم بعجين، وإن احتاج صحنًا وخطة فهو بيدا. وكلاهما يخرج من فرننا الحجري طول اليوم، فتُحسم المناقشة بالتجربة.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "المناقشة الكبرى الأخرى: أضنة أم أورفا" },
      },
      {
        title: "من فرننا الحجري",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "لحم بعجين خاص بطبقة وفيرة من اللحم المفروم النقي ومن دون بصل، مخبوز في فرن كارديشلر الحجري على الحطب",
          caption: "لحم بعجين الخاص لحمه النقي أوفر، ولا بصل فيه إطلاقا.",
        },
        paras: [
          "كارديشلر يخبز لحم بعجين على الطريقة القديمة، في فرن حجري يعمل بالحطب، وقرصنا الأساسي هو لحم بعجين الفرن المقرمش: رقيق ومقرمش، يأتي مع البقدونس وبصل السماق والليمون. ولحم بعجين الخاص يحمل كمية أكبر من اللحم المفروم النقي ويُحضَّر من دون بصل تمامًا، لمن يريد اللحم بلا انقطاع. أما بيهماجون فهو قريب الطبق من مطبخنا: القرص الرقيق مخبوزًا بخلطة جبن ذائب وأعشاب.",
          "ويبقى الفرن مشتعلًا حتى الإغلاق، فالقرص الذي تطلبه في الواحدة فجرًا يُخبز عند الطلب مثل قرص الغداء تمامًا.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "لحم بعجين بعد منتصف الليل: صفحتنا الليلية" },
      },
    ],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        q: "هل لحم بعجين هو البيتزا التركية؟",
        a: "يُقال هذا، لكن المقارنة تضلل. لا جبن في لحم بعجين ولا صلصة منفصلة، ولحمه غشاء رقيق يُخبز داخل عجين رقيق جدًا، ويُلفّ ويُؤكل باليد ولا يُقطَّع.",
      },
      {
        q: "هل يحتوي لحم بعجين على جبن؟",
        a: "الكلاسيكي لا يحتوي. الحشوة لحم مفروم مع طماطم وفلفل وبصل وبقدونس. الجبن للبيدا، ولبيهماجون عندنا، نسخة مطبخنا المخبوزة بالجبن من القرص الرقيق.",
      },
      {
        q: "كيف يُؤكل لحم بعجين؟",
        a: "انثر البقدونس وبصل السماق فوق القرص الساخن، اعصر الليمون فوقه، لفّه أنبوبًا وكُله بيدك. وكأس العيران بجانبه هو الرفيق الكلاسيكي.",
      },
      {
        q: "ما الفرق بين لحم بعجين والبيدا؟",
        a: "لحم بعجين قرص رقيق عليه غشاء لحم مفروم ويُلفّ ليُؤكل؛ والبيدا خبز أسمك على شكل قارب بحشوات أكبر، غالبًا بالجبن، يُؤكل مسطحًا أو مطويًا. إن استطعت لفّه فهو لحم بعجين.",
      },
      {
        q: "من أين جاء لحم بعجين؟",
        a: "من جنوب شرق الأناضول والمشرق. اسمه عربي: لحم بعجين، وأكثر المدن ارتباطًا به شانلي أورفا وغازي عنتاب. وانتشاره في تركيا جاء بعد الخمسينيات.",
      },
    ],
    relatedTitle: "حكايات أخرى من المنيو",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "أضنة أم أورفا: الفرق في الفلفل" },
      { slug: "ezogelin-soup-story", title: "إيزوغلين: شوربة العروس" },
      { slug: "hunkar-begendi-story", title: "هونكار بيندي: أعجب السلطان" },
      { slug: "kunefe-story", title: "الكنافة: حلوى هاتاي بالجبن الساخن" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // RUSSIAN
  // ═══════════════════════════════════════════════════════════════
  ru: {
    metaTitle: "Лахмаджун в Джихангире, Стамбул: тонкий, из каменной печи, сворачивают руками | Kardeşler",
    metaDescription: "Лахмаджун значит «мясо с тестом»: тончайший круг теста с плёнкой пряного фарша из каменной печи, который сворачивают с петрушкой, луком и лимоном. Что это, как едят, чем отличается от пиде, и лахмаджун в Kardeşler в Джихангире.",
    badge: "ИСТОРИИ ИЗ МЕНЮ",
    h1: "Лахмаджун горячим из каменной печи, свёрнутый руками",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Тонкий лахмаджун из каменной печи с пряным фаршем, с петрушкой, луком в сумахе и лимоном, в Kardeşler в Джихангире, Стамбул",
      caption: "Из каменной печи, с петрушкой, луком в сумахе и лимоном, затем сворачивают и едят руками.",
    },
    lead: "Одни блюда прячутся за своими именами. Лахмаджун делает наоборот: его имя и есть его рецепт. Оно пришло из арабского «лахм би-аджин», мясо с тестом, и ровно это и приносят к столу: круг теста, раскатанный почти до прозрачности, с тонкой плёнкой пряного мясного фарша.",
    second: "Это один из старейших фастфудов юго-восточной Анатолии и Леванта: печётся за минуты и едят его руками. Рассказываем, что это, как его правильно есть и почему он не пиде и не пицца.",
    btnMenu: "Смотреть меню",
    btnDirections: "Как добраться",
    sections: [
      {
        title: "Имя, которое просто рецепт",
        paras: [
          "Лахм: мясо, аджин: тесто. Имя путешествовало вместе с блюдом из кухонь юго-востока с арабским влиянием, где Шанлыурфа и Газиантеп до сих пор спорят, чей круг лучше. Османский путешественник Эвлия Челеби уже в XVII веке описывал тесто с мясом сверху, лахм-ы аджинли бёрек.",
          "Большую часть своей жизни лахмаджун оставался едой юго-востока. В Стамбул он попал поздно, до середины XX века его там почти не знали, а по стране разошёлся после 1950-х, когда люди переезжали на запад из Газиантепа и Шанлыурфы, привозя с собой свои печи.",
        ],
      },
      {
        title: "Что это такое",
        paras: [
          "Шарик теста раскатывают, пока оно не станет почти прозрачным, и намазывают до самого края влажной пастой из мелко рубленой баранины, помидора, перца, лука и петрушки. Тесто и сырая начинка вместе уходят в раскалённую каменную печь и через минуту-другую выходят одним целым: мясо впиталось в поверхность, как пряная кожа, край вспучился и хрустит, а середина всё ещё мягкая и гнётся.",
          "В лахмаджуне негде спрятаться. Чуть толще, и он естся как хлеб с мазком сверху; начинки слишком много, и она парится вместо того, чтобы схватиться. И никакого сыра. Что бы вы ни слышали, в классическом лахмаджуне сыра никогда не было.",
        ],
      },
      {
        title: "Как его едят",
        paras: [
          "Его приносят с заправкой отдельно: горсть петрушки, нарезанный лук, перетёртый с сумахом, и дольки лимона. Рассыпьте петрушку и лук по горячему кругу, крепко выжмите лимон поверх всего, затем сверните всё в трубочку и ешьте руками.",
          "Первый укус должен хрустнуть по краю, а потом поддаться: тёплое пряное мясо, острый сырой лук, кислый подъём лимона, зелёный удар петрушки. Естся он легко для такого сытного блюда, потому что теста под мясом совсем мало. Классический напиток рядом: холодный стакан айрана.",
        ],
      },
      {
        title: "Лахмаджун или пиде?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Пиде с фаршем из каменной печи Kardeşler: более толстый хлеб лодочкой с мясным фаршем сверху",
          caption: "Пиде с фаршем толще, лодочкой, его едят разложенным. Если сворачивается, это лахмаджун.",
        },
        paras: [
          "Печь у них одна, а в остальном общего мало. Пиде: более толстый хлеб лодочкой с крупной начинкой, кубиками мяса, овощами или расплавленным сыром; его едят разложенным, режут или складывают, часто рядом лежат нож и вилка. Лахмаджун: тонкий круг с плёнкой мяса, без сыра, его сворачивают целиком и едят руками.",
          "Быстрый тест: если можно свернуть, это лахмаджун. Если нужны тарелка и план, это пиде. Оба выходят из нашей каменной печи весь день, так что спор можно решить опытным путём.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "Другой великий спор: Адана или Урфа" },
      },
      {
        title: "Из нашей каменной печи",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Особый лахмаджун с щедрым слоем чистого фарша и без лука, из дровяной каменной печи Kardeşler",
          caption: "В особом лахмаджуне чистого фарша больше, а лука нет совсем.",
        },
        paras: [
          "Kardeşler печёт лахмаджун по-старому, в дровяной каменной печи, и основной круг у нас: хрустящий печной лахмаджун, тонкий, с петрушкой, луком в сумахе и лимоном. Особый лахмаджун несёт больше чистого фарша и готовится совсем без лука, для тех, кто хочет мясо без перерывов. А пеймаджун: собственный родственник блюда из нашей кухни, тонкий круг, запечённый со смесью плавленого сыра и трав.",
          "Печь горит до закрытия, поэтому лахмаджун в час ночи печётся под заказ точно так же, как в обед.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Лахмаджун после полуночи: наша ночная страница" },
      },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Лахмаджун это турецкая пицца?",
        a: "Его так называют, но сравнение вводит в заблуждение. В лахмаджуне нет сыра и отдельного соуса, мясо: тонкая плёнка, впитавшаяся в тончайшее тесто, а едят его свёрнутым, руками, а не нарезанным.",
      },
      {
        q: "Есть ли в лахмаджуне сыр?",
        a: "В классическом нет. Начинка: фарш с помидором, перцем, луком и петрушкой. Сыр принадлежит пиде и нашему пеймаджуну, запечённой с сыром вариации тонкого круга из нашей кухни.",
      },
      {
        q: "Как едят лахмаджун?",
        a: "Рассыпьте по горячему кругу петрушку и лук в сумахе, выжмите лимон, сверните в трубочку и ешьте руками. Стакан айрана рядом: классическая пара.",
      },
      {
        q: "В чём разница между лахмаджуном и пиде?",
        a: "Лахмаджун: тонкий круг с плёнкой фарша, его сворачивают и едят. Пиде: более толстый хлеб лодочкой с крупной начинкой, часто с сыром, его едят разложенным или сложенным. Если можно свернуть, это лахмаджун.",
      },
      {
        q: "Откуда взялся лахмаджун?",
        a: "Из юго-восточной Анатолии и Леванта. Имя у него арабское, лахм би-аджин, мясо с тестом, а города, с которыми он связан сильнее всего, Шанлыурфа и Газиантеп. По Турции он разошёлся после 1950-х.",
      },
    ],
    relatedTitle: "Ещё истории из меню",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Адана или Урфа: разница в перце" },
      { slug: "ezogelin-soup-story", title: "Эзогелин: суп невесты" },
      { slug: "hunkar-begendi-story", title: "Хюнкар бегенди: султану понравилось" },
      { slug: "kunefe-story", title: "Кюнефе: горячий сырный десерт из Антакьи" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // PERSIAN
  // ═══════════════════════════════════════════════════════════════
  fa: {
    metaTitle: "لاهماجون در جهانگیر استانبول: نازک از تنور سنگی، پیچیده با دست | کاردشلر",
    metaDescription: "لاهماجون یعنی گوشت با خمیر: دایره‌ای کاغذنازک با لایه‌ای از گوشت چرخ‌کرده مزه‌دار از تنور سنگی، که با جعفری و پیاز و لیمو لوله می‌شود. چیست، چطور خورده می‌شود، فرقش با پیده و لاهماجون کاردشلر در جهانگیر.",
    badge: "داستان‌هایی از منو",
    h1: "لاهماجون داغ از تنور سنگی، پیچیده و خورده‌شده با دست",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "لاهماجون نازک تنور سنگی با گوشت چرخ‌کرده مزه‌دار، با جعفری و پیاز سماقی و لیمو، در کاردشلر جهانگیر استانبول",
      caption: "از تنور سنگی بیرون می‌آید، با جعفری و پیاز سماقی و لیمو همراه می‌شود، بعد پیچیده و با دست خورده می‌شود.",
    },
    lead: "بعضی غذاها پشت اسمشان قایم می‌شوند. لاهماجون برعکس است: اسمش دستور خودش است. از عربی «لحم بعجین» آمده، یعنی گوشت با خمیر، و دقیقاً همان است که سر میز می‌آید: دایره‌ای از خمیر که تا مرز شفافیت باز شده و لایه نازکی از گوشت چرخ‌کرده مزه‌دار رویش نشسته.",
    second: "یکی از قدیمی‌ترین فست‌فودهای جنوب شرق آناتولی و شام است؛ در چند دقیقه می‌پزد و با دست خورده می‌شود. اینجا می‌گوییم چیست، چطور باید خوردش و چرا نه پیده است و نه پیتزا.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیر دسترسی",
    sections: [
      {
        title: "اسمی که خود دستور است",
        paras: [
          "لحم یعنی گوشت، عجین یعنی خمیر. اسم هم همراه غذا از آشپزخانه‌های جنوب شرق با تأثیر عربی راه افتاد، جایی که شانلی‌اورفا و غازی‌آنتپ هنوز سر اینکه دایره چه کسی بهتر است دعوا دارند. جهانگرد عثمانی، اولیا چلبی، در قرن هفدهم از خمیری با گوشت رویش می‌نوشت.",
          "لاهماجون بیشتر عمرش غذای جنوب شرق ماند. دیر به استانبول رسید؛ تا میانه قرن بیستم آنجا چندان شناخته‌شده نبود و بعد از دهه ۱۹۵۰، وقتی مردم از غازی‌آنتپ و شانلی‌اورفا با تنورهایشان به غرب کوچ کردند، در سراسر کشور پخش شد.",
        ],
      },
      {
        title: "لاهماجون چیست؟",
        paras: [
          "توپ خمیر آن‌قدر باز می‌شود که تقریباً شفاف شود، بعد تا لبه با خمیری خیس از بره ریزچرخ‌شده، گوجه، فلفل، پیاز و جعفری پوشانده می‌شود. خمیر و مواد خام با هم داخل تنور سنگی داغ می‌روند و یک دو دقیقه بعد یک چیز واحد بیرون می‌آیند: گوشت مثل پوستی مزه‌دار روی سطح نشسته، لبه ترد و برجسته، و وسط هنوز آن‌قدر نرم که خم شود.",
          "در لاهماجون جایی برای قایم شدن نیست. خمیر کلفت شود، می‌شود نانی با مالش رویش؛ مواد زیاد شود، به جای گرفتن بخار می‌کند. و پنیر هم ندارد. هرچه شنیده باشید، لاهماجون کلاسیک هرگز پنیر نداشته است.",
        ],
      },
      {
        title: "چطور خورده می‌شود؟",
        paras: [
          "با تزئینش در کنار می‌آید: مشتی جعفری، پیاز ورقه‌شده مالیده با سماق و قاچ‌های لیمو. جعفری و پیاز را روی دایره داغ بپاشید، لیمو را محکم رویش بچکانید، بعد همه‌اش را لوله کنید و با دست بخورید.",
          "لقمه اول باید در لبه صدا بدهد و بعد نرم شود: گوشت گرم مزه‌دار، پیاز خام تیز، بالا آمدن ترش لیمو، ضربه سبز جعفری. برای این‌همه طعم، سبک خورده می‌شود، چون زیر گوشت خمیر خیلی کمی هست. نوشیدنی کلاسیک کنارش یک لیوان دوغ سرد است.",
        ],
      },
      {
        title: "لاهماجون یا پیده؟",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "پیده گوشت چرخ‌کرده از تنور سنگی کاردشلر: نانی کلفت‌تر و قایقی با گوشت چرخ‌کرده رویش",
          caption: "پیده گوشتی کلفت‌تر و قایقی است و صاف خورده می‌شود. اگر پیچیده شد، لاهماجون است.",
        },
        paras: [
          "تنورشان یکی است و تقریباً دیگر هیچ. پیده نانی کلفت‌تر و قایقی است با مواد درشت رویش: گوشت مکعبی، سبزیجات یا پنیر ذوب‌شده؛ صاف خورده می‌شود، بریده یا تا می‌شود و اغلب چاقو و چنگال نزدیکش هست. لاهماجون دایره‌ای نازک است با لایه‌ای گوشت، بی‌پنیر، که کامل لوله می‌شود و با دست خورده می‌شود.",
          "آزمون سریع این است: اگر لوله شد، لاهماجون است. اگر بشقاب و برنامه خواست، پیده است. هر دو تمام روز از تنور سنگی ما بیرون می‌آیند، پس دعوا را می‌شود تجربی هم تمام کرد.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "دعوای بزرگ دیگر: آدانا یا اورفا" },
      },
      {
        title: "از تنور سنگی ما",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "لاهماجون مخصوص با لایه‌ای فراوان از گوشت چرخ‌کرده خالص و بدون پیاز، پخته در تنور سنگی هیزمی کاردشلر",
          caption: "لاهماجون مخصوص گوشت خالص بیشتری دارد و پیازش کاملاً حذف شده است.",
        },
        paras: [
          "کاردشلر لاهماجونش را به روش قدیم می‌پزد، در تنور سنگی هیزمی، و دایره اصلی‌مان لاهماجون تنوری ترد است: ترد و نازک، با جعفری و پیاز سماقی و لیمو. لاهماجون مخصوص گوشت چرخ‌کرده خالص بیشتری دارد و کاملاً بدون پیاز درست می‌شود، برای کسانی که گوشت را بی‌وقفه می‌خواهند. و پیماجون خویشاوند خود آشپزخانه ما از این غذاست: دایره نازک با مخلوط پنیر ذوب‌شده و سبزی.",
          "تنور تا ساعت بستن روشن می‌ماند؛ لاهماجون ساعت یک بامداد هم مثل ظهر به سفارش پخته می‌شود.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "لاهماجون بعد از نیمه‌شب: صفحه شبانه ما" },
      },
    ],
    faqTitle: "پرسش‌های پرتکرار",
    faq: [
      {
        q: "لاهماجون پیتزای ترکی است؟",
        a: "این‌طور می‌گویند، اما مقایسه گمراه می‌کند. لاهماجون پنیر و سس جدا ندارد، گوشتش لایه نازکی است که در خمیر کاغذی پخته و لوله می‌شود و با دست خورده می‌شود، نه اینکه بریده شود.",
      },
      {
        q: "لاهماجون پنیر دارد؟",
        a: "کلاسیکش ندارد. موادش گوشت چرخ‌کرده با گوجه، فلفل، پیاز و جعفری است. پنیر مال پیده است و مال پیماجون ما، نسخه پنیری آشپزخانه‌مان از دایره نازک.",
      },
      {
        q: "لاهماجون چطور خورده می‌شود؟",
        a: "روی دایره داغ جعفری و پیاز سماقی بپاشید، لیمو رویش بچکانید، لوله‌اش کنید و با دست بخورید. یک لیوان دوغ کنارش همراه کلاسیک است.",
      },
      {
        q: "فرق لاهماجون و پیده چیست؟",
        a: "لاهماجون دایره نازکی با لایه گوشت چرخ‌کرده است که لوله می‌شود؛ پیده نانی کلفت‌تر و قایقی با مواد درشت‌تر، اغلب پنیر، که صاف یا تاخورده خورده می‌شود. اگر لوله شد، لاهماجون است.",
      },
      {
        q: "لاهماجون از کجا آمده؟",
        a: "از جنوب شرق آناتولی و شام. اسمش عربی است، لحم بعجین، یعنی گوشت با خمیر، و شهرهایی که بیش از همه با آن گره خورده‌اند شانلی‌اورفا و غازی‌آنتپ‌اند. پخش‌شدنش در ترکیه بعد از دهه ۱۹۵۰ بود.",
      },
    ],
    relatedTitle: "داستان‌های دیگر از منو",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "آدانا یا اورفا: تفاوت در فلفل است" },
      { slug: "ezogelin-soup-story", title: "ازوگلین: سوپ عروس" },
      { slug: "hunkar-begendi-story", title: "هونکار بَیَندی: سلطان پسندید" },
      { slug: "kunefe-story", title: "کنافه: دسر داغ پنیری آنتاکیا" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // FRENCH
  // ═══════════════════════════════════════════════════════════════
  fr: {
    metaTitle: "Lahmacun à Cihangir, Istanbul : fin, au four en pierre, roulé à la main | Kardeşler",
    metaDescription: "Lahmacun veut dire viande et pâte : un disque ultrafin nappé d'une pellicule de viande hachée épicée, cuit au four en pierre, puis roulé avec persil, oignon et citron. Ce que c'est, comment le manger, sa différence avec le pide, et le lahmacun chez Kardeşler à Cihangir.",
    badge: "HISTOIRES DU MENU",
    h1: "Le lahmacun, roulé chaud à la sortie du four en pierre",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Lahmacun fin au four en pierre garni de viande hachée épicée, servi avec persil, oignon au sumac et citron chez Kardeşler à Cihangir, Istanbul",
      caption: "À la sortie du four en pierre, avec persil, oignon au sumac et citron, puis roulé et mangé à la main.",
    },
    lead: "Certains plats se cachent derrière leur nom. Le lahmacun fait l'inverse : son nom est sa recette. Il vient de l'arabe lahm bi ajin, de la viande avec de la pâte, et c'est exactement ce qui arrive à table : un disque de pâte étiré presque jusqu'à la transparence, portant un film mince de viande hachée assaisonnée.",
    second: "C'est l'un des plus anciens plats rapides du sud-est de l'Anatolie et du Levant, cuit en quelques minutes et mangé à la main. Voici ce que c'est, comment le manger comme il faut, et pourquoi ce n'est ni un pide ni une pizza.",
    btnMenu: "Découvrir le menu",
    btnDirections: "Itinéraire",
    sections: [
      {
        title: "Un nom qui est juste la recette",
        paras: [
          "Lahm, c'est la viande ; ajin, c'est la pâte. Le nom a voyagé avec le plat depuis les cuisines du sud-est marquées par l'influence arabe, où Şanlıurfa et Gaziantep se disputent encore le meilleur disque. Le voyageur ottoman Evliya Çelebi décrivait déjà au XVIIe siècle une pâte garnie de viande, le lahm-ı acinli börek.",
          "Pendant la plus grande partie de sa vie, le lahmacun est resté un plat du sud-est. Il est arrivé tard à Istanbul, à peine connu avant le milieu du XXe siècle, puis s'est répandu dans tout le pays après les années 1950, quand les gens de Gaziantep et de Şanlıurfa sont partis vers l'ouest avec leurs fours.",
        ],
      },
      {
        title: "Ce que c'est",
        paras: [
          "Une boule de pâte est étalée jusqu'à devenir presque translucide, puis nappée jusqu'au bord d'une pâte humide d'agneau finement haché, de tomate, de poivron, d'oignon et de persil. La pâte et sa garniture crue entrent ensemble dans un four en pierre brûlant et en ressortent une ou deux minutes plus tard comme une seule chose : la viande prise dans la surface comme une peau assaisonnée, le bord cloqué et croustillant, le centre encore assez souple pour plier.",
          "Dans un lahmacun, on ne peut rien cacher. Trop épais, il se mange comme un pain tartiné ; garniture trop lourde, elle cuit à la vapeur au lieu de prendre. Et il n'y a pas de fromage. Quoi qu'on vous ait dit, un lahmacun classique n'a jamais porté de fromage.",
        ],
      },
      {
        title: "Comment le manger",
        paras: [
          "Il arrive avec son assaisonnement à part : une poignée de persil plat, de l'oignon émincé frotté au sumac et des quartiers de citron. Parsemez le persil et l'oignon sur le disque chaud, pressez le citron fort sur le tout, puis roulez l'ensemble en tube et mangez à la main.",
          "La première bouchée doit croustiller au bord, puis céder : viande chaude et épicée, oignon cru bien vif, le coup de fouet acide du citron, la touche verte du persil. Il se mange léger pour un plat si savoureux, parce qu'il y a si peu de pâte sous la viande. La boisson classique à côté : un verre d'ayran bien froid.",
        ],
      },
      {
        title: "Lahmacun ou pide ?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Pide à la viande hachée du four en pierre de Kardeşler : un pain plus épais en barque garni de viande hachée",
          caption: "Le pide à la viande est plus épais, en barque, et se mange à plat. Si ça se roule, c'est un lahmacun.",
        },
        paras: [
          "Ils partagent un four, et à peu près rien d'autre. Le pide est un pain plus épais en forme de barque, avec des garnitures en morceaux, viande en dés, légumes ou fromage fondu ; il se mange à plat, tranché ou plié, souvent avec couteau et fourchette à portée de main. Le lahmacun est un disque fin avec un film de viande, sans fromage, roulé entier et mangé à la main.",
          "Le test rapide : si ça se roule, c'est un lahmacun. S'il faut une assiette et un plan, c'est un pide. Les deux sortent de notre four en pierre toute la journée, le débat peut donc se trancher par l'expérience.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "L'autre grand débat : Adana ou Urfa" },
      },
      {
        title: "De notre four en pierre",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Özel Lahmacun avec une généreuse couche de viande hachée pure et sans oignon, cuit au four en pierre chauffé au bois chez Kardeşler",
          caption: "L'Özel Lahmacun porte plus de viande hachée pure et se passe entièrement d'oignon.",
        },
        paras: [
          "Kardeşler cuit son lahmacun à l'ancienne, au four en pierre chauffé au bois, et le disque de base est le Çıtır Fırın Lahmacun : croustillant, fin, servi avec persil, oignons au sumac et citron. Le Özel Lahmacun porte une plus grande quantité de viande hachée pure et se fait entièrement sans oignon, pour ceux qui veulent la viande sans interruption. Et le Peymacun est le cousin du plat inventé par notre cuisine : le disque fin cuit avec un mélange de fromage fondu et d'herbes.",
          "Le four reste allumé jusqu'à la fermeture : un lahmacun à une heure du matin est cuit à la commande exactement comme celui de midi.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Un lahmacun après minuit : notre page de nuit" },
      },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Le lahmacun, c'est la pizza turque ?",
        a: "On l'appelle ainsi, mais la comparaison trompe. Le lahmacun n'a ni fromage ni sauce séparée, sa viande est un film mince cuit dans une pâte ultrafine, et il se roule et se mange à la main au lieu d'être tranché.",
      },
      {
        q: "Y a-t-il du fromage dans le lahmacun ?",
        a: "Pas dans le classique. La garniture est de la viande hachée avec tomate, poivron, oignon et persil. Le fromage appartient au pide, et à notre Peymacun, la variation au fromage de notre cuisine sur le disque fin.",
      },
      {
        q: "Comment mange-t-on le lahmacun ?",
        a: "Parsemez le disque chaud de persil et d'oignon au sumac, pressez le citron dessus, roulez-le en tube et mangez à la main. Un verre d'ayran à côté, c'est l'accord classique.",
      },
      {
        q: "Quelle est la différence entre lahmacun et pide ?",
        a: "Le lahmacun est un disque fin nappé d'un film de viande hachée, roulé pour être mangé ; le pide est un pain plus épais en barque, avec des garnitures plus consistantes, souvent du fromage, mangé à plat ou plié. Si ça se roule, c'est un lahmacun.",
      },
      {
        q: "D'où vient le lahmacun ?",
        a: "Du sud-est de l'Anatolie et du Levant. Son nom est arabe, lahm bi ajin, viande et pâte, et les villes qui lui sont le plus associées sont Şanlıurfa et Gaziantep. Sa diffusion en Turquie date d'après les années 1950.",
      },
    ],
    relatedTitle: "D'autres histoires du menu",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana ou Urfa : la différence, c'est le piment" },
      { slug: "ezogelin-soup-story", title: "Ezogelin : la soupe de la mariée" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi : le sultan a aimé" },
      { slug: "kunefe-story", title: "Künefe : le dessert chaud au fromage d'Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // GERMAN
  // ═══════════════════════════════════════════════════════════════
  de: {
    metaTitle: "Lahmacun in Cihangir, Istanbul: dünn aus dem Steinofen, mit der Hand gerollt | Kardeşler",
    metaDescription: "Lahmacun heißt Fleisch mit Teig: ein hauchdünner Fladen mit einem Film aus gewürztem Hackfleisch aus dem Steinofen, gerollt mit Petersilie, Zwiebel und Zitrone. Was es ist, wie man es isst, der Unterschied zu Pide, und Lahmacun bei Kardeşler in Cihangir.",
    badge: "GESCHICHTEN VON DER KARTE",
    h1: "Lahmacun, heiß aus dem Steinofen und mit der Hand gerollt",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Dünner Lahmacun aus dem Steinofen mit gewürztem Hackfleisch, serviert mit Petersilie, Sumach-Zwiebeln und Zitrone bei Kardeşler in Cihangir, Istanbul",
      caption: "Aus dem Steinofen, mit Petersilie, Sumach-Zwiebeln und Zitrone belegt, dann gerollt und mit der Hand gegessen.",
    },
    lead: "Manche Gerichte verstecken sich hinter ihrem Namen. Lahmacun macht das Gegenteil: Sein Name ist sein Rezept. Er kommt aus dem Arabischen lahm bi ajin, Fleisch mit Teig, und genau das kommt auf den Tisch: ein Teigfladen, fast durchsichtig ausgerollt, mit einem dünnen Film aus gewürztem Hackfleisch.",
    second: "Es ist eines der ältesten Schnellgerichte Südostanatoliens und der Levante, in Minuten gebacken und mit der Hand gegessen. Hier steht, was es ist, wie man es richtig isst und warum es weder Pide noch Pizza ist.",
    btnMenu: "Speisekarte ansehen",
    btnDirections: "Anfahrt",
    sections: [
      {
        title: "Ein Name, der einfach das Rezept ist",
        paras: [
          "Lahm heißt Fleisch, ajin heißt Teig. Der Name reiste mit dem Gericht aus den arabisch geprägten Küchen des Südostens, wo Şanlıurfa und Gaziantep bis heute streiten, wessen Fladen besser ist. Der osmanische Reisende Evliya Çelebi beschrieb schon im 17. Jahrhundert einen mit Fleisch belegten Teig, lahm-ı acinli börek.",
          "Den größten Teil seines Lebens blieb Lahmacun ein Essen des Südostens. Nach Istanbul kam es spät, vor der Mitte des 20. Jahrhunderts war es dort kaum bekannt, und landesweit verbreitete es sich erst nach den 1950er Jahren, als Menschen aus Gaziantep und Şanlıurfa nach Westen zogen und ihre Öfen mitbrachten.",
        ],
      },
      {
        title: "Was es ist",
        paras: [
          "Ein Teigball wird ausgerollt, bis er fast durchsichtig ist, und dann bis zum Rand mit einer feuchten Paste aus fein gehacktem Lamm, Tomate, Paprika, Zwiebel und Petersilie bestrichen. Teig und roher Belag gehen zusammen in einen glühend heißen Steinofen und kommen ein, zwei Minuten später als ein Ganzes heraus: Das Fleisch sitzt wie eine gewürzte Haut in der Oberfläche, der Rand ist aufgegangen und knusprig, die Mitte noch weich genug zum Biegen.",
          "Bei Lahmacun kann man nichts verstecken. Zu dick, und es isst sich wie Brot mit Aufstrich; zu viel Belag, und er dämpft, statt zu fassen. Und Käse gibt es nicht. Was immer man Ihnen erzählt hat: Auf einem klassischen Lahmacun war nie Käse.",
        ],
      },
      {
        title: "Wie man es isst",
        paras: [
          "Es kommt mit seiner Würze daneben: eine Handvoll glatte Petersilie, in Scheiben geschnittene Zwiebel, mit Sumach verrieben, und Zitronenspalten. Petersilie und Zwiebel über den heißen Fladen streuen, die Zitrone kräftig über alles drücken, dann das Ganze zu einer Rolle drehen und aus der Hand essen.",
          "Der erste Biss sollte am Rand knuspern und dann nachgeben: warmes gewürztes Fleisch, scharfe rohe Zwiebel, der saure Kick der Zitrone, der grüne Treffer der Petersilie. Es isst sich leicht für ein so würziges Gericht, weil unter dem Fleisch so wenig Teig liegt. Das klassische Getränk dazu: ein kaltes Glas Ayran.",
        ],
      },
      {
        title: "Lahmacun oder Pide?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Pide mit Hackfleisch aus dem Steinofen von Kardeşler: dickeres Brot in Bootsform mit Hackfleisch darauf",
          caption: "Hackfleisch-Pide ist dicker, bootförmig und wird flach gegessen. Lässt es sich rollen, ist es Lahmacun.",
        },
        paras: [
          "Sie teilen sich einen Ofen und sonst fast nichts. Pide ist ein dickeres, schiffchenförmiges Brot mit stückigem Belag, Fleischwürfeln, Gemüse oder geschmolzenem Käse; man isst es flach, geschnitten oder geklappt, oft mit Messer und Gabel in Reichweite. Lahmacun ist ein dünner Fladen mit einem Fleischfilm, ohne Käse, der ganz gerollt und mit der Hand gegessen wird.",
          "Der Schnelltest: Lässt es sich rollen, ist es Lahmacun. Braucht es Teller und Plan, ist es Pide. Beides kommt den ganzen Tag aus unserem Steinofen, der Streit lässt sich also empirisch entscheiden.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "Der andere große Streit: Adana oder Urfa" },
      },
      {
        title: "Aus unserem Steinofen",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Özel Lahmacun mit reichlich reinem Hackfleisch und ohne Zwiebeln, gebacken im holzbefeuerten Steinofen von Kardeşler",
          caption: "Der Özel Lahmacun trägt mehr reines Hackfleisch und kommt ganz ohne Zwiebeln aus.",
        },
        paras: [
          "Kardeşler backt sein Lahmacun auf die alte Art, im holzbefeuerten Steinofen, und der Standardfladen ist das Çıtır Fırın Lahmacun: knusprig, dünn, serviert mit Petersilie, Sumachzwiebeln und Zitrone. Das Özel Lahmacun trägt mehr reines Hackfleisch und wird ganz ohne Zwiebel gemacht, für alle, die das Fleisch ununterbrochen wollen. Und das Peymacun ist der eigene Cousin des Gerichts aus unserer Küche: der dünne Fladen, gebacken mit einer Mischung aus geschmolzenem Käse und Kräutern.",
          "Der Ofen bleibt bis zur Schließung an, also wird ein Lahmacun um ein Uhr nachts auf Bestellung gebacken, genau wie mittags.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Lahmacun nach Mitternacht: unsere Nachtseite" },
      },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Ist Lahmacun die türkische Pizza?",
        a: "So wird es genannt, aber der Vergleich führt in die Irre. Lahmacun hat keinen Käse und keine separate Sauce, das Fleisch ist ein dünner Film, in hauchdünnen Teig gebacken, und es wird gerollt und mit der Hand gegessen statt geschnitten.",
      },
      {
        q: "Ist Käse auf Lahmacun?",
        a: "Auf dem klassischen nicht. Der Belag ist Hackfleisch mit Tomate, Paprika, Zwiebel und Petersilie. Käse gehört zu Pide und zu unserem Peymacun, der mit Käse gebackenen Variante des dünnen Fladens aus unserer Küche.",
      },
      {
        q: "Wie isst man Lahmacun?",
        a: "Petersilie und Sumachzwiebel über den heißen Fladen streuen, Zitrone darüber ausdrücken, zu einer Rolle drehen und mit der Hand essen. Ein Glas Ayran dazu ist die klassische Begleitung.",
      },
      {
        q: "Was ist der Unterschied zwischen Lahmacun und Pide?",
        a: "Lahmacun ist ein dünner Fladen mit einem Film aus Hackfleisch, der zum Essen gerollt wird; Pide ist ein dickeres Brot in Schiffchenform mit stückigerem Belag, oft Käse, das flach oder geklappt gegessen wird. Lässt es sich rollen, ist es Lahmacun.",
      },
      {
        q: "Woher kommt Lahmacun?",
        a: "Aus Südostanatolien und der Levante. Sein Name ist arabisch, lahm bi ajin, Fleisch mit Teig, und die Städte, die am stärksten mit ihm verbunden sind, sind Şanlıurfa und Gaziantep. In der Türkei verbreitete es sich nach den 1950er Jahren.",
      },
    ],
    relatedTitle: "Mehr Geschichten von der Karte",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana oder Urfa: Der Unterschied ist der Pfeffer" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: die Suppe der Braut" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi: Dem Sultan hat es geschmeckt" },
      { slug: "kunefe-story", title: "Künefe: Antakyas heißes Käsedessert" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ITALIAN
  // ═══════════════════════════════════════════════════════════════
  it: {
    metaTitle: "Lahmacun a Cihangir, Istanbul: sottile, dal forno a pietra, arrotolato a mano | Kardeşler",
    metaDescription: "Lahmacun vuol dire carne con impasto: un disco sottilissimo con una pellicola di carne macinata speziata, cotto nel forno a pietra e arrotolato con prezzemolo, cipolla e limone. Cos'è, come si mangia, la differenza con la pide e il lahmacun da Kardeşler a Cihangir.",
    badge: "STORIE DAL MENÙ",
    h1: "Lahmacun caldo dal forno a pietra, arrotolato a mano",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Lahmacun sottile dal forno a pietra con carne macinata speziata, servito con prezzemolo, cipolla al sommacco e limone da Kardeşler a Cihangir, Istanbul",
      caption: "Fuori dal forno a pietra, con prezzemolo, cipolla al sommacco e limone, poi arrotolato e mangiato con le mani.",
    },
    lead: "Certi piatti si nascondono dietro il loro nome. Il lahmacun fa il contrario: il suo nome è la sua ricetta. Viene dall'arabo lahm bi ajin, carne con impasto, ed è esattamente quello che arriva in tavola: un disco di pasta steso quasi fino alla trasparenza, con una pellicola sottile di carne macinata condita.",
    second: "È uno dei piatti veloci più antichi dell'Anatolia sudorientale e del Levante, cotto in pochi minuti e mangiato con le mani. Ecco cos'è, come si mangia come si deve, e perché non è né pide né pizza.",
    btnMenu: "Scopri il menù",
    btnDirections: "Come arrivare",
    sections: [
      {
        title: "Un nome che è semplicemente la ricetta",
        paras: [
          "Lahm è la carne, ajin è l'impasto. Il nome ha viaggiato con il piatto dalle cucine del sud-est segnate dall'influenza araba, dove Şanlıurfa e Gaziantep discutono ancora su chi faccia il disco migliore. Il viaggiatore ottomano Evliya Çelebi descriveva già nel XVII secolo una pasta con la carne sopra, il lahm-ı acinli börek.",
          "Per gran parte della sua vita il lahmacun è rimasto un cibo del sud-est. A Istanbul è arrivato tardi, quasi sconosciuto prima della metà del Novecento, e si è diffuso nel paese dopo gli anni Cinquanta, quando la gente di Gaziantep e Şanlıurfa si è spostata a ovest portandosi dietro i forni.",
        ],
      },
      {
        title: "Cos'è",
        paras: [
          "Una palla di impasto viene stesa finché non è quasi traslucida, poi spalmata fino al bordo con una pasta umida di agnello macinato fine, pomodoro, peperone, cipolla e prezzemolo. Impasto e condimento crudo entrano insieme in un forno a pietra rovente e ne escono uno o due minuti dopo come una cosa sola: la carne fissata nella superficie come una pelle speziata, il bordo gonfio e croccante, il centro ancora morbido da piegare.",
          "Nel lahmacun non ci si può nascondere. Troppo spesso, sa di pane spalmato; condimento troppo abbondante, e cuoce a vapore invece di fissarsi. E non c'è formaggio. Qualunque cosa vi abbiano detto, un lahmacun classico non ha mai avuto formaggio.",
        ],
      },
      {
        title: "Come si mangia",
        paras: [
          "Arriva con il suo condimento a parte: una manciata di prezzemolo, cipolla a fette strofinata con il sommacco e spicchi di limone. Spargete prezzemolo e cipolla sul disco caldo, spremete forte il limone su tutto, poi arrotolate il tutto in un tubo e mangiate con le mani.",
          "Il primo morso deve crocchiare al bordo e poi cedere: carne calda e speziata, cipolla cruda pungente, la spinta acida del limone, il tocco verde del prezzemolo. Si mangia leggero per un piatto così saporito, perché sotto la carne c'è pochissimo impasto. La bevanda classica accanto: un bicchiere di ayran freddo.",
        ],
      },
      {
        title: "Lahmacun o pide?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Pide alla carne macinata dal forno a pietra di Kardeşler: pane più spesso a barchetta con carne macinata sopra",
          caption: "La pide alla carne è più spessa, a barchetta, e si mangia stesa. Se si arrotola, è lahmacun.",
        },
        paras: [
          "Condividono un forno e poco altro. La pide è un pane più spesso a forma di barchetta, con condimenti a pezzi, carne a cubetti, verdure o formaggio fuso, e si mangia distesa, tagliata o piegata, spesso con coltello e forchetta a portata di mano. Il lahmacun è un disco sottile con una pellicola di carne, senza formaggio, che si arrotola intero e si mangia con le mani.",
          "Il test rapido: se si arrotola, è lahmacun. Se servono piatto e un piano, è pide. Entrambi escono dal nostro forno a pietra tutto il giorno, quindi la disputa si può risolvere con l'esperienza.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "L'altra grande disputa: Adana o Urfa" },
      },
      {
        title: "Dal nostro forno a pietra",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Özel Lahmacun con uno strato generoso di carne macinata pura e senza cipolla, cotto nel forno a pietra a legna di Kardeşler",
          caption: "L'Özel Lahmacun ha più carne macinata pura e niente cipolla.",
        },
        paras: [
          "Kardeşler cuoce il suo lahmacun alla vecchia maniera, nel forno a pietra a legna, e il disco di base è il Çıtır Fırın Lahmacun: croccante, sottile, servito con prezzemolo, cipolle al sommacco e limone. L'Özel Lahmacun porta una quantità maggiore di carne macinata pura e si fa completamente senza cipolla, per chi vuole la carne senza interruzioni. E il Peymacun è il cugino del piatto nato nella nostra cucina: il disco sottile cotto con un misto di formaggio fuso ed erbe.",
          "Il forno resta acceso fino alla chiusura, quindi un lahmacun all'una di notte viene cotto al momento esattamente come quello di pranzo.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Lahmacun dopo mezzanotte: la nostra pagina notturna" },
      },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Il lahmacun è la pizza turca?",
        a: "Lo chiamano così, ma il paragone inganna. Il lahmacun non ha formaggio né salsa separata, la sua carne è una pellicola sottile cotta in una pasta sottilissima, e si arrotola e si mangia con le mani invece di tagliarlo.",
      },
      {
        q: "Il lahmacun ha il formaggio?",
        a: "Il classico no. Il condimento è carne macinata con pomodoro, peperone, cipolla e prezzemolo. Il formaggio appartiene alla pide e al nostro Peymacun, la variante al formaggio della nostra cucina sul disco sottile.",
      },
      {
        q: "Come si mangia il lahmacun?",
        a: "Spargete prezzemolo e cipolla al sommacco sul disco caldo, spremete il limone sopra, arrotolatelo in un tubo e mangiate con le mani. Un bicchiere di ayran accanto è l'abbinamento classico.",
      },
      {
        q: "Che differenza c'è tra lahmacun e pide?",
        a: "Il lahmacun è un disco sottile spalmato con una pellicola di carne macinata e arrotolato per mangiarlo; la pide è un pane più spesso a barchetta con condimenti più grossi, spesso formaggio, mangiato disteso o piegato. Se si arrotola, è lahmacun.",
      },
      {
        q: "Da dove viene il lahmacun?",
        a: "Dall'Anatolia sudorientale e dal Levante. Il suo nome è arabo, lahm bi ajin, carne con impasto, e le città a cui è più legato sono Şanlıurfa e Gaziantep. La sua diffusione in Turchia è dopo gli anni Cinquanta.",
      },
    ],
    relatedTitle: "Altre storie dal menù",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la differenza è il peperoncino" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: la zuppa della sposa" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi: al sultano è piaciuto" },
      { slug: "kunefe-story", title: "Künefe: il dolce caldo al formaggio di Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // SPANISH
  // ═══════════════════════════════════════════════════════════════
  es: {
    metaTitle: "Lahmacun en Cihangir, Estambul: fino, del horno de piedra, enrollado a mano | Kardeşler",
    metaDescription: "Lahmacun significa carne con masa: un disco finísimo con una película de carne picada especiada, horneado en horno de piedra y enrollado con perejil, cebolla y limón. Qué es, cómo se come, su diferencia con la pide y el lahmacun de Kardeşler en Cihangir.",
    badge: "HISTORIAS DEL MENÚ",
    h1: "Lahmacun caliente del horno de piedra, enrollado a mano",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "Lahmacun fino del horno de piedra con carne picada especiada, servido con perejil, cebolla con zumaque y limón en Kardeşler, Cihangir, Estambul",
      caption: "Sale del horno de piedra, se acompaña con perejil, cebolla con zumaque y limón, y se enrolla para comerlo con las manos.",
    },
    lead: "Algunos platos se esconden tras su nombre. El lahmacun hace lo contrario: su nombre es su receta. Viene del árabe lahm bi ajin, carne con masa, y eso es exactamente lo que llega a la mesa: un disco de masa estirado casi hasta la transparencia, con una película fina de carne picada condimentada.",
    second: "Es una de las comidas rápidas más antiguas del sureste de Anatolia y el Levante, se hornea en minutos y se come con las manos. Aquí va qué es, cómo comerlo como se debe y por qué no es ni pide ni pizza.",
    btnMenu: "Ver el menú",
    btnDirections: "Cómo llegar",
    sections: [
      {
        title: "Un nombre que es simplemente la receta",
        paras: [
          "Lahm es carne, ajin es masa. El nombre viajó con el plato desde las cocinas del sureste marcadas por la influencia árabe, donde Şanlıurfa y Gaziantep todavía discuten quién hace el mejor disco. El viajero otomano Evliya Çelebi ya describía en el siglo XVII una masa con carne encima, el lahm-ı acinli börek.",
          "Durante la mayor parte de su vida el lahmacun se quedó como comida del sureste. Llegó tarde a Estambul, apenas conocido antes de mediados del siglo XX, y se extendió por el país después de los años cincuenta, cuando la gente de Gaziantep y Şanlıurfa se mudó al oeste llevando sus hornos consigo.",
        ],
      },
      {
        title: "Qué es",
        paras: [
          "Una bola de masa se estira hasta quedar casi translúcida y se unta hasta el borde con una pasta húmeda de cordero finamente picado, tomate, pimiento, cebolla y perejil. La masa y su cobertura cruda entran juntas en un horno de piedra muy caliente y salen uno o dos minutos después como una sola cosa: la carne fijada en la superficie como una piel especiada, el borde hinchado y crujiente, el centro aún blando para doblarse.",
          "En el lahmacun no hay dónde esconderse. Demasiado grueso, sabe a pan untado; cobertura demasiado cargada, y se cuece al vapor en vez de fijarse. Y no lleva queso. Le digan lo que le digan, un lahmacun clásico nunca ha llevado queso.",
        ],
      },
      {
        title: "Cómo se come",
        paras: [
          "Llega con su aliño al lado: un puñado de perejil, cebolla en rodajas frotada con zumaque y gajos de limón. Esparza el perejil y la cebolla sobre el disco caliente, exprima el limón con fuerza sobre todo, luego enrolle el conjunto en un tubo y coma con las manos.",
          "El primer bocado debe crujir en el borde y luego ceder: carne caliente y especiada, cebolla cruda punzante, el empujón ácido del limón, el toque verde del perejil. Se come ligero para lo sabroso que es, porque bajo la carne hay muy poca masa. La bebida clásica al lado: un vaso de ayran bien frío.",
        ],
      },
      {
        title: "¿Lahmacun o pide?",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Pide de carne picada del horno de piedra de Kardeşler: pan más grueso en forma de barca con carne picada encima",
          caption: "La pide de carne es más gruesa, en forma de barca, y se come extendida. Si se enrolla, es lahmacun.",
        },
        paras: [
          "Comparten horno y poco más. La pide es un pan más grueso en forma de barca, con coberturas en trozos, carne en dados, verduras o queso fundido, y se come extendida, cortada o doblada, a menudo con cuchillo y tenedor cerca. El lahmacun es un disco fino con una película de carne, sin queso, que se enrolla entero y se come con las manos.",
          "La prueba rápida: si se enrolla, es lahmacun. Si necesita plato y un plan, es pide. Ambos salen de nuestro horno de piedra todo el día, así que la discusión se puede resolver por experiencia.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "La otra gran discusión: Adana o Urfa" },
      },
      {
        title: "De nuestro horno de piedra",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Özel Lahmacun con una capa generosa de carne picada pura y sin cebolla, horneado en el horno de piedra de leña de Kardeşler",
          caption: "El Özel Lahmacun lleva más carne picada pura y nada de cebolla.",
        },
        paras: [
          "Kardeşler hornea su lahmacun a la antigua, en el horno de piedra de leña, y el disco base es el Çıtır Fırın Lahmacun: crujiente, fino, servido con perejil, cebolla al zumaque y limón. El Özel Lahmacun lleva una cantidad mayor de carne picada pura y se hace por completo sin cebolla, para quien quiere la carne sin interrupciones. Y el Peymacun es el primo del plato creado en nuestra cocina: el disco fino horneado con una mezcla de queso fundido y hierbas.",
          "El horno sigue encendido hasta el cierre, así que un lahmacun a la una de la madrugada se hornea al momento igual que el del mediodía.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "Lahmacun después de medianoche: nuestra página nocturna" },
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿El lahmacun es la pizza turca?",
        a: "Así lo llaman, pero la comparación engaña. El lahmacun no tiene queso ni salsa aparte, su carne es una película fina horneada en una masa finísima, y se enrolla y se come con las manos en vez de cortarse.",
      },
      {
        q: "¿El lahmacun lleva queso?",
        a: "El clásico no. La cobertura es carne picada con tomate, pimiento, cebolla y perejil. El queso pertenece a la pide y a nuestro Peymacun, la variación con queso de nuestra cocina sobre el disco fino.",
      },
      {
        q: "¿Cómo se come el lahmacun?",
        a: "Esparza perejil y cebolla al zumaque sobre el disco caliente, exprima el limón encima, enróllelo en un tubo y coma con las manos. Un vaso de ayran al lado es el acompañamiento clásico.",
      },
      {
        q: "¿Qué diferencia hay entre lahmacun y pide?",
        a: "El lahmacun es un disco fino untado con una película de carne picada y enrollado para comerlo; la pide es un pan más grueso en forma de barca con coberturas más grandes, a menudo queso, que se come extendida o doblada. Si se enrolla, es lahmacun.",
      },
      {
        q: "¿De dónde viene el lahmacun?",
        a: "Del sureste de Anatolia y el Levante. Su nombre es árabe, lahm bi ajin, carne con masa, y las ciudades más ligadas a él son Şanlıurfa y Gaziantep. Su difusión por Turquía es posterior a los años cincuenta.",
      },
    ],
    relatedTitle: "Otras historias del menú",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana o Urfa: la diferencia está en el picante" },
      { slug: "ezogelin-soup-story", title: "Ezogelin: la sopa de la novia" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi: al sultán le gustó" },
      { slug: "kunefe-story", title: "Künefe: el postre caliente de queso de Antakya" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // CHINESE
  // ═══════════════════════════════════════════════════════════════
  zh: {
    metaTitle: "伊斯坦布尔吉汉吉尔的 Lahmacun：石炉薄饼，卷起来用手吃 | Kardeşler",
    metaDescription: "Lahmacun 的意思就是肉加面团：一张薄如纸的面饼，铺一层香料肉末，进石炉烤，再卷上欧芹、洋葱和柠檬吃。它是什么、怎么吃、和 pide 的区别，以及 Kardeşler 在 Cihangir 的 lahmacun。",
    badge: "菜单里的故事",
    h1: "石炉里热着出来的 Lahmacun，卷起来用手吃",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "伊斯坦布尔吉汉吉尔 Kardeşler 的石炉薄饼 Lahmacun，铺着香料肉末，配欧芹、漆树洋葱和柠檬",
      caption: "出石炉后配上欧芹、漆树洋葱和柠檬，卷起来用手吃。",
    },
    lead: "有些菜名藏着掖着，lahmacun 恰恰相反：它的名字就是它的配方。名字来自阿拉伯语 lahm bi ajin，意思是肉加面团，端上桌的也正是这个：一张擀得几乎透明的面饼，上面一层薄薄的调味肉末。",
    second: "它是安纳托利亚东南部和黎凡特最古老的快餐之一，几分钟烤好，用手拿着吃。这一页讲它是什么、正确的吃法，以及它为什么既不是 pide，也不是披萨。",
    btnMenu: "查看菜单",
    btnDirections: "查看路线",
    sections: [
      {
        title: "名字就是配方",
        paras: [
          "Lahm 是肉，ajin 是面团。这个名字随着这道菜从受阿拉伯影响的东南部厨房传出来，尚勒乌尔法和加济安泰普至今还在争谁家的饼更好。奥斯曼旅行家 Evliya Çelebi 在 17 世纪就写到过一种上面铺肉的面饼。",
          "在它的大半生里，lahmacun 一直是东南部的食物。它很晚才到伊斯坦布尔，20 世纪中叶之前那里几乎没人知道它；1950 年代之后，加济安泰普和尚勒乌尔法的人带着自家的炉子西迁，它才传遍全国。",
        ],
      },
      {
        title: "它到底是什么",
        paras: [
          "一团面擀到几乎透光，再抹到边：一层湿润的馅料，细碎的羊肉末、西红柿、辣椒、洋葱和欧芹。面饼和生馅一起进滚烫的石炉，一两分钟后出来时已经是一个整体：肉末像一层香料皮贴在表面，边缘鼓起酥脆，中间还软得能弯。",
          "Lahmacun 里没有藏拙的地方。面厚了，吃起来像抹了馅的面包；馅太厚，就蒸了而不是贴住。而且没有奶酪。不管您听过什么，经典 lahmacun 从来没有奶酪。",
        ],
      },
      {
        title: "怎么吃",
        paras: [
          "它配着调料一起上：一把欧芹、用漆树粉揉过的洋葱片和柠檬角。把欧芹和洋葱撒在热饼上，柠檬用力挤遍全饼，然后把整张饼卷成筒，用手拿着吃。",
          "第一口边缘应该咔嚓作响，然后变软：温热的香料肉、辛辣的生洋葱、柠檬的酸劲、欧芹的清新。味道这么足，吃起来却轻，因为肉下面面饼实在很少。旁边经典的搭配是一杯冰凉的 ayran 酸奶饮。",
        ],
      },
      {
        title: "Lahmacun 还是 pide？",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Kardeşler 石炉烤出的肉末 pide：更厚的船形面包，上面铺着肉末",
          caption: "肉末 pide 更厚，是船形的，摊平吃。能卷起来的，就是 Lahmacun。",
        },
        paras: [
          "它们共用一个炉子，其他就没什么共同点了。Pide 是更厚的船形面饼，上面是块状的馅，肉丁、蔬菜或融化的奶酪，平着吃，切开或对折，旁边常备刀叉。Lahmacun 是薄圆饼，上面一层肉膜，没有奶酪，整张卷起来用手吃。",
          "快速判断法：能卷起来，就是 lahmacun；需要盘子和计划，就是 pide。两者全天都从我们的石炉里出来，所以这场争论可以用吃来解决。",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "另一场大争论：Adana 还是 Urfa" },
      },
      {
        title: "出自我们的石炉",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Kardeşler 木柴石炉烤出的特别版 Lahmacun，纯肉末铺得足，不放洋葱",
          caption: "特别版 Lahmacun 纯肉末更多，完全不放洋葱。",
        },
        paras: [
          "Kardeşler 用老办法烤 lahmacun，柴火石炉。我们的标准款是 Çıtır Fırın Lahmacun：酥脆、薄，配欧芹、漆树洋葱和柠檬。Özel Lahmacun 用更多的纯肉末，完全不放洋葱，给想一口接一口吃肉的人。Peymacun 则是我们厨房自创的表亲：薄饼上烤一层融化的奶酪和香草。",
          "炉子一直烧到打烊，所以凌晨一点的 lahmacun 和中午的一样，都是现点现烤。",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "午夜之后的 lahmacun：我们的深夜页面" },
      },
    ],
    faqTitle: "常见问题",
    faq: [
      {
        q: "Lahmacun 是土耳其披萨吗？",
        a: "人们这么叫，但这个比喻会误导。Lahmacun 没有奶酪，也没有单独的酱，肉是一层薄膜烤进薄如纸的面饼里，是卷起来用手吃，而不是切开吃。",
      },
      {
        q: "Lahmacun 里有奶酪吗？",
        a: "经典款没有。馅料是肉末加西红柿、辣椒、洋葱和欧芹。奶酪属于 pide，也属于我们的 Peymacun，我们厨房在薄饼上做的奶酪变体。",
      },
      {
        q: "Lahmacun 怎么吃？",
        a: "在热饼上撒欧芹和漆树洋葱，挤上柠檬，卷成筒用手吃。旁边配一杯 ayran 是经典搭配。",
      },
      {
        q: "Lahmacun 和 pide 有什么区别？",
        a: "Lahmacun 是薄圆饼，铺一层肉末，卷起来吃；pide 是更厚的船形面饼，馅料更大块，常有奶酪，平着或对折吃。能卷起来，就是 lahmacun。",
      },
      {
        q: "Lahmacun 来自哪里？",
        a: "来自安纳托利亚东南部和黎凡特。它的名字是阿拉伯语 lahm bi ajin，肉加面团，和它关系最深的城市是尚勒乌尔法和加济安泰普。它在土耳其的传播是 1950 年代之后的事。",
      },
    ],
    relatedTitle: "菜单里的其他故事",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "Adana 还是 Urfa：区别在辣椒" },
      { slug: "ezogelin-soup-story", title: "Ezogelin：新娘的汤" },
      { slug: "hunkar-begendi-story", title: "Hünkar Beğendi：苏丹说好" },
      { slug: "kunefe-story", title: "Künefe：安塔基亚的热奶酪甜点" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // KOREAN
  // ═══════════════════════════════════════════════════════════════
  ko: {
    metaTitle: "이스탄불 지한기르의 라흐마준: 돌 오븐에서 얇게 구워 손으로 말아 먹는 | Kardeşler",
    metaDescription: "라흐마준은 고기와 반죽이라는 뜻입니다. 종이처럼 얇은 반죽에 양념한 다진 고기를 얇게 펴 돌 오븐에 굽고, 파슬리와 양파, 레몬을 올려 말아 먹습니다. 무엇인지, 먹는 법, 피데와의 차이, 그리고 지한기르 Kardeşler의 라흐마준.",
    badge: "메뉴 속 이야기",
    h1: "돌 오븐에서 뜨겁게 나와 손으로 말아 먹는 라흐마준",
    heroImage: {
      src: "/images/lahmacun.webp",
      alt: "이스탄불 지한기르 Kardeşler의 돌 오븐 라흐마준, 향신료 다진 고기를 얇게 펴고 파슬리와 수막 양파, 레몬을 곁들인 모습",
      caption: "돌 오븐에서 나와 파슬리와 수막 양파, 레몬을 얹고 말아서 손으로 먹습니다.",
    },
    lead: "이름 뒤에 숨는 음식이 있는가 하면, 라흐마준은 정반대입니다. 이름이 곧 레시피입니다. 아랍어 lahm bi ajin, 고기와 반죽에서 왔고, 식탁에 나오는 것도 정확히 그것입니다. 거의 비칠 만큼 얇게 민 반죽 위에 양념한 다진 고기가 얇은 막처럼 얹혀 있습니다.",
    second: "아나톨리아 남동부와 레반트에서 가장 오래된 패스트푸드 중 하나로, 몇 분이면 구워지고 손으로 들고 먹습니다. 무엇인지, 제대로 먹는 법, 그리고 왜 피데도 피자도 아닌지 정리했습니다.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    sections: [
      {
        title: "이름이 곧 레시피",
        paras: [
          "Lahm은 고기, ajin은 반죽입니다. 이름은 아랍의 영향을 받은 남동부 주방에서 음식과 함께 퍼졌고, 샨르우르파와 가지안테프는 지금도 어느 도시의 라흐마준이 더 나은지 다툽니다. 오스만 여행가 Evliya Çelebi는 17세기에 이미 고기를 얹은 반죽을 기록했습니다.",
          "라흐마준은 생애 대부분 남동부의 음식으로 머물렀습니다. 이스탄불에는 늦게 도착해 20세기 중반까지 거의 알려지지 않았고, 1950년대 이후 가지안테프와 샨르우르파 사람들이 오븐을 들고 서쪽으로 이주하면서 전국으로 퍼졌습니다.",
        ],
      },
      {
        title: "라흐마준이란",
        paras: [
          "반죽 덩어리를 거의 반투명해질 때까지 밀어, 곱게 다진 양고기와 토마토, 고추, 양파, 파슬리를 섞은 촉촉한 반죽을 가장자리까지 펴 바릅니다. 반죽과 생 토핑이 함께 뜨거운 돌 오븐에 들어가 1, 2분 뒤 하나로 나옵니다. 고기는 양념된 껍질처럼 표면에 붙고, 가장자리는 부풀어 바삭하며, 가운데는 접을 수 있을 만큼 부드럽습니다.",
          "라흐마준에는 숨을 곳이 없습니다. 반죽이 두꺼우면 토핑을 바른 빵이 되고, 토핑이 과하면 붙지 않고 쪄집니다. 그리고 치즈는 없습니다. 무슨 말을 들었든, 정통 라흐마준에 치즈가 들어간 적은 없습니다.",
        ],
      },
      {
        title: "먹는 법",
        paras: [
          "곁들임이 함께 나옵니다. 파슬리 한 줌, 수막으로 버무린 양파 슬라이스, 레몬 조각입니다. 뜨거운 라흐마준 위에 파슬리와 양파를 뿌리고, 레몬을 힘껏 짜 올린 뒤, 전체를 통처럼 말아 손으로 먹습니다.",
          "첫 입은 가장자리에서 바삭 소리가 나고 이어 부드러워야 합니다. 따뜻한 양념 고기, 톡 쏘는 생양파, 레몬의 상큼한 산미, 파슬리의 싱그러움입니다. 이렇게 진한데도 가볍게 먹히는 이유는 고기 아래 반죽이 아주 적기 때문입니다. 곁들이는 고전적인 음료는 차가운 아이란 한 잔입니다.",
        ],
      },
      {
        title: "라흐마준인가, 피데인가",
        image: {
          src: "/images/kiymali_pide.webp",
          alt: "Kardeşler 돌 오븐에서 구운 다진 고기 피데: 더 두꺼운 배 모양 빵 위에 다진 고기를 올린 모습",
          caption: "다진 고기 피데는 더 두껍고 배 모양이라 펼쳐서 먹습니다. 말 수 있으면 라흐마준입니다.",
        },
        paras: [
          "오븐을 공유할 뿐, 그 밖에는 공통점이 거의 없습니다. 피데는 더 두꺼운 배 모양 빵에 큼직한 토핑, 깍둑 썬 고기나 채소, 녹인 치즈가 올라가고, 펼쳐서 자르거나 접어 먹으며 나이프와 포크가 곁에 있는 경우가 많습니다. 라흐마준은 얇은 원형 반죽에 고기 막이 얹힌 것으로, 치즈 없이 통째로 말아 손으로 먹습니다.",
          "빠른 구별법은 이렇습니다. 말 수 있으면 라흐마준, 접시와 계획이 필요하면 피데입니다. 둘 다 하루 종일 저희 돌 오븐에서 나오니, 논쟁은 먹어 보고 끝낼 수도 있습니다.",
        ],
        link: { slug: "adana-vs-urfa-kebab", label: "또 하나의 큰 논쟁: 아다나 대 우르파" },
      },
      {
        title: "저희 돌 오븐에서",
        image: {
          src: "/images/ozel_lahmacun.webp",
          alt: "Kardeşler 장작 돌 오븐에서 구운 특별 라흐마준, 순수 다진 고기를 넉넉히 올리고 양파는 넣지 않은 모습",
          caption: "특별 라흐마준은 순수 다진 고기가 더 많고 양파가 전혀 들어가지 않습니다.",
        },
        paras: [
          "Kardeşler는 장작 돌 오븐에서 옛 방식으로 라흐마준을 굽습니다. 기본 원형은 Çıtır Fırın Lahmacun으로, 바삭하고 얇으며 파슬리, 수막 양파, 레몬과 함께 나옵니다. Özel Lahmacun은 순수 다진 고기를 더 많이 올리고 양파를 전혀 넣지 않아, 고기 맛을 끊김 없이 원하는 분께 맞습니다. Peymacun은 저희 주방이 만든 이 음식의 사촌으로, 얇은 반죽에 녹인 치즈와 허브 블렌드를 구운 것입니다.",
          "오븐은 마감까지 켜져 있어, 새벽 1시의 라흐마준도 점심때와 똑같이 주문 즉시 굽습니다.",
        ],
        dishes: ["lahmacun_item", "ozel_lahmacun", "peymacun"],
        link: { slug: "late-night-food-taksim", label: "자정 이후의 라흐마준: 심야 페이지" },
      },
    ],
    faqTitle: "자주 묻는 질문",
    faq: [
      {
        q: "라흐마준은 터키식 피자인가요?",
        a: "그렇게 부르기도 하지만 비교는 오해를 부릅니다. 라흐마준에는 치즈도 별도의 소스도 없고, 고기는 종이처럼 얇은 반죽에 얇은 막으로 구워지며, 자르지 않고 말아서 손으로 먹습니다.",
      },
      {
        q: "라흐마준에 치즈가 들어가나요?",
        a: "정통 라흐마준에는 들어가지 않습니다. 토핑은 토마토, 고추, 양파, 파슬리를 섞은 다진 고기입니다. 치즈는 피데의 것이고, 얇은 반죽에 치즈를 구운 저희 주방의 변형인 Peymacun의 것입니다.",
      },
      {
        q: "라흐마준은 어떻게 먹나요?",
        a: "뜨거운 라흐마준 위에 파슬리와 수막 양파를 뿌리고 레몬을 짜 올린 뒤, 통처럼 말아 손으로 먹습니다. 곁에 아이란 한 잔이 고전적인 조합입니다.",
      },
      {
        q: "라흐마준과 피데의 차이는 무엇인가요?",
        a: "라흐마준은 다진 고기를 얇은 막으로 편 원형 반죽을 말아 먹는 것이고, 피데는 더 두꺼운 배 모양 빵에 큼직한 토핑, 흔히 치즈를 올려 펼쳐서나 접어 먹습니다. 말 수 있으면 라흐마준입니다.",
      },
      {
        q: "라흐마준은 어디에서 왔나요?",
        a: "아나톨리아 남동부와 레반트에서 왔습니다. 이름은 아랍어 lahm bi ajin, 고기와 반죽이며, 가장 깊이 연결된 도시는 샨르우르파와 가지안테프입니다. 터키 전역으로 퍼진 것은 1950년대 이후입니다.",
      },
    ],
    relatedTitle: "메뉴 속 다른 이야기",
    related: [
      { slug: "adana-vs-urfa-kebab", title: "아다나 대 우르파: 차이는 고추" },
      { slug: "ezogelin-soup-story", title: "에조겔린: 신부의 수프" },
      { slug: "hunkar-begendi-story", title: "휜카르 베옌디: 술탄이 마음에 들어 한" },
      { slug: "kunefe-story", title: "퀴네페: 안타키아의 뜨거운 치즈 디저트" },
    ],
  },
};

export default lahmacunTranslations;
