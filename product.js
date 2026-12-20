// 1. Lire le numéro dans l'adresse
const params = new URLSearchParams(document.location.search);
const productId = Number(params.get("id"));

// 2. Ouvrir la liste des téléphones
fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {

    // 3. Trouver le bon téléphone
    const product = data.products.find(p => p.id === productId);

    // 4. L'afficher dans la page
    document.querySelector("#product-title").textContent = product.title;
    document.querySelector(".product-summary .product-brand").textContent = product.brand;
    document.querySelector(".product-price").textContent = product.price + " €";
    document.querySelector(".product-short-description").textContent = product.description;
    document.querySelector(".product-main-image img").src = product.thumbnail;

  });