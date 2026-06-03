package com.internship.ecommerce.service;

import com.internship.ecommerce.model.Product;
import com.internship.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/*
 * This class contains product-related business logic.
 * Controllers will call this service instead of directly using the repository.
 */
@Service
public class ProductService {

    private final ProductRepository productRepository;

    /*
     * Constructor injection is used to provide ProductRepository.
     * This is a clean and beginner-friendly way to manage dependencies.
     */
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Returns all products from the database.
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Returns products that match the selected category.
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }

    // Finds one product by its id.
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    // Saves a new product or updates an existing product.
    public Product saveProduct(Product product) {
        product.setCategory(resolveCategory(product));
        return productRepository.save(product);
    }

    // Deletes a product using its id.
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    private String resolveCategory(Product product) {
        String name = product.getName();

        if (name != null) {
            String normalizedName = name.toLowerCase();

            if (normalizedName.contains("phone")
                    || normalizedName.contains("headphone")
                    || normalizedName.contains("laptop")
                    || normalizedName.contains("camera")) {
                return "Electronics";
            }

            if (normalizedName.contains("shoe")
                    || normalizedName.contains("shoes")
                    || normalizedName.contains("running")
                    || normalizedName.contains("sports")) {
                return "Sports";
            }

            if (normalizedName.contains("shirt")
                    || normalizedName.contains("dress")
                    || normalizedName.contains("jeans")
                    || normalizedName.contains("fashion")) {
                return "Fashion";
            }
        }

        return normalizeCategory(product.getCategory());
    }

    private String normalizeCategory(String category) {
        if (category == null) {
            return null;
        }

        if (category.equalsIgnoreCase("electronics")) {
            return "Electronics";
        }

        if (category.equalsIgnoreCase("fashion")) {
            return "Fashion";
        }

        if (category.equalsIgnoreCase("sports")) {
            return "Sports";
        }

        return category;
    }
}
