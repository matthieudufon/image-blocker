let domains = [];
let mode = "blacklist";

const domainList = document.getElementById("domains");
const domainInput = document.getElementById("pattern");
const addButton = document.getElementById("add");
const saveButton = document.getElementById("save");
const title = document.getElementById("options-title");
const placeholder = document.getElementById("add-info");
const modeSwitch = document.getElementById("mode-switch");
const modeLabel = document.getElementById("mode-label");

// Met à jour les textes selon la langue et le mode (whitelist ou blacklist)
function translateOptions() {
    title.textContent = t("optionsTitle");
    placeholder.textContent = t("addPatternInfo");
    domainInput.placeholder = t("newPattern");
    addButton.textContent = t("add");
    saveButton.textContent = t("save");
    modeLabel.textContent = mode === "whitelist" ? t("whitelistMode") : t("blacklistMode");
}

// Affiche la liste dynamique des patterns
function renderDomains() {
    domainList.innerHTML = "";

    domains.forEach((domainPattern, index) => {
        // Ligne de la liste
        const item = document.createElement("li");
        item.className = "pattern-item";
        // Champ texte du pattern
        const textInput = document.createElement("input");
        textInput.value = domainPattern;
        textInput.className = "pattern-input";
        textInput.disabled = true;
        // Mise à jour du pattern lorsqu'il est modifié
        textInput.addEventListener("change", () => {
            domains[index] = textInput.value.trim();
        });
        // Gestion des boutons
        const actions = document.createElement("div");
        actions.className = "actions";
        // Bouton d'édition du pattern
        const editButton = document.createElement("button");
        editButton.textContent = "✏️";
        editButton.className = "icon-button";
        editButton.title = t("editPattern");
        editButton.setAttribute(
            "aria-label",
            t("editPattern")
        );
        let isEditing = false;
        // Modification du bouton d'édition lorsqu'il est cliqué
        editButton.onclick = () => {
            isEditing = !isEditing;
            if (isEditing) {
                // Activation de l'édition de l'input du pattern
                textInput.disabled = false;
                textInput.focus();
                textInput.select();
                // Changement de l'émoji du bouton
                editButton.textContent = "✅";
                editButton.title = t("validatePattern");
                editButton.setAttribute(
                    "aria-label",
                    t("validatePattern")
                );

            } else {
                // Mise à jour du pattern lorsqu'il est modifié
                textInput.value = textInput.value.trim();
                domains[index] = textInput.value;
                // Désactivation de l'édition de l'input du pattern
                textInput.disabled = true;
                // Changement de l'émoji du bouton
                editButton.textContent = "✏️";
                editButton.title = t("editPattern");
                editButton.setAttribute(
                    "aria-label",
                    t("editPattern")
                );
            }
        };

        // Bouton de suppression du pattern
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️";
        deleteButton.className = "icon-button delete";
        deleteButton.title = t("deletePattern");
        deleteButton.setAttribute(
            "aria-label",
            t("deletePattern")
        );
        // Suppression du pattern et de son affichage lors du clic sur le bouton
        deleteButton.onclick = () => {
            domains.splice(index, 1);
            // Appel récursif pour actualiser le rendu en cas de suppression
            renderDomains();
        };

        // Construction du rendu HTML
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        item.appendChild(textInput);
        item.appendChild(actions);
        domainList.appendChild(item);
    });
}

// Chargement de la configuration
async function loadSettings() {
    const data = await browser.storage.local.get([
        "domains",
        "mode"
    ]);
    domains = data.domains || [];
    mode = data.mode || "blacklist";
    modeSwitch.checked = mode === "whitelist";
    renderDomains();
}

// Mise à jour du texte et du rendu en cas de changement de langue
browser.storage.onChanged.addListener(
    (changes, areaName) => {
        if (areaName === "local" && changes.language) {
            language = changes.language.newValue;
            translateOptions();
            renderDomains();
        }
    }
);

// Création d'une ligne de pattern
addButton.onclick = () => {
    const domainPattern = domainInput.value.trim();
    if (!domainPattern) {
        return;
    }
    domains.push(domainPattern);
    domainInput.value = "";
    renderDomains();
};

// Création d'une ligne de pattern via le bouton <Enter>
domainInput.addEventListener(
    "keydown",
    event => {
        if (event.key === "Enter") {
            addButton.click();
        }
    }
);

// Changement du mode selon la position du switch
modeSwitch.addEventListener(
    "change",
    async () => {
        mode = modeSwitch.checked ? "whitelist" : "blacklist";
        await browser.storage.local.set({mode});
        translateOptions();
    }
);

// Enregistrer la configuration
saveButton.onclick = async () => {
    // Suppression des espaces en bordure de patterns et les patterns vides
    domains = domains
        .map(domainPattern =>
            domainPattern.trim()
        )
        .filter(domainPattern =>
            domainPattern.length > 0
        );
    await browser.storage.local.set({
        domains
    });
    // Bouton d'enregistrement temporairement désactivé
    saveButton.textContent = t("saved");
    saveButton.disabled = true;
    setTimeout(() => {
        saveButton.textContent = t("save");
        saveButton.disabled = false;
    }, 2000);
};


document.addEventListener("DOMContentLoaded", async () => {
        await loadLanguage();
        await loadSettings();
        translateOptions();
    }
);
