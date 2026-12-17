# Paniers Solidaires du Val

Dépôt de travail pour le projet **Paniers Solidaires du Val**.

## TP 04

Rendre la page de commande interactive (`tp04/`).

### Question A1 — Rôle de l'attribut `defer` sur `<script>`

Sur une balise `<script src="js/app.js" defer></script>`, l'attribut `defer` indique au navigateur :

1. **Téléchargement non bloquant** : le fichier JavaScript est téléchargé en parallèle pendant que le navigateur continue d'analyser (parser) le document HTML.
2. **Exécution différée après le parsing du DOM** : le script n'est exécuté qu'une fois tout le document HTML analysé (avant l'événement `DOMContentLoaded`).
3. **Ordre conservé** : si plusieurs scripts portent `defer`, ils s'exécutent dans l'ordre où ils apparaissent dans le HTML.

Cela garantit que tous les éléments HTML (`#liste-paniers`, `#message`, `#compteur`, `#form-panier`, `#libelle`, etc.) existent déjà dans le DOM lorsque `app.js` s'exécute, évitant que `document.querySelector(...)` ne retourne `null`.

### Étape A5 — Diagnostiquer une erreur (`#compteurs`)

Lorsqu'on remplace temporairement `#compteur` par `#compteurs` dans `tp04/js/app.js` puis qu'on clique sur le premier bouton « Réserver » :

- **Famille d'erreur** : `TypeError`
- **Fichier et ligne** : `tp04/js/app.js`, ligne 20 (`compteur.textContent = ...`, à confirmer selon ton navigateur dans la console `F12`)
- **Signification** : `document.querySelector("#compteurs")` ne trouve aucun élément correspondant dans le DOM et renvoie `null`, si bien qu'au clic l'écriture de `.textContent` sur `null` déclenche une `TypeError`.

### Étape B1 — Cas limites de `libelleRestants(n)`

| Appel | Résultat retourné |
| --- | --- |
| `libelleRestants(0)` | `"Complet : plus aucun panier disponible"` |
| `libelleRestants(1)` | `"1 panier restant"` |
| `libelleRestants(2)` | `"2 paniers restants"` |
| `libelleRestants(-1)` | `"Complet : plus aucun panier disponible"` |
