const folderName = "smartphones";
let products;

document.getElementById("favorites-count").textContent = numberOfItems();
// let favorites = [];
// Pour stocker les favoris dans un tableau
// let favorites = []; est un tableau vide. Chaque fois qu'on aime un produit, on y glisse son numéro (id)
// Il doit être en dehors de la fonction createProductCard, sinon il serait recréé vide à chaque carte

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

// Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
console.log("lien avec html fait");
const conteneurProduits = document.getElementById("productsContainer")
console.log(conteneurProduits);

const produit = products[0];
console.log(produit);

// 1) Création d'une carte produit
 let premiereCarte = `<div class='product-card'>
       <img src="${products[0].thumbnail}" alt="${products[0].title}">
        <h3>${products[0].title}</h3>
        <p>${products[0].description}</p>
        </div>`;

// 2) Création de la fonction createProductCard(product)
// cf ligne 87 index.html: <article class="product-card">
// cf ligne 106 index.html: <div class="favorite-button-wrapper hidden"> (Boutton des favoris)
 // <a href="product.html" class="product-link">
  function createProductCard(product) {
    
    let carte = `<article class="product-card">
    
 
  <a href="product.html?id=${product.id}" class="product-link">

    <div class="product-image">
      <img src="${product.thumbnail}" alt="${product.title}">
    </div>

    <div class="product-info">
      <p class="product-brand">${product.brand}</p>
      <h3>${product.title}</h3>
      <p class="product-description">${product.description}</p>

      <div class="product-meta flex align-center space-between">
        <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
        <span class="product-stock">${product.stock} en stock</span>
      </div>

      <p class="product-price">${product.price} €</p>
    </div>

  </a>

  <div class="favorite-button-wrapper hidden">
    <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
      <i class="fa-regular fa-heart" aria-hidden="true"></i>
      <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
    </button>
  </div>
<button class="button button-primary cart-button" type="button">Ajouter au panier</button>
</article>`;

conteneurProduits.insertAdjacentHTML("beforeend", carte);
// Cette ligne veut dire : « Dans la section de la page appelée conteneurProduits
// ajoute tout à la fin le code HTML contenu dans la variable carte
// de façon à ce que la carte du produit apparaisse à l'écran après les cartes déjà posées


// Ligne 30 à 49 vs Ligne 88 à 105 index.html:
// On ouvre un lien : si on clique sur la carte du produit, on va sur la page du produit lui-même
// Tout ce qui est entre <a> et </a> est cliquable

// Ligne 32 à 34 vs Ligne 89 à 92 index.html:
// Cette div = boîte qui contient la photo du produit et la source de l'image

// Ligne 36 à 47 vs Ligne 93 à 104 index.html:
// Toutes les caractéristiques du produit

// Ligne 51 à 56 vs Ligne 107 à 112 index.html:
// <div class="favorite-button-wrapper hidden">
// --> Cette div = petite boîte qui contient le cœur. Elle est cachée au départ et apparaît quand la souris passe sur la carte
// {/* <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris"></button> */}
// --> Le bouton sur lequel on clique. aria-label est une phrase invisible lue aux personnes qui utilisent un lecteur d'écran
// <i class="fa-regular fa-heart" aria-hidden="true"></i> et <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
// --> Deux cœurs : le vide (regular) et le plein (solid). Le CSS montre l'un ou l'autre selon que la carte est favorite ou non

const derniereCarte = conteneurProduits.lastElementChild;
// On vient de poser une boîte sur l'étagère
// La nouvelle boîte est toujours la dernière de l'étagère
// On la prend et on l'appelle derniereCarte
// Cette ligne veut dire : « Dans le conteneur conteneurProduits
// prends le tout dernier élément qui a été ajouté (la carte qu'on vient de poser)
// et range-le dans une variable appelée derniereCarte, pour pouvoir ensuite la retrouver facilement
// et lui ajouter le clic sur le cœur

const bouton = derniereCarte.querySelector(".favorite-button");
// On cherche le bouton-cœur dans cette boîte-là seulement (pas dans les autres)
// Cette ligne veut dire : « Dans la carte derniereCarte
// cherche le premier élément qui porte la classe favorite-button (le bouton en forme de cœur)
// et range-le dans une variable appelée bouton, pour pouvoir ensuite lui ajouter le clic

// Favorite est la boîte où je vais ranger les numéros de téléphones que je like
// Quand je clique sur le coeur il se passe les choses suivantes:
// bouton.addEventListener("click", () => {
//   // A chaque clic sur le bouton cœur, le code qui suit s'exécute

//   if (favorites.includes(product.id)) {
// // on vérifie si le numéro de ce téléphone est déjà dans le tableau des favoris

//     favorites = favorites.filter(id => id !== product.id);
// // Si oui, arde dans les favoris tous les numéros, sauf celui du téléphone sur lequel je viens de cliquer

//   } else {
// //  Sinon, cette ligne introduit ce qu'il faut faire si le numéro n'y est pas

//     favorites.push(product.id);
// // Ajoute alors le numéro à la fin du tableau
//   }

//   derniereCarte.classList.toggle("is-favorite");
// // On ajoute la classe is-favorite à la carte, ou on la retire si elle l'a déjà
// // ce qui change l'apparence du cœur

//   document.getElementById("favorites-count").textContent = favorites.length;
// // On écrit dans le compteur du haut de la page le nombre de favoris
// });

// derniereCarte.classList.toggle("is-favorite", favorites.includes(product.id));
// // à la création de la carte, on lui donne la classe is-favorite seulement si son numéro est dans les favoris
// }
bouton.addEventListener("click", () => {
  if (findItem(product.id).length > 0) {
    removeItem(product.id);   // déjà noté : on l'efface
  } else {
    addItem(product);         // pas encore noté : on l'ajoute
  }
  derniereCarte.classList.toggle("is-favorite");
  document.getElementById("favorites-count").textContent = numberOfItems();
});

// À la création de la carte : cœur plein si le produit est dans le carnet
derniereCarte.classList.toggle("is-favorite", findItem(product.id).length > 0);

derniereCarte.querySelector(".cart-button").addEventListener("click", () => {
  addToCart(product);
  alert(`${product.title} ajouté au panier`);
});
  }
// 3) Création de la boucle for each et appel de la fonction
products.forEach((product) => {
// On parcourt la liste des téléphones un par un
  createProductCard(product)
// On fabrique et on affiche la carte du téléphone en cours
});

// Fonctionnalités avancées
// Trier les produits

const menuDeTri = document.getElementById("sort-products");
// Dans la page web (document), va chercher l'élément qui a l'identifiant sort-products
// (le menu déroulant de tri) et range-le dans une variable appelée menuDeTri
menuDeTri.addEventListener("change", () => {
// pour pouvoir ensuite l'écouter quand l'utilisateur change de choix

  const produitsTriés = [...products];
  // [...products] veut dire : Fabrique une nouvelle liste appelée produitsTriés
  // et mets-y, un par un, tous les produits de la liste products
  // pour pouvoir la trier sans modifier la liste d'origine

  // On trie selon le choix de l'utilisateur
  if (menuDeTri.value === "price-ascending") {
    produitsTriés.sort((a, b) => a.price - b.price);

  } else if (menuDeTri.value === "price-descending") {
    produitsTriés.sort((a, b) => b.price - a.price);

  } else if (menuDeTri.value === "rating-ascending") {
    produitsTriés.sort((a, b) => a.rating - b.rating);

  } else if (menuDeTri.value === "rating-descending") {
    produitsTriés.sort((a, b) => b.rating - a.rating);

  } else if (menuDeTri.value === "alphabetical") {
    produitsTriés.sort((a, b) => a.title.localeCompare(b.title, "fr"));
  }

    conteneurProduits.innerHTML = "";
    // On vide l'étagère

  produitsTriés.forEach((product) => {
    createProductCard(product);
  });
    // On repose les cartes dans le nouvel ordre
    // Pour chaque produit de la liste triée, fabrique sa carte avec createProductCard et pose-la sur la page
});

// console.log(favorites);

});
