const conteneur = document.getElementById("cartContainer");

function afficherPanier() {
  const cart = getCart();
  conteneur.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    conteneur.insertAdjacentHTML("beforeend", `
      <div>
        <img src="${item.thumbnail}" alt="${item.title}" width="80">
        <span>${item.title} : ${item.price} €</span>
        <input type="number" min="1" max="${item.stock}" value="${item.quantity}" aria-label="Quantité de ${item.title}">
        <button type="button">Supprimer</button>
      </div>`);

    const ligne = conteneur.lastElementChild;

    ligne.querySelector("input").addEventListener("change", event => {
      item.quantity = Math.max(1, Math.min(item.stock, Math.floor(Number(event.target.value))));
      saveCart(cart);
      afficherPanier();
    });

    ligne.querySelector("button").addEventListener("click", () => {
      saveCart(cart.filter(i => i.id !== item.id));
      afficherPanier();
    });
  });

  document.getElementById("cart-total").textContent = `${total.toFixed(2)} €`;
}

afficherPanier();