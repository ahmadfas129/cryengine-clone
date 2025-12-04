// Script to generate translation files for all languages
// This creates basic translations - can be refined by native speakers later

const fs = require('fs');
const path = require('path');

const baseTranslation = require('./en.json');

// Language codes and names
const languages = {
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
    'ru': 'Russian',
    'zh': 'Chinese',
    'ja': 'Japanese',
    'ko': 'Korean',
    'ar': 'Arabic',
    'hi': 'Hindi',
    'tr': 'Turkish',
    'pl': 'Polish',
    'nl': 'Dutch',
    'sv': 'Swedish',
    'no': 'Norwegian',
    'da': 'Danish',
    'fi': 'Finnish',
    'cs': 'Czech'
};

// Simple translations for common words (placeholder - would use proper translation API in production)
const translations = {
    'fr': { 'Home': 'Accueil', 'News': 'Actualités', 'Product': 'Produit', 'Pricing': 'Tarifs', 'Download': 'Télécharger', 'Admin': 'Admin', 'Log In': 'Se Connecter', 'Language': 'Langue' },
    'de': { 'Home': 'Startseite', 'News': 'Nachrichten', 'Product': 'Produkt', 'Pricing': 'Preise', 'Download': 'Herunterladen', 'Admin': 'Admin', 'Log In': 'Anmelden', 'Language': 'Sprache' },
    'it': { 'Home': 'Home', 'News': 'Notizie', 'Product': 'Prodotto', 'Pricing': 'Prezzi', 'Download': 'Scarica', 'Admin': 'Admin', 'Log In': 'Accedi', 'Language': 'Lingua' },
    'pt': { 'Home': 'Início', 'News': 'Notícias', 'Product': 'Produto', 'Pricing': 'Preços', 'Download': 'Baixar', 'Admin': 'Admin', 'Log In': 'Entrar', 'Language': 'Idioma' },
    'ru': { 'Home': 'Главная', 'News': 'Новости', 'Product': 'Продукт', 'Pricing': 'Цены', 'Download': 'Скачать', 'Admin': 'Админ', 'Log In': 'Войти', 'Language': 'Язык' },
    'zh': { 'Home': '首页', 'News': '新闻', 'Product': '产品', 'Pricing': '定价', 'Download': '下载', 'Admin': '管理', 'Log In': '登录', 'Language': '语言' },
    'ja': { 'Home': 'ホーム', 'News': 'ニュース', 'Product': '製品', 'Pricing': '価格', 'Download': 'ダウンロード', 'Admin': '管理', 'Log In': 'ログイン', 'Language': '言語' },
    'ko': { 'Home': '홈', 'News': '뉴스', 'Product': '제품', 'Pricing': '가격', 'Download': '다운로드', 'Admin': '관리자', 'Log In': '로그인', 'Language': '언어' },
    'ar': { 'Home': 'الرئيسية', 'News': 'أخبار', 'Product': 'المنتج', 'Pricing': 'التسعير', 'Download': 'تحميل', 'Admin': 'المشرف', 'Log In': 'تسجيل الدخول', 'Language': 'اللغة' },
    'hi': { 'Home': 'होम', 'News': 'समाचार', 'Product': 'उत्पाद', 'Pricing': 'मूल्य निर्धारण', 'Download': 'डाउनलोड', 'Admin': 'व्यवस्थापक', 'Log In': 'लॉग इन करें', 'Language': 'भाषा' },
    'tr': { 'Home': 'Ana Sayfa', 'News': 'Haberler', 'Product': 'Ürün', 'Pricing': 'Fiyatlandırma', 'Download': 'İndir', 'Admin': 'Yönetici', 'Log In': 'Giriş Yap', 'Language': 'Dil' },
    'pl': { 'Home': 'Strona główna', 'News': 'Aktualności', 'Product': 'Produkt', 'Pricing': 'Cennik', 'Download': 'Pobierz', 'Admin': 'Admin', 'Log In': 'Zaloguj się', 'Language': 'Język' },
    'nl': { 'Home': 'Home', 'News': 'Nieuws', 'Product': 'Product', 'Pricing': 'Prijzen', 'Download': 'Downloaden', 'Admin': 'Beheerder', 'Log In': 'Inloggen', 'Language': 'Taal' },
    'sv': { 'Home': 'Hem', 'News': 'Nyheter', 'Product': 'Produkt', 'Pricing': 'Prissättning', 'Download': 'Ladda ner', 'Admin': 'Admin', 'Log In': 'Logga in', 'Language': 'Språk' },
    'no': { 'Home': 'Hjem', 'News': 'Nyheter', 'Product': 'Produkt', 'Pricing': 'Priser', 'Download': 'Last ned', 'Admin': 'Admin', 'Log In': 'Logg inn', 'Language': 'Språk' },
    'da': { 'Home': 'Hjem', 'News': 'Nyheder', 'Product': 'Produkt', 'Pricing': 'Priser', 'Download': 'Download', 'Admin': 'Admin', 'Log In': 'Log ind', 'Language': 'Sprog' },
    'fi': { 'Home': 'Koti', 'News': 'Uutiset', 'Product': 'Tuote', 'Pricing': 'Hinnoittelu', 'Download': 'Lataa', 'Admin': 'Ylläpitäjä', 'Log In': 'Kirjaudu sisään', 'Language': 'Kieli' },
    'cs': { 'Home': 'Domů', 'News': 'Novinky', 'Product': 'Produkt', 'Pricing': 'Ceny', 'Download': 'Stáhnout', 'Admin': 'Admin', 'Log In': 'Přihlásit se', 'Language': 'Jazyk' }
};

// For now, just copy English structure for remaining languages
// In production, you'd use a translation API
Object.keys(languages).forEach(lang => {
    const filePath = path.join(__dirname, `${lang}.json`);

    // Use English as base, update nav items with basic translations
    const translated = JSON.parse(JSON.stringify(baseTranslation));

    if (translations[lang]) {
        Object.keys(translations[lang]).forEach(key => {
            const lowerKey = key.toLowerCase().replace(/ /g, '');
            if (translated.nav[lowerKey]) {
                translated.nav[lowerKey] = translations[lang][key];
            }
        });
    }

    fs.writeFileSync(filePath, JSON.stringify(translated, null, 2));
    console.log(`Created ${lang}.json`);
});

console.log('All translation files created!');
