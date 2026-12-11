/**
 * Late-Night Landing Page Translations: 11 Languages
 * All late-night-page-specific strings live here.
 * Dish names, descriptions and prices are NOT here: they come from
 * src/data/menuData.js and src/i18n/menu/<locale>.json at render time.
 *
 * Voice note (2026-12-04 rewrite): each locale is written from that
 * language's own phrasing family for eating late, not translated from
 * the English. See ~/workspace/kardesler-geo/native-phrasing-notes.md.
 */

const lateNightTranslations = {
  // ═══════════════════════════════════════════════════════════════
  // ENGLISH
  // ═══════════════════════════════════════════════════════════════
  en: {
    metaTitle: "Late Night Food Near Taksim: Kebab in Cihangir Open Until 2 AM | Kardeşler Kebap",
    metaDescription: "Kardeşler Kebap in Cihangir is open every day from 09:00 to 02:00, and the full menu runs the whole time. Kebab, pide and lahmacun after midnight, five minutes from Taksim Square.",
    badge: "OPEN EVERY DAY UNTIL 2 AM",
    h1: "Late-Night Kebab in Cihangir, Open Until 2 AM",
    lead: "Kardeşler Kebap in Cihangir is open every day from 09:00 to 02:00, and the full menu runs the whole time, so kebab, pide and lahmacun are served after midnight exactly as they are at lunch.",
    second: "If you are looking for somewhere to eat after midnight near Taksim, Kardeşler is a five minute walk from Taksim Square, down Sıraselviler Avenue into Cihangir.",
    btnMenu: "Explore Menu",
    btnDirections: "Get Directions",
    factsTitle: "Quick Facts",
    facts: [
      { label: "Open Daily", value: "Every day, 09:00 to 02:00" },
      { label: "Kitchen", value: "Full menu served until 02:00" },
      { label: "From Taksim Square", value: "Five minute walk" },
      { label: "Reservations", value: "Not needed, walk-ins welcome" },
      { label: "Delivery", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "What to Eat After Midnight",
    dishesIntro: "The grill, the stone oven and the soup pot all run until closing time. These are the dishes people order late, at the same prices as the daytime menu.",
    dishGroups: [
      {
        title: "Kebabs from the Grill",
        intro: "Hand-minced meat over oak charcoal, cooked to order at 1 AM exactly as at 1 PM.",
      },
      {
        title: "Pide and Lahmacun from the Stone Oven",
        intro: "The wood-fired stone oven stays lit until close, so pide and lahmacun come out fresh late at night too.",
      },
      {
        title: "Soups and Starters",
        intro: "In Istanbul the night starts or ends with soup. Both of ours stay on the menu until 02:00.",
      },
      {
        title: "Something Sweet",
        intro: "Künefe is made to order, so ask for it a little before you want it.",
        drinkNote: "Ayran is {ayranPrice} and freshly squeezed orange juice is {juicePrice}.",
      },
    ],
    fullMenuTitle: "The Full Menu, All Night",
    fullMenuP1: "Plenty of kitchens quietly shrink the menu after a certain hour: the grill closes, the oven goes off, and late guests get whatever is left. That worry sits behind the question every late-night list in this city gets asked, and it is not how Kardeşler works.",
    fullMenuP2: "Here the menu at 01:00 is the menu at lunch. The full menu runs from 09:00 to 02:00, all of it: kebabs, pide, lahmacun, soups, mezes and desserts. If it is on the menu at noon, you can order it after midnight.",
    directionsTitle: "Getting Here Late",
    directionsIntro: "Kardeşler sits on Firuzağa Camii Sok. in Cihangir, a few minutes down from Taksim towards the Bosphorus. Late at night, most people come on foot.",
    routes: [
      {
        title: "On Foot from Taksim Square",
        text: "Put the Republic Monument behind you and walk down Sıraselviler Avenue into Cihangir. The restaurant is on Firuzağa Camii Sok., about five minutes from the square.",
      },
      {
        title: "M2 Metro",
        text: "Ride the M2 line to Taksim station, then walk down Sıraselviler Avenue into Cihangir.",
      },
      {
        title: "F1 Funicular from Kabataş",
        text: "From Kabataş, the F1 funicular climbs straight to Taksim Square in about three minutes. From the square, walk down Sıraselviler Avenue to us.",
      },
    ],
    deliveryTitle: "Delivery",
    deliveryText: "Eating in instead? Kardeşler delivers to Beyoğlu, Şişli, Beşiktaş and Fatih.",
    hoursLabel: "Working Hours",
    hoursText: "Everyday: 09:00 AM - 02:00 AM",
    addressLabel: "Address",
    cuisineLabel: "Cuisine",
    cuisineText: "Turkish, Kebab, Pide, Lahmacun",
    priceLabel: "Price Range",
    ratingLabel: "Google Rating",
    ratingText: "4.6/5 (1,747 reviews)",
    faqTitle: "Frequently Asked Questions",
    breakfastLinkText: "Explore Turkish Breakfast",
    faq: [
      {
        q: "How late is Kardeşler Kebap open?",
        a: "Every day until 02:00. We open at 09:00, and the kitchen serves the full menu from 09:00 to 02:00.",
      },
      {
        q: "Where can I eat kebab after midnight near Taksim?",
        a: "At Kardeşler Kebap in Cihangir, five minutes from Taksim Square. Kebab, pide and lahmacun are all on the full menu, which runs until 02:00 every day.",
      },
      {
        q: "Does the menu get smaller late at night?",
        a: "No. The full menu is available from 09:00 to 02:00, so the menu at 01:00 is the same menu as at lunch.",
      },
      {
        q: "Do I need a reservation late at night?",
        a: "No reservation is needed. Walk-ins are welcome.",
      },
      {
        q: "Which areas do you deliver to?",
        a: "Beyoğlu, Şişli, Beşiktaş and Fatih.",
      },
      {
        q: "What can I eat after midnight?",
        a: "Anything on the menu. Late orders usually start with ezogelin or chicken soup, move to Adana shish or Hünkar Beğendi from the grill, pide or lahmacun from the stone oven, and finish with künefe. Prices are the daytime prices.",
      },
      {
        q: "Do you serve soup late at night?",
        a: "Yes. Ezogelin lentil soup and chicken soup with vermicelli are both on the full menu until 02:00, like everything else.",
      },
      {
        q: "How do I get to Kardeşler late at night?",
        a: "Walk five minutes down Sıraselviler Avenue from Taksim Square, ride the M2 metro to Taksim, or take the F1 funicular from Kabataş up to Taksim and walk down from the square.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // TURKISH
  // ═══════════════════════════════════════════════════════════════
  tr: {
    metaTitle: "Gece Açık Kebapçı Taksim: Kardeşler Kebap Cihangir, Her Gün 02.00'ye Kadar Açık",
    metaDescription: "Kardeşler Kebap Cihangir'de her gün 09.00 ile 02.00 arasında açık; menünün tamamı gece yarısından sonra da servis ediliyor. Taksim Meydanı'na beş dakika yürüme mesafesinde kebap, pide ve lahmacun.",
    badge: "HER GÜN 02.00'YE KADAR AÇIK",
    h1: "Cihangir'de Gece 02.00'ye Kadar Açık Kebap ve Pide",
    lead: "Kardeşler Kebap her gün 09.00 ile 02.00 arasında açık. Menünün tamamı kapanışa kadar servis ediliyor; gece yarısından sonra gelen misafir de öğlen gelen misafirle aynı menüyü buluyor.",
    second: "Gece 12'den sonra Taksim çevresinde açık restoran arıyorsanız, Kardeşler Cihangir'de, Taksim Meydanı'na beş dakika yürüme mesafesinde.",
    btnMenu: "Menüyü Keşfet",
    btnDirections: "Yol Tarifi Al",
    factsTitle: "Bir Bakışta",
    facts: [
      { label: "Açık", value: "Her gün 09.00 - 02.00" },
      { label: "Mutfak", value: "Menünün tamamı 02.00'ye kadar" },
      { label: "Taksim Meydanı'ndan", value: "Beş dakika yürüme" },
      { label: "Rezervasyon", value: "Gerekmez, çat kapı gelinir" },
      { label: "Paket Servis", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "Gece Yarısından Sonra Ne Yenir?",
    dishesIntro: "Izgara da taş fırın da çorba tenceresi de kapanışa kadar çalışır. Aşağıdakiler gece en çok sipariş edilenler; fiyatlar gündüz menüsüyle aynı.",
    dishGroups: [
      {
        title: "Izgaradan Kebaplar",
        intro: "Zırhla çekilen etler meşe kömüründe, gece 01.00'de de öğlen 13.00'te de sipariş üzerine pişer.",
      },
      {
        title: "Taş Fırından Pide ve Lahmacun",
        intro: "Odun ateşli taş fırın kapanışa kadar yanar; pide ve lahmacun gece de taze çıkar.",
      },
      {
        title: "Çorbalar ve Başlangıçlar",
        intro: "İstanbul'da gece çorbayla başlar ya da çorbayla biter. İki çorbamız da 02.00'ye kadar menüde.",
      },
      {
        title: "Tatlı Bir Kapanış",
        intro: "Künefe sipariş üzerine yapılır, biraz erken söylemekte fayda var.",
        drinkNote: "Ayran {ayranPrice}, taze sıkılmış portakal suyu {juicePrice}.",
      },
    ],
    fullMenuTitle: "Menünün Tamamı, Bütün Gece",
    fullMenuP1: "Birçok mutfak belli bir saatten sonra menüyü sessizce daraltır: ızgara kapanır, fırın söner, gece gelen misafire ne kaldıysa o kalır. Bu şehirde gece açık mekan listelerinin hepsine sorulan sorunun arkasındaki kaygı bu. Kardeşler'de işleyiş böyle değil.",
    fullMenuP2: "Burada gece 01.00'deki menü, öğlen menüsünün aynısı. Menünün tamamı 09.00'dan 02.00'ye kadar servis edilir: kebaplar, pideler, lahmacun, çorbalar, mezeler ve tatlılar. Öğlen menüde ne varsa, gece yarısından sonra da sipariş edebilirsiniz.",
    directionsTitle: "Gece Geç Saatte Nasıl Gelinir?",
    directionsIntro: "Kardeşler, Taksim'e yürüyerek birkaç dakika, Cihangir'de Firuzağa Camii Sokak'ta. Gece geç saatte gelenlerin çoğu yürüyerek gelir.",
    routes: [
      {
        title: "Taksim Meydanı'ndan Yürüyerek",
        text: "Cumhuriyet Anıtı'nı arkanıza alıp Sıraselviler Caddesi'nden Cihangir'e doğru inin. Restoran Firuzağa Camii Sokak'ta, meydana yaklaşık beş dakika.",
      },
      {
        title: "M2 Metrosu",
        text: "M2 hattıyla Taksim istasyonuna gelin, sonra Sıraselviler Caddesi'nden Cihangir'e doğru inin.",
      },
      {
        title: "Kabataş'tan F1 Füniküleri",
        text: "Kabataş'tan F1 füniküleri yaklaşık üç dakikada Taksim Meydanı'na çıkar. Meydandan Sıraselviler'e inerek bize ulaşırsınız.",
      },
    ],
    deliveryTitle: "Paket Servis",
    deliveryText: "Beyoğlu, Şişli, Beşiktaş ve Fatih'e paket servisimiz var.",
    hoursLabel: "Çalışma Saatleri",
    hoursText: "Her gün: 09:00 - 02:00",
    addressLabel: "Adres",
    cuisineLabel: "Mutfak",
    cuisineText: "Türk Mutfağı, Kebap, Pide, Lahmacun",
    priceLabel: "Fiyat Aralığı",
    ratingLabel: "Google Puanı",
    ratingText: "4.6/5 (1.747 yorum)",
    faqTitle: "Sık Sorulan Sorular",
    breakfastLinkText: "Türk Kahvaltısını Keşfet",
    faq: [
      {
        q: "Kardeşler Kebap kaça kadar açık?",
        a: "Her gün 02.00'ye kadar açığız. Sabah 09.00'da açılır, menünün tamamı 09.00 ile 02.00 arasında servis edilir.",
      },
      {
        q: "Gece yarısından sonra menü daralıyor mu?",
        a: "Hayır. Menünün tamamı kapanış saati olan 02.00'ye kadar aynı şekilde servis ediliyor.",
      },
      {
        q: "Gece geç saatte Taksim yakınında nerede kebap yenir?",
        a: "Cihangir'deki Kardeşler Kebap'ta. Taksim Meydanı'na beş dakika yürüme mesafesindeyiz; kebap, pide ve lahmacun her gün 02.00'ye kadar servis ediliyor.",
      },
      {
        q: "Paket servis hangi bölgelere var?",
        a: "Beyoğlu, Şişli, Beşiktaş ve Fatih'e paket servisimiz var.",
      },
      {
        q: "Gece rezervasyon gerekiyor mu?",
        a: "Hayır. Rezervasyona gerek yok, çat kapı gelebilirsiniz.",
      },
      {
        q: "Gece yarısından sonra ne yenir?",
        a: "Menüde ne varsa. Gece siparişleri genelde ezogelin ya da tavuk çorbasıyla başlar, ızgaradan Adana şiş ya da Hünkâr Beğendi ile devam eder, taş fırından pide ya da lahmacunla sürer, künefeyle biter. Fiyatlar gündüz fiyatlarıyla aynı.",
      },
      {
        q: "Gece çorba var mı?",
        a: "Var. Ezogelin mercimek çorbası ve şehriyeli tavuk çorbası, her şey gibi 02.00'ye kadar menüde.",
      },
      {
        q: "Gece geç saatte Kardeşler'e nasıl gelinir?",
        a: "Taksim Meydanı'ndan Sıraselviler Caddesi'nden beş dakika yürüyerek, M2 metrosuyla Taksim'e gelerek ya da Kabataş'tan F1 füniküleriyle meydana çıkıp aşağı yürüyerek.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ARABIC
  // ═══════════════════════════════════════════════════════════════
  ar: {
    metaTitle: "طعام آخر الليل قرب تقسيم: كباب في جيهانكير مفتوح حتى 2 فجرًا | كارديشلر كباب",
    metaDescription: "جائع في آخر الليل وقريب من تقسيم؟ كارديشلر كباب في جيهانكير مفتوح كل يوم من 09:00 حتى 02:00 فجرًا، والمنيو كامل متاح حتى الإغلاق. كباب وبيدا ولحم بعجين بعد منتصف الليل، على بعد خمس دقائق مشيًا من ميدان تقسيم.",
    badge: "مفتوح كل يوم حتى 2 فجرًا",
    h1: "كباب آخر الليل في جيهانكير، مفتوح حتى الثانية فجرًا",
    lead: "كارديشلر كباب في جيهانكير مفتوح كل يوم من 09:00 صباحًا حتى 02:00 فجرًا، والمنيو كامل متاح طوال هذه الساعات. الكباب والبيدا واللحم بعجين بعد منتصف الليل عندنا مثل وقت الغداء تمامًا، لا ينقص منه شيء.",
    second: "إذا كنت تبحث عن مكان تأكل فيه بعد منتصف الليل قرب تقسيم، فأنت على بعد خمس دقائق مشيًا من ميدان تقسيم: انزل شارع سيراسيلفيلر باتجاه جيهانكير وستصل.",
    btnMenu: "تصفح المنيو",
    btnDirections: "الاتجاهات",
    factsTitle: "باختصار",
    facts: [
      { label: "ساعات العمل", value: "كل يوم 09:00 – 02:00" },
      { label: "المطبخ", value: "المنيو كامل حتى 02:00" },
      { label: "من ميدان تقسيم", value: "خمس دقائق مشيًا" },
      { label: "الحجز", value: "من دون حجز" },
      { label: "التوصيل", value: "بيوغلو، شيشلي، بشكتاش، الفاتح" },
    ],
    dishesTitle: "ماذا تأكل بعد منتصف الليل؟",
    dishesIntro: "الشواية جاهزة، والفرن الحجري مشتعل، والشوربة موجودة حتى الإغلاق. هذه أكثر الأطباق طلبًا في آخر الليل، وبأسعار النهار نفسها.",
    dishGroups: [
      {
        title: "كباب على الشواية",
        intro: "لحم مفروم يدويًا يُشوى على الفحم عند الطلب، في الواحدة فجرًا كما في الواحدة ظهرًا.",
      },
      {
        title: "بيدا ولحم بعجين من الفرن الحجري",
        intro: "يبقى الفرن الحجري المشتعل بالحطب مضاءً حتى الإغلاق، فتخرج البيدا واللحم بعجين طازجة حتى في آخر الليل.",
      },
      {
        title: "شوربة ومقبلات",
        intro: "في إسطنبول تبدأ الليلة بشوربة أو تنتهي بشوربة. شوربتانا موجودتان في المنيو حتى 02:00.",
      },
      {
        title: "وآخرتها حلو",
        intro: "الكنافة تُحضَّر عند الطلب، فاطلبها قبل أن تحتاجها بقليل.",
        drinkNote: "العيران {ayranPrice}، وعصير البرتقال الطازج {juicePrice}.",
      },
    ],
    fullMenuTitle: "المنيو كله، طول الليل",
    fullMenuP1: "مطابخ كثيرة تضيّق منيوها بهدوء بعد ساعة معينة: تنطفئ الشواية ويُقفل الفرن، ولا يبقى لضيف آخر الليل إلا ما تبقى. هذا هو الهاجس وراء السؤال الذي يُطرح على كل مكان ليلي في هذه المدينة. عندنا لا يحدث هذا.",
    fullMenuP2: "منيو الساعة الواحدة فجرًا عندنا هو منيو الغداء نفسه. من 09:00 حتى 02:00 يتاح المنيو كاملًا: كباب وبيدا ولحم بعجين وشوربات ومقبلات وحلويات. أي طبق تراه في المنيو ظهرًا يمكنك طلبه بعد منتصف الليل.",
    directionsTitle: "الوصول إلينا في آخر الليل",
    directionsIntro: "يقع كارديشلر في شارع فيروز آغا جامي بجيهانكير، أول شارع ينحدر من تقسيم نحو البوسفور. وفي آخر الليل يأتي أغلب الضيوف مشيًا.",
    routes: [
      {
        title: "مشيًا من ميدان تقسيم",
        text: "اترك نصب الجمهورية خلفك وانزل شارع سيراسيلفيلر إلى جيهانكير. المطعم في شارع فيروز آغا جامي، على بعد خمس دقائق تقريبًا من الميدان.",
      },
      {
        title: "مترو M2",
        text: "اركب خط M2 وانزل في محطة تقسيم، ثم انزل شارع سيراسيلفيلر مشيًا إلى جيهانكير.",
      },
      {
        title: "قطار F1 الجبلي من كاباتاش",
        text: "من كاباتاش، يصعد بك قطار F1 الجبلي إلى ميدان تقسيم في ثلاث دقائق تقريبًا، ومن الميدان انزل شارع سيراسيلفيلر حتى تصل إلينا.",
      },
    ],
    deliveryTitle: "التوصيل",
    deliveryText: "تأكل في البيت؟ كارديشلر يوصّل إلى بيوغلو وشيشلي وبشكتاش والفاتح.",
    hoursLabel: "ساعات العمل",
    hoursText: "كل يوم: 09:00 صباحًا – 02:00 فجرًا",
    addressLabel: "العنوان",
    cuisineLabel: "مطبخنا",
    cuisineText: "تركي: كباب وبيدا ولحم بعجين",
    priceLabel: "الأسعار",
    ratingLabel: "تقييم جوجل",
    ratingText: "4.6/5 (1,747 تقييم)",
    faqTitle: "الأسئلة الشائعة",
    breakfastLinkText: "اكتشف الفطور التركي",
    faq: [
      {
        q: "حتى متى يظل كارديشلر كباب مفتوحًا؟",
        a: "كل يوم حتى 02:00 فجرًا. نفتح 09:00 صباحًا، والمنيو كامل يُقدَّم من 09:00 حتى 02:00.",
      },
      {
        q: "أين آكل الكباب بعد منتصف الليل قرب تقسيم؟",
        a: "في كارديشلر كباب بجيهانكير، على بعد خمس دقائق من ميدان تقسيم. الكباب والبيدا واللحم بعجين ضمن المنيو الكامل الذي يُقدَّم كل يوم حتى 02:00.",
      },
      {
        q: "هل يقلّ المنيو في آخر الليل؟",
        a: "لا. المنيو كامل متاح من 09:00 حتى 02:00؛ منيو الواحدة فجرًا هو منيو الغداء نفسه.",
      },
      {
        q: "هل أحتاج حجزًا إذا جئت في آخر الليل؟",
        a: "لا حاجة للحجز؛ تفضّل في أي وقت.",
      },
      {
        q: "إلى أين توصّلون؟",
        a: "بيوغلو وشيشلي وبشكتاش والفاتح.",
      },
      {
        q: "ماذا يمكنني أن آكل بعد منتصف الليل؟",
        a: "كل ما في المنيو. طلبات آخر الليل تبدأ غالبًا بشوربة إيزوغلين أو شوربة الدجاج، ثم أضنة شيش أو هونكار بيندي من الشواية، وبيدا أو لحم بعجين من الفرن الحجري، وتُختم بالكنافة. والأسعار أسعار النهار.",
      },
      {
        q: "هل توجد شوربة في آخر الليل؟",
        a: "نعم. شوربة إيزوغلين بالعدس وشوربة الدجاج بالشعيرية موجودتان في المنيو الكامل حتى 02:00، مثل بقية الأطباق.",
      },
      {
        q: "كيف أصل إلى كارديشلر في آخر الليل؟",
        a: "مشيًا خمس دقائق في شارع سيراسيلفيلر من ميدان تقسيم، أو بمترو M2 إلى تقسيم، أو بقطار F1 الجبلي من كاباتاش إلى تقسيم ثم النزول مشيًا من الميدان.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // RUSSIAN
  // ═══════════════════════════════════════════════════════════════
  ru: {
    metaTitle: "Где поесть ночью рядом с Таксимом: кебаб в Джихангире до двух ночи | Kardeşler Kebap",
    metaDescription: "Проголодались ночью рядом с Таксимом? Kardeşler Kebap в Джихангире работает каждый день с 09:00 до 02:00, и кухня готовит всё меню до самого закрытия. Кебаб, пиде и лахмаджун после полуночи, в пяти минутах ходьбы от площади Таксим.",
    badge: "ОТКРЫТЫ КАЖДЫЙ ДЕНЬ ДО ДВУХ НОЧИ",
    h1: "Кебаб ночью в Джихангире: открыты до двух ночи",
    lead: "Kardeşler Kebap в Джихангире работает каждый день с 09:00 до 02:00, и всё это время можно заказать любое блюдо из меню. После полуночи кебаб, пиде и лахмаджун подают точно так же, как в обед.",
    second: "Если ищете, где поесть после полуночи рядом с Таксимом, от площади до нас пять минут пешком: вниз по Сырасельвилер в сторону Джихангира.",
    btnMenu: "Меню",
    btnDirections: "Как добраться",
    factsTitle: "Вкратце",
    facts: [
      { label: "Часы работы", value: "Каждый день с 09:00 до 02:00" },
      { label: "Кухня", value: "Всё меню до 02:00" },
      { label: "От площади Таксим", value: "5 минут пешком" },
      { label: "Бронь", value: "Не нужна, заходите так" },
      { label: "Доставка", value: "Бейоглу, Шишли, Бешикташ, Фатих" },
    ],
    dishesTitle: "Что поесть ночью",
    dishesIntro: "Мангал, каменная печь и супы: всё работает до закрытия. Вот что чаще заказывают ночью, по тем же ценам, что и днём.",
    dishGroups: [
      {
        title: "Кебабы с мангала",
        intro: "Фарш рубят вручную и жарят на углях под заказ. В час ночи так же, как в час дня.",
      },
      {
        title: "Пиде и лахмаджун из каменной печи",
        intro: "Дровяная каменная печь не гаснет до закрытия, поэтому пиде и лахмаджун и ночью выходят свежими.",
      },
      {
        title: "Супы и закуски",
        intro: "В Стамбуле ночь с супа начинается и супом заканчивается. Оба наших супа есть в меню до 02:00.",
      },
      {
        title: "На сладкое",
        intro: "Кюнефе готовят под заказ, так что закажите его чуть заранее.",
        drinkNote: "Айран {ayranPrice}, свежевыжатый апельсиновый сок {juicePrice}.",
      },
    ],
    fullMenuTitle: "Всё меню, всю ночь",
    fullMenuP1: "Во многих кухнях после определённого часа меню потихоньку сжимается: мангал тушат, печь выключают, и ночному гостю достаётся то, что осталось. Именно из-за этого каждое ночное заведение города спрашивают одно и то же. У нас так не делают.",
    fullMenuP2: "Меню в час ночи у нас то же, что в обед. С 09:00 до 02:00 доступно всё: кебабы, пиде, лахмаджун, супы, мезе и десерты. Что есть в меню в полдень, то можно заказать и после полуночи.",
    directionsTitle: "Как добраться ночью",
    directionsIntro: "Мы находимся на Дефтердар Йокушу в Джихангире, это первая улица вниз от Таксима к Босфору. Ночью большинство гостей приходят пешком.",
    routes: [
      {
        title: "Пешком от площади Таксим",
        text: "От монумента Республики спускайтесь по улице Сырасельвилер в Джихангир. Мы на Дефтердар Йокушу, примерно в пяти минутах от площади.",
      },
      {
        title: "Метро M2",
        text: "По линии M2 до станции Таксим, дальше вниз по Сырасельвилер в Джихангир.",
      },
      {
        title: "Фуникулёр F1 из Кабаташа",
        text: "Из Кабаташа фуникулёр F1 за три минуты поднимет вас на площадь Таксим. От площади спускайтесь по Сырасельвилер к нам.",
      },
    ],
    deliveryTitle: "Доставка",
    deliveryText: "Едите дома? Доставляем в Бейоглу, Шишли, Бешикташ и Фатих.",
    hoursLabel: "Часы работы",
    hoursText: "Ежедневно: 09:00 – 02:00",
    addressLabel: "Адрес",
    cuisineLabel: "Кухня",
    cuisineText: "Турецкая: кебаб, пиде, лахмаджун",
    priceLabel: "Цены",
    ratingLabel: "Оценка Google",
    ratingText: "4,6/5 (1 747 отзывов)",
    faqTitle: "Частые вопросы",
    breakfastLinkText: "Турецкий завтрак",
    faq: [
      {
        q: "До скольки вы открыты?",
        a: "Каждый день до двух ночи. Открываемся в 09:00, кухня готовит всё меню с 09:00 до 02:00.",
      },
      {
        q: "Где поесть кебаб после полуночи рядом с Таксимом?",
        a: "У нас, в Kardeşler Kebap в Джихангире, в пяти минутах от площади Таксим. Кебаб, пиде и лахмаджун есть в полном меню, которое действует каждый день до 02:00.",
      },
      {
        q: "Ночью меню становится меньше?",
        a: "Нет. Всё меню доступно с 09:00 до 02:00, меню в час ночи то же, что в обед.",
      },
      {
        q: "Если прийти поздно, нужна бронь?",
        a: "Не нужна. Просто заходите.",
      },
      {
        q: "Куда вы доставляете?",
        a: "В Бейоглу, Шишли, Бешикташ и Фатих.",
      },
      {
        q: "Что можно поесть после полуночи?",
        a: "Всё из меню. Ночью обычно начинают с эзогелина или куриного супа, берут адана-шиш или хюнкяр беенди с мангала, пиде или лахмаджун из каменной печи и заканчивают кюнефе. Цены дневные.",
      },
      {
        q: "А суп ночью есть?",
        a: "Есть. Эзогелин из чечевицы и куриный суп с вермишелью стоят в полном меню до 02:00, как и всё остальное.",
      },
      {
        q: "Как до вас добраться ночью?",
        a: "Пешком пять минут по Сырасельвилер от площади Таксим, на метро M2 до Таксима или на фуникулёре F1 из Кабаташа до Таксима и дальше пешком от площади.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // PERSIAN
  // ═══════════════════════════════════════════════════════════════
  fa: {
    metaTitle: "کباب آخر شب در جهانگیر، تا ۲ بامداد باز | کارداشلر کباب",
    metaDescription: "نیمه‌شب گذشته و نزدیک تقسیم گرسنه‌اید؟ کارداشلر کباب در جهانگیر هر روز از ۰۹:۰۰ تا ۰۲:۰۰ بامداد باز است و منوی کامل تا لحظه تعطیلی سرو می‌شود. کباب، پیده و لاهماجون بعد از نیمه‌شب، پنج دقیقه پیاده از میدان تقسیم.",
    badge: "هر روز تا ۲ بامداد بازیم",
    h1: "کباب آخر شب در جهانگیر، تا ۲ بامداد",
    lead: "کارداشلر کباب در جهانگیر هر روز از ساعت ۰۹:۰۰ تا ۰۲:۰۰ بامداد باز است و منوی کامل در تمام این ساعت‌ها سرو می‌شود. کباب، پیده و لاهماجونی که بعد از نیمه‌شب می‌خورید، همان است که ظهر می‌خورید؛ چیزی از منو کم نمی‌شود.",
    second: "اگر نیمه‌شب گذشته نزدیک تقسیم دنبال جایی برای غذا می‌گردید، ما پنج دقیقه پیاده با میدان تقسیم فاصله داریم؛ از خیابان سیراسلویلر سرازیر شوید به سمت جهانگیر.",
    btnMenu: "دیدن منو",
    btnDirections: "مسیریابی",
    factsTitle: "در یک نگاه",
    facts: [
      { label: "ساعات کاری", value: "هر روز ۰۹:۰۰ تا ۰۲:۰۰" },
      { label: "آشپزخانه", value: "منوی کامل تا ۰۲:۰۰" },
      { label: "از میدان تقسیم", value: "۵ دقیقه پیاده" },
      { label: "رزرو", value: "لازم نیست، سرزده بیایید" },
      { label: "ارسال", value: "بی‌اوغلو، شیشلی، بشیکتاش، فاتح" },
    ],
    dishesTitle: "نیمه‌شب گذشته چه بخوریم؟",
    dishesIntro: "منقل روشن است، تنور سنگی روشن است و سوپ هم تا آخر شب هست. این‌ها غذاهایی‌اند که شب‌ها بیشتر سفارش داده می‌شوند، با همان قیمت‌های روز.",
    dishGroups: [
      {
        title: "کباب‌های منقل",
        intro: "گوشت دست‌ساز روی زغال، به سفارش کباب می‌شود؛ ساعت یک بامداد مثل ساعت یک ظهر.",
      },
      {
        title: "پیده و لاهماجون تنور سنگی",
        intro: "تنور سنگی هیزمی تا تعطیلی روشن می‌ماند، برای همین پیده و لاهماجون آخر شب هم تازه از تنور درمی‌آیند.",
      },
      {
        title: "سوپ و پیش‌غذا",
        intro: "در استانبول شب یا با سوپ شروع می‌شود یا با سوپ تمام. هر دو سوپ ما تا ۰۲:۰۰ در منو هست.",
      },
      {
        title: "آخرش یک چیز شیرین",
        intro: "کنافه به سفارش درست می‌شود، پس کمی زودتر بگویید.",
        drinkNote: "دوغ {ayranPrice} است و آب پرتقال تازه {juicePrice}.",
      },
    ],
    fullMenuTitle: "منوی کامل، تا آخر شب",
    fullMenuP1: "خیلی آشپزخانه‌ها از ساعتی به بعد، ساکت و بی‌صدا منو را کوچک می‌کنند: منقل خاموش، تنور بسته، و برای مهمان شب فقط همان می‌ماند که مانده. نگرانی پشت سؤالی که از همه مکان‌های شبانه این شهر می‌پرسند همین است. ما این کار را نمی‌کنیم.",
    fullMenuP2: "اینجا منوی ساعت یک بامداد همان منوی ظهر است. از ۰۹:۰۰ تا ۰۲:۰۰ همه‌چیز سرو می‌شود: کباب، پیده، لاهماجون، سوپ، مزه و دسر. هرچه ظهر در منوست، نیمه‌شب گذشته هم می‌توانید سفارش بدهید.",
    directionsTitle: "آخر شب چطور برسیم؟",
    directionsIntro: "کارداشلر در خیابان فیروزآقا جامی در جهانگیر است، اولین خیابانی که از تقسیم به سمت بسفر پایین می‌رود. آخر شب بیشتر مهمان‌ها پیاده می‌آیند.",
    routes: [
      {
        title: "پیاده از میدان تقسیم",
        text: "بنای جمهوری را پشت سر بگذارید و از خیابان سیراسلویلر به طرف جهانگیر پایین بیایید. رستوران در خیابان فیروزآقا جامی است، حدود پنج دقیقه از میدان.",
      },
      {
        title: "مترو M2",
        text: "با خط M2 تا ایستگاه تقسیم بیایید و بعد از سیراسلویلر به سمت جهانگیر پایین بروید.",
      },
      {
        title: "فونیکولار F1 از کاباتاش",
        text: "از کاباتاش، فونیکولار F1 در حدود سه دقیقه شما را به میدان تقسیم می‌رساند. از میدان از سیراسلویلر پایین بیایید تا به ما برسید.",
      },
    ],
    deliveryTitle: "ارسال",
    deliveryText: "در خانه می‌خورید؟ به بی‌اوغلو، شیشلی، بشیکتاش و فاتح ارسال داریم.",
    hoursLabel: "ساعات کاری",
    hoursText: "هر روز: ۰۹:۰۰ تا ۰۲:۰۰ بامداد",
    addressLabel: "نشانی",
    cuisineLabel: "غذا",
    cuisineText: "ترکی: کباب، پیده، لاهماجون",
    priceLabel: "بازه قیمت",
    ratingLabel: "امتیاز گوگل",
    ratingText: "۴.۶ از ۵ (۱٬۷۴۷ دیدگاه)",
    faqTitle: "سؤال‌های همیشگی",
    breakfastLinkText: "صبحانه ترکی را ببینید",
    faq: [
      {
        q: "کارداشلر تا چه ساعتی باز است؟",
        a: "هر روز تا ۲ بامداد. ساعت ۰۹:۰۰ باز می‌کنیم و آشپزخانه منوی کامل را از ۰۹:۰۰ تا ۰۲:۰۰ سرو می‌کند.",
      },
      {
        q: "نیمه‌شب گذشته نزدیک تقسیم کجا کباب بخوریم؟",
        a: "در کارداشلر کباب در جهانگیر، پنج دقیقه پیاده از میدان تقسیم. کباب، پیده و لاهماجون در منوی کاملی هستند که هر روز تا ۰۲:۰۰ سرو می‌شود.",
      },
      {
        q: "آخر شب منو کوچک‌تر می‌شود؟",
        a: "نه. منوی کامل از ۰۹:۰۰ تا ۰۲:۰۰ هست؛ منوی ساعت یک بامداد همان منوی ظهر است.",
      },
      {
        q: "برای آخر شب رزرو لازم است؟",
        a: "نه، سرزده بیایید.",
      },
      {
        q: "به کجاها ارسال دارید؟",
        a: "بی‌اوغلو، شیشلی، بشیکتاش و فاتح.",
      },
      {
        q: "نیمه‌شب گذشته چه می‌شود خورد؟",
        a: "هرچه در منوست. سفارش‌های شب معمولاً با سوپ ازوگلین یا سوپ مرغ شروع می‌شود، با آدانا شیش یا هونکار بیندی روی منقل ادامه پیدا می‌کند، پیده یا لاهماجون از تنور سنگی همراهش می‌شود و با کنافه تمام می‌شود. قیمت‌ها قیمت روز است.",
      },
      {
        q: "آخر شب سوپ هم دارید؟",
        a: "بله. سوپ عدس ازوگلین و سوپ مرغ با رشته، مثل بقیه غذاها تا ۰۲:۰۰ در منوی کامل هستند.",
      },
      {
        q: "آخر شب چطور به کارداشلر برسم؟",
        a: "از میدان تقسیم پنج دقیقه در خیابان سیراسلویلر پیاده بیایید، یا با متروی M2 تا تقسیم بیایید، یا از کاباتاش با فونیکولار F1 به تقسیم بروید و از میدان پایین بیایید.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // FRENCH
  // ═══════════════════════════════════════════════════════════════
  fr: {
    metaTitle: "Manger tard près de Taksim : kebab à Cihangir, ouvert jusqu’à 2 h du matin | Kardeşler Kebap",
    metaDescription: "Une petite faim après minuit, du côté de Taksim ? Kardeşler Kebap, à Cihangir, sert toute sa carte tous les jours de 09h00 à 02h00. Kebab, pide et lahmacun à cinq minutes à pied de la place Taksim.",
    badge: "OUVERT TOUS LES JOURS JUSQU’À 2 H DU MATIN",
    h1: "Le kebab de nuit à Cihangir, jusqu’à 2 h du matin",
    lead: "À Cihangir, Kardeşler Kebap ouvre tous les jours de 09h00 à 02h00, et la cuisine sert toute la carte jusqu’au bout. Après minuit, le kebab, le pide et le lahmacun arrivent exactement comme à midi.",
    second: "Si vous cherchez où manger un morceau après minuit près de Taksim, c’est à cinq minutes à pied de la place : on descend l’avenue Sıraselviler vers Cihangir.",
    btnMenu: "La carte",
    btnDirections: "Itinéraire",
    factsTitle: "En bref",
    facts: [
      { label: "Horaires", value: "Tous les jours, 09h00 – 02h00" },
      { label: "Cuisine", value: "Toute la carte jusqu’à 02h00" },
      { label: "Depuis la place Taksim", value: "5 minutes à pied" },
      { label: "Réservation", value: "Sans réservation" },
      { label: "Livraison", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "Qu’est-ce qu’on mange après minuit ?",
    dishesIntro: "Le grill reste allumé, le four en pierre aussi, et les soupes sont servies jusqu’à la fermeture. Voici ce que les gens commandent la nuit, aux prix de la journée.",
    dishGroups: [
      {
        title: "Kebabs au grill",
        intro: "Viande hachée au couteau, grillée au charbon de bois à la commande. À 1 h du matin comme à 13 h.",
      },
      {
        title: "Pide et lahmacun du four en pierre",
        intro: "Le four en pierre au feu de bois reste allumé jusqu’à la fermeture : pide et lahmacun sortent du four même au milieu de la nuit.",
      },
      {
        title: "Soupes et entrées",
        intro: "À Istanbul, une nuit commence ou se termine par une soupe. Les nôtres sont servies jusqu’à 02h00.",
      },
      {
        title: "Pour finir en douceur",
        intro: "Le künefe se fait à la commande, pensez à le demander un peu à l’avance.",
        drinkNote: "Ayran {ayranPrice}, jus d’orange pressé {juicePrice}.",
      },
    ],
    fullMenuTitle: "Toute la carte, toute la nuit",
    fullMenuP1: "Beaucoup de cuisines réduisent leur carte en douce après une certaine heure : on éteint le grill, on ferme le four, et le client de nuit se contente de ce qui reste. C’est la crainte derrière la question posée à toutes les adresses nocturnes de la ville. Ici, on ne fait pas comme ça.",
    fullMenuP2: "À 1 h du matin, on vous sert la même carte qu’à midi. De 09h00 à 02h00, tout est là : kebabs, pides, lahmacun, soupes, mezzés et desserts. Un plat à la carte à midi se commande aussi après minuit.",
    directionsTitle: "Nous rejoindre tard le soir",
    directionsIntro: "Kardeşler est dans Firuzağa Camii Sok., à Cihangir, à quelques minutes de Taksim en descendant vers le Bosphore. Le soir tard, on vient surtout à pied.",
    routes: [
      {
        title: "À pied depuis la place Taksim",
        text: "Dos au monument de la République, descendez l’avenue Sıraselviler vers Cihangir. Le restaurant est dans Firuzağa Camii Sok., à cinq minutes environ de la place.",
      },
      {
        title: "Métro M2",
        text: "Ligne M2 jusqu’à Taksim, puis descendez Sıraselviler vers Cihangir.",
      },
      {
        title: "Funiculaire F1 depuis Kabataş",
        text: "Depuis Kabataş, le funiculaire F1 vous monte à la place Taksim en trois minutes environ. De la place, descendez Sıraselviler jusqu’à chez nous.",
      },
    ],
    deliveryTitle: "Livraison",
    deliveryText: "Vous mangez à la maison ? Nous livrons Beyoğlu, Şişli, Beşiktaş et Fatih.",
    hoursLabel: "Horaires",
    hoursText: "Tous les jours : 09h00 – 02h00",
    addressLabel: "Adresse",
    cuisineLabel: "Cuisine",
    cuisineText: "Turque : kebab, pide, lahmacun",
    priceLabel: "Prix",
    ratingLabel: "Note Google",
    ratingText: "4,6/5 (1 747 avis)",
    faqTitle: "Questions fréquentes",
    breakfastLinkText: "Le petit-déjeuner turc",
    faq: [
      {
        q: "Jusqu’à quelle heure êtes-vous ouverts ?",
        a: "Tous les jours jusqu’à 02h00. Ouverture à 09h00, et la cuisine sert toute la carte de 09h00 à 02h00.",
      },
      {
        q: "Où manger un kebab après minuit près de Taksim ?",
        a: "Chez Kardeşler Kebap, à Cihangir, à cinq minutes de la place Taksim. Kebab, pide et lahmacun sont à la carte complète, servie tous les jours jusqu’à 02h00.",
      },
      {
        q: "La carte est-elle réduite le soir tard ?",
        a: "Non. Toute la carte est servie de 09h00 à 02h00 : à 1 h du matin, c’est la même qu’à midi.",
      },
      {
        q: "Faut-il réserver pour venir tard ?",
        a: "Non, entrez sans réserver.",
      },
      {
        q: "Vous livrez où ?",
        a: "Beyoğlu, Şişli, Beşiktaş et Fatih.",
      },
      {
        q: "Qu’est-ce qu’on peut manger après minuit ?",
        a: "Tout ce qui est à la carte. La nuit, on commence souvent par une soupe ezogelin ou une soupe au poulet, on enchaîne avec un adana şiş ou un Hünkar Beğendi au grill, un pide ou un lahmacun du four en pierre, et on termine par un künefe. Les prix sont ceux de la journée.",
      },
      {
        q: "Vous servez des soupes tard le soir ?",
        a: "Oui. La soupe de lentilles ezogelin et la soupe au poulet aux vermicelles sont servies jusqu’à 02h00, comme le reste de la carte.",
      },
      {
        q: "Comment venir chez vous tard le soir ?",
        a: "À pied, cinq minutes par l’avenue Sıraselviler depuis la place Taksim ; en métro M2 jusqu’à Taksim ; ou en funiculaire F1 de Kabataş à Taksim, puis à pied depuis la place.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // GERMAN
  // ═══════════════════════════════════════════════════════════════
  de: {
    metaTitle: "Nachts noch Hunger? Kebap in Cihangir, warme Küche bis 2 Uhr | Kardeşler Kebap",
    metaDescription: "Nach Mitternacht noch Hunger und in der Nähe vom Taksim? Kardeşler Kebap in Cihangir hat täglich von 09:00 bis 02:00 Uhr geöffnet, warme Küche bis zum Schluss. Kebap, Pide und Lahmacun, fünf Gehminuten vom Taksim-Platz.",
    badge: "TÄGLICH BIS 2 UHR NACHTS GEÖFFNET",
    h1: "Kebap in Cihangir, bis 2 Uhr nachts",
    lead: "Kardeşler Kebap in Cihangir ist jeden Tag von 09:00 bis 02:00 Uhr geöffnet, und die warme Küche läuft bis zum Schluss. Was nach Mitternacht auf den Tisch kommt, ist dasselbe wie mittags: Kebap, Pide und Lahmacun, ohne gekürzte Nachtkarte.",
    second: "Wer nach Mitternacht nahe dem Taksim noch etwas essen will: Von uns trennen Sie nur fünf Gehminuten vom Taksim-Platz, die Sıraselviler-Allee hinunter Richtung Cihangir.",
    btnMenu: "Speisekarte",
    btnDirections: "Anfahrt",
    factsTitle: "Auf einen Blick",
    facts: [
      { label: "Öffnungszeiten", value: "Täglich 09:00 – 02:00 Uhr" },
      { label: "Küche", value: "Warme Küche bis 02:00 Uhr" },
      { label: "Vom Taksim-Platz", value: "5 Gehminuten" },
      { label: "Reservierung", value: "Nicht nötig, einfach reinkommen" },
      { label: "Lieferservice", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "Was isst man nach Mitternacht?",
    dishesIntro: "Grill, Steinofen und Suppen gibt es bis Ladenschluss. Das wird nachts bestellt, zu denselben Preisen wie tagsüber.",
    dishGroups: [
      {
        title: "Kebaps vom Grill",
        intro: "Von Hand gehacktes Fleisch, auf Holzkohle frisch gegrillt. Um 1 Uhr nachts genauso wie um 13 Uhr.",
      },
      {
        title: "Pide und Lahmacun aus dem Steinofen",
        intro: "Der Steinofen brennt mit Holzfeuer bis zum Schluss, Pide und Lahmacun kommen also auch nachts frisch aus dem Ofen.",
      },
      {
        title: "Suppen und Vorspeisen",
        intro: "In Istanbul fängt die Nacht mit einer Suppe an oder hört mit einer auf. Unsere beiden Suppen gibt es bis 02:00 Uhr.",
      },
      {
        title: "Zum Schluss etwas Süßes",
        intro: "Künefe wird frisch auf Bestellung gemacht, also am besten etwas früher Bescheid sagen.",
        drinkNote: "Ayran {ayranPrice}, frisch gepresster Orangensaft {juicePrice}.",
      },
    ],
    fullMenuTitle: "Die ganze Karte, die ganze Nacht",
    fullMenuP1: "Viele Küchen fahren die Karte ab einer gewissen Uhrzeit still herunter: Grill aus, Ofen zu, und für den späten Gast bleibt, was übrig ist. Genau diese Sorge steckt hinter der Frage, die jede Nachtadresse dieser Stadt zu hören bekommt. Bei uns läuft das anders.",
    fullMenuP2: "Um 1 Uhr nachts gibt es bei uns dieselbe Karte wie mittags. Von 09:00 bis 02:00 Uhr wird alles serviert: Kebaps, Pide, Lahmacun, Suppen, Meze und Desserts. Was mittags auf der Karte steht, bestellen Sie auch nach Mitternacht.",
    directionsTitle: "So kommen Sie nachts zu uns",
    directionsIntro: "Kardeşler liegt in der Firuzağa Camii Sok. in Cihangir, wenige Minuten vom Taksim hinunter zum Bosporus. Nachts kommen die meisten Gäste zu Fuß.",
    routes: [
      {
        title: "Zu Fuß vom Taksim-Platz",
        text: "Vom Republikdenkmal die Sıraselviler-Allee hinunter Richtung Cihangir. Das Restaurant liegt in der Firuzağa Camii Sok., rund fünf Minuten vom Platz.",
      },
      {
        title: "Metro M2",
        text: "Mit der M2 bis Taksim, dann die Sıraselviler-Allee hinunter nach Cihangir.",
      },
      {
        title: "Standseilbahn F1 ab Kabataş",
        text: "Von Kabataş bringt die F1 Sie in etwa drei Minuten zum Taksim-Platz. Von dort die Sıraselviler-Allee zu uns hinunter.",
      },
    ],
    deliveryTitle: "Lieferservice",
    deliveryText: "Lieber zu Hause essen? Wir liefern nach Beyoğlu, Şişli, Beşiktaş und Fatih.",
    hoursLabel: "Öffnungszeiten",
    hoursText: "Täglich: 09:00 – 02:00 Uhr",
    addressLabel: "Adresse",
    cuisineLabel: "Küche",
    cuisineText: "Türkisch: Kebap, Pide, Lahmacun",
    priceLabel: "Preise",
    ratingLabel: "Google-Bewertung",
    ratingText: "4,6/5 (1.747 Bewertungen)",
    faqTitle: "Häufige Fragen",
    breakfastLinkText: "Türkisches Frühstück",
    faq: [
      {
        q: "Wie lange haben Sie geöffnet?",
        a: "Jeden Tag bis 02:00 Uhr. Wir öffnen um 09:00 Uhr, warme Küche gibt es von 09:00 bis 02:00 Uhr.",
      },
      {
        q: "Wo kann man nach Mitternacht nahe dem Taksim Kebap essen?",
        a: "Bei Kardeşler Kebap in Cihangir, fünf Gehminuten vom Taksim-Platz. Kebap, Pide und Lahmacun stehen auf der ganzen Karte, die jeden Tag bis 02:00 Uhr gilt.",
      },
      {
        q: "Wird die Karte nachts kleiner?",
        a: "Nein. Von 09:00 bis 02:00 Uhr gibt es die ganze Karte, um 1 Uhr nachts dieselbe wie mittags.",
      },
      {
        q: "Braucht man spät abends eine Reservierung?",
        a: "Nein. Kommen Sie einfach rein.",
      },
      {
        q: "Wohin liefern Sie?",
        a: "Nach Beyoğlu, Şişli, Beşiktaş und Fatih.",
      },
      {
        q: "Was kann man nach Mitternacht essen?",
        a: "Alles auf der Karte. Nachts fängt man oft mit Ezogelin- oder Hühnersuppe an, nimmt dann Adana Şiş oder Hünkar Beğendi vom Grill, Pide oder Lahmacun aus dem Steinofen und zum Schluss ein Künefe. Zu den Preisen vom Tag.",
      },
      {
        q: "Gibt es spät abends noch Suppe?",
        a: "Ja. Ezogelin-Linsensuppe und Hühnersuppe mit Fadennudeln stehen wie alles andere bis 02:00 Uhr auf der Karte.",
      },
      {
        q: "Wie komme ich spät abends zu Ihnen?",
        a: "Fünf Gehminuten über die Sıraselviler-Allee vom Taksim-Platz, mit der Metro M2 bis Taksim oder mit der Standseilbahn F1 von Kabataş zum Taksim und vom Platz zu Fuß hinunter.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ITALIAN
  // ═══════════════════════════════════════════════════════════════
  it: {
    metaTitle: "Mangiare a tarda notte vicino a Taksim: kebab a Cihangir fino alle 2 di notte | Kardeşler Kebap",
    metaDescription: "Fame dopo mezzanotte, dalle parti di Taksim? Kardeşler Kebap, a Cihangir, è aperto tutti i giorni dalle 09:00 alle 02:00 e serve tutto il menu fino alla chiusura. Kebab, pide e lahmacun a due passi da piazza Taksim.",
    badge: "APERTO TUTTI I GIORNI FINO ALLE 2 DI NOTTE",
    h1: "Kebab a Cihangir, aperto fino alle 2 di notte",
    lead: "Kardeşler Kebap, a Cihangir, è aperto tutti i giorni dalle 09:00 alle 02:00, con la cucina che serve tutto il menu fino alla chiusura. Dopo mezzanotte, kebab, pide e lahmacun arrivano come a pranzo.",
    second: "Se cercate dove mangiare qualcosa dopo mezzanotte vicino a Taksim, da piazza Taksim sono cinque minuti a piedi, due passi: si scende lungo viale Sıraselviler verso Cihangir.",
    btnMenu: "Il menu",
    btnDirections: "Come arrivare",
    factsTitle: "In breve",
    facts: [
      { label: "Orari", value: "Tutti i giorni 09:00 – 02:00" },
      { label: "Cucina", value: "Tutto il menu fino alle 02:00" },
      { label: "Da piazza Taksim", value: "5 minuti a piedi" },
      { label: "Prenotazione", value: "Non serve, entrate pure" },
      { label: "Consegna", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "Cosa si mangia dopo mezzanotte?",
    dishesIntro: "Griglia accesa, forno in pietra acceso e zuppe servite fino alla chiusura. Ecco i piatti che si ordinano di notte, agli stessi prezzi del giorno.",
    dishGroups: [
      {
        title: "Kebab alla griglia",
        intro: "Carne macinata a mano, cotta sulla brace al momento. All’una di notte come all’una di giorno.",
      },
      {
        title: "Pide e lahmacun dal forno in pietra",
        intro: "Il forno in pietra a legna resta acceso fino alla chiusura: pide e lahmacun escono freschi anche a notte fonda.",
      },
      {
        title: "Zuppe e antipasti",
        intro: "A Istanbul la notte inizia o finisce con una zuppa. Le nostre due zuppe sono nel menu fino alle 02:00.",
      },
      {
        title: "Per chiudere in dolcezza",
        intro: "Il künefe si prepara al momento: ordinatelo con un po’ di anticipo.",
        drinkNote: "Ayran a {ayranPrice}, spremuta d’arancia fresca a {juicePrice}.",
      },
    ],
    fullMenuTitle: "Tutto il menu, tutta la notte",
    fullMenuP1: "Tante cucine, passata una certa ora, riducono il menu in silenzio: griglia spenta, forno chiuso, e a chi arriva tardi resta quello che resta. È la preoccupazione dietro la domanda che fanno a tutti i locali notturni di questa città. Da noi non funziona così.",
    fullMenuP2: "Qui il menu dell’una di notte è quello del pranzo. Dalle 09:00 alle 02:00 si serve tutto: kebab, pide, lahmacun, zuppe, meze e dessert. Se un piatto è nel menu a mezzogiorno, lo potete ordinare dopo mezzanotte.",
    directionsTitle: "Come arrivare a tarda sera",
    directionsIntro: "Kardeşler è in Firuzağa Camii Sok., a Cihangir, a pochi minuti da Taksim scendendo verso il Bosforo. A tarda sera quasi tutti arrivano a piedi.",
    routes: [
      {
        title: "A piedi da piazza Taksim",
        text: "Dal Monumento alla Repubblica scendete lungo viale Sıraselviler verso Cihangir. Il ristorante è in Firuzağa Camii Sok., a circa cinque minuti dalla piazza.",
      },
      {
        title: "Metro M2",
        text: "Linea M2 fino a Taksim, poi si scende lungo viale Sıraselviler verso Cihangir.",
      },
      {
        title: "Funicolare F1 da Kabataş",
        text: "Da Kabataş, la funicolare F1 sale a piazza Taksim in circa tre minuti. Dalla piazza scendete lungo Sıraselviler fino a noi.",
      },
    ],
    deliveryTitle: "Consegna a domicilio",
    deliveryText: "Mangiate a casa? Consegniamo a Beyoğlu, Şişli, Beşiktaş e Fatih.",
    hoursLabel: "Orari",
    hoursText: "Tutti i giorni: 09:00 – 02:00",
    addressLabel: "Indirizzo",
    cuisineLabel: "Cucina",
    cuisineText: "Turca: kebab, pide, lahmacun",
    priceLabel: "Prezzi",
    ratingLabel: "Valutazione Google",
    ratingText: "4,6/5 (1.747 recensioni)",
    faqTitle: "Domande frequenti",
    breakfastLinkText: "La colazione turca",
    faq: [
      {
        q: "Fino a che ora siete aperti?",
        a: "Tutti i giorni fino alle 02:00. Apriamo alle 09:00 e la cucina serve tutto il menu dalle 09:00 alle 02:00.",
      },
      {
        q: "Dove si mangia un kebab dopo mezzanotte vicino a Taksim?",
        a: "Da Kardeşler Kebap, a Cihangir, a cinque minuti da piazza Taksim. Kebab, pide e lahmacun sono nel menu completo, servito tutti i giorni fino alle 02:00.",
      },
      {
        q: "Il menu si riduce a tarda notte?",
        a: "No. Tutto il menu è disponibile dalle 09:00 alle 02:00: quello dell’una di notte è lo stesso del pranzo.",
      },
      {
        q: "Per venire tardi bisogna prenotare?",
        a: "No. Entrate pure, senza prenotazione.",
      },
      {
        q: "Dove consegnate?",
        a: "A Beyoğlu, Şişli, Beşiktaş e Fatih.",
      },
      {
        q: "Cosa si può mangiare dopo mezzanotte?",
        a: "Tutto quello che c’è nel menu. Di notte si inizia di solito con una zuppa ezogelin o di pollo, si continua con adana şiş o Hünkar Beğendi alla griglia, pide o lahmacun dal forno in pietra, e si finisce con il künefe. I prezzi sono quelli del giorno.",
      },
      {
        q: "La zuppa c’è anche a tarda notte?",
        a: "Sì. La zuppa di lenticchie ezogelin e la zuppa di pollo con vermicelli sono nel menu completo fino alle 02:00, come tutto il resto.",
      },
      {
        q: "Come arrivo da voi a tarda sera?",
        a: "A piedi, cinque minuti lungo viale Sıraselviler da piazza Taksim; con la metro M2 fino a Taksim; o con la funicolare F1 da Kabataş a Taksim e poi a piedi dalla piazza.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // SPANISH
  // ═══════════════════════════════════════════════════════════════
  es: {
    metaTitle: "Comer de madrugada en Estambul: kebab en Cihangir abierto hasta las 2 | Kardeşler Kebap",
    metaDescription: "¿Hambre de madrugada cerca de Taksim? Kardeşler Kebap, en Cihangir, abre todos los días de 09:00 a 02:00 y sirve la carta entera hasta cerrar. Kebab, pide y lahmacun a cinco minutos a pie de la plaza Taksim.",
    badge: "ABIERTO TODOS LOS DÍAS HASTA LAS 2 DE LA MADRUGADA",
    h1: "Kebab de madrugada en Cihangir, hasta las 2",
    lead: "Kardeşler Kebap, en Cihangir, abre todos los días de 09:00 a 02:00, y la cocina sirve la carta entera hasta cerrar. Pasada la medianoche, el kebab, el pide y el lahmacun salen igual que al mediodía.",
    second: "Si buscas dónde comer algo de madrugada cerca de Taksim, estamos a cinco minutos a pie de la plaza, bajando por la avenida Sıraselviler hacia Cihangir.",
    btnMenu: "La carta",
    btnDirections: "Cómo llegar",
    factsTitle: "De un vistazo",
    facts: [
      { label: "Horario", value: "Todos los días, 09:00 – 02:00" },
      { label: "Cocina", value: "La carta entera hasta las 02:00" },
      { label: "Desde la plaza Taksim", value: "5 minutos a pie" },
      { label: "Reserva", value: "Sin reserva" },
      { label: "Reparto", value: "Beyoğlu, Şişli, Beşiktaş, Fatih" },
    ],
    dishesTitle: "¿Qué se come de madrugada?",
    dishesIntro: "Parrilla encendida, horno de piedra encendido y sopas hasta que cerramos. Esto es lo que se pide de noche, a los precios del día.",
    dishGroups: [
      {
        title: "Kebabs a la parrilla",
        intro: "Carne picada a mano, a la brasa y al momento. A la 1 de la madrugada igual que a las 13:00.",
      },
      {
        title: "Pide y lahmacun del horno de piedra",
        intro: "El horno de piedra a leña sigue encendido hasta cerrar, así que el pide y el lahmacun salen recién hechos también de madrugada.",
      },
      {
        title: "Sopas y entrantes",
        intro: "En Estambul, la noche empieza con una sopa o termina con una sopa. Las nuestras están en la carta hasta las 02:00.",
      },
      {
        title: "Y de postre",
        intro: "El künefe se hace al momento, así que pídelo con un poco de antelación.",
        drinkNote: "Ayran a {ayranPrice} y zumo de naranja recién exprimido a {juicePrice}.",
      },
    ],
    fullMenuTitle: "La carta entera, toda la noche",
    fullMenuP1: "Muchas cocinas, a partir de cierta hora, recortan la carta sin decir nada: parrilla apagada, horno cerrado, y al que llega tarde le toca lo que quede. Esa es la preocupación detrás de la pregunta que le hacen a todos los sitios nocturnos de esta ciudad. Aquí no trabajamos así.",
    fullMenuP2: "La carta de la 1 de la madrugada es la del mediodía. De 09:00 a 02:00 se sirve todo: kebabs, pides, lahmacun, sopas, mezes y postres. Lo que está en la carta a mediodía se puede pedir pasada la medianoche.",
    directionsTitle: "Cómo llegar de noche",
    directionsIntro: "Kardeşler está en Firuzağa Camii Sok., en Cihangir, a pocos minutos de Taksim bajando hacia el Bósforo. De noche, casi todo el mundo viene andando.",
    routes: [
      {
        title: "Andando desde la plaza Taksim",
        text: "Desde el Monumento a la República, bajad por la avenida Sıraselviler hacia Cihangir. El restaurante está en Firuzağa Camii Sok., a unos cinco minutos de la plaza.",
      },
      {
        title: "Metro M2",
        text: "La línea M2 hasta Taksim y luego bajando por Sıraselviler hacia Cihangir.",
      },
      {
        title: "Funicular F1 desde Kabataş",
        text: "Desde Kabataş, el funicular F1 sube a la plaza Taksim en unos tres minutos. Desde la plaza, bajad por Sıraselviler hasta nosotros.",
      },
    ],
    deliveryTitle: "Reparto a domicilio",
    deliveryText: "¿Coméis en casa? Repartimos en Beyoğlu, Şişli, Beşiktaş y Fatih.",
    hoursLabel: "Horario",
    hoursText: "Todos los días: 09:00 – 02:00",
    addressLabel: "Dirección",
    cuisineLabel: "Cocina",
    cuisineText: "Turca: kebab, pide, lahmacun",
    priceLabel: "Precios",
    ratingLabel: "Nota en Google",
    ratingText: "4,6/5 (1.747 reseñas)",
    faqTitle: "Preguntas frecuentes",
    breakfastLinkText: "El desayuno turco",
    faq: [
      {
        q: "¿Hasta qué hora abrís?",
        a: "Todos los días hasta las 02:00. Abrimos a las 09:00 y la cocina sirve la carta entera de 09:00 a 02:00.",
      },
      {
        q: "¿Dónde se puede comer kebab de madrugada cerca de Taksim?",
        a: "En Kardeşler Kebap, en Cihangir, a cinco minutos de la plaza Taksim. El kebab, el pide y el lahmacun están en la carta completa, que se sirve todos los días hasta las 02:00.",
      },
      {
        q: "¿La carta se reduce de madrugada?",
        a: "No. La carta entera está disponible de 09:00 a 02:00: la de la 1 de la madrugada es la misma que la del mediodía.",
      },
      {
        q: "¿Hay que reservar para venir tarde?",
        a: "No. Entrad sin reserva.",
      },
      {
        q: "¿A dónde repartís?",
        a: "A Beyoğlu, Şişli, Beşiktaş y Fatih.",
      },
      {
        q: "¿Qué se puede comer de madrugada?",
        a: "Todo lo de la carta. De noche se suele empezar con una sopa ezogelin o de pollo, seguir con un adana şiş o un Hünkar Beğendi a la parrilla, un pide o un lahmacun del horno de piedra, y terminar con un künefe. Los precios son los del día.",
      },
      {
        q: "¿Hay sopa de madrugada?",
        a: "Sí. La sopa de lentejas ezogelin y la sopa de pollo con fideos están en la carta completa hasta las 02:00, como todo lo demás.",
      },
      {
        q: "¿Cómo llego hasta vosotros de noche?",
        a: "Andando cinco minutos por la avenida Sıraselviler desde la plaza Taksim, en metro M2 hasta Taksim, o en el funicular F1 de Kabataş a Taksim y luego andando desde la plaza.",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // CHINESE
  // ═══════════════════════════════════════════════════════════════
  zh: {
    metaTitle: "塔克西姆附近深夜美食：吉汉吉尔烤肉营业到凌晨2点 | Kardeşler Kebap",
    metaDescription: "半夜在塔克西姆附近饿了？Kardeşler Kebap 位于吉汉吉尔，每天 09:00 到凌晨 02:00 营业，全菜单供应到打烊。过午夜也能吃烤肉、皮塔饼和土耳其薄饼，从塔克西姆广场走路5分钟。",
    badge: "每天营业到凌晨2点",
    h1: "吉汉吉尔的夜宵烤肉，营业到凌晨2点",
    lead: "Kardeşler Kebap 位于吉汉吉尔，每天早上 09:00 营业到凌晨 02:00，整段时间全菜单照常供应。半夜来吃的烤肉、皮塔饼和土耳其薄饼，跟中午吃的一模一样。",
    second: "想在塔克西姆附近找个吃夜宵的地方，从塔克西姆广场沿 Sıraselviler 大道往吉汉吉尔方向走，走路5分钟就到。",
    btnMenu: "看菜单",
    btnDirections: "怎么走",
    factsTitle: "一目了然",
    facts: [
      { label: "营业时间", value: "每天 09:00 – 02:00" },
      { label: "厨房", value: "全菜单供应到 02:00" },
      { label: "离塔克西姆广场", value: "走路5分钟" },
      { label: "订位", value: "不用订位，直接来" },
      { label: "外送", value: "贝伊奥卢、希什利、贝西克塔斯、法蒂赫" },
    ],
    dishesTitle: "半夜吃什么？",
    dishesIntro: "炭火烤炉、石窑和汤都供应到打烊。下面这些是大家晚上常点的，价格和白天一样。",
    dishGroups: [
      {
        title: "炭火烤肉",
        intro: "手工剁的肉馅，炭火现点现烤。凌晨1点和中午1点一个做法。",
      },
      {
        title: "石窑皮塔饼和土耳其薄饼",
        intro: "柴火石窑一直烧到打烊，深夜的皮塔饼和土耳其薄饼也是现烤出炉。",
      },
      {
        title: "汤和前菜",
        intro: "在伊斯坦布尔，夜晚要么从一碗汤开始，要么以一碗汤收尾。我们家的两款汤都供应到 02:00。",
      },
      {
        title: "最后来点甜的",
        intro: "库纳法是现点现做的，想吃的话早点说一声。",
        drinkNote: "咸酸奶 {ayranPrice}，鲜榨橙汁 {juicePrice}。",
      },
    ],
    fullMenuTitle: "全菜单，整晚都有",
    fullMenuP1: "很多厨房一过某个时间，就悄悄把菜单缩水：烤炉关了，石窑熄了，半夜来的客人只能吃剩下的。这座城市每一家深夜餐厅都会被问到这个问题，担心的就是这个。我们家不这样。",
    fullMenuP2: "凌晨1点的菜单，就是中午的菜单。从 09:00 到 02:00，烤肉、皮塔饼、土耳其薄饼、汤、前菜和甜点，全都点得到。中午菜单上有的，过午夜照样能点。",
    directionsTitle: "大半夜怎么过来",
    directionsIntro: "Kardeşler 在吉汉吉尔的 Firuzağa Camii Sok. 街上，从塔克西姆往博斯普鲁斯海峡方向下去几分钟就到。大半夜来的客人，大多是走路过来的。",
    routes: [
      {
        title: "从塔克西姆广场走过来",
        text: "背对共和国纪念碑，沿 Sıraselviler 大道往吉汉吉尔方向走。餐厅在 Firuzağa Camii Sok. 街上，离广场走路大约5分钟。",
      },
      {
        title: "地铁 M2 线",
        text: "坐 M2 线到塔克西姆站，再沿 Sıraselviler 大道往吉汉吉尔方向走。",
      },
      {
        title: "从卡巴塔什坐 F1 缆车",
        text: "从卡巴塔什坐 F1 缆车，大约3分钟就到塔克西姆广场。再从广场沿 Sıraselviler 大道走下来就到我们这儿。",
      },
    ],
    deliveryTitle: "外送",
    deliveryText: "在家吃？我们送贝伊奥卢、希什利、贝西克塔斯和法蒂赫。",
    hoursLabel: "营业时间",
    hoursText: "每天：09:00 – 02:00",
    addressLabel: "地址",
    cuisineLabel: "菜系",
    cuisineText: "土耳其菜：烤肉、皮塔饼、土耳其薄饼",
    priceLabel: "价格",
    ratingLabel: "谷歌评分",
    ratingText: "4.6/5（1,747 条评价）",
    faqTitle: "常见问题",
    breakfastLinkText: "土耳其早餐",
    faq: [
      {
        q: "你们营业到几点？",
        a: "每天到凌晨 02:00。我们早上 09:00 开门，厨房从 09:00 到 02:00 全菜单供应。",
      },
      {
        q: "半夜在塔克西姆附近哪里能吃烤肉？",
        a: "吉汉吉尔的 Kardeşler Kebap，离塔克西姆广场走路5分钟。烤肉、皮塔饼和土耳其薄饼都在全菜单里，每天供应到 02:00。",
      },
      {
        q: "到了晚上菜单会变少吗？",
        a: "不会。09:00 到 02:00 全菜单都有，凌晨1点的菜单和中午的一样。",
      },
      {
        q: "大半夜来要订位吗？",
        a: "不用，直接来就行。",
      },
      {
        q: "外送送到哪些区？",
        a: "贝伊奥卢、希什利、贝西克塔斯和法蒂赫。",
      },
      {
        q: "半夜能吃什么？",
        a: "菜单上的都能吃。晚上的点法一般是先来一碗红扁豆汤或鸡汤，再上炭火烤的阿达纳肉串或苏丹御膳，配石窑现烤的皮塔饼或土耳其薄饼，最后以库纳法收尾。价格和白天一样。",
      },
      {
        q: "大半夜还有汤吗？",
        a: "有。红扁豆汤和细面鸡汤都和菜单上其他菜一样，供应到 02:00。",
      },
      {
        q: "大半夜怎么到你们店？",
        a: "从塔克西姆广场沿 Sıraselviler 大道走路5分钟；坐地铁 M2 线到塔克西姆；或者从卡巴塔什坐 F1 缆车到塔克西姆，再从广场走下来。",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // KOREAN
  // ═══════════════════════════════════════════════════════════════
  ko: {
    metaTitle: "탁심 근처 야식: 지한기르 케밥, 새벽 2시까지 영업 | Kardeşler Kebap",
    metaDescription: "밤늦게 탁심 근처에서 출출하다면? 지한기르 Kardeşler Kebap은 매일 09:00부터 새벽 02:00까지 영업하고, 전체 메뉴를 마감까지 냅니다. 자정이 넘어도 케밥, 피데, 라흐마준을 탁심 광장에서 걸어서 5분 거리에서 드실 수 있어요.",
    badge: "매일 새벽 2시까지 영업",
    h1: "지한기르 야식 케밥, 새벽 2시까지",
    lead: "지한기르 Kardeşler Kebap은 매일 09:00부터 새벽 02:00까지 영업하고, 그 시간 내내 전체 메뉴를 냅니다. 자정이 넘어 드시는 케밥, 피데, 라흐마준이 점심때와 똑같아요.",
    second: "자정이 넘어 탁심 근처에서 야식 먹을 곳을 찾으신다면, 탁심 광장에서 걸어서 5분 거리예요. Sıraselviler 거리를 따라 지한기르 쪽으로 내려오시면 됩니다.",
    btnMenu: "메뉴 보기",
    btnDirections: "길 찾기",
    factsTitle: "한눈에 보기",
    facts: [
      { label: "영업시간", value: "매일 09:00 – 02:00" },
      { label: "주방", value: "전체 메뉴 새벽 02:00까지" },
      { label: "탁심 광장에서", value: "걸어서 5분" },
      { label: "예약", value: "예약 없이 그냥 오세요" },
      { label: "배달", value: "베요을루, 시슐리, 베식타시, 파티흐" },
    ],
    dishesTitle: "자정이 넘으면 뭘 먹을까?",
    dishesIntro: "그릴도, 돌 오븐도, 수프도 마감까지 갑니다. 밤에 많이들 드시는 메뉴들이에요. 가격은 낮과 똑같아요.",
    dishGroups: [
      {
        title: "그릴 케밥",
        intro: "손으로 다진 고기를 숯불에 주문 즉시 굽습니다. 새벽 1시에도 오후 1시와 똑같이요.",
      },
      {
        title: "돌 오븐 피데와 라흐마준",
        intro: "장작 돌 오븐이 마감까지 켜져 있어서, 피데와 라흐마준은 밤늦게도 갓 구워 나옵니다.",
      },
      {
        title: "수프와 전채",
        intro: "이스탄불에서는 밤이 수프로 시작하거나 수프로 끝납니다. 저희 수프 두 가지 모두 새벽 02:00까지 메뉴에 있어요.",
      },
      {
        title: "마무리는 달달하게",
        intro: "퀴네페는 주문하면 그때 만들어요. 드시고 싶으면 조금 일찍 말씀해 주세요.",
        drinkNote: "아이란 {ayranPrice}, 착즙 오렌지 주스 {juicePrice}예요.",
      },
    ],
    fullMenuTitle: "전체 메뉴, 밤새도록",
    fullMenuP1: "어느 주방이든 어느 시간이 지나면 메뉴를 조용히 줄이기 마련입니다. 그릴은 끄고 오븐은 닫고, 밤늦게 온 손님에게는 남은 것만 남는 거죠. 이 도시의 심야 음식점마다 듣는 질문 뒤에는 바로 그 걱정이 있어요. 저희는 그렇게 하지 않습니다.",
    fullMenuP2: "새벽 1시의 메뉴가 점심 메뉴와 똑같아요. 09:00부터 02:00까지 전부 나갑니다. 케밥, 피데, 라흐마준, 수프, 메제, 디저트까지요. 정오에 메뉴에 있으면 자정이 넘어서도 주문하실 수 있어요.",
    directionsTitle: "밤늦게 오시는 길",
    directionsIntro: "Kardeşler는 지한기르 Firuzağa Camii Sok.에 있어요. 탁심에서 보스포루스 쪽으로 내려가 몇 분이면 도착해요. 밤늦게 오시는 분들은 대부분 걸어오세요.",
    routes: [
      {
        title: "탁심 광장에서 걸어오기",
        text: "공화국 기념비를 등지고 Sıraselviler 거리를 따라 지한기르 쪽으로 내려오세요. 식당은 Firuzağa Camii Sok.에 있고, 광장에서 걸어서 5분쯤 걸려요.",
      },
      {
        title: "지하철 M2",
        text: "M2선을 타고 탁심역에서 내려, Sıraselviler 거리를 따라 지한기르 쪽으로 내려오세요.",
      },
      {
        title: "카바타쉬에서 F1 푸니쿨라",
        text: "카바타쉬에서 F1 푸니쿨라를 타면 3분쯤 걸려 탁심 광장에 올라와요. 광장에서 Sıraselviler 거리를 따라 내려오시면 저희 식당이에요.",
      },
    ],
    deliveryTitle: "배달",
    deliveryText: "집에서 드세요? 베요을루, 시슐리, 베식타시, 파티흐로 배달해요.",
    hoursLabel: "영업시간",
    hoursText: "매일: 09:00 – 02:00",
    addressLabel: "주소",
    cuisineLabel: "음식",
    cuisineText: "터키 음식: 케밥, 피데, 라흐마준",
    priceLabel: "가격대",
    ratingLabel: "구글 평점",
    ratingText: "5점 만점에 4.6점 (리뷰 1,747개)",
    faqTitle: "자주 묻는 질문",
    breakfastLinkText: "터키식 아침 식사",
    faq: [
      {
        q: "몇 시까지 영업해요?",
        a: "매일 새벽 02:00까지요. 09:00에 열고, 주방은 09:00부터 02:00까지 전체 메뉴를 냅니다.",
      },
      {
        q: "자정이 넘어 탁심 근처에서 케밥은 어디서 먹어요?",
        a: "탁심 광장에서 걸어서 5분 거리, 지한기르 Kardeşler Kebap에서요. 케밥, 피데, 라흐마준 모두 전체 메뉴에 있고 매일 새벽 02:00까지 냅니다.",
      },
      {
        q: "밤늦으면 메뉴가 줄어드나요?",
        a: "아니요. 09:00부터 02:00까지 전체 메뉴가 다 돼요. 새벽 1시 메뉴가 점심 메뉴와 똑같아요.",
      },
      {
        q: "밤늦게 가려면 예약해야 해요?",
        a: "아니요, 예약 없이 그냥 오세요.",
      },
      {
        q: "배달은 어디까지 돼요?",
        a: "베요을루, 시슐리, 베식타시, 파티흐예요.",
      },
      {
        q: "자정이 넘어 뭘 먹을 수 있어요?",
        a: "메뉴에 있는 건 다 돼요. 밤 주문은 보통 에조겔린 수프나 닭고기 수프로 시작해서, 그릴에서 아다나 시시나 휜캬르 베엔디, 돌 오븐에서 피데나 라흐마준을 거쳐 퀴네페로 마무리해요. 가격은 낮 가격 그대로예요.",
      },
      {
        q: "밤늦게도 수프가 돼요?",
        a: "네. 에조겔린 렌틸 수프와 가는 국수를 넣은 닭고기 수프 모두 다른 메뉴와 똑같이 새벽 02:00까지 전체 메뉴에 있어요.",
      },
      {
        q: "밤늦게 어떻게 가면 돼요?",
        a: "탁심 광장에서 Sıraselviler 거리를 따라 걸어서 5분, 지하철 M2를 타고 탁심까지, 또는 카바타쉬에서 F1 푸니쿨라로 탁심에 올라와 광장에서 걸어 내려오시면 돼요.",
      },
    ],
  },
};

export default lateNightTranslations;
