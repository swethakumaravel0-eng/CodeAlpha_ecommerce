// Shared JavaScript file for common website behavior.
// More shared functions can be added here as the project grows.

const homeNavbarSearch = document.getElementById("home-navbar-search");
const homeNavbarSearchInput = document.getElementById("home-navbar-search-input");

if (homeNavbarSearch) {
    homeNavbarSearch.addEventListener("submit", (event) => {
        event.preventDefault();

        const searchText = homeNavbarSearchInput.value.trim();

        if (searchText !== "") {
            window.location.href = `products.html?search=${encodeURIComponent(searchText)}`;
        }
    });
}
