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

### Étape C2 — Décomposition des comportements (écrans du projet)

| Comportement attendu | Événement | État qui change | Rendu à refaire |
| --- | --- | --- | --- |
| Choix de la taille de panier (S, M, L) et mise à jour du récapitulatif | `change` sur le sélecteur / boutons radio de taille | `tailleChoisie` | Libellé du panier sélectionné et prix affiché dans le récapitulatif (`textContent`) |
| Calcul et affichage du tarif solidaire selon le quotient familial (QF) | `input` ou `submit` sur le champ / formulaire du QF | `trancheQF` / `tarifSolidaire` | Montant du tarif affiché dans la zone résultat (ou message d'erreur si saisie invalide) |
| Signalement d'un panier non retiré lors de la distribution | `click` sur le bouton « Signaler non retiré » d'une ligne (délégation sur la liste) | `nbNonRetires` et statut de la ligne (`nonRetire`) | Classe CSS de statut sur la ligne, compteur des paniers non retirés et `#message` |

### Étape C4 — Sécurité de l'affichage (`textContent` vs `innerHTML`)

- **Test sur `tp04/`** : en saisissant `<b>test</b>` dans le champ `#libelle` puis en validant le formulaire `#form-panier`, le panier ajouté affiche littéralement le texte `<b>test</b>` (les balises ne sont pas mises en gras ni interprétées comme du HTML).
- **Intérêt de cette règle** : `textContent` insère uniquement du texte brut et échappe automatiquement les caractères spéciaux (`<`, `>`, `&`), alors qu'`innerHTML` ferait analyser la saisie par le navigateur comme du code HTML/DOM. Utiliser `textContent` protège l'application contre les injections HTML et les failles **XSS** (Cross-Site Scripting, par exemple si un utilisateur saisissait une balise `<img onerror="...">` ou `<script>`).

### Captures d'écran (à ajouter avant le rendu final)

1. **Console sans erreur au chargement (`tp04/index.html`)**
   - Emplacement prévu : `captures/01-console-sans-erreur.png`
   - Légende : *Console DevTools (`F12`) au chargement de `tp04/index.html` : affichage de `"app.js chargé"` sans aucune erreur rouge.*
   <!-- ![Console sans erreur au chargement](captures/01-console-sans-erreur.png) -->

2. **Réservation d'un panier (`tp04/index.html`)**
   - Emplacement prévu : `captures/02-reservation.png`
   - Légende : *Réservation effectuée : classe `.reserve` appliquée sur le `<li>`, bouton passé à « Annuler », compteur décrémenté et message de confirmation affiché.*
   <!-- ![Réservation d'un panier](captures/02-reservation.png) -->

3. **Message d'erreur affiché en rouge (`tp04/index.html`)**
   - Emplacement prévu : `captures/03-message-erreur.png`
   - Légende : *Blocage à la 3e réservation (ou champ vide) : message d'erreur affiché en rouge via la classe `.erreur`.*
   <!-- ![Message d'erreur](captures/03-message-erreur.png) -->
