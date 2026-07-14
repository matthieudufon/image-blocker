const title = document.getElementById("title");
const toggleButton = document.getElementById("enabled");
const configButton = document.getElementById("config");
const langFrButton = document.getElementById("lang-fr");
const langEnButton = document.getElementById("lang-en");
const langDeButton = document.getElementById("lang-de");

let enabled = true;

// Met à jour les classes du bouton d'activation du module (gestion de l'apparence du bouton)
function updateButton() {
    toggleButton.classList.toggle("enabled", enabled);
    toggleButton.classList.toggle("disabled", !enabled);
}

// On met à jour les textes selon la langue
async function translate() {    
    title.textContent = t("title");
    configButton.textContent = t("config");
    toggleButton.textContent = enabled ? t("enabled") : t("disabled");

    updateButton();

    langFrButton.classList.toggle(
        "active",
        language === "fr"
    );
    langEnButton.classList.toggle(
        "active",
        language === "en"
    );
    langDeButton.classList.toggle(
        "active",
        language === "de"
    );
}

// Associe le changement de langue aux emojis drapeaux
["fr", "en", "de"].forEach(lang => {
    document.getElementById(`lang-${lang}`).addEventListener("click", async () => {
        await setLanguage(lang);
        translate();
    });
});

document.addEventListener("DOMContentLoaded", async () => {

    const data = await browser.storage.local.get([
        "enabled",
        "language"
    ]);
    enabled = data.enabled !== false;
    language = data.language ?? "fr";

    translate();

    // Active ou désactive l'extension
    toggleButton.addEventListener("click", async () => {
        enabled = !enabled;
        await browser.storage.local.set({ enabled });
        translate();
    });
    
    // Ouvre la page des paramètres
    configButton.addEventListener("click", () => {
        browser.tabs.create({
            url: browser.runtime.getURL("options/options.html")
        });
    });

});