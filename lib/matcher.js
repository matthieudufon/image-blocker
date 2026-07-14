/*
Fonction utilitaire qui vérifie si l'url passée en entrée fait partie des patterns
*/
function matchHost(hostname, pattern) {
    hostname = hostname.toLowerCase();
    pattern = pattern.trim().toLowerCase();
    // aucun pattern défini
    if (!pattern){
        return false;
    }
    // match toutes les URL
    if (pattern === "*"){
        return true;
    }
    if (pattern.startsWith("*.")){
        pattern = pattern.substring(2);
    }
    
    return hostname === pattern || hostname.endsWith("." + pattern);
}