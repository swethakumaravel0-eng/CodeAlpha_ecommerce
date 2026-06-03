package com.internship.ecommerce.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/*
 * This class represents a registered user.
 * For a beginner project, we keep only basic user details.
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    // Primary key generated automatically by MySQL.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Full name entered during registration.
    private String name;

    // Email is used for login.
    private String email;

    /*
     * Password is stored directly only for this beginner demo.
     * In real projects, passwords must be encrypted before saving.
     */
    private String password;
}
