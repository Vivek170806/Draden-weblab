const products = [
    { id: 1, name: "T-Shirt", price: 599, icon: "👕" },
    { id: 2, name: "Jeans", price: 1999, icon: "👖" },
    { id: 3, name: "Dress", price: 2499, icon: "👗" },
    { id: 4, name: "Running Shoes", price: 2999, icon: "👟" },
    { id: 5, name: "Leather Watch", price: 3499, icon: "⌚" },
    { id: 6, name: "Gold Necklace", price: 9999, icon: "📿" },
    { id: 7, name: "Sunglasses", price: 1299, icon: "🕶️" },
    { id: 8, name: "Backpack", price: 1599, icon: "🎒" },
    { id: 9, name: "Cap", price: 499, icon: "🧢" },
    { id: 10, name: "Baggy Jeans", price: 2199, icon: "👖" },
    { id: 11, name: "Oversized T-Shirt", price: 899, icon: "👕" },
    { id: 12, name: "Cargo Pants", price: 2499, icon: "👖" },
    { id: 13, name: "Hoodie", price: 2999, icon: "🧥" },
    { id: 14, name: "Streetwear Jacket", price: 3999, icon: "🧥" }
];

let cart = [];

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));

    document.getElementById(page + "Page").classList.add("active");
    document.getElementById(page + "Link").classList.add("active");
}

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-img">${p.icon}</div>
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            
            <div class="product-options" style="margin: 10px 0; display: flex; gap: 10px; justify-content: center;">
                <select id="size-${p.id}" style="padding: 5px; border-radius: 4px;">
                    <option value="S">Size: S</option>
                    <option value="M">Size: M</option>
                    <option value="L">Size: L</option>
                    <option value="XL">Size: XL</option>
                </select>
                
                <select id="gender-${p.id}" style="padding: 5px; border-radius: 4px;">
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                </select>
            </div>

            <button class="add-to-cart" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const size = document.getElementById(`size-${id}`).value;
    const gender = document.getElementById(`gender-${id}`).value;

    const cartItem = {
        ...product,
        selectedSize: size,
        selectedGender: gender,
        cartId: Date.now() // Unique ID for cart item to allow duplicates with different options
    };

    cart.push(cartItem);
    updateCart();
}

function renderCartItems() {
    const cartContainer = document.getElementById("cartItems");
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty</p>";
        return;
    }

    cartContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-primary); padding: 10px; margin-bottom: 10px; border-radius: 5px;">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p style="font-size: 0.9em; color: var(--text-primary); opacity: 0.8;">
                    ${item.selectedGender} | Size: ${item.selectedSize}
                </p>
                <p>₹${item.price}</p>
            </div>
            <button onclick="removeFromCart(${index})" style="background: #ff4444; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
        </div>
    `).join("");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    document.getElementById("cartCount").textContent = cart.length;
    const totalVal = "₹" + cart.reduce((sum, i) => sum + i.price, 0);
    document.getElementById("subtotal").textContent = totalVal;
    document.getElementById("total").textContent = totalVal;

    // Render the visual list of items
    renderCartItems();

    // Update checkout total if element exists
    const checkoutTotal = document.getElementById("checkoutTotal");
    if (checkoutTotal) checkoutTotal.textContent = totalVal;
}

function toggleTheme() {
    const html = document.documentElement;
    const theme = html.getAttribute("data-theme");
    html.setAttribute("data-theme", theme === "dark" ? "light" : "dark");
}

let selectedPaymentMethod = null;

function togglePaymentDetails(method) {
    selectedPaymentMethod = method;
    // Hide all details
    document.getElementById('cardDetails').style.display = 'none';
    document.getElementById('upiDetails').style.display = 'none';
    document.getElementById('codDetails').style.display = 'none';

    // Show selected
    if (method === 'card') document.getElementById('cardDetails').style.display = 'block';
    if (method === 'upi') document.getElementById('upiDetails').style.display = 'block';
    if (method === 'cod') document.getElementById('codDetails').style.display = 'block';
}

function completePurchase() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!selectedPaymentMethod) {
        alert("Please select a payment method.");
        return;
    }

    if (selectedPaymentMethod === 'card') {
        const num = document.getElementById('cardNumber').value;
        const exp = document.getElementById('cardExpiry').value;
        const cvv = document.getElementById('cardCvv').value;
        if (!num || !exp || !cvv) {
            alert("Please fill in all card details.");
            return;
        }
    } else if (selectedPaymentMethod === 'upi') {
        const upiId = document.getElementById('upiId').value;
        if (!upiId) {
            alert("Please enter your UPI ID.");
            return;
        }
    }

    alert(`Order placed successfully via ${selectedPaymentMethod.toUpperCase()}!`);
    cart = [];
    selectedPaymentMethod = null;
    updateCart();

    // Reset forms
    document.getElementById('cardNumber').value = '';
    document.getElementById('cardExpiry').value = '';
    document.getElementById('cardCvv').value = '';
    document.getElementById('upiId').value = '';

    // Reselect radio buttons (uncheck all)
    document.querySelectorAll('input[name="payment"]').forEach(el => el.checked = false);
    togglePaymentDetails(null); // Hide all details

    showPage("shop");
}

renderProducts();
renderReviews();

function handleFeedbackSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("fbName").value;
    const email = document.getElementById("fbEmail").value;
    const rating = document.getElementById("fbRating").value;
    const message = document.getElementById("fbMessage").value;

    const review = {
        id: Date.now(),
        name,
        email,
        rating,
        message,
        date: new Date().toLocaleDateString()
    };

    const reviews = JSON.parse(localStorage.getItem("fashionHubReviews")) || [];
    reviews.unshift(review);
    localStorage.setItem("fashionHubReviews", JSON.stringify(reviews));

    document.getElementById("feedbackForm").reset();
    renderReviews();
    alert("Thank you for your feedback!");
}

function renderReviews() {
    const reviews = JSON.parse(localStorage.getItem("fashionHubReviews")) || [];
    const reviewsList = document.getElementById("reviewsList");

    if (reviews.length === 0) {
        reviewsList.innerHTML = "<p>No reviews yet. Be the first to share your experience!</p>";
        return;
    }

    reviewsList.innerHTML = reviews.map(r => `
        <div class="review-card">
            <div class="review-header">
                <strong>${r.name}</strong>
                <span>${r.date}</span>
            </div>
            <div class="review-rating">${"⭐".repeat(r.rating)}</div>
            <p>${r.message}</p>
        </div>
    `).join("");
}
