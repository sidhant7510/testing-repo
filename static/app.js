const products = [
  { id: 1, name: "Apple", price: 1.2, emoji: "🍎", desc: "Crisp and sweet." },
  { id: 2, name: "Banana", price: 0.8, emoji: "🍌", desc: "Energy booster." },
  { id: 3, name: "Orange", price: 1.1, emoji: "🍊", desc: "Vitamin C rich." },
  { id: 4, name: "Grapes", price: 2.6, emoji: "🍇", desc: "Juicy bunch." },
  { id: 5, name: "Watermelon", price: 4.9, emoji: "🍉", desc: "Summer favorite." },
  { id: 6, name: "Strawberry", price: 3.4, emoji: "🍓", desc: "Fresh and fragrant." },
];

const cart = JSON.parse(localStorage.getItem("fruitCart") || "{}");

const grid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const cartToggle = document.getElementById("cart-toggle");
const clearCart = document.getElementById("clear-cart");

function renderProducts() {
  grid.innerHTML = products
    .map(
      (p) => `
      <article class="product-card">
        <p>${p.emoji}</p>
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
        <button class="add-btn" data-id="${p.id}">Add to cart</button>
      </article>
    `,
    )
    .join("");

  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      cart[id] = (cart[id] || 0) + 1;
      persistAndRenderCart();
    });
  });
}

function persistAndRenderCart() {
  localStorage.setItem("fruitCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

  if (entries.length === 0) {
    cartItems.innerHTML = "<li>Your cart is empty.</li>";
    cartTotal.textContent = "0.00";
    cartCount.textContent = "0";
    return;
  }

  let total = 0;
  let count = 0;

  cartItems.innerHTML = entries
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === Number(id));
      const lineTotal = product.price * qty;
      total += lineTotal;
      count += qty;

      return `<li>
        <span>${product.emoji} ${product.name} x${qty}</span>
        <span>$${lineTotal.toFixed(2)}</span>
      </li>`;
    })
    .join("");

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = String(count);
}

cartToggle.addEventListener("click", () => {
  cartPanel.classList.toggle("hidden");
});

clearCart.addEventListener("click", () => {
  Object.keys(cart).forEach((k) => delete cart[k]);
  persistAndRenderCart();
});

renderProducts();
renderCart();
