// SPARKX CART SYSTEM

let cart = [];
let products = [];

console.log("SparkX Cart System is ready!");

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    displayCart();
    saveSparkXData();

    alert(name + " added to your cart! 🛒");
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is currently empty. 🛒</p>";
    }

    let total = 0;

    cart.forEach(function(item) {
        let food = document.createElement("p");

        food.textContent = item.name + " - ₹" + item.price;

        let removeButton = document.createElement("button");

    removeButton.textContent = "Remove";

    removeButton.onclick = function() {
    cart.splice(cart.indexOf(item), 1);
    displayCart();
    };

    food.appendChild(removeButton);

        cartItems.appendChild(food);

        total += item.price;
    });

    cartTotal.textContent = total;

    let cartCount = document.getElementById("cart-count");
    cartCount.textContent = cart.length;
}
function clearCart() {
    cart = [];
    displayCart();
    saveSparkXData();
}

// GREEN POINTS SYSTEM

let greenPoints = 120;
let ecoOrders = 12;
let reusableChoices = 5;
let orderNumber = 3;
let totalOrders = 0;
let totalSales = 0;
let totalFeedback = 0;
let savedOrders = [];

function calculateGreenPoints() {
    let pointsEarned = 0;

    let reusable = document.getElementById("reusable-container").checked;
    let noCutlery = document.getElementById("skip-cutlery").checked;

    if (reusable) {
        pointsEarned += 10;
    }

    if (noCutlery) {
        pointsEarned += 5;
    }

    return pointsEarned;
}
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food first. 🛒");
        return;
    }
    let orderTotal = cart.reduce(function(total, item) {
    return total + item.price;
    }, 0);
    totalSales += orderTotal;

    document.getElementById("admin-total-sales").textContent =
        "₹" + totalSales; 

    let pointsEarned = calculateGreenPoints();
    totalOrders++;
    document.getElementById("admin-total-orders").textContent = totalOrders; 

    greenPoints += pointsEarned;

    if (pointsEarned > 0) {
    ecoOrders++;
    }

    document.getElementById("eco-orders").textContent = ecoOrders;

    let reusableSelected = document.getElementById("reusable-container").checked;

    if (reusableSelected) {
    reusableChoices++;
    }

    document.getElementById("reusable-count").textContent = reusableChoices; 

    document.getElementById("green-points").textContent = greenPoints;

    alert(
        "Order placed successfully! 🎉\n" +
        "Green Points Earned: " + pointsEarned
    );
    
    addOrderToHistory(orderTotal);

    cart = [];

    displayCart();

    document.getElementById("reusable-container").checked = false;

    document.getElementById("skip-cutlery").checked = false;
    saveSparkXData();
}
// ADD ORDER TO HISTORY

function addOrderToHistory(total) {

    let orderContainer = document.getElementById("orders-container");

    let orderName = cart.map(function(item) {
        return item.name;
    }).join(", ");
    savedOrders.push({
    name: orderName,
    total: total,
    orderNumber: "SPX" + String(orderNumber).padStart(3, "0"),
    status: "Placed"
});

    let newOrder = document.createElement("div");

    newOrder.className = "order-card";

    newOrder.innerHTML = `
        <div class="order-icon">🍱</div>

        <div class="order-details">
            <h3>${orderName}</h3>
            <p>Order #SPX${String(orderNumber).padStart(3, "0")}</p>
            <span class="order-date">Just now</span>
            <div class="order-progress">
    <div class="progress-step active">
        <span>1</span>
        <small>Placed</small>
    </div>

    <div class="progress-line"></div>

    <div class="progress-step">
        <span>2</span>
        <small>Preparing</small>
    </div>

    <div class="progress-line"></div>

    <div class="progress-step">
        <span>3</span>
        <small>Ready</small>
    </div>
</div>
        </div>

        <div class="order-status">
            <strong>₹${total}</strong>
            <span class="status-badge">Order Placed</span>
            <button class="status-update-btn" onclick="advanceOrderStatus(this)">
        Update Order Status →
    </button>
        </div>
    `;
    let adminOrderList = document.getElementById("admin-order-list");

    let adminOrder = document.createElement("div");
    adminOrder.className = "admin-order-item";
    adminOrder.dataset.status = "Placed";
    adminOrder.dataset.order = "SPX" + String(orderNumber).padStart(3, "0");

    adminOrder.innerHTML = `
    <div>
        <h4>${orderName}</h4>
        <p>Order #SPX${String(orderNumber).padStart(3, "0")}</p>
    </div>
    <strong>₹${total}</strong>
    <p class="admin-order-status">Status: Placed</p>
    `;

    adminOrderList.prepend(adminOrder);

    orderContainer.prepend(newOrder);

    orderNumber++;
}
// INTERACTIVE ORDER STATUS SYSTEM

function advanceOrderStatus(button) {

    let orderCard = button.closest(".order-card");

    let statusBadge = orderCard.querySelector(".status-badge");

    let progressSteps = orderCard.querySelectorAll(".progress-step");

    let currentStep = Number(button.dataset.step || 0);

    let nextStep = currentStep + 1;

    let statuses = [
        "Order Placed",
        "Preparing",
        "Ready for Pickup"
    ];

    if (nextStep >= statuses.length) {
        button.textContent = "Order Completed ✓";
        button.disabled = true;
        return;
    }

    button.dataset.step = nextStep;

    statusBadge.textContent = statuses[nextStep];

    let orderNumberText = orderCard.querySelector(".order-details p").textContent;
    let adminOrder = document.querySelector(
        `[data-order="${orderNumberText.replace("Order #", "")}"]`
    );

    if (adminOrder) {
    adminOrder.dataset.status = statuses[nextStep];

    adminOrder.querySelector(".admin-order-status").textContent =
        "Status: " + statuses[nextStep];
    } 

    progressSteps.forEach(function(step, index) {

        if (index <= nextStep) {
            step.classList.add("active");
        } else {
            step.classList.remove("active");
        }

    });

    if (nextStep === 2) {
        button.textContent = "Order Completed ✓";
    }
}

// SPARKX CUSTOMER FEEDBACK SYSTEM

function submitFeedback() {

    let selectedRating = document.querySelector(
        'input[name="rating"]:checked'
    );

    let feedbackMessage = document.getElementById(
        "feedback-message"
    ).value.trim();

    let feedbackResult = document.getElementById(
        "feedback-result"
    );

    if (!selectedRating) {
        alert("Please select a star rating! ⭐");
        return;
    }
    
    totalFeedback++;
    document.getElementById("admin-total-feedback").textContent = totalFeedback;

    feedbackResult.textContent =
        "Thank you for your " + selectedRating.value +
        "-star rating! Your feedback means a lot to us. 🌱";

    document.getElementById("feedback-message").value = "";

    selectedRating.checked = false;
    saveSparkXData();
}
function saveSparkXData() {
    let sparkXData = {
        cart: cart,
        products: products,
        greenPoints: greenPoints,
        ecoOrders: ecoOrders,
        reusableChoices: reusableChoices,
        totalOrders: totalOrders,
        totalSales: totalSales,
        totalFeedback: totalFeedback,
        orderNumber: orderNumber,
        savedOrders: savedOrders
    };

    localStorage.setItem("sparkXData", JSON.stringify(sparkXData));
}
function loadSparkXData() {
    let savedData = localStorage.getItem("sparkXData");

    if (savedData === null) {
        return;
    }

    let data = JSON.parse(savedData);

    cart = data.cart || [];
    products = data.products || [];
    savedOrders = data.savedOrders || [];

    greenPoints = data.greenPoints;
    ecoOrders = data.ecoOrders;
    reusableChoices = data.reusableChoices;
    totalOrders = data.totalOrders;
    totalSales = data.totalSales;
    totalFeedback = data.totalFeedback;
    orderNumber = data.orderNumber;

    document.getElementById("green-points").textContent = greenPoints;
    document.getElementById("eco-orders").textContent = ecoOrders;
    document.getElementById("reusable-count").textContent = reusableChoices;

    document.getElementById("admin-total-orders").textContent = totalOrders;
    document.getElementById("admin-total-sales").textContent = "₹" + totalSales;
    document.getElementById("admin-total-feedback").textContent = totalFeedback;

    displayCart();
    renderSavedProducts();
    renderAdminProducts();
    renderSavedOrders();
}
  
loadSparkXData();
function renderSavedOrders() {
    let orderContainer = document.getElementById("orders-container");
    let adminOrderList = document.getElementById("admin-order-list");

    orderContainer.innerHTML = "";
    adminOrderList.innerHTML = "";

    savedOrders.forEach(function(order) {
        let newOrder = document.createElement("div");
        newOrder.className = "order-card";

        newOrder.innerHTML = `
            <div class="order-icon">🍱</div>
            <div class="order-details">
                <h3>${order.name}</h3>
                <p>Order #${order.orderNumber}</p>
                <span class="order-date">Saved Order</span>
            </div>
            <div class="order-status">
                <strong>₹${order.total}</strong>
                <span class="status-badge">${order.status}</span>
            </div>
        `;

        orderContainer.prepend(newOrder);

        let adminOrder = document.createElement("div");
        adminOrder.className = "admin-order-item";

        adminOrder.innerHTML = `
            <div>
                <h4>${order.name}</h4>
                <p>Order #${order.orderNumber}</p>
            </div>
            <div>
                <strong>₹${order.total}</strong>
                <p class="admin-order-status">Status: ${order.status}</p>
            </div>
        `;

        adminOrderList.prepend(adminOrder);
    });
}
function adminLogin() {
    let username = document.getElementById("admin-username").value;
    let password = document.getElementById("admin-password").value;
    let message = document.getElementById("login-message");

    if (username === "admin" && password === "sparkx123") {
        message.textContent = "Login successful! 🌱";
        message.style.color = "green";

        document.getElementById("admin").style.display = "block";
    } else {
        message.textContent = "Invalid username or password!";
        message.style.color = "red";
    }
}
function adminLogout() {
    document.getElementById("admin").style.display = "none";

    document.getElementById("admin-username").value = "";
    document.getElementById("admin-password").value = "";
    document.getElementById("login-message").textContent = "";

    document.getElementById("admin-login").scrollIntoView({
        behavior: "smooth"
    });
}
function addNewFood() {
    let foodName = document.getElementById("new-food-name").value.trim();
    let foodPrice = Number(document.getElementById("new-food-price").value);
    let foodCategory = document.getElementById("new-food-category").value;
    let foodDescription = document.getElementById("new-food-description").value.trim();
    products.push({
    name: foodName,
    price: foodPrice,
    category: foodCategory,
    description: foodDescription
});

    if (foodName === "" || foodPrice <= 0) {
        alert("Please enter a valid food name and price!");
        return;
    }

    // Add food to Admin Product List
    let productList = document.getElementById("admin-product-list");

    if (productList.querySelector("p")) {
        productList.innerHTML = "";
    }

    renderAdminProducts();

    // Add food to Customer Menu
    let menu = document.getElementById("dynamic-food-menu");

    let foodCard = document.createElement("div");
    foodCard.className = "food-card";
    foodCard.dataset.category = foodCategory;

    let foodTitle = document.createElement("h3");
    foodTitle.textContent = foodName;

    let foodPriceText = document.createElement("p");
    foodPriceText.textContent = "₹" + foodPrice;

    let foodDescriptionText = document.createElement("p");
    foodDescriptionText.textContent = foodDescription;

    let addButton = document.createElement("button");
    addButton.textContent = "Add to Cart +";
    addButton.onclick = function() {
        addToCart(foodName, foodPrice);
    };

    foodCard.appendChild(foodTitle);
    foodCard.appendChild(foodDescriptionText);
    foodCard.appendChild(foodPriceText);
    foodCard.appendChild(addButton);

    menu.appendChild(foodCard);

    // Clear input fields
    document.getElementById("new-food-name").value = "";
    document.getElementById("new-food-price").value = "";
    document.getElementById("new-food-description").value = "";
    saveSparkXData();

    alert("New food item added to the menu successfully! 🍱");
}
function renderSavedProducts() {
    let menu = document.getElementById("dynamic-food-menu");

    menu.innerHTML = "";

    products.forEach(function(item) {
        let foodCard = document.createElement("div");
        let foodImage = document.createElement("img");
        let foodNameLower = item.name.toLowerCase();

    if (
    foodNameLower.includes("non-veg") ||
    foodNameLower.includes("chicken")
) {
    foodImage.src = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600";
} else {
    foodImage.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600";
}
        foodImage.alt = item.name;
        foodImage.className = "food-card-image";
        foodCard.className = "food-card";
        foodCard.dataset.category = item.category || "lunch";
        
        //Food Category Label
        let foodCategory = document.createElement("span");
        foodCategory.className = "food-category-label";
        foodCategory.textContent = (item.category || "lunch").toUpperCase();

        let foodTitle = document.createElement("h3");
        foodTitle.textContent = item.name;

        let foodPrice = document.createElement("p");
        foodPrice.textContent = "₹" + item.price;

        let foodDescription = document.createElement("p");
        foodDescription.textContent = item.description || "";

        let addButton = document.createElement("button");
        addButton.textContent = "Add to Cart +";

        addButton.onclick = function() {
            addToCart(item.name, item.price);
        };
        
        foodCard.appendChild(foodImage);
        foodCard.appendChild(foodCategory);
        foodCard.appendChild(foodTitle);
        foodCard.appendChild(foodDescription);
        foodCard.appendChild(foodPrice);
        foodCard.appendChild(addButton);

        menu.appendChild(foodCard);
    });
}
function renderAdminProducts() {
    let productList = document.getElementById("admin-product-list");

    productList.innerHTML = "";

    if (products.length === 0) {
        productList.innerHTML = "<p>No new products added yet.</p>";
        return;
    }

    products.forEach(function(item, index) {
        let product = document.createElement("div");

        let productName = document.createElement("span");
        productName.textContent = item.name + " - ₹" + item.price;
        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function() {
        editFoodItem(index);
        };

        product.appendChild(editButton);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            products.splice(index, 1);
            saveSparkXData();
            renderAdminProducts();
            renderSavedProducts();
        };

        product.appendChild(productName);
        product.appendChild(deleteButton);
        productList.appendChild(product);
    });
}
function editFoodItem(index) {
    let newName = prompt(
        "Enter the updated food name:",
        products[index].name
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    let newDescription = prompt(
        "Enter the updated food description:",
        products[index].description || ""
    );

    if (newDescription === null) {
        return;
    }

    let newPrice = prompt(
        "Enter the updated food price:",
        products[index].price
    );

    if (
        newPrice === null ||
        newPrice.trim() === "" ||
        !Number.isFinite(Number(newPrice)) ||
        Number(newPrice) <= 0
    ) {
        alert("Please enter a valid price!");
        return;
    }

    products[index].name = newName.trim();
    products[index].description = newDescription.trim();
    products[index].price = Number(newPrice);

    saveSparkXData();
    renderAdminProducts();
    renderSavedProducts();

    alert("Food item updated successfully! 🌱");
}
function filterFood(category, button) {
    let foodCards = document.querySelectorAll(".menu-section .food-card");

    foodCards.forEach(function(card) {
        let foodCategory = card.dataset.category;

        if (category === "all" || foodCategory === category) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });

    document.querySelectorAll(".category-btn").forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}
function searchFood() {
    let searchText = document.getElementById("food-search").value.toLowerCase();

    let activeCategory = document.querySelector(".category-btn.active");

    let category = activeCategory
        ? activeCategory.textContent.trim().toLowerCase()
        : "all";

    let foodCards = document.querySelectorAll(".menu-section .food-card");

    let visibleCount = 0;

    foodCards.forEach(function(card) {
        let foodName = card.textContent.toLowerCase();
        let foodCategory = card.dataset.category;

        let matchesSearch = foodName.includes(searchText);

        let matchesCategory =
            category === "all" || foodCategory === category;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    let noResults = document.getElementById("no-results");

    if (noResults) {
        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }
}
// SPARKX PAGE LOADING ANIMATION
window.addEventListener("load", function() {
    let loader = document.getElementById("page-loader");

    if (loader) {
        setTimeout(function() {
            loader.style.display = "none";
        }, 2000);
    }
});
// SPARKX WELCOME MESSAGE
window.addEventListener("load", function() {
    setTimeout(function() {
        alert("Welcome to SparkX! 🌱\nOrder Smart. Eat Fresh. Save the Planet.");
    }, 2200);
});
// BACK TO TOP BUTTON
let backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (backToTopButton) {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    }
});
// SPARKX SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".food-card, .feature-card, .admin-card"
);

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
        }
    });
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// SPARKX ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll("header nav a");

const navSections = document.querySelectorAll(
    "#home, #menu, #orders, #rewards"
);

function updateActiveNavigation() {
    let currentSection = "home";

    navSections.forEach(function(section) {
        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);// SPARKX MOBILE MENU TOGGLE

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function() {
        navMenu.classList.toggle("show");

        let isOpen = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}
// CLOSE MOBILE MENU AFTER CLICKING A LINK

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});