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

// --- A4 · Le compteur ---------------------------------------------------
let restants = listePaniers.querySelectorAll("li").length;


// --- B1 · Libellé du compteur -------------------------------------------
function libelleRestants(n) {
  if (n <= 0) return "Complet : plus aucun panier disponible";
  if (n === 1) return "1 panier restant";
  return `${n} paniers restants`;
}

compteur.textContent = libelleRestants(restants);


// --- B2 · Délégation : réserver / annuler -------------------------------
function reserver(li, bouton) {
  const nom = li.querySelector(".nom").textContent;
  li.classList.add("reserve");
  bouton.textContent = "Annuler";
  restants -= 1;
  compteur.textContent = libelleRestants(restants);
  message.textContent = `Panier réservé : ${nom}`;
}

function annuler(li, bouton) {
  li.classList.remove("reserve");
  bouton.textContent = "Réserver";
  restants += 1;
  compteur.textContent = libelleRestants(restants);
  message.textContent = "Réservation annulée.";
}

listePaniers.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;
  const li = bouton.closest("li");
  if (!li) return;

  if (li.classList.contains("reserve")) {
    annuler(li, bouton);
  } else {
    reserver(li, bouton);
  }
});


// --- B · À compléter ----------------------------------------------------
// B3 : règle des 2 réservations ;
// B4 : ajouter un panier (submit, preventDefault, textContent).
