package com.internship.ecommerce.controller;

import com.internship.ecommerce.dto.LoginRequest;
import com.internship.ecommerce.dto.RegisterRequest;
import com.internship.ecommerce.model.User;
import com.internship.ecommerce.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/*
 * This controller provides simple authentication APIs for the frontend.
 */
@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // POST /auth/register
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody RegisterRequest request) {
        Map<String, Object> response = new HashMap<>();

        try {
            User user = userService.registerUser(request);
            response.put("message", "Registration successful.");
            response.put("userId", user.getId());
            response.put("name", user.getName());

            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException error) {
            response.put("message", error.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    // POST /auth/login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
        Map<String, Object> response = new HashMap<>();

        try {
            User user = userService.loginUser(request);
            response.put("message", "Login successful.");
            response.put("userId", user.getId());
            response.put("name", user.getName());

            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException error) {
            response.put("message", error.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}
