"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

const STRINGS = {
  tr: { title: "Sayfa Bulunamadı", desc: "Sayfa taşınmış veya bağlantı güncellenmiş olabilir. Menümüzden tüm lezzetlerimizi hemen keşfedebilirsiniz.", menu: "Menüyü İncele", home: "Ana Sayfaya Dön" },
  en: { title: "Page Not Found", desc: "The page may have been moved or updated. You can explore our full menu right away.", menu: "Explore Full Menu", home: "Return to Home" },
  ar: { title: "الصفحة غير متوفرة", desc: "قد يكون الرابط تم تحديثه أو نقله. يمكنك تصفح قائمة الطعام الشاملة مباشرة.", menu: "قائمة الطعام (المنيو)", home: "الصفحة الرئيسية" },
  ru: { title: "Страница не найдена", desc: "Страница была перемещена или обновлена. Вы можете сразу перейти к нашему меню.", menu: "Открыть Меню", home: "На Главную" },
  fa: { title: "صفحه مورد نظر یافت نشد", desc: "ممکن است پیوند منتقل یا به‌روزرسانی شده باشد. می‌توانید منوی کامل ما را مشاهده کنید.", menu: "مشاهده منوی کامل", home: "بازگشت به صفحه اصلی" },
  fr: { title: "Page Introuvable", desc: "La page a peut-être été déplacée ou mise à jour. Découvrez dès maintenant notre menu.", menu: "Explorer le Menu", home: "Retour à l'Accueil" },
  de: { title: "Seite nicht gefunden", desc: "Die Seite wurde möglicherweise verschoben oder aktualisiert. Entdecken Sie jetzt unsere Speisekarte.", menu: "Speisekarte ansehen", home: "Zur Startseite" },
  it: { title: "Pagina Non Trovata", desc: "La pagina potrebbe essere stata spostata o aggiornata. Scopri subito il nostro menu.", menu: "Esplora il Menu", home: "Torna alla Home" },
  es: { title: "Página No Encontrada", desc: "Es posible que la página se haya movido o actualizado. Descubra de inmediato nuestro menú.", menu: "Explorar el Menú", home: "Volver al Inicio" },
  zh: { title: "页面未找到", desc: "页面可能已被移动或更新。您可以立即浏览我们的菜单。", menu: "浏览完整菜单", home: "返回首页" },
  ko: { title: "페이지를 찾을 수 없습니다", desc: "페이지가 이동되었거나 주소가 바뀌었을 수 있습니다. 메뉴를 바로 확인해 보세요.", menu: "전체 메뉴 보기", home: "홈으로 돌아가기" },
};

export default function GlobalNotFound() {
  const pathname = usePathname() || "";
  const seg = pathname.split("/").filter(Boolean)[0];
  const lang = STRINGS[seg] ? seg : "tr";
  const t = STRINGS[lang];
  const isRTL = lang === "ar" || lang === "fa";

  useEffect(() => {
    document.title = `${t.title} | Kardeşler Kebap Cihangir`;
  }, [t.title]);

  return (
    <html lang={lang} dir={isRTL ? "rtl" : "ltr"}>
      <body style={{ margin: 0, background: "#EDE3CE", color: "#2B2620", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box", textAlign: "center" }}>
          <div style={{ maxWidth: "520px", width: "100%", background: "#F7F2E7", border: "1px solid rgba(156,122,63,0.35)", borderRadius: "12px", padding: "40px 32px" }}>
            <p style={{ color: "#6E4F1A", fontWeight: 700, letterSpacing: "2px", margin: "0 0 12px" }}>404</p>
            <h1 style={{ fontSize: "32px", margin: "0 0 12px" }}>{t.title}</h1>
            <p style={{ color: "#514A3C", lineHeight: 1.6, margin: "0 0 28px" }}>{t.desc}</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={`/${lang}/menu`} style={{ background: "#4E5F4C", color: "#EAF0E6", padding: "12px 22px", borderRadius: "8px", textDecoration: "none", fontWeight: 700 }}>{t.menu}</a>
              <a href={`/${lang}`} style={{ background: "#F7F2E7", color: "#2B2620", border: "1px solid rgba(156,122,63,0.4)", padding: "12px 22px", borderRadius: "8px", textDecoration: "none", fontWeight: 700 }}>{t.home}</a>
            </div>
            <p style={{ color: "#6E4F1A", marginTop: "28px", fontWeight: 700 }}>Kardeşler Kebap Cihangir</p>
          </div>
        </main>
      </body>
    </html>
  );
}
