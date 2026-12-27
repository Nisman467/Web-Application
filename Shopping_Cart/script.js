// Load cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Store temporary session information
sessionStorage.setItem("shoppingSession", "active");

// Save cart to Local Storage
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Update cart display
const updateCart = () => {
  $("#cart-items").empty();

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    $("#cart-items").html("<p>Your cart is empty.</p>");
  }

  cart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;

    total += subtotal;
    count += item.quantity;

    let cartItem = $(`
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>Rs. ${subtotal.toLocaleString()}</span>
                <button class="remove-item" data-index="${index}">
                    Remove
                </button>
            </div>
        `);

    $("#cart-items").append(cartItem);
  });

  $("#cart-count").text(count);
  $("#cart-total").text(total.toLocaleString());

  // Save updated cart
  saveCart();
};

// Add products to cart
$(".add-cart").click(function () {
  let name = $(this).data("name");
  let price = Number($(this).data("price"));

  let existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1,
    });
  }

  updateCart();
});

// Remove products
$("#cart-items").on("click", ".remove-item", function () {
  let index = $(this).data("index");

  cart.splice(index, 1);

  updateCart();
});

// Clear cart
$("#clear-cart").click(() => {
  cart = [];
  updateCart();
});

// Search products
const searchProducts = () => {
  let searchValue = $("#search-input").val().toLowerCase();

  $(".product-card").each((index, product) => {
    let name = $(product).data("name").toLowerCase();

    $(product).toggle(name.includes(searchValue));
  });
};

$("#search-button").click(searchProducts);

$("#search-input").on("input", searchProducts);

// Category filtering
$(".category-btn").click(function () {
  let category = $(this).data("category");

  $(".product-card").each((index, product) => {
    let productCategory = $(product).data("category");

    $(product).toggle(category === "All" || productCategory === category);
  });
});

// Contact form
$("#contact-form").submit((event) => {
  event.preventDefault();

  alert("Thank you for contacting us!");

  $("#contact-form")[0].reset();
});

// Display saved cart when website opens
updateCart();


// Hamburger Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

// Close menu after clicking a link
$(".links a").click(function () {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
});
