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

### Étape C1 — Bilan de débogage (`tp04/bug_tp/`)

#### Bug 1 : sélecteur `#compteurs` erroné (`tp04/bug_tp/app.js`, ligne 4)
- **Symptôme** : Au chargement (ou lors d'un appel à `reserver`), `#message` affiche `"Panier réservé."`, mais `#compteur` reste bloqué à `"4 paniers restants"`.
- **Message console** : `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` (Chrome/Edge) / `TypeError: compteur is null` (Firefox) à `app.js:10`.
- **Cause** : `document.querySelector("#compteurs")` ne correspond à aucun élément dans `tp04/bug_tp/index.html` (l'id réel est `compteur`, sans `s`) et retourne `null`.
- **Correction** : Remplacer `"#compteurs"` par `"#compteur"` à la ligne 4 de `tp04/bug_tp/app.js`.

#### Bug 2 : exécution immédiate `reserver()` dans `addEventListener` (`tp04/bug_tp/app.js`, ligne 14)
- **Symptôme** (visible dès que le Bug 1 est corrigé) : Dès l'ouverture de la page, sans cliquer, le message `"Panier réservé."` apparaît et `#compteur` passe immédiatement à `"3 paniers restants"` ; ensuite, le clic sur le premier bouton « Réserver » n'a aucun effet.
- **Message console** : Aucune erreur (la fonction `reserver()` renvoie `undefined`, que `addEventListener` ignore).
- **Cause** : Écrire `reserver()` avec des parenthèses exécute la fonction immédiatement au chargement du script au lieu de passer sa référence comme gestionnaire de clic.
- **Correction** : Remplacer `reserver()` par `reserver` à la ligne 14 de `tp04/bug_tp/app.js`.
