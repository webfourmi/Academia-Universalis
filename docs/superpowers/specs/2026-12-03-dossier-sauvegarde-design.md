# Dossier de sauvegarde
La sauvegarde complète reste un fichier JSON compatible avec les imports existants. Un emplacement choisi est retenu par appareil et navigateur, sans synchronisation ni envoi distant.
Un chemin texte ne permet pas l'écriture par une PWA. Un sélecteur à chaque export donnerait le choix, sans le confort demandé. Le dossier autorisé est donc mémorisé par le navigateur dans IndexedDB, avec téléchargement classique disponible partout.
L'utilisateur peut remplacer ou oublier ce dossier. Une autorisation refusée, un dossier supprimé ou une écriture en échec ne sont jamais présentés comme une sauvegarde réussie. Chaque export direct crée un fichier distinct.

Le dossier de chargement est un second réglage indépendant, avec autorisation en lecture seule. L’application montre les fichiers JSON sans les lire avant le choix. L’import classique et la confirmation de restauration complète restent inchangés.
