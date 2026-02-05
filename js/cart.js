const TG_TOKEN = "8160091591:AAHObpoUDVIA2aQmJA7DpPWVb8qPGpwkAA0"
const CHAT_ID = "5047592912"


const cartBox = document.getElementById("cart")
const products = JSON.parse(localStorage.products || "[]")
const cart = JSON.parse(localStorage.cart || "[]")

let sum = 0
cart.forEach(id => {
  const p = products.find(x => x.id === id)
  sum += p.price
  cartBox.innerHTML += `<p>${p.name} — ${p.price} грн</p>`
})

cartBox.innerHTML += `<b>Разом: ${sum} грн</b>`

function sendOrder() {
  const phone = document.getElementById("phone").value
  let text = "🛒 Замовлення:\n"

  cart.forEach(id => {
    const p = products.find(x => x.id === id)
    text += `• ${p.name}\n`
  })

  text += `\n💰 Сума: ${sum} грн\n📞 ${phone}`

fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    chat_id: CHAT_ID,
    text: text
  })
})


  alert("Замовлення відправлено!")
  localStorage.cart = "[]"
}
