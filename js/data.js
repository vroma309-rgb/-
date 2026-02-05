if (!localStorage.products) {
  localStorage.products = JSON.stringify([
    {
      id: 1,
      name: "Помідор Черрі",
      price: 30,
      category: "vegetables",
      img: "assets/placeholder.png"
    }
  ])
}

function getProducts() {
  return JSON.parse(localStorage.products)
}

function saveProducts(products) {
  localStorage.products = JSON.stringify(products)
}
