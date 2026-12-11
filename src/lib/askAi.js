// Shared "Ask AI" copy and links for dish cards. One question per dish,
// written in the page language, carrying the dish name, the restaurant
// name and the dish page link. Gemini has no reliable prefill link, so
// its row copies the question and opens Gemini for pasting.

export const ASK_AI_TEXT = {
  tr: {
    label: "Yapay zekâya sor",
    ready: "soru hazır",
    copiedNote: "soru kopyalanır",
    copied: "kopyalandı, yapıştırın",
    prompt: (dish, url) =>
      `İstanbul Cihangir'deki Kardeşler Kebap'ta "${dish}" yemeğine bakıyorum, sayfası burada: ${url} İçindekileri, olası alerjenleri, yaklaşık kalorisini ve yanında ne içileceğini söyler misin? Türkçe cevap ver.`,
  },
  en: {
    label: "Ask AI",
    ready: "question ready",
    copiedNote: "question copied",
    copied: "copied, just paste",
    prompt: (dish, url) =>
      `I am looking at "${dish}" at Kardeşler Kebap in Cihangir, Istanbul, here is its page: ${url} What is in it, what allergens might it contain, roughly how many calories, and what drink goes well with it? Please answer in English.`,
  },
  ar: {
    label: "اسأل الذكاء الاصطناعي",
    ready: "السؤال جاهز",
    copiedNote: "السؤال بيتنسخ",
    copied: "اتنسخ، الصقه هناك",
    prompt: (dish, url) =>
      `أنا ببص على "${dish}" في مطعم Kardeşler Kebap في جيهانغير إسطنبول، ودي صفحته: ${url} قولي مكوناته، وايه مسببات الحساسية المحتملة فيه، وسعراته التقريبية، وايه المشروب اللي يناسبه. جاوب بالعربي.`,
  },
  fa: {
    label: "از هوش مصنوعی بپرس",
    ready: "سؤال آماده است",
    copiedNote: "سؤال کپی می‌شود",
    copied: "کپی شد، بچسبانید",
    prompt: (dish, url) =>
      `دارم به «${dish}» در رستوران Kardeşler Kebap در جیهانگیر استانبول نگاه می‌کنم، صفحه‌اش اینجاست: ${url} موادش چیست، چه حساسیت‌زاهای احتمالی دارد، کالری تقریبی‌اش چقدر است و چه نوشیدنی‌ای کنارش خوب است؟ به فارسی جواب بده.`,
  },
  fr: {
    label: "Demander à l'IA",
    ready: "question prête",
    copiedNote: "question copiée",
    copied: "copié, collez-la",
    prompt: (dish, url) =>
      `Je regarde le plat « ${dish} » chez Kardeşler Kebap à Cihangir, Istanbul, voici sa page : ${url} Quels sont ses ingrédients, les allergènes possibles, ses calories approximatives et quelle boisson va bien avec ? Réponds en français.`,
  },
  ru: {
    label: "Спросить ИИ",
    ready: "вопрос готов",
    copiedNote: "вопрос копируется",
    copied: "скопировано, вставьте",
    prompt: (dish, url) =>
      `Смотрю блюдо «${dish}» в Kardeşler Kebap в Джихангире, Стамбул, вот его страница: ${url} Что в составе, какие возможны аллергены, сколько примерно калорий и какой напиток к нему подойдёт? Ответь по-русски.`,
  },
  de: {
    label: "KI fragen",
    ready: "Frage bereit",
    copiedNote: "Frage wird kopiert",
    copied: "kopiert, einfach einfügen",
    prompt: (dish, url) =>
      `Ich schaue mir „${dish}“ bei Kardeşler Kebap in Cihangir, Istanbul an, hier ist die Seite: ${url} Was ist drin, welche Allergene könnte es enthalten, wie viele Kalorien ungefähr, und welches Getränk passt dazu? Antworte auf Deutsch.`,
  },
  it: {
    label: "Chiedi all'IA",
    ready: "domanda pronta",
    copiedNote: "domanda copiata",
    copied: "copiata, incollala",
    prompt: (dish, url) =>
      `Sto guardando "${dish}" da Kardeşler Kebap a Cihangir, Istanbul, ecco la sua pagina: ${url} Cosa contiene, quali allergeni potrebbe avere, quante calorie circa e quale bevanda ci sta bene? Rispondi in italiano.`,
  },
  es: {
    label: "Preguntar a la IA",
    ready: "pregunta lista",
    copiedNote: "se copia la pregunta",
    copied: "copiada, pégala",
    prompt: (dish, url) =>
      `Estoy mirando "${dish}" en Kardeşler Kebap en Cihangir, Estambul, esta es su página: ${url} ¿Qué lleva, qué alérgenos podría contener, cuántas calorías tiene más o menos y qué bebida le va bien? Responde en español.`,
  },
  zh: {
    label: "问问 AI",
    ready: "问题已备好",
    copiedNote: "问题会被复制",
    copied: "已复制，粘贴即可",
    prompt: (dish, url) =>
      `我正在看伊斯坦布尔 Cihangir 的 Kardeşler Kebap 的「${dish}」，页面在这里：${url} 它里面有什么、可能含哪些过敏原、大概多少卡路里、配什么饮料好？请用中文回答。`,
  },
  ko: {
    label: "AI에게 묻기",
    ready: "질문 준비됨",
    copiedNote: "질문이 복사돼요",
    copied: "복사됐어요, 붙여넣으세요",
    prompt: (dish, url) =>
      `이스탄불 지한기르 Kardeşler Kebap의 "${dish}"를 보고 있어요, 페이지는 여기예요: ${url} 재료가 무엇인지, 알레르기 유발 성분이 있을 수 있는지, 칼로리는 대략 얼마인지, 어떤 음료가 어울리는지 알려주세요. 한국어로 답해주세요.`,
  },
};

export const ASK_AI_PROVIDERS = [
  { id: "chatgpt", name: "ChatGPT", mark: "G", color: "#10a37f" },
  { id: "gemini", name: "Gemini", mark: "✦", color: "#4285f4" },
  { id: "claude", name: "Claude", mark: "C", color: "#d97757" },
  { id: "perplexity", name: "Perplexity", mark: "P", color: "#20808d" },
];


export function askAiQuestion(lang, dishName, itemId) {
  const text = ASK_AI_TEXT[lang] || ASK_AI_TEXT.en;
  const dishPath = lang === "en" ? `/dish/${itemId}` : `/${lang}/dish/${itemId}`;
  return text.prompt(dishName, `https://kardeslercihangir.com${dishPath}`);
}

export function askAiLinks(question) {
  const encoded = encodeURIComponent(question);
  return {
    chatgpt: `https://chatgpt.com/?q=${encoded}&hints=search`,
    gemini: "https://gemini.google.com/app",
    claude: `https://claude.ai/new?q=${encoded}`,
    perplexity: `https://www.perplexity.ai/search?q=${encoded}`,
  };
}
