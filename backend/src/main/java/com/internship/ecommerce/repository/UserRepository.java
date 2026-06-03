package com.internship.ecommerce.repository;

import com.internship.ecommerce.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/*
 * This repository handles database operations for users.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Finds a user by email for login.
    Optional<User> findByEmail(String email);
}
