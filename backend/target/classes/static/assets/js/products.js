// Backend API URL for getting all products.
// If the page is served by Spring Boot, use the same website origin.
// If opened from Live Server or directly as a file, call localhost:8080.
const API_BASE_URL = window.location.port === "8080" ? "" : "http://localhost:8080";
const PRODUCTS_API_URL = `${API_BASE_URL}/products`;

// This function gets products from the backend and displays them on the page.
async function loadProducts() {

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    const urlParams = new URLSearchParams(window.location.search);
    const searchText = (urlParams.get("search") || "").toLowerCase();

    const productsContainer = document.getElementById("products-container");

    try {

        // ✅ FIXED API CALL (CATEGORY SUPPORT ADDED)
        const response = await fetch(
            category
                ? `${PRODUCTS_API_URL}?category=${category}`
                : PRODUCTS_API_URL
        );

        // If the backend sends an error status, show a clear message.
        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        // Search filter (existing logic kept)
        const visibleProducts = searchText
            ? products.filter((product) =>
                product.name.toLowerCase().includes(searchText)
              )
            : products;

        // Clear old content before adding product cards.
        productsContainer.innerHTML = "";

        // Show a message if there are no products in the database.
        if (visibleProducts.length === 0) {
            productsContainer.innerHTML = "<p>No products available.</p>";
            return;
        }

        // Create one card for each product.
        visibleProducts.forEach((product) => {
            const productCard = document.createElement("div");
            productCard.className = "product-card";

            const productImage =
                product.imageUrl ||
                product.image_url ||
                "../assets/images/product-placeholder.svg";

            const productCategory = product.category || "General";

            productCard.innerHTML = `
                <img src="${productImage}" alt="${product.name}" class="product-image" onerror="this.src='../assets/images/product-placeholder.svg'">
                <div class="product-info">
                    <p class="product-category">${productCategory}</p>
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <p class="product-price">Rs. ${product.price}</p>
                    <div class="card-actions">
                        <a href="product-details.html?id=${product.id}" class="secondary-button">View Details</a>
                        <button class="primary-button" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;

            productsContainer.appendChild(productCard);
        });

    } catch (error) {
        productsContainer.innerHTML =
            "<p>Products could not be loaded. Please try again later.</p>";
        console.error("Product fetch error:", error);
    }
}

// Adds a product id to browser localStorage cart.
function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart.");
}

// Load products when the page opens.
loadProducts();