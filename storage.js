/**
 * Rôle : Ajoute un élément dans le localStorage a la clé favorites
 * Paramètres : item (Object) - L'objet représentant l'élément à ajouter
 * Retour : Aucun 
 */
function addItem(item){
    const items = getItems();
    items.push(item);
    localStorage.setItem("favorites", JSON.stringify(items));
}

/**
 * Rôle : Récupère la liste des éléments stockés dans le localStorage a la clé favorites
 * Paramètres : Aucun
 * Retour :  Un tableau contenant les éléments stockés, ou un tableau vide
 */
function getItems(){
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

/**
 * Rôle : Supprime du panier l'élément correspondant à l'identifiant fourni
 * Paramètres : id (Number) - L'identifiant de l'élément à supprimer
 * Retour : Aucun
 */
function removeItem(id) {
    const items = getItems();
    const newItems = items.filter(item => item.id !== id);
    localStorage.setItem("favorites", JSON.stringify(newItems));
}

/**
 * Rôle : Recherche un item connaissant son identifiant 
 * Paramètres : id (Number) - L'identifiant de l'élément recherché
 * Retour :  l' élément correspondant (vide si aucun résultat)
 */
function findItem(id){
    const items = getItems()
    return items.filter(i => { return i.id === id })
}

/**
 * Rôle : Retourne le nombre d'éléments présents dans le localStorage a la clé favorites
 * Paramètres : Aucun
 * Retour : Number - Le nombre total d'éléments dans le localStorage
 */
function numberOfItems(){
    return getItems().length
}

// Lit le panier
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Enregistre le panier
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Ajoute un produit, ou augmente sa quantité s'il y est déjà
function addToCart(product) {
  const cart = getCart();
  const item = cart.find(i => i.id === product.id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
}