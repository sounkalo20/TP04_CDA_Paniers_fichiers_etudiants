// Paniers Solidaires du Val · TP 04 · votre fichier de travail
// Complétez au fur et à mesure : un commit à la fin de chaque étape.

// --- A1 · Vérifier le branchement ---------------------------------------
console.log("app.js chargé");

// --- A2 · Éléments de la page -------------------------------------------
const listePaniers = document.querySelector("#liste-paniers");
const message = document.querySelector("#message");
const compteur = document.querySelector("#compteur");
const formPanier = document.querySelector("#form-panier");
const libelle = document.querySelector("#libelle");

// --- A3 · Premier événement ---------------------------------------------
const premierBouton = listePaniers.querySelector("button");
premierBouton.addEventListener("click", () => {
  message.textContent = "Panier réservé.";
  premierBouton.closest("li").classList.add("reserve");
  restants -= 1;
  compteur.textContent = `${restants} paniers restants`;
});


// --- A4 · Le compteur ---------------------------------------------------
let restants = listePaniers.querySelectorAll("li").length;


// --- B · À compléter ----------------------------------------------------
// B1 : fonction libelleRestants(n) ; B2 : délégation + réserver / annuler ; B3 : règle des 2 réservations ;
// B4 : ajouter un panier (submit, preventDefault, textContent).
