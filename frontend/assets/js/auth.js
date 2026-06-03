// This file connects login and register forms to Spring Boot authentication APIs.

const API_BASE_URL = window.location.port === "8080" ? "" : "http://localhost:8080";
const AUTH_API_URL = `${API_BASE_URL}/auth`;

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authMessage = document.getElementById("auth-message");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const loginData = {
            email: document.getElementById("login-email").value,
            password: document.getElementById("login-password").value
        };

        try {
            const response = await fetch(`${AUTH_API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            });

            if (!response.ok) {
                throw new Error("Login failed");
            }

            const result = await response.json();
            localStorage.setItem("loggedInUser", JSON.stringify(result));
            authMessage.textContent = `Welcome, ${result.name}.`;
        } catch (error) {
            authMessage.textContent = "Invalid email or password.";
            console.error("Login error:", error);
        }
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const registerData = {
            name: document.getElementById("register-name").value,
            email: document.getElementById("register-email").value,
            password: document.getElementById("register-password").value
        };

        try {
            const response = await fetch(`${AUTH_API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(registerData)
            });

            if (!response.ok) {
                throw new Error("Registration failed");
            }

            authMessage.textContent = "Registration successful. You can login now.";
            registerForm.reset();
        } catch (error) {
            authMessage.textContent = "Registration failed. Email may already be registered.";
            console.error("Register error:", error);
        }
    });
}
