const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
console.log("lien avec html fait");
const conteneurProduits = document.getElementById("productsContainer")
console.log(conteneurProduits);

const produit = products[0];
console.log(produit);

// 1) Créer et insérer une carte produit
 let premiereCarte = `<div class='product-card'>
       
        <h3>${products[0].title}</h3>
        <p>${products[0].description}</p>
      </div>`;

// Répéter l’affichage avec une boucle forEach
// Transformer en fonction la boucle

function createProductCard(product) {

         // On créé la carte pour le premier produit
        let carte = `<div class='product-card'>
  <img src="data/${folderName}/${products[0].image}" alt="${products[0].title}">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
      </div>`;

        // On l'injecte dans le product container
        conteneurProduits.insertAdjacentHTML("beforeend", carte);

}

products.forEach((product) => {
   createProductCard(product)

});

});
