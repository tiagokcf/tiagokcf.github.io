const STORAGE_KEY = 'tiago_portfolio_lang';
let currentLang = 'en';

function getTranslatedText(key, lang) {
    const targetLang = lang || currentLang || 'en';
    const dict = window.translations || (typeof translations !== 'undefined' ? translations : {});
    if (dict[targetLang] && Object.prototype.hasOwnProperty.call(dict[targetLang], key)) {
        return dict[targetLang][key];
    }
    if (dict.en && Object.prototype.hasOwnProperty.call(dict.en, key)) {
        return dict.en[key];
    }
    return '';
}

function plainTextFromKey(key, lang) {
    const translated = getTranslatedText(key, lang);
    const tmp = document.createElement('div');
    tmp.innerHTML = translated;
    return tmp.textContent || tmp.innerText || '';
}

function setLanguage(lang, persist) {
    const validLangs = ['en', 'pt', 'es', 'fr'];
    currentLang = validLangs.includes(lang) ? lang : 'en';
    if (persist !== false) {
        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (e) {}
    }

    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : currentLang;

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        const translated = getTranslatedText(key, currentLang);
        if (translated) {
            el.innerHTML = translated;
        }
    });
}

function toggleCard(headerEl) {
    if (!headerEl) return;
    const card = headerEl.closest('.card-item');
    if (card) {
        card.classList.toggle('open');
    }
}

function toggleAll(expand) {
    const shouldExpand = Boolean(expand);
    document.querySelectorAll('.card-item').forEach(function (card) {
        if (shouldExpand) {
            card.classList.add('open');
        } else {
            card.classList.remove('open');
        }
    });
    document.querySelectorAll('details.cert-box').forEach(function (det) {
        det.open = shouldExpand;
    });
}

function openLightbox(src, caption) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (lb && img && cap) {
        img.src = src;
        cap.textContent = caption || '';
        lb.classList.add('active');
    }
}

function openLightboxByKey(src, key) {
    openLightbox(src, key ? plainTextFromKey(key, currentLang) : '');
}

function openCardLightbox(cardEl, src) {
    const key = cardEl ? cardEl.getAttribute('data-caption-key') : '';
    openLightbox(src, key ? plainTextFromKey(key, currentLang) : '');
}

function closeLightbox(event) {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    if (!event || event.target.id === 'lightbox' || event.target.classList.contains('lightbox-close')) {
        lb.classList.remove('active');
    }
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

document.addEventListener('click', function (e) {
    const langBtn = e.target.closest('.lang-btn');
    if (langBtn) {
        const lang = langBtn.getAttribute('data-lang');
        if (lang) setLanguage(lang, true);
        return;
    }

    if (e.target.closest('#btn-expand-all')) {
        toggleAll(true);
        return;
    }

    if (e.target.closest('#btn-collapse-all')) {
        toggleAll(false);
        return;
    }

    const header = e.target.closest('.card-header');
    if (header && !header.hasAttribute('onclick')) {
        toggleCard(header);
    }
});

document.addEventListener('DOMContentLoaded', function () {
    let saved = 'en';
    try {
        saved = localStorage.getItem(STORAGE_KEY) || 'en';
    } catch (e) {}
    setLanguage(saved, false);
});
