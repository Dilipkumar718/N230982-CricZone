/* =========================================
   CRICZONE - CRICKET EQUIPMENT STORE
   Complete JavaScript - Lab Task 2
========================================= */


/* 1. PRODUCT DETAILS */

const products = [
  {
    id: 1,
    name: "Cricket Bat",
    category: "bat",
    price: 2500,
    image: "images/bat.svg",
    description: "High-quality cricket bat for powerful shots."
  },
  {
    id: 2,
    name: "Cricket Ball",
    category: "accessories",
    price: 450,
    image: "images/ball.svg",
    description: "Durable leather cricket ball."
  },
  {
    id: 3,
    name: "Batting Gloves",
    category: "protection",
    price: 800,
    image: "images/gloves.svg",
    description: "Comfortable gloves for better grip."
  },
  {
    id: 4,
    name: "Cricket Pads",
    category: "protection",
    price: 1200,
    image: "images/pads.svg",
    description: "Protective batting pads."
  },
  {
    id: 5,
    name: "Cricket Helmet",
    category: "protection",
    price: 1800,
    image: "images/helmet.svg",
    description: "Strong helmet for player safety."
  },
  {
    id: 6,
    name: "Cricket Stumps",
    category: "accessories",
    price: 600,
    image: "images/stumps.svg",
    description: "Complete cricket stumps set."
  },
  {
    id: 7,
    name: "Cricket Kit Bag",
    category: "accessories",
    price: 1500,
    image: "images/bag.svg",
    description: "Spacious bag to carry cricket equipment."
  },
  {
    id: 8,
    name: "Professional Bat",
    category: "bat",
    price: 4500,
    image: "images/bat.svg",
    description: "Professional bat for advanced players."
  }
];


/* 2. DISPLAY PRODUCTS */

const productGrid = document.getElementById("productGrid");

function displayProducts(productList) {

  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (productList.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  productList.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-card-content">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-price">
                    ₹${product.price}
                </div>

                <button class="btn btn-primary"
                    onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>
        `;

    productGrid.appendChild(card);

  });

}


/* 3. CART FUNCTIONALITY */

let cartCount = Number(localStorage.getItem("cartCount")) || 0;

const cartCountElement = document.getElementById("cartCount");

function updateCartCount() {

  if (cartCountElement) {
    cartCountElement.textContent = cartCount;
  }

  localStorage.setItem("cartCount", cartCount);

}

function addToCart(productId) {

  const product = products.find(item => item.id === productId);

  if (!product) return;

  cartCount++;

  updateCartCount();

  const cartMessage = document.getElementById("cartMessage");

  if (cartMessage) {
    cartMessage.textContent =
      product.name + " added to your cart!";
  }

}

updateCartCount();


/* 4. PRODUCT SEARCH */

const searchInput = document.getElementById("productSearch");

if (searchInput) {

  searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);

  });

}


/* 5. PRODUCT CATEGORY FILTER */

const filterButtons = document.getElementById("filterButtons");

if (filterButtons) {

  filterButtons.addEventListener("click", function (event) {

    if (event.target.tagName !== "BUTTON") return;

    const category = event.target.dataset.filter;

    document.querySelectorAll("#filterButtons button")
      .forEach(button => button.classList.remove("active"));

    event.target.classList.add("active");

    let filteredProducts;

    if (category === "all") {

      filteredProducts = products;

    } else {

      filteredProducts = products.filter(product =>
        product.category === category
      );

    }

    displayProducts(filteredProducts);

    if (searchInput) {
      searchInput.value = "";
    }

  });

}


/* Display all products initially */

displayProducts(products);


/* 6. DARK AND LIGHT THEME */

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
}

if (themeToggle) {

  themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {

      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️";

    } else {

      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙";

    }

  });

}


/* 7. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function () {

      navLinks.classList.remove("active");

    });

  });

}


/* 8. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

  backToTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


/* 9. PRICE CALCULATOR */

const calculatorProduct = document.getElementById("calculatorProduct");
const quantityInput = document.getElementById("quantity");
const estimatedTotal = document.getElementById("estimatedTotal");

function calculatePrice() {

  if (!calculatorProduct || !quantityInput || !estimatedTotal) {
    return;
  }

  const price = Number(calculatorProduct.value);

  const quantity = Math.max(
    1,
    Math.floor(Number(quantityInput.value) || 1)
  );

  const total = price * quantity;

  estimatedTotal.textContent =
    "Estimated Total: ₹" + total.toLocaleString("en-IN");

}

if (calculatorProduct) {
  calculatorProduct.addEventListener("change", calculatePrice);
}

if (quantityInput) {
  quantityInput.addEventListener("input", calculatePrice);
}

calculatePrice();


/* 10. CONTACT FORM VALIDATION */

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

  enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName");
    const email = document.getElementById("customerEmail");
    const message = document.getElementById("customerMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formSuccess = document.getElementById("formSuccess");

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formSuccess.textContent = "";

    /* Name validation */

    if (name.value.trim() === "") {

      nameError.textContent = "Please enter your name.";

      valid = false;

    }

    /* Email validation */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

      emailError.textContent = "Please enter a valid email address.";

      valid = false;

    }

    /* Message validation */

    if (message.value.trim().length < 10) {

      messageError.textContent =
        "Message must contain at least 10 characters.";

      valid = false;

    }

    if (valid) {

      formSuccess.textContent =
        "Thank you! Your enquiry has been submitted successfully.";

      enquiryForm.reset();

    }

  });

}


/* 11. VISITOR NAME USING PROMPT */

const visitorButton = document.getElementById("visitorButton");
const visitorMessage = document.getElementById("visitorMessage");

if (visitorButton) {

  visitorButton.addEventListener("click", function () {

    const visitorName = prompt("Welcome to CricZone! What is your name?");

    if (visitorName && visitorName.trim() !== "") {

      visitorMessage.textContent =
        "Hello " + visitorName.trim() + "! Welcome to CricZone.";

    } else {

      visitorMessage.textContent =
        "Welcome to CricZone, Cricket Lover!";

    }

  });

}


/* 12. WELCOME ALERT */

if (!sessionStorage.getItem("welcomeShown")) {

  alert("Welcome to CricZone - Your Cricket Equipment Store!");

  sessionStorage.setItem("welcomeShown", "true");

}


/* 13. CONFIRMATION BOX */

document.querySelectorAll("[data-confirm]").forEach(element => {

  element.addEventListener("click", function (event) {

    const result = confirm(
      "Are you sure you want to continue?"
    );

    if (!result) {
      event.preventDefault();
    }

  });

});


/* 14. BACKGROUND MUSIC */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

if (musicButton && backgroundMusic) {

  musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {

      backgroundMusic.play()
        .then(() => {

          musicButton.textContent = "Pause Music";

          if (musicStatus) {
            musicStatus.textContent = "Music is playing.";
          }

        })
        .catch(() => {

          if (musicStatus) {
            musicStatus.textContent =
              "Unable to play music. Check your audio file.";
          }

        });

    } else {

      backgroundMusic.pause();

      musicButton.textContent = "Play Music";

      if (musicStatus) {
        musicStatus.textContent = "Music is paused.";
      }

    }

  });

}


/* 15. UPDATE FOOTER YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}


/* 16. INTERNAL JAVASCRIPT DEMONSTRATION */

function showInternalMessage() {

  alert("This message is displayed using internal JavaScript!");

}


/* 17. INITIAL CONSOLE MESSAGE */

console.log("CricZone website loaded successfully!");
console.log("Total products available:", products.length);