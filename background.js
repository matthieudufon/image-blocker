let enabled = true;
let mode = "blacklist";
let domains = [];

// Chargement de la configuration de l'extension depuis le stockage du navigateur
async function loadSettings() {
    const data = await browser.storage.local.get({
        enabled: true,
        mode: "blacklist",
        domains: []
    });

    enabled = data.enabled;
    mode = data.mode;
    domains = data.domains;
}

loadSettings();

/*
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/storage/onChanged
*/
browser.storage.onChanged.addListener(loadSettings);

/*
https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/webRequest/onBeforeRequest
*/
browser.webRequest.onBeforeRequest.addListener(
    details => {
        if (!enabled)
            return;

        const url = new URL(details.documentUrl);

        const match = domains.some(pattern =>
            matchHost(url.hostname, pattern)
        );

        // en mode blacklist, on bloque les requêtes dont l'url de page match avec un pattern
        if (mode === "blacklist" && match) {
            return {
                cancel: true
            };
        }

        // en mode whitelist, on bloque les requêtes dont l'url de page ne match avec un pattern
        if (mode === "whitelist" && !match) {
            return {
                cancel: true
            };
        }
    },
    {
        urls: ["<all_urls>"],
        types: ["image", "imageset"]
    },
    ["blocking"]
);