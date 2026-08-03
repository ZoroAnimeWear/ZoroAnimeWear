// ==========================================
// ZoroAnimeWear - E-Commerce Engine
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Load cart from LocalStorage or initialize empty array
    let cart = JSON.parse(localStorage.getItem("zoroCart")) || [];

    // Initialize UI elements
    createCartBadge();
    initProductButtons();

    console.log("🛒 ZoroAnimeWear Script Loaded Successfully!");

    /* ==========================================
       1. Auto-Bind Click Listeners to All Cards
       ========================================== */
    function initProductButtons() {
        const addCartBtns = document.querySelectorAll(".add-cart");
        const buyBtns = document.querySelectorAll(".buy");

        addCartBtns.forEach((btn) => {
            btn.addEventListener("click", handleAddToCart);
        });

        buyBtns.forEach((btn) => {
            btn.addEventListener("click", handleBuyNow);
        });
    }

    /* ==========================================
       2. Extract Product Info from Card DOM
       ========================================== */
    function handleAddToCart(event) {
        const button = event.target;
        const card = button.closest(".card");

        if (!card) return;

        // Extract Title, Price, and Image directly from the HTML card
        const name = card.querySelector("h3")?.innerText.trim() || "Anime T-Shirt";
        const priceText = card.querySelector(".price")?.innerText.trim() || "0";
        const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 0;
        const image = card.querySelector("img")?.src || "";

        // Add item to cart state
        addToCart(name, price, image);

        // Visual button feedback animation
        const originalText = button.innerText;
        button.innerText = "Added! ✓";
        button.style.backgroundColor = "#28a745";
        button.disabled = true;

        setTimeout(() => {
            button.innerText = originalText;
            button.style.backgroundColor = "";
            button.disabled = false;
        }, 1200);
    }

    function handleBuyNow(event) {
        handleAddToCart(event);
        showToast("🚀 Proceeding to Checkout...");
    }

    /* ==========================================
       3. Core Cart Logic & LocalStorage
       ========================================== */
    function addToCart(name, price, image = "") {
        const existingIndex = cart.findIndex((item) => item.name === name);

        if (existingIndex > -1) {
            cart[existingIndex].quantity += 1;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }

        saveCart();
        updateCartBadge();
        showToast(`Added "${name}" to your cart!`);
    }

    function saveCart() {
        localStorage.setItem("zoroCart", JSON.stringify(cart));
    }

    function getCartTotals() {
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        return { itemCount, totalPrice };
    }

    /* ==========================================
       4. Navigation Cart Counter Badge
       ========================================== */
    function createCartBadge() {
        const nav = document.querySelector("nav");
        if (!nav) return;

        let cartLink = document.getElementById("cart-link");

        if (!cartLink) {
            cartLink = document.createElement("a");
            cartLink.id = "cart-link";
            cartLink.href = "#";
            cartLink.style.position = "relative";
            cartLink.innerHTML = `🛒 Cart <span id="cart-count" style="
                background: #ff6600;
                color: white;
                font-size: 11px;
                font-weight: bold;
                padding: 2px 7px;
                border-radius: 50%;
                margin-left: 4px;
            ">0</span>`;
            nav.appendChild(cartLink);
        }

        updateCartBadge();
    }

    function updateCartBadge() {
        const countElem = document.getElementById("cart-count");
        const { itemCount } = getCartTotals();
        if (countElem) {
            countElem.textContent = itemCount;
        }
    }

    /* ==========================================
       5. Toast Notification Popup
       ========================================== */
    function showToast(message) {
        let toast = document.getElementById("toast-notification");

        if (!toast) {
            toast = document.createElement("div");
            toast.id = "toast-notification";
            toast.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: #111111;
                color: #ffffff;
                border-left: 4px solid #ff6600;
                padding: 14px 22px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                z-index: 10000;
                font-weight: 600;
                font-size: 14px;
                transition: opacity 0.3s ease, transform 0.3s ease;
                opacity: 0;
                transform: translateY(20px);
            `;
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";

        clearTimeout(toast.timeout);
        toast.timeout = setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px)";
        }, 2500);
    }
});
