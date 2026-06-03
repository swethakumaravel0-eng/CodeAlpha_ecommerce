package com.internship.ecommerce.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/*
 * This controller redirects simple page URLs to the frontend HTML files.
 * The actual HTML, CSS, and JavaScript files are served by Spring Boot.
 */
@Controller
public class PageController {

    @GetMapping("/")
    public String homePage() {
        return "redirect:/pages/home.html";
    }

    @GetMapping("/shop")
    public String productsPage() {
        return "redirect:/pages/products.html";
    }

    @GetMapping("/cart-page")
    public String cartPage() {
        return "redirect:/pages/cart.html";
    }

    @GetMapping("/login-page")
    public String loginPage() {
        return "redirect:/pages/login.html";
    }

    @GetMapping("/register-page")
    public String registerPage() {
        return "redirect:/pages/register.html";
    }

    @GetMapping("/admin")
    public String adminPage() {
        return "redirect:/pages/admin-products.html";
    }
}
