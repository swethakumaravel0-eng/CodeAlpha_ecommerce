// Backend API URL for products.
const API_BASE_URL = window.location.port === "8080" ? "" : "http://localhost:8080";
const PRODUCT_API_URL = `${API_BASE_URL}/products`;

// Reads the product id from the page URL.
function getProductIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("id");
}

// Gets one product from the backend and displays its details.
async function loadProductDetails() {
    const container = document.getElementById("product-details-container");
    const productId = getProductIdFromUrl();

    if (!productId) {
        container.innerHTML = "<p>No product selected.</p>";
        return;
    }

    try {
        const response = await fetch(`${PRODUCT_API_URL}/${productId}`);

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();
        const productImage = product.imageUrl || product.image_url || "../assets/images/product-placeholder.svg";
        const productCategory = product.category || "General";

        container.innerHTML = `
            <img src="${productImage}" alt="${product.name}" class="details-image" onerror="this.src='../assets/images/product-placeholder.svg'">
            <div class="details-content">
                <p class="product-category">${productCategory}</p>
                <h1>${product.name}</h1>
                <p>${product.description}</p>
                <p class="product-price">Rs. ${product.price}</p>
                <button class="primary-button" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    } catch (error) {
        container.innerHTML = "<p>Product details could not be loaded.</p>";
        console.error("Product details error:", error);
    }
}

// Saves selected product id in localStorage.
function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart.");
}

loadProductDetails();
