const conteneur = document.getElementById("favoritesContainer");

// Affiche toutes les cartes enregistrées dans localStorage
function afficherFavoris() {
  conteneur.innerHTML = "";

  getItems().forEach(product => {
    conteneur.insertAdjacentHTML("beforeend", `
      <article class="product-card">
        <a href="product.html?id=${product.id}" class="product-link">
          <div class="product-image">
            <img src="${product.thumbnail}" alt="${product.title}">
          </div>
          <div class="product-info">
            <p class="product-brand">${product.brand}</p>
            <h3>${product.title}</h3>
            <p class="product-price">${product.price} €</p>
          </div>
        </a>
        <button class="button button-primary" type="button">Retirer</button>
      </article>`);

    // Le bouton "Retirer" de cette carte
    conteneur.lastElementChild.querySelector("button").addEventListener("click", () => {
      removeItem(product.id);
      afficherFavoris(); // on réaffiche la liste
    });
  });

  // Compteur et message "aucun favori"
  document.getElementById("favorites-count").textContent = numberOfItems();
  document.getElementById("empty-message").hidden = numberOfItems() > 0;
}

afficherFavoris();
