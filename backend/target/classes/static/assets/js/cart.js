// Backend API URL for products.
const API_BASE_URL = window.location.port === "8080" ? "" : "http://localhost:8080";
const CART_PRODUCT_API_URL = `${API_BASE_URL}/products`;

// Loads cart product ids from browser localStorage.
function getCartIds() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Displays all products that were added to the cart.
async function loadCart() {
    const cartContainer = document.getElementById("cart-container");
    const cartTotal = document.getElementById("cart-total");
    const cartIds = getCartIds();

    if (cartIds.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "0";
        return;
    }

    try {
        const productRequests = cartIds.map((id) => fetch(`${CART_PRODUCT_API_URL}/${id}`));
        const responses = await Promise.all(productRequests);
        const validResponses = responses.filter((response) => response.ok);
        const products = await Promise.all(validResponses.map((response) => response.json()));

        let total = 0;
        cartContainer.innerHTML = "";

        products.forEach((product, index) => {
            total += Number(product.price);
            const productCategory = product.category || "General";

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.innerHTML = `
                <div>
                    <h2>${product.name}</h2>
                    <p>${productCategory}</p>
                </div>
                <div class="cart-item-actions">
                    <strong>Rs. ${product.price}</strong>
                    <button class="secondary-button" onclick="removeCartItem(${index})">Remove</button>
                </div>
            `;

            cartContainer.appendChild(cartItem);
        });

        cartTotal.textContent = total.toFixed(2);
    } catch (error) {
        cartContainer.innerHTML = "<p>Cart items could not be loaded.</p>";
        console.error("Cart error:", error);
    }
}

// Removes one item from the cart by its position.
function removeCartItem(index) {
    const cart = getCartIds();
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// Clears all items from cart.
document.getElementById("clear-cart-button").addEventListener("click", () => {
    localStorage.removeItem("cart");
    loadCart();
});

loadCart();
