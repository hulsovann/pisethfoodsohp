const products = [
  {
    id: 1,
    name: "Cheese Pizza",
    price: 25,
    category: "Pizza",
    image: "img/images2.jpg"
  },
  {
    id: 2,
    name: "Mac and Cheese pizza",
    price: 20,
    category: "Pizza",
    image: "img/images3.jpg"
  },
  {
    id: 3,
     name: "Seafood Deluxe Pizza",
    price: 15,
    category: "Pizza",
    image: "img/images4.png"
  },
  {
    id: 4,
    name: "Toul Kei Pizza",
    price: 15,
    category: "Pizza",
    image: "img/images5.jpg"
  },
  {
    id: 5,
    name: "Chicken Burger",
    price: 10,
    category: "Burger",
    image: "img/images6.jpg"
  },
  {
    id: 6,
    name: "MSG Smash Burger",
    price: 10,
    category: "Burger",
    image: "img/images7.jpg"
  },
  {
    id: 7,
    name: "Classic Cheese Burger",
    price: 10,
    category: "Burger",
    image: "img/images8.jpg"
  },
  {
    id: 8,
    name: " Classic California Chessse Burger",
    price: 10,
    category: "Burger",
    image: "img/images9.jpg"
  },
  {
    id: 9,
    name: "Idol",
    price: 2,
    category: "Drink",
    image: "img/images10.jpg"
  },
  {
    id: 10,
    name: "Boostrong",
    price: 2,
    category: "Drink",
    image: "img/images11.jpg"
  },
  {
    id: 11,
    name: "Coca Cola",
    price: 2,
    category: "Drink",
    image: "img/images12.jpg"
  },
  {
    id: 12,
    name: "Cambodia Cola",
    price: 2,
    category: "Drink",
    image: "img/images13.jpg"
  },
  {
    id: 13,
    name: "Sting",
    price: 2,
    category: "Drink",
    image: "img/images14.jpg"
  },
];

let cart = [];

/* DISPLAY PRODUCTS */
function displayProducts(items) {
  const productList = document.getElementById("productList");

  productList.innerHTML = "";

  items.forEach(product => {
    productList.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        
        <div class="card-content">
          <h3>${product.name}</h3>
          <p class="price">$${product.price}</p>

          <button onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

/* ADD TO CART */
function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if(item) {
    item.quantity++;
  } else {
    const product = products.find(product => product.id === id);

    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
}

/* UPDATE CART */
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const total = document.getElementById("total");

  cartItems.innerHTML = "";

  let totalPrice = 0;

  cart.forEach(item => {
    totalPrice += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>$${item.price}</p>

        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${item.id})">
          Remove
        </button>
      </div>
    `;
  });

  total.innerText = totalPrice;
}

/* CHANGE QUANTITY */
function changeQty(id, change) {
  const item = cart.find(product => product.id === id);

  item.quantity += change;

  if(item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

/* REMOVE ITEM */
function removeItem(id) {
  cart = cart.filter(product => product.id !== id);

  updateCart();
}

/* SEARCH + FILTER */
function filterProducts() {
  const searchValue = document
    .getElementById("search")
    .value
    .toLowerCase();

  const categoryValue = document
    .getElementById("categoryFilter")
    .value;

  const priceValue = document
    .getElementById("priceFilter")
    .value;

  let filtered = products.filter(product => {
    
    const matchesSearch =
      product.name.toLowerCase().includes(searchValue);

    const matchesCategory =
      categoryValue === "all" ||
      product.category === categoryValue;

    const matchesPrice =
      priceValue === "all" ||
      product.price <= Number(priceValue);

    return matchesSearch &&
           matchesCategory &&
           matchesPrice;
  });

  displayProducts(filtered);
}

/* EVENT LISTENERS */
document
  .getElementById("search")
  .addEventListener("input", filterProducts);

document
  .getElementById("categoryFilter")
  .addEventListener("change", filterProducts);

document
  .getElementById("priceFilter")
  .addEventListener("change", filterProducts);

/* INITIAL LOAD */
displayProducts(products);
