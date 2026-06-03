package com.internship.ecommerce.dto;

import lombok.Data;

/*
 * This DTO receives register form data from the frontend.
 */
@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
}
