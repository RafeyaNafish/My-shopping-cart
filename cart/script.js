let products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 75000,
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6525/6525391_sd.jpg"
  },
  {
    id: 2,
    name: "iPhone 16",
    price: 85000,
    image: "https://static.iphoned.nl/orca/products/23027/apple-iphone-16.png"
  },
  {
    id: 3,
    name: "iPhone 17",
    price: 95000,
    image: "https://d1erhn8sljv386.cloudfront.net/bUzQ7rVRSlOgTvgr-OiHL9SfQjk=/fit-in/800x0/https://s3.amazonaws.com/lmbucket0/media/product/t-mobile-apple-iphone-17-pro-frontimage-cosmic-orange.png"
  }
];

let cart = [];

// Display Products
function displayProducts() {
  let container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts();

// Add to Cart
function addToCart(id) {
  let product = products.find(p => p.id === id);
  let item = cart.find(i => i.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

// Increase
function increaseQty(id) {
  cart.find(item => item.id === id).quantity++;
  renderCart();
}

// Decrease
function decreaseQty(id) {
  let item = cart.find(item => item.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    cart = cart.filter(item => item.id !== id);
  }

  renderCart();
}

// Render Cart
function renderCart() {
  let container = document.getElementById("cartItems");
  container.innerHTML = "";

  cart.forEach(item => {
    container.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <p>Qty: ${item.quantity}</p>
        <button onclick="decreaseQty(${item.id})">-</button>
        <button onclick="increaseQty(${item.id})">+</button>
      </div>
    `;
  });

  updateTotal();
}

// Update Total
function updateTotal() {
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  document.getElementById("totalAmount").innerText = total;
}
