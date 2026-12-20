// Le script permet de créer un catalogue de smartphones avec plusieurs fonctionnalités :
// 1. Récupérer les produits depuis un fichier JSON.
// 2. Afficher les produits sous forme de cartes.
// 3. Ajouter ou retirer un produit des favoris.
// 4. Mettre à jour le compteur de favoris.
// 5. Ajouter un produit au panier.
// 6. Trier les produits par prix, note ou ordre alphabétique.

// Comprendre le fonctionnement général:

// 1. Récupération des données
// fetch() récupère le fichier products.json

// 2. Stockage des données
// products = data.products

// 3. Création des cartes
// createProductCard(product)

// 4. Ajout des fonctionnalités
// Favoris, panier et tri

// 2. Les variables du début:
// (JS)
const folderName = "smartphones";
let products;

// const folderName = "smartphones";
// - const : déclare une variable dont on ne peut pas réaffecter la valeur.
// - folderName : c'est le nom que tu donnes à ta variable.
// - "smartphones" : c'est sa valeur.
// Pourquoi faire cela ? Parce que tu vas utiliser le nom du dossier pour aller chercher tes données.

// let products;
// - let : déclare une variable dont la valeur pourra changer.
// - products : nom de la variable.
// - Il n'y a rien après le signe = : la variable est déclarée mais ne contient pas encore de données.
// Elle sera remplie plus tard avec les produits récupérés dans le fichier JSON.

// 3. Afficher le nombre de favoris:
// (JS)
document.getElementById("favorites-count").textContent = numberOfItems();

// document	Représente la page HTML
// getElementById()	Recherche un élément grâce à son identifiant
// "favorites-count" Identifiant de l'élément HTML
// .textContent	Permet de modifier le texte affiché
// numberOfItems()	Appelle une fonction qui retourne le nombre de favoris
// « Va chercher dans ma page HTML l'élément qui possède l'identifiant favorites-count et affiche dedans
// le nombre de favoris. »

// 4. Récupérer les produits avec fetch(): C'est une partie importante à comprendre
// (JS)
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {

// fetch(`data/${folderName}/products.json`):
// fetch() permet de récupérer des données depuis une ressource.
// Ici, tu demandes à JavaScript d'aller chercher le fichier : data/smartphones/products.json
// Pourquoi les accents graves ` ?
// Ils permettent d'utiliser une variable directement dans une chaîne de caractères grâce à ${}.

// .then(res => res.json()):
// - .then() signifie : « une fois que l'étape précédente est terminée, exécute ce qui suit ».
// - res.json() transforme la réponse reçue en données JavaScript exploitables.
// res est simplement le nom donné à la réponse du serveur.

// .then(data => {:
// Une fois les données transformées, elles sont disponibles dans la variable data. Tu peux alors les utiliser.
// C'est comme si tu disais : « Maintenant que j'ai récupéré mes données, je peux travailler avec elles. »

 // ---------- Récupération des données ----------
// 5. Récupérer les produits et les afficher
// (JS)
console.log(data);
// Affiche toutes les données récupérées dans la console du navigateur.
// C'est très utile pour vérifier ce que contient led fichier JSON.
// (JS)
console.log("lien avec html fait");
// Affiche un message dans la console. C'est uniquement un message de vérification pour le développeur.

// (JS)
products = data.products;
// C'est une ligne essentielle.
// - data représente l'ensemble des données récupérées.
// - .products permet d'accéder au tableau qui contient les produits.
// - products reçoit ce tableau.
// Autrement dit, tu extrais uniquement la liste des produits.

// 6. Récupérer le conteneur HTML
// (JS)
const conteneurProduits = document.getElementById("productsContainer");
// Tu demandes à JavaScript de retrouver dans ton HTML l'élément qui possède l'identifiant productsContainer.

// Par exemple, dans ton HTML, tu peux avoir : <div id="productsContainer"></div>
// Cette div est vide au départ.
// C'est à l'intérieur de cette div que JavaScript va insérer les cartes des produits.

// (JS)
console.log(conteneurProduits);
// Permet de vérifier que JavaScript a bien trouvé cette div.

// 7. Créer une première carte de produit
// (JS)
const produit = products[0];
 console.log(produit);
// Ici, tu récupères le premier produit du tableau.
// Attention : en JavaScript, les tableaux commencent à l'index 0.
// products[0]	Premier produit
// products[1]	Deuxième produit
// products[2]	Troisième produit

// Ensuite :
let premiereCarte = `<div class='product-card'>
  <img src="${products[0].thumbnail}" alt="${products[0].title}">
  <h3>${products[0].title}</h3>
  <p>${products[0].description}</p>
  </div>`;
// Ce code JavaScript sert à créer une carte de produit en HTML à partir des informations contenues dans ton
// tableau products.

// (JS)
// let premiereCarte = `
// - let : permet de créer une variable.
// - premiereCarte : c'est le nom que l'on donne à cette variable.
// - = : signifie qu'on donne une valeur à cette variable.
// - Les accents graves ` (backticks) permettent d'écrire du texte sur plusieurs lignes et d'y insérer
// des variables JavaScript.
// Ici, on crée donc une variable appelée premiereCarte qui va contenir du code HTML.

// (HTML)
// <div class='product-card'>
// - <div> : crée un bloc HTML, un conteneur.
// - class='product-card' : donne une classe CSS à ce bloc.
// Cette classe permettra ensuite de personnaliser l'apparence de la carte avec du CSS
// (couleur, taille, bordure, etc.).
// Imagine que tu crées une petite boîte dans laquelle tu vas placer les informations du produit.

// Afficher  l'image du produit
// (HTML)
// <img src="${products[0].thumbnail}" alt="${products[0].title}">
// C'est ici que ça devient intéressant !
// - <img> : affiche une image.
// - src : indique le chemin de l'image à afficher.
// - ${...} : permet d'insérer une valeur JavaScript dans le texte HTML.

// products[0].thumbnail
// products: Le tableau contenant les produits.
// [0]: On sélectionne le premier produit (les tableaux commencent à 0).
// .thumbnail: On récupère l'image miniature de ce produit.

// products[0].title
// Permet de récupérer le titre du premier produit.
// À quoi sert alt ?
// C'est un texte alternatif qui décrit l'image, notamment pour les personnes qui utilisent un lecteur d'écran.

// Afficher le titre du produit
// (HTML)
// <h3>${products[0].title}</h3>
// - <h3> : crée un titre de niveau 3 en HTML.
// - ${products[0].title} : récupère le titre du premier produit dans ton tableau.
// Par exemple, si le premier produit s'appelle « iPhone 15 », c'est ce texte qui sera affiché.

// Afficher la description
// (HTML)
// <p>${products[0].description}</p>
// - <p> : crée un paragraphe.
// - ${products[0].description} : récupère la description du premier produit.

// Fermer les balises
// (HTML)
// </div>`;
// - </div> : ferme le conteneur HTML.
// - Le backtick ` : termine le texte que l'on a affecté à la variable.

 // ---------- Fonction qui crée UNE carte produit ----------
// 8. La fonction createProductCard(): C'est le cœur de ton programme.
// (JS)
function createProductCard(product) {
// Tu crées une fonction appelée createProductCard.
// Elle reçoit un paramètre appelé product.
// Mais qu'est-ce qu'un paramètre ?
// C'est une information que tu transmets à une fonction pour qu'elle puisse travailler avec.
// Dans ton cas, tu lui transmets un produit.
// Par exemple : createProductCard(products[0]);
// La fonction reçoit alors le premier smartphone.
// Pourquoi créer une fonction ?
// Parce que tu veux créer une carte pour chaque produit sans réécrire tout le code à chaque fois.

// Construire le HTML de la carte
// (JS)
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

// let carte = `<article class="product-card">
// Créer la variable carte: let carte = `
// - let : permet de créer une variable.
// - carte : c'est le nom de la variable.
// - = : signifie qu'on affecte une valeur à cette variable.
// - Les accents graves ` permettent d'écrire du texte HTML sur plusieurs lignes et d'insérer des variables JavaScript avec ${}.
// À retenir : on prépare tout le code HTML de la carte dans une variable appelée carte.

// Créer le conteneur principal: <article class="product-card">
// - <article> : crée un bloc HTML qui représente un contenu autonome. Ici, un produit.
// - class="product-card" : attribue une classe CSS à ce bloc.
// La classe product-card permet de personnaliser l'apparence de toute la carte avec du CSS.
// Pourquoi utiliser article plutôt que div ?
// Parce que article donne un sens au contenu : ici, chaque bloc représente un produit indépendant.

// Rendre le produit cliquable: <a href="product.html?id=${product.id}" class="product-link">
// C'est une partie importante du code.
// - <a> : crée un lien cliquable.
// - href : indique la destination du lien.
// - product.html : correspond à la page qui affichera les détails du produit.
// - ?id= : permet de transmettre un identifiant à cette page.
// - ${product.id} : récupère automatiquement l'identifiant du produit.
// - class="product-link" : permet de personnaliser le lien avec du CSS.
// Mais que signifie product.id ?
// Décomposons :
// product: Le produit actuellement utilisé
// .: Permet d'accéder à une propriété
// id: L'identifiant du produit
// Imaginons que ton produit ait cet identifiant :
// product.id = 25;
// Le lien généré sera :
// <a href="product.html?id=25">
// Cela signifie que lorsqu'on clique sur le produit, on arrive sur la page product.html avec l'identifiant 25.
// La page pourra ensuite retrouver le bon produit grâce à cet identifiant.

// La partie image du produit:

// <div class="product-image">
// On crée un conteneur pour l'image.
// - div : crée un bloc.
// - product-image : classe CSS qui permettra de gérer la présentation de l'image.

// <img src="${product.thumbnail}" alt="${product.title}">
// - img : affiche une image.
// - src : indique où se trouve l'image.
// - ${product.thumbnail} : récupère l'image miniature du produit.
// - alt : fournit une description textuelle de l'image.
// - ${product.title} : récupère le titre du produit.

// </div>
// Ferme le conteneur de l'image.

// Les informations du produit

// <div class="product-info">
// On crée un nouveau conteneur qui va regrouper toutes les informations du produit.

// La marque: <p class="product-brand">${product.brand}</p>
// - <p> : crée un paragraphe.
// - product-brand : classe CSS pour personnaliser l'affichage de la marque.
// - ${product.brand} : récupère la marque du produit.

// Le titre: <h3>${product.title}</h3>
// - <h3> : crée un titre.
// - ${product.title} : récupère le nom du produit.

// La description: <p class="product-description">${product.description}</p>
// - <p> : crée un paragraphe.
// - product-description : classe CSS.
// - ${product.description} : récupère la description du produit.

// Les informations complémentaires : note et stock
// <div class="product-meta flex align-center space-between">
// Cette ligne crée un conteneur pour afficher la note et le stock.

// Il y a plusieurs classes CSS :
// - product-meta : identifie le bloc contenant les informations complémentaires.
// - flex : permet d'utiliser Flexbox pour organiser les éléments.
// - align-center : permet d'aligner les éléments au centre sur l'axe transversal.
// - space-between : permet de répartir les éléments avec un espace entre eux.

// Ces classes sont des noms définis dans les fichiers CSS de ton projet.
// Elles ne sont pas des instructions JavaScript.

// Afficher la note du produit
// <span class="product-rating">
//   <i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}
// </span>
// - <span> : crée un élément en ligne, ici pour afficher la note.
// - product-rating : classe CSS.
// - <i> : permet ici d'afficher une icône.
// - fa-solid fa-star : classes de Font Awesome qui affichent une étoile pleine.
// - aria-hidden="true" : indique aux lecteurs d'écran d'ignorer cette icône décorative.
// - ${product.rating} : récupère la note du produit.

// Afficher le stock: <span class="product-stock">${product.stock} en stock</span>
// - <span> : crée un élément en ligne.
// - product-stock : classe CSS.
// - ${product.stock} : récupère le nombre d'articles disponibles.

// Afficher le prix: <p class="product-price">${product.price} €</p>
// - <p> : crée un paragraphe.
// - product-price : classe CSS.
// - ${product.price} : récupère le prix du produit.
// - € : ajoute le symbole de l'euro après le prix.
// Puis :
// </div>
// </a>
// - </div> : ferme le bloc product-info.
// - </a> : ferme le lien cliquable.
// Cela signifie que toute la partie contenant l'image et les informations du produit est cliquable.

// Le bouton pour ajouter aux favoris: <div class="favorite-button-wrapper hidden">
// On crée un conteneur pour le bouton des favoris.
// - favorite-button-wrapper : classe CSS.
// - hidden : classe qui permet normalement de masquer cet élément.
// Attention : hidden est ici une classe CSS personnalisée, pas nécessairement l'attribut HTML hidden.

// Ensuite :
// <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
// - <button> : crée un bouton.
// - favorite-button : classe CSS pour personnaliser le bouton.
// - type="button" : indique qu'il s'agit d'un bouton classique, qui ne soumet pas un formulaire.
// - aria-label : donne une description du bouton pour les lecteurs d'écran.
// - ${product.title} : insère le nom du produit dans cette description.

// À l'intérieur du bouton :
// <i class="fa-regular fa-heart" aria-hidden="true"></i>
// <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
// Il y a deux icônes de cœur :
// - fa-regular fa-heart : cœur vide.
// - fa-solid fa-heart : cœur plein.
// - hidden : permet de masquer le deuxième cœur au départ.
// L'idée est de pouvoir afficher un cœur vide quand le produit n'est pas dans les favoris et un cœur plein lorsqu'il y est.
// Mais attention : ce code HTML seul ne réalise pas cette action. Il faudra du JavaScript pour gérer le clic et changer les icônes.
// Puis :
// </button>
// </div>
// On ferme le bouton et son conteneur.

// Le bouton Ajouter au panier
// <button class="button button-primary cart-button" type="button">
//   Ajouter au panier
// </button>
// - <button> : crée un bouton.
// - button : classe CSS générale pour les boutons.
// - button-primary : classe CSS pour donner au bouton un style principal.
// - cart-button : classe CSS qui identifie spécifiquement le bouton du panier.
// - type="button" : indique qu'il ne soumet pas de formulaire.
// Le texte affiché sera « Ajouter au panier ».
// Là encore, pour que le clic ajoute réellement le produit au panier, il faudra du JavaScript supplémentaire.

// Fermer la carte: </article>`;
// - </article> : ferme le bloc principal du produit.
// - Le backtick ` : termine le texte HTML stocké dans la variable.
// - ; : termine l'instruction JavaScript.

// 9. Insérer la carte dans le HTML
conteneurProduits.insertAdjacentHTML("beforeend", carte);
// Cette ligne de code sert à ajouter la carte du produit dans ta page HTML, pour qu'elle soit visible à l'écran.
// Cette ligne est particulièrement importante.
// insertAdjacentHTML() C'est une méthode JavaScript qui permet d'insérer du code HTML à un endroit précis
// par rapport à un élément existant. Ici, on l'utilise pour ajouter ta carte de produit dans le conteneur.
// Elle prend deux arguments :
// - "beforeend" : indique où insérer le contenu. À la fin du conteneur, à l'intérieur.
// - carte : le HTML que tu souhaites insérer.
// En clair : « Ajoute ma carte à la fin de la div productsContainer. »

// 10. Récupérer la dernière carte créée
const derniereCarte = conteneurProduits.lastElementChild;
// Cette ligne de code permet de récupérer le dernier élément HTML qui se trouve dans ton conteneur de produits.
// - const : permet de créer une variable dont on ne pourra pas réaffecter la valeur.
// - derniereCarte : c'est le nom que l'on donne à cette variable.
// - = : signifie qu'on affecte une valeur à la variable.
// conteneurProduits : c'est l'élément HTML <div id="productsContainer">, qui contient toutes les cartes.
// .lastElementChild : on demande à cet élément son dernier enfant, c'est-à-dire la dernière carte qu'il contient.
// const derniereCarte = : on stocke ce résultat dans une variable nommée derniereCarte, pour pouvoir la réutiliser ensuite.
// En français : « Dans le conteneur de produits, prends le dernier élément et range-le dans une variable appelée derniereCarte. »
// À quoi ça sert dans ton script
// Juste avant, tu viens d'insérer une carte à la fin du conteneur. Cette ligne permet donc de récupérer la carte que tu viens d'ajouter. Ensuite tu peux travailler dessus.
// Sans cette ligne, tu n'aurais aucun moyen de désigner la carte qui vient d'être créée, puisque carte est
// seulement du texte et non un élément manipulable.
// Le nom « derniereCarte » est trompeur : il ne désigne pas la dernière carte de la liste finale,
// mais la dernière au moment de l'exécution. Comme createProductCard est appelée pour chaque produit,
// la variable pointe tour à tour vers la carte 1, puis la 2, puis la 3, etc. À chaque appel,
// c'est la carte qui vient d'être ajoutée.

const bouton = derniereCarte.querySelector(".favorite-button");
// Elle permet de récupérer le bouton des favoris situé dans la dernière carte de produit.
// Tu recherches dans cette carte le bouton qui possède la classe favorite-button.
// Attention à la différence :
// - getElementById() recherche un élément par son identifiant.
// - querySelector() recherche un élément grâce à un sélecteur CSS.
// .querySelector()
// C'est une méthode JavaScript qui permet de rechercher un élément HTML à partir d'un sélecteur CSS.
// 4. ".favorite-button"
// C'est le sélecteur que l'on recherche.
// - . : signifie que l'on recherche une classe CSS.
// - favorite-button : c'est le nom de la classe.
// Les guillemets indiquent que .favorite-button est une chaîne de caractères transmise à la méthode.

// 11. Gérer les favoris avec addEventListener()
// Clic sur le bouton favori
      bouton.addEventListener("click", () => {
// « Lorsque l'utilisateur clique sur le bouton, exécute les instructions qui suivent. »
// addEventListener() permet d'écouter un événement.
// Ici, l'événement est "click".
// À l'intérieur, tu as :
        if (findItem(product.id).length > 0) {
// C'est une condition.
// Elle fonctionne de cette manière :
// - findItem(product.id) recherche le produit dans les favoris.
// - .length indique le nombre d'éléments trouvés.
// - > 0 signifie qu'au moins un élément a été trouvé.
// Donc : Si le produit est déjà dans les favoris :
// Tu le retires des favoris.
          removeItem(product.id);   // déjà en favori : on l'enlève
// Sinon
        } else {
// Tu ajoutes le produit aux favoris.
          addItem(product);         // pas encore en favori : on l'ajoute
        }
        derniereCarte.classList.toggle("is-favorite");
// Cette ligne de code permet d'ajouter ou de retirer la classe CSS is-favorite sur la dernière carte de produit.
// C'est une instruction très intéressante, notamment pour gérer les produits favoris.
// derniereCarte: C'est la variable qui représente la dernière carte de produit dans ton conteneur.
// .classList: permet de manipuler les classes CSS d'un élément HTML.
// .toggle("is-favorite"): C'est la méthode toggle() qui fait le travail.
// Elle fonctionne comme un interrupteur :
// - Si la classe is-favorite n'existe pas, JavaScript l'ajoute.
// - Si la classe is-favorite existe déjà, JavaScript la supprime.
        document.getElementById("favorites-count").textContent = numberOfItems();
      });
// Tu actualises le compteur pour afficher le nombre de favoris.
// document: représente ta page HTML. C'est grâce à lui que JavaScript peut accéder aux éléments de ta page.
// .getElementById("favorites-count"):Cette méthode permet de rechercher un élément HTML grâce à son identifiant(id).
// .textContent: permet de lire ou de modifier le texte contenu dans un élément HTML.
// numberOfItems(): C'est une fonction JavaScript qui permet de calculer ou récupérer le nombre de produits favoris.
// Les parenthèses () signifient qu'on appelle la fonction, c'est-à-dire qu'on lui demande de s'exécuter.

// 12. Vérifier si le produit est déjà favori
// État initial du favori au chargement de la carte
      derniereCarte.classList.toggle("is-favorite", findItem(product.id).length > 0);
// Cette ligne est un peu plus complexe que la précédente, car elle combine la manipulation d'une classe CSS et
// une condition.
// Son objectif est de vérifier si le produit se trouve déjà dans les favoris et, selon le résultat,
// d'ajouter ou de retirer la classe is-favorite sur sa carte.
// derniereCarte: C'est la variable qui représente la dernière carte de produit ajoutée dans ton conteneur.
// .classList.toggle(): Méthode qui permet d'ajouter ou de retirer une classe CSS.
// Mais ici, il y a une différence importante : toggle() reçoit deux arguments au lieu d'un seul.
// - Premier argument : "is-favorite" = la classe à ajouter ou retirer.
// - Deuxième argument : condition = indique si la classe doit être présente ou absente.
// La règle est la suivante :
// true:	Ajoute la classe
// false:	Retire la classe
// Contrairement à ton précédent code, ici JavaScript ne fait pas simplement basculer la classe :
// il décide de son état en fonction d'une condition.
// findItem(product.id): fonction définie ailleurs dans ton projet.
// - findItem() : appelle la fonction findItem.
// - product : représente le produit actuellement traité.
// - .id : récupère son identifiant.
// On demande donc à la fonction : « Recherche dans les favoris si ce produit existe, en utilisant son identifiant. »
// Attention : pour savoir exactement comment cette recherche fonctionne, il faudrait voir le code de ta fonction findItem().
// .length: permet de connaître le nombre d'éléments présents dans un tableau.
// > 0: « Est-ce que le nombre d'éléments trouvés est supérieur à zéro ? »
// JavaScript répond obligatoirement par true ou false.
// True: le produit est déjà dans les favoris
// False: le produit n'est pas dans les favoris

// JavaScript effectue les opérations suivantes :
// 1. Il regarde la dernière carte de produit.
// 2. Il recherche si le produit correspondant à product.id existe dans les favoris.
// 3. Il compte le nombre de résultats avec .length.
// 4. Il vérifie si ce nombre est supérieur à zéro.
// 5. Si oui (true), il ajoute la classe is-favorite.
// 6. Si non (false), il retire cette classe.
// - Si le produit est déjà favori, la classe est ajoutée.
// - Sinon, la classe est retirée.
// Pourquoi faire cela ?
// Parce que lorsque tu affiches tes produits, tu veux que les produits déjà enregistrés comme favoris apparaissent directement avec leur état favori.
// C'est donc une vérification au moment de la création de la carte.

// 13. Ajouter un produit au panier
// Clic sur "Ajouter au panier"
      derniereCarte.querySelector(".cart-button").addEventListener("click", () => {
// Cette ligne de code permet de détecter un clic sur le bouton « Ajouter au panier » de la dernière carte
// produit et de déclencher une action en réponse à ce clic.
// derniereCarte.querySelector(".cart-button"): Tu recherches le bouton Ajouter au panier dans la carte actuelle.
// derniereCarte: C'est la variable qui représente la dernière carte de produit ajoutée dans ton conteneur.
// .querySelector(".cart-button"): méthode qui permet de rechercher un élément HTML grâce à un sélecteur CSS.
// querySelector() : recherche un élément.
// . : indique qu'on recherche une classe CSS.
// cart-button : nom de la classe recherchée.
// .addEventListener("click", () => {: Tu déclenches une action lorsque l'utilisateur clique dessus.
// addEventListener() signifie littéralement « ajouter un écouteur d'événement ».
// Cette méthode permet de demander à JavaScript de surveiller un événement particulier.
// addEventListener() : surveille un événement.
// "click" : l'événement surveillé est un clic.
// Autrement dit, JavaScript attend que l'utilisateur clique sur le bouton.
// () => { C'est une fonction fléchée (Arrow Function).
// Elle permet de définir les instructions qui devront être exécutées lorsque l'utilisateur cliquera sur le bouton.
// () : les paramètres de la fonction (ici, aucun).
// => : signifie qu'on définit une fonction fléchée.
// { : ouvre le bloc dans lequel on écrira les instructions à exécuter.

        addToCart(product);
// Tu appelles ta fonction addToCart() en lui transmettant le produit que l'on souhaite ajouter au panier.
        alert(`${product.title} ajouté au panier`);
// Cette ligne de code affiche une fenêtre d'alerte dans le navigateur pour informer l'utilisateur
// que le produit a été ajouté au panier.
      });
    } // fin de createProductCard

// 14. Afficher toutes les cartes avec forEach()
    // ---------- 3. Affichage selon tous les critères ----------
    const menuDeTri = document.getElementById("sort-products");
    const boutonsMarque = document.querySelectorAll('input[name="brand"]');
    const curseurPrix = document.getElementById("max-price");
    const champRecherche = document.getElementById("search-products");

    function afficherProduits() {
      let liste = [...products];

      // Filtre par marque
      const marqueChoisie = document.querySelector('input[name="brand"]:checked');
      if (marqueChoisie && marqueChoisie.value) {
        liste = liste.filter((p) => p.brand === marqueChoisie.value);
      }

      // Filtre par prix maximum
      liste = liste.filter((p) => p.price <= Number(curseurPrix.value));

      // Filtre par recherche
      const texte = champRecherche.value.trim().toLowerCase();
      if (texte) {
        liste = liste.filter((p) => p.title.toLowerCase().includes(texte));
      }

      // Tri
      if (menuDeTri.value === "price-ascending") {
// if signifie « si » en anglais.
// C'est une instruction qui permet de demander à JavaScript de vérifier une condition.
// menuDeTri: C'est le nom de variable.
// Elle représente le menu déroulant qui permet de choisir comment trier les produits.
// .value: C'est une propriété qui permet de récupérer la valeur actuellement sélectionnée dans le menu déroulant.
// ===: C'est un opérateur de comparaison. Il demande à JavaScript :
// « Est-ce que la valeur à gauche est exactement égale à la valeur à droite ? »
//"price-ascending": C'est le texte auquel on compare la valeur du menu. Il signifie « prix croissant ».
//SI la valeur sélectionnée dans le menu est "prix croissant", ALORS exécute le code qui se trouve entre les accolades.
        liste.sort((a, b) => a.price - b.price);
// liste: C'est le tableau qui contient les produits.
// .sort(): c'est une méthode JavaScript qui permet de trier les éléments d'un tableau.
// a et b sont simplement deux paramètres.
// JavaScript va prendre deux produits dans le tableau et les comparer.
// a représente le premier produit et b représente le deuxième produit.
// Attention : a et b ne sont pas des produits précis. Ce sont des noms temporaires utilisés pendant le tri.
// =>: C'est ce qu'on appelle une fonction fléchée (arrow function).
// Elle permet d'écrire une fonction de manière plus courte.
// Signifie :« Prends deux produits, a et b, et calcule la différence entre leurs prix. »
// a.price - b.price: C'est le calcul qui permet de déterminer dans quel ordre placer les produits.
// La règle de sort() est :
// - Résultat négatif : a doit être placé avant b.
// - Résultat positif : a doit être placé après b.
// - Résultat égal à zéro : leur ordre relatif n'a pas besoin de changer.
// C'est ainsi que JavaScript arrive à ranger les prix du plus petit au plus grand.
// if:	Si une condition est vraie
// menuDeTri:	Le menu déroulant
// .value:	La valeur sélectionnée
// ===:	Vérifie si deux valeurs sont égales
// liste:	Le tableau des produits
// .sort():	Trie les éléments du tableau
// a et b:	Deux produits comparés
// =>:	Introduit une fonction fléchée
// .price:	Le prix du produit
// a.price - b.price:	Permet le tri du moins cher au plus cher
      } else if (menuDeTri.value === "price-descending") {
        liste.sort((a, b) => b.price - a.price);
      } else if (menuDeTri.value === "rating-ascending") {
        liste.sort((a, b) => a.rating - b.rating);
      } else if (menuDeTri.value === "rating-descending") {
        liste.sort((a, b) => b.rating - a.rating);
      } else if (menuDeTri.value === "alphabetical") {
        liste.sort((a, b) => a.title.localeCompare(b.title, "fr"));
      } else if (menuDeTri.value === "brand") {
        liste.sort((a, b) => a.brand.localeCompare(b.brand, "fr"));
      }

      // Affichage
      conteneurProduits.innerHTML = "";
// conteneurProduits: C'est une variable qui représente un élément HTML de ta page.
// C'est dans cette zone que tes cartes de produits vont être affichées.
// .innerHTML: c'est une propriété JavaScript qui permet de lire ou de modifier le contenu HTML d'un élément.
// =: C'est le signe d'affectation. Il signifie ici : « Je donne une nouvelle valeur à cette propriété ».
// "": Les guillemets vides représentent une chaîne de caractères vide.
// // Il n'y a aucun texte ni aucun code HTML entre les guillemets.
// Signifie : Je vide complètement le contenu HTML de mon conteneur de produits.
// Pourquoi faire cela ?
// Parce que si tu viens de trier tes produits, tu dois effacer les anciennes cartes avant d'afficher
// les nouvelles dans le bon ordre.
      liste.forEach((product) => createProductCard(product));
    }
// C'est cette ligne qui va remettre les produits dans le conteneur.
// liste: C'est le tableau qui contient les produits.
// .forEach() est une méthode JavaScript qui permet de parcourir un tableau.
// Elle va prendre chaque élément du tableau, l'un après l'autre, et exécuter une instruction pour chacun.
// (product) est le nom donné à chaque élément du tableau pendant le parcours.
// Attention : product n'est pas le tableau entier. C'est un seul produit à la fois.
// =>: C'est une fonction fléchée. Elle permet de dire à JavaScript quelle instruction exécuter pour chaque produit.
//createProductCard(product): C'est une fonction que tu as créée dans ton code.
//Son rôle est de fabriquer une carte HTML pour un produit.
//Le mot product entre parenthèses indique quel produit doit être utilisé pour fabriquer la carte.
//Signifie : « Crée une carte HTML à partir de ce produit ».

    menuDeTri.addEventListener("change", afficherProduits);
// Cette ligne est très importante : elle permet de déclencher automatiquement le tri des produits lorsque
// tu changes le choix dans ton menu déroulant.
    boutonsMarque.forEach((radio) => radio.addEventListener("change", afficherProduits));
// Cette ligne ressemble beaucoup à celle que nous venons d'étudier. La différence, c'est qu'ici,
// tu ne surveilles pas un seul menu déroulant, mais plusieurs boutons de sélection de marque.
    curseurPrix.addEventListener("input", afficherProduits);
    // « Lorsque l'utilisateur modifie la position du curseur de prix, exécute la fonction afficherProduits. »
    champRecherche.addEventListener("input", afficherProduits);
// Cette ligne ressemble beaucoup à celle du curseur de prix que nous venons d'étudier.
// La différence est que cette fois, tu surveilles un champ de recherche dans lequel l'utilisateur tape du texte.
    
// Affichage initial
    afficherProduits();
  }); // fin du .then(data => ...)