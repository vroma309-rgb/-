function addProduct() {
  const products = getProducts()

  products.push({
    id: Date.now(),
    name: name.value,
    price: +price.value,
    category: category.value,
    img: "assets/placeholder.png"
  })

  saveProducts(products)
  location.reload()
}
