package com.internship.ecommerce.dto;

import lombok.Data;

/*
 * This DTO receives login form data from the frontend.
 */
@Data
public class LoginRequest {
    private String email;
    private String password;
}
