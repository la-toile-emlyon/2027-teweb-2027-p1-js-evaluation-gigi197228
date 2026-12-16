const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))


fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product)

// ÉCRIRE VOTRE JS ICI


}