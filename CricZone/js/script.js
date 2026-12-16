// CricZone - all interactive features are kept in this external JavaScript file.

const products = [
  {
    id: 1,
    name: "English Willow Bat",
    description: "A balanced bat concept for powerful drives and confident shots.",
    price: 4999,
    category: "Bat",
    image: "images/bat.svg"
  },
  {
    id: 2,
    name: "Kashmir Willow Bat",
    description: "A practice-friendly option for learning and improving your game.",
    price: 2499,
    category: "Bat",
    image: "images/bat.svg"
  },
  {
    id: 3,
    name: "Leather Cricket Ball",
    description: "A classic red leather ball for match-style practice.",
    price: 599,
    category: "Accessories",
    image: "images/ball.svg"
  },
  {
    id: 4,
    name: "Batting Gloves",
    description: "Comfort-focused gloves for grip and batting protection.",
    price: 899,
    category: "Protection",
    image: "images/gloves.svg"
  },
  {
    id: 5,
    name: "Batting Pads",
    description: "Lightweight leg protection for practice and match days.",
    price: 1499,
    category: "Protection",
    image: "images/pads.svg"
  },
  {
    id: 6,
    name: "Cricket Helmet",
    description: "A protective helmet concept designed for the crease.",
    price: 1999,
    category: "Protection",
    image: "images/helmet.svg"
  },
  {
    id: 7,
    name: "Cricket Stumps",
    description: "A useful practice set for backyard and net sessions.",
    price: 499,
    category: "Accessories",
    image: "images/stumps.svg"
  },
  {
    id: 8,
    name: "Cricket Kit Bag",
    description: "Carry your cricket essentials together in one kit bag.",
    price: 1299,
    category: "Accessories",
    image: "images/bag.svg"
  }
];

let cartCount = Number(localStorage.getItem("criczoneCart")) || 0;
let selectedCategory = "All";

const productGrid = document.getElementById("productGrid");
const cartCountElement = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");
const searchInput = document.getElementById("productSearch");

// Display a greeting based on the visitor's local time.
function showGreeting() {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good Morning!<br><span>Gear Up. Play Big.</span>";
  } else if (hour < 17) {
    greeting = "Good Afternoon!<br><span>Gear Up. Play Big.</span>";
  } else {
    greeting = "Good Evening!<br><span>Gear Up. Play Big.</span>";
  }

  document.getElementById("greeting").innerHTML = greeting;
}

// Insert the current year automatically.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Create product cards from the products array using a loop.
function displayProducts(productList) {
  productGrid.innerHTML = "";

  if (productList.length === 0) {
    productGrid.innerHTML = "<p>No matching equipment found. Try another search.</p>";
    return;
  }

  productList.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">₹${product.price.toLocaleString("en-IN")}</span>
          <button class="add-button" type="button" data-product-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// Update cart count in the navigation bar.
function updateCartCount() {
  cartCountElement.textContent = cartCount;
  localStorage.setItem("criczoneCart", cartCount);
}

// Event delegation: handle Add to Cart clicks from product cards.
productGrid.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-button")) {
    const productId = Number(event.target.dataset.productId);
    const selectedProduct = products.find(function (product) {
      return product.id === productId;
    });

    cartCount++;
    updateCartCount();
    cartMessage.textContent = selectedProduct.name + " added to your cart!";
  }
});

// Filter products by category.
document.getElementById("filterButtons").addEventListener("click", function (event) {
  if (event.target.classList.contains("filter-button")) {
    document.querySelectorAll(".filter-button").forEach(function (button) {
      button.classList.remove("active");
    });

    event.target.classList.add("active");
    selectedCategory = event.target.dataset.category;
    applyProductFilters();
  }
});

// Search products by name or description.
function applyProductFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(function (product) {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", applyProductFilters);

// Switch between light and dark themes.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("criczoneTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("criczoneTheme", isDark ? "dark" : "light");
});

// Show the Back to Top button only after scrolling 300 pixels.
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Confirm before opening external links.
document.querySelectorAll("[data-confirm]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    const userConfirmed = confirm(link.dataset.confirm);
    if (!userConfirmed) {
      event.preventDefault();
    }
  });
});

// Validate the enquiry form and show errors on the page.
const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const message = document.getElementById("customerMessage").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 3) {
    nameError.textContent = "Name must contain at least 3 characters.";
    isValid = false;
  }

  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = "Message must contain at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = "Thank you, " + name + "! Your demo enquiry is valid.";
    enquiryForm.reset();
    alert("Your enquiry has been validated successfully!");
  }
});

// Price calculator: selected product price multiplied by quantity.
const calculatorProduct = document.getElementById("calculatorProduct");
const quantityInput = document.getElementById("quantity");
const estimatedTotal = document.getElementById("estimatedTotal");

function calculateTotal() {
  let quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity < 1) {
    quantity = 1;
    quantityInput.value = 1;
  } else if (quantity > 20) {
    quantity = 20;
    quantityInput.value = 20;
  }

  const total = Number(calculatorProduct.value) * quantity;
  estimatedTotal.textContent = "₹" + total.toLocaleString("en-IN");
}

calculatorProduct.addEventListener("change", calculateTotal);
quantityInput.addEventListener("input", calculateTotal);

// Initial page setup.
showGreeting();
displayProducts(products);
updateCartCount();
calculateTotal();

// A small welcome message used once when the page loads.
if (!sessionStorage.getItem("criczoneWelcomed")) {
  alert("Welcome to CricZone! Gear up and play big.");
  sessionStorage.setItem("criczoneWelcomed", "yes");
}
