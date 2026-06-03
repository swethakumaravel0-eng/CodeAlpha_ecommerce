package com.internship.ecommerce.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/*
 * This class represents a product in the e-commerce website.
 * Spring Data JPA will map this class to a database table.
 */
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    /*
     * Primary key of the product table.
     * The value is generated automatically by the database.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Product name displayed on the website.
    private String name;

    // Product description shown on the product details page.
    private String description;

    // Product price.
    private double price;

    // URL or file path of the product image.
    private String imageUrl;

    // Product category such as Electronics, Fashion, or Shoes.
    private String category;
}
