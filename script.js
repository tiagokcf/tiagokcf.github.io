"use strict";

// ============================================================
// PORTFÓLIO TIAGO CARDOSO
// SISTEMA MULTILINGUE
//
// Idiomas: EN, PT, ES, FR
// Português: Portugal
//
// Inclui:
// - Traduções do portefólio
// - Geospatial Wave
// - Info Building Porto
// - Navegação
// - Expandir e recolher cartões
// - Galerias e lightbox
// ============================================================


// ============================================================
// 1. CONFIGURAÇÃO
// ============================================================

const STORAGE_KEY = "tiago_portfolio_lang";

let currentLang = "en";

const VALID_LANGS = ["en", "pt", "es", "fr"];


// ============================================================
// 2. OBTER TRADUÇÕES
// ============================================================

function getTranslations() {

    if (
        typeof translations !== "undefined" &&
        translations
    ) {
        return translations;
    }

    if (window.translations) {
        return window.translations;
    }

    return {};
}


// ============================================================
// 3. CONSULTAR TEXTO TRADUZIDO
// ============================================================

function getTranslatedText(key, lang) {

    const targetLang = lang || currentLang || "en";

    const dict = getTranslations();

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


// ============================================================
// 4. CONVERTER TRADUÇÃO EM TEXTO SIMPLES
// ============================================================

function plainTextFromKey(key, lang) {

    const translated = getTranslatedText(key, lang);

    const tmp = document.createElement("div");

    tmp.innerHTML = translated;

    return tmp.textContent || tmp.innerText || "";
}


// ============================================================
// 5. ASSOCIAR CHAVES DE TRADUÇÃO
// ============================================================

function associarTraducao(elemento, chave) {

    if (!elemento || !chave) {
        return;
    }

    elemento.setAttribute("data-i18n", chave);
}


// ============================================================
// 6. IDENTIFICAR CARTÃO GEOSPATIAL WAVE
// ============================================================

function configurarGeospatialWave() {

    const link = document.querySelector(
        'a[href*="youtube.com/@GeospatialWave"]' +
        '.link-pill'
    );

    if (!link) {
        console.warn(
            "Geospatial Wave: botão do cartão não encontrado."
        );
        return;
    }

    const card = link.closest(".cert-card");

    if (!card) {
        return;
    }

    // Categoria

    associarTraducao(
        card.querySelector(".cert-period"),
        "wave.period"
    );

    // Título

    associarTraducao(
        card.querySelector("h4"),
        "wave.title"
    );

    // Slogan

    const slogan = card.querySelector(
        ".geospatial-wave-slogan"
    );

    if (slogan) {
        associarTraducao(
            slogan,
            "wave.slogan"
        );
    }

    // Descrições

    const descriptionContainer = card.querySelector(
        ".geospatial-wave-description"
    );

    let descriptions = [];

    if (descriptionContainer) {

        descriptions = Array.from(
            descriptionContainer.querySelectorAll("p")
        );

    } else {

        // Compatibilidade com a versão anterior do HTML

        descriptions = Array.from(
            card.querySelectorAll("p")
        ).filter(function(p) {

            const text = p.textContent.trim();

            return (
                text.startsWith(
                    "An educational science communication"
                ) ||
                text.startsWith(
                    "Through visual storytelling"
                )
            );

        });

    }

    if (descriptions[0]) {

        associarTraducao(
            descriptions[0],
            "wave.desc1"
        );

    }

    if (descriptions[1]) {

        associarTraducao(
            descriptions[1],
            "wave.desc2"
        );

    }

    // Botão YouTube

    associarTraducao(
        link,
        "wave.button"
    );

}


// ============================================================
// 7. IDENTIFICAR CARTÃO INFO BUILDING PORTO
// ============================================================

function configurarInfoBuildingPorto() {

    const link = document.querySelector(
        'a[href*="info-building-porto"]'
    );

    if (!link) {

        console.warn(
            "Info Building Porto: ligação não encontrada."
        );

        return;
    }

    const card = link.closest(".cert-card");

    if (!card) {
        return;
    }

    // Categoria

    associarTraducao(
        card.querySelector(".cert-period"),
        "building.period"
    );

    // Título

    associarTraducao(
        card.querySelector("h4"),
        "building.title"
    );

    // Estado da aplicação

    associarTraducao(
        card.querySelector(".project-status"),
        "building.status"
    );

    // Descrições

    const descriptions = Array.from(
        card.querySelectorAll(
            ".info-building-description"
        )
    );

    if (descriptions[0]) {

        associarTraducao(
            descriptions[0],
            "building.desc1"
        );

    }

    if (descriptions[1]) {

        associarTraducao(
            descriptions[1],
            "building.desc2"
        );

    }

    // Funcionalidades

    const features = card.querySelectorAll(
        ".info-building-features li"
    );

    features.forEach(function(feature, index) {

        if (index < 5) {

            associarTraducao(
                feature,
                "building.feature" + (index + 1)
            );

        }

    });

    // Tecnologias

    const technologyParagraph = Array.from(
        card.querySelectorAll("p")
    ).find(function(p) {

        const text = p.textContent.trim();

        return (
            text.startsWith("Technologies:") ||
            text.startsWith("Tecnologias:") ||
            text.startsWith("Tecnologías:") ||
            text.startsWith("Technologies :")
        );

    });

    if (technologyParagraph) {

        associarTraducao(
            technologyParagraph,
            "building.technologies"
        );

    }

    // Botão de acesso

    associarTraducao(
        link,
        "building.button"
    );

}


// ============================================================
// 8. PREPARAR NOVOS PROJETOS
// ============================================================

function configurarProjetos() {

    configurarGeospatialWave();

    configurarInfoBuildingPorto();

}


// ============================================================
// 9. ALTERAR IDIOMA
// ============================================================

function setLanguage(lang, persist) {

    currentLang = VALID_LANGS.includes(lang)
        ? lang
        : "en";

    // Guardar preferência

    if (persist !== false) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                currentLang
            );

        } catch (error) {

            console.warn(
                "Não foi possível guardar o idioma.",
  
