// bug_tp : cette page contient 2 bugs. Trouvez-les avec la console (F12), corrigez-les un par un.
const liste = document.querySelector("#liste-paniers");
const message = document.querySelector("#message");
const compteur = document.querySelector("#compteurs");
let restants = liste.querySelectorAll("li").length;

function reserver() {
  restants = restants - 1;
  message.textContent = "Panier réservé.";
  compteur.textContent = restants + " paniers restants";
}

const premierBouton = liste.querySelector("button");
premierBouton.addEventListener("click", reserver());
