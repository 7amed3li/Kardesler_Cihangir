// Shared "Ask AI" copy and links for dish cards. Light context only,
// written in the page language, carrying the dish name, the restaurant
// name and the dish page link, ending open so the visitor writes their
// own question. Gemini has no reliable prefill link, so its row copies
// the context and opens Gemini for pasting.

export const ASK_AI_TEXT = {
  tr: {
    label: "Yapay zekâya sor",
    ready: "bağlam hazır",
    copiedNote: "bağlam kopyalanır",
    copied: "kopyalandı, yapıştırın",
    prompt: (dish, url) =>
      `İstanbul Cihangir'deki Kardeşler Kebap'ta "${dish}" yemeğine bakıyorum, sayfası: ${url} Türkçe cevap ver. Sorum: `,
  },
  en: {
    label: "Ask AI",
    ready: "context ready",
    copiedNote: "context copied",
    copied: "copied, just paste",
    prompt: (dish, url) =>
      `I am looking at "${dish}" at Kardeşler Kebap in Cihangir, Istanbul, here is its page: ${url} Please answer in English. My question: `,
  },
  ar: {
    label: "اسأل الذكاء الاصطناعي",
    ready: "السياق جاهز",
    copiedNote: "السياق بيتنسخ",
    copied: "اتنسخ، الصقه هناك",
    prompt: (dish, url) =>
      `أنا ببص على "${dish}" في مطعم Kardeşler Kebap في جيهانغير إسطنبول، ودي صفحته: ${url} جاوب بالعربي. سؤالي: `,
  },
  fa: {
    label: "از هوش مصنوعی بپرس",
    ready: "زمینه آماده است",
    copiedNote: "زمینه کپی می‌شود",
    copied: "کپی شد، بچسبانید",
    prompt: (dish, url) =>
      `دارم به «${dish}» در رستوران Kardeşler Kebap در جیهانگیر استانبول نگاه می‌کنم، صفحه‌اش اینجاست: ${url} به فارسی جواب بده. سؤالم: `,
  },
  fr: {
    label: "Demander à l'IA",
    ready: "contexte prêt",
    copiedNote: "contexte copié",
    copied: "copié, collez-la",
    prompt: (dish, url) =>
      `Je regarde le plat « ${dish} » chez Kardeşler Kebap à Cihangir, Istanbul, voici sa page : ${url} Réponds en français. Ma question : `,
  },
  ru: {
    label: "Спросить ИИ",
    ready: "контекст готов",
    copiedNote: "контекст копируется",
    copied: "скопировано, вставьте",
    prompt: (dish, url) =>
      `Смотрю блюдо «${dish}» в Kardeşler Kebap в Джихангире, Стамбул, вот его страница: ${url} Ответь по-русски. Мой вопрос: `,
  },
  de: {
    label: "KI fragen",
    ready: "Kontext bereit",
    copiedNote: "Kontext wird kopiert",
    copied: "kopiert, einfach einfügen",
    prompt: (dish, url) =>
      `Ich schaue mir „${dish}“ bei Kardeşler Kebap in Cihangir, Istanbul an, hier ist die Seite: ${url} Antworte auf Deutsch. Meine Frage: `,
  },
  it: {
    label: "Chiedi all'IA",
    ready: "contesto pronto",
    copiedNote: "contesto copiato",
    copied: "copiata, incollala",
    prompt: (dish, url) =>
      `Sto guardando "${dish}" da Kardeşler Kebap a Cihangir, Istanbul, ecco la sua pagina: ${url} Rispondi in italiano. La mia domanda: `,
  },
  es: {
    label: "Preguntar a la IA",
    ready: "contexto listo",
    copiedNote: "se copia el contexto",
    copied: "copiada, pégala",
    prompt: (dish, url) =>
      `Estoy mirando "${dish}" en Kardeşler Kebap en Cihangir, Estambul, esta es su página: ${url} Responde en español. Mi pregunta: `,
  },
  zh: {
    label: "问问 AI",
    ready: "背景已备好",
    copiedNote: "背景会被复制",
    copied: "已复制，粘贴即可",
    prompt: (dish, url) =>
      `我正在看伊斯坦布尔 Cihangir 的 Kardeşler Kebap 的「${dish}」，页面在这里：${url} 请用中文回答。我的问题是：`,
  },
  ko: {
    label: "AI에게 묻기",
    ready: "맥락 준비됨",
    copiedNote: "맥락이 복사돼요",
    copied: "복사됐어요, 붙여넣으세요",
    prompt: (dish, url) =>
      `이스탄불 지한기르 Kardeşler Kebap의 "${dish}"를 보고 있어요, 페이지는 여기예요: ${url} 한국어로 답해주세요. 제 질문은: `,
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
