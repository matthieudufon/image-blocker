/*
Fichier utilitaire de traductions
*/
const translations = {
    fr: {
        title: "Image Blocker",
        enabled: "Extension activée",
        disabled: "Extension désactivée",
        config: "Configurer",
        optionsTitle: "Configuration",
        addPatternInfo: "Ajoutez les domaines concernés :",
        newPattern: "Nouveau domaine ou motif",
        add: "Ajouter",
        save: "Enregistrer",
        blacklistMode: "Mode liste noire",
        whitelistMode: "Mode liste blanche",
        editPattern: "Modifier le motif",
        validatePattern: "Valider la modification",
        deletePattern: "Supprimer le motif",
        saved: "Configuration enregistrée."
    },
    en: {
        title: "Image Blocker",
        enabled: "Extension enabled",
        disabled: "Extension disabled",
        config: "Settings",
        optionsTitle: "Configuration",
        addPatternInfo: "Add domains or patterns:",
        newPattern: "New domain or pattern",
        add: "Add",
        save: "Save",
        blacklistMode: "Blacklist mode",
        whitelistMode: "Whitelist mode",
        editPattern: "Edit pattern",
        validatePattern: "Validate modification",
        deletePattern: "Delete pattern",
        saved: "Configuration saved."
    },
    de: {
        title: "Image Blocker",
        enabled: "Erweiterung aktiviert",
        disabled: "Erweiterung deaktiviert",
        config: "Einstellungen",
        optionsTitle: "Konfiguration",
        addPatternInfo: "Fügen Sie Domains oder Muster hinzu:",
        newPattern: "Neue Domain oder Muster",
        add: "Hinzufügen",
        save: "Speichern",
        blacklistMode: "Blacklist-Modus",
        whitelistMode: "Whitelist-Modus",
        editPattern: "Muster bearbeiten",
        validatePattern: "Änderung bestätigen",
        deletePattern: "Muster löschen",
        saved: "Konfiguration gespeichert."
    }
};

let language = "fr";

// On essaye de charger la langue depuis le stockage du navigateur. Sinon : FR
async function loadLanguage() {
    const data = await browser.storage.local.get("language");
    language = data.language ?? "fr";
}

// Fonction utilitaire pour les appels aux contenus de l'objet translations
function t(key) {
    return translations[language][key] ?? key;
}

// On enregistre la langue dans le stockage navigateur
async function setLanguage(lang) {
    language = lang;
    await browser.storage.local.set({
        language
    });
}
