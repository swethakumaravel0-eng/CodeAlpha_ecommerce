// Backend API URL for product management.
const API_BASE_URL = window.location.port === "8080" ? "" : "http://localhost:8080";
const ADMIN_PRODUCTS_API_URL = `${API_BASE_URL}/products`;

const productForm = document.getElementById("product-form");
const adminMessage = document.getElementById("admin-message");

// Loads products so the admin can see what is currently saved.
async function loadAdminProducts() {
    const container = document.getElementById("admin-products-container");

    try {
        const response = await fetch(ADMIN_PRODUCTS_API_URL);

        if (!response.ok) {
            throw new Error("Unable to load admin products");
        }

        const products = await response.json();
        container.innerHTML = "";

        if (products.length === 0) {
            container.innerHTML = "<p>No products added yet.</p>";
            return;
        }

        products.forEach((product) => {
            const productCategory = product.category || "General";

            const item = document.createElement("div");
            item.className = "admin-product-item";
            item.innerHTML = `
                <div>
                    <h2>${product.name}</h2>
                    <p>${productCategory} | Rs. ${product.price}</p>
                </div>
                <button class="secondary-button" onclick="deleteProduct(${product.id})">Delete</button>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        container.innerHTML = "<p>Products could not be loaded.</p>";
        console.error("Admin products error:", error);
    }
}

// Saves a new product using the Spring Boot POST API.
productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        name: document.getElementById("product-name").value,
        description: document.getElementById("product-description").value,
        price: Number(document.getElementById("product-price").value),
        imageUrl: document.getElementById("product-image").value,
        category: document.getElementById("product-category").value
    };

    try {
        const response = await fetch(ADMIN_PRODUCTS_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Unable to save product");
        }

        productForm.reset();
        adminMessage.textContent = "Product saved successfully.";
        loadAdminProducts();
    } catch (error) {
        adminMessage.textContent = "Product could not be saved. Please check the backend.";
        console.error("Save product error:", error);
    }
});

// Deletes a product using the Spring Boot DELETE API.
async function deleteProduct(productId) {
    try {
        const response = await fetch(`${ADMIN_PRODUCTS_API_URL}/${productId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete product");
        }

        adminMessage.textContent = "Product deleted successfully.";
        loadAdminProducts();
    } catch (error) {
        adminMessage.textContent = "Product could not be deleted.";
        console.error("Delete product error:", error);
    }
}

loadAdminProducts();
