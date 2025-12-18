/**
 * Main JavaScript for dev.dias Portfolio
 * Language switching functionality
 */

// Translations
const translations = {
    en: {
        'nav_works': 'Works',
        'nav_contact': 'Contact',
        'about_title': 'About Me',
        'about_greeting': '👋 Hi, I\'m Dias',
        'about_desc1': 'Web Designer & Frontend Developer based in Kazakhstan.',
        'about_desc2': 'I create modern websites and interfaces that help businesses grow.',
        'about_location': '📍 Almaty, Kazakhstan',
        'skills_title': 'Skills',
        'projects_title': 'Projects',
        'contact_title': 'Contact',
        'contact_cta': 'Have a project? Let\'s create something amazing.',
        'footer_copyright': '© 2025 dev.dias. All rights reserved.'
    },
    ru: {
        'nav_works': 'Работы',
        'nav_contact': 'Контакты',
        'about_title': 'Обо мне',
        'about_greeting': '👋 Привет, я Диас',
        'about_desc1': 'Веб-дизайнер и фронтенд-разработчик из Казахстана.',
        'about_desc2': 'Создаю современные сайты и интерфейсы, которые помогают бизнесу расти.',
        'about_location': '📍 Алматы, Казахстан',
        'skills_title': 'Навыки',
        'projects_title': 'Проекты',
        'contact_title': 'Контакты',
        'contact_cta': 'Есть проект? Давайте создадим что-то невероятное.',
        'footer_copyright': '© 2025 dev.dias. Все права защищены.'
    }
};

// Apply translations
function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Get initial language
    const savedLang = localStorage.getItem('lang') || 'en';
    applyTranslations(savedLang);

    // Language switch buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            applyTranslations(btn.dataset.lang);
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
