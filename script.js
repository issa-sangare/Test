// Sélectionne les éléments HTML
const bouton = document.getElementById("changerCouleur");
const titre = document.getElementById("titre");

// Tableau de couleurs
const couleurs = ["red", "green", "purple", "orange", "blue"];
let index = 0;

// Action quand on clique
bouton.addEventListener("click", () => {
  titre.style.color = couleurs[index]; // change la couleur
  index = (index + 1) % couleurs.length; // passe à la couleur suivante
});