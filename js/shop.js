const params = new URLSearchParams(location.search)
const cat = params.get("cat")

document.getElementById("category-title").innerText = cat

const products = getProducts().filter(p => p.category === cat)
const box = document.getElementById("products")

products.forEach(p => {
  box.innerHTML += `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>${p.price} грн</p>
      <button onclick="addToCart(${p.id})">В корзину</button>
    </div>
  `
})

function addToCart(id) {
  const cart = JSON.parse(localStorage.cart || "[]")
  cart.push(id)
  localStorage.cart = JSON.stringify(cart)
  alert("Додано!")
}
