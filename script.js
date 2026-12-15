"use strict";

// ============================================================
// PORTFÓLIO TIAGO CARDOSO
// SCRIPT PRINCIPAL
// ============================================================

const STORAGE_KEY = "tiago_portfolio_lang";

const VALID_LANGS = ["en", "pt", "es", "fr"];

let currentLang = "en";


// ============================================================
// TRADUÇÕES
// ============================================================

function getTranslations() {

    if (typeof translations !== "undefined") {
        return translations;
    }

    if (window.translations) {
        return window.translations;
    }

    return {};
}


function getTranslatedText(key, lang) {

    const dict = getTranslations();

    const targetLang = VALID_LANGS.includes(lang)
        ? lang
        : currentLang;

    if (
        dict[targetLang] &&
        Object.prototype.hasOwnProperty.call(
            dict[targetLang],
            key
        )
    ) {
        return dict[targetLang][key];
    }

    if (
        dict.en &&
        Object.prototype.hasOwnProperty.call(
            dict.en,
            key
        )
    ) {
        return dict.en[key];
    }

    return "";
}


function plainTextFromKey(key, lang) {

    const translated = getTranslatedText(key, lang);

    const temp = document.createElement("div");

    temp.innerHTML = translated;

    return temp.textContent || "";
}


// ============================================================
// ALTERAR IDIOMA
// ============================================================

function setLanguage(lang, persist = true) {

    currentLang = VALID_LANGS.includes(lang)
        ? lang
        : "en";

    // Guardar preferência

    if (persist) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                currentLang
            );
        } catch (error) {
            console.warn(
                "Não foi possível guardar o idioma.",
                error
            );
        }
    }

    // Idioma do documento

    document.documentElement.lang =
        currentLang === "pt"
            ? "pt-PT"
            : currentLang;

    // Atualizar botões

    document.querySelectorAll(".lang-btn")
        .forEach(function(button) {

            const selected =
                button.dataset.lang === currentLang;

            button.classList.toggle(
                "active",
                selected
            );

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );
        });

    // Aplicar traduções

    document.querySelectorAll("[data-i18n]")
        .forEach(function(element) {

            const key = element.dataset.i18n;

            const translated = getTranslatedText(
                key,
                currentLang
            );

            if (translated !== "") {
                element.innerHTML = translated;
            }

        });

}


// ============================================================
// CARTÕES EXPANSÍVEIS
// ============================================================

function toggleCard(headerElement) {

    if (!headerElement) return;

    const card = headerElement.closest(".card-item");

    if (card) {
        card.classList.toggle("open");
    }
}


function toggleAll(expand) {

    const shouldExpand = Boolean(expand);

    document.querySelectorAll(".card-item")
        .forEach(function(card) {

            card.classList.toggle(
                "open",
                shouldExpand
            );

        });

    document.querySelectorAll("details.cert-box")
        .forEach(function(details) {

            details.open = shouldExpand;

        });
}


// ============================================================
// LIGHTBOX
// ============================================================

function openLightbox(src, caption = "") {

    const lightbox = document.getElementById(
        "lightbox"
    );

    const image = document.getElementById(
        "lightbox-img"
    );

    const captionElement = document.getElementById(
        "lightbox-caption"
    );

    if (!lightbox || !image || !captionElement) {
        return;
    }

    image.src = src;

    captionElement.textContent = caption;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


function openLightboxByKey(src, key) {

    const caption = key
        ? plainTextFromKey(key, currentLang)
        : "";

    openLightbox(src, caption);
}


function openCardLightbox(cardElement, src) {

    const key = cardElement
        ? cardElement.getAttribute("data-caption-key")
        : "";

    const caption = key
        ? plainTextFromKey(key, currentLang)
        : "";

    openLightbox(src, caption);
}


function closeLightbox(event) {

    const lightbox = document.getElementById(
        "lightbox"
    );

    if (!lightbox) return;

    if (
        !event ||
        event.target === lightbox ||
        event.target.closest(".lightbox-close")
    ) {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    }
}


// ============================================================
// EVENTOS
// ============================================================

document.addEventListener("click", function(event) {

    // Idiomas

    const languageButton = event.target.closest(
        ".lang-btn"
    );

    if (languageButton) {

        setLanguage(
            languageButton.dataset.lang,
            true
        );

        return;
    }

    // Expandir tudo

    if (event.target.closest("#btn-expand-all")) {

        toggleAll(true);

        return;
    }

    // Recolher tudo

    if (event.target.closest("#btn-collapse-all")) {

        toggleAll(false);

        return;
    }

    // Cartões profissionais

    const header = event.target.closest(
        ".card-header"
    );

    if (
        header &&
        !header.hasAttribute("onclick")
    ) {
        toggleCard(header);
    }

});


// ============================================================
// TECLADO
// ============================================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// ============================================================
// INICIALIZAÇÃO
// ============================================================

function initializePortfolio() {

    let savedLanguage = "en";

    try {

        savedLanguage =
            localStorage.getItem(STORAGE_KEY) || "en";

    } catch (error) {

        console.warn(
            "Não foi possível recuperar o idioma.",
            error
        );

    }

    setLanguage(savedLanguage, false);

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio
    );

} else {

    initializePortfolio();

}
