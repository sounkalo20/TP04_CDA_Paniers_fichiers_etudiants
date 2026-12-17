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
let mesReservations = 0;


// --- B1 · Libellé du compteur -------------------------------------------
function libelleRestants(n) {
  if (n <= 0) return "Complet : plus aucun panier disponible";
  if (n === 1) return "1 panier restant";
  return `${n} paniers restants`;
}

compteur.textContent = libelleRestants(restants);

function afficherMessage(texte, estErreur = false) {
  message.classList.toggle("erreur", estErreur);
  message.textContent = texte;
}


// --- B3 · Règle des 2 réservations --------------------------------------
function peutReserver(dejaReservees) {
  return dejaReservees < 2;
}


// --- B2 · Délégation : réserver / annuler -------------------------------
function reserver(li, bouton) {
  if (!peutReserver(mesReservations)) {
    afficherMessage("Une famille ne peut pas réserver plus de 2 paniers.", true);
    return;
  }

  const nom = li.querySelector(".nom").textContent;
  li.classList.add("reserve");
  bouton.textContent = "Annuler";
  mesReservations += 1;
  restants -= 1;
  compteur.textContent = libelleRestants(restants);
  afficherMessage(`Panier réservé : ${nom}`);
}

function annuler(li, bouton) {
  li.classList.remove("reserve");
  bouton.textContent = "Réserver";
  mesReservations -= 1;
  restants += 1;
  compteur.textContent = libelleRestants(restants);
  afficherMessage("Réservation annulée.");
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


// --- B4 · Ajouter un panier ---------------------------------------------
formPanier.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const texte = libelle.value.trim();

  if (!texte) {
    afficherMessage("Veuillez saisir le libellé du panier.", true);
    libelle.focus();
    return;
  }

  const li = document.createElement("li");
  const spanNom = document.createElement("span");
  spanNom.className = "nom";
  spanNom.textContent = texte;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Réserver";

  li.append(spanNom, " ", bouton);
  listePaniers.append(li);

  restants += 1;
  compteur.textContent = libelleRestants(restants);
  afficherMessage(`Panier ajouté : ${texte}`);
  libelle.value = "";
});
