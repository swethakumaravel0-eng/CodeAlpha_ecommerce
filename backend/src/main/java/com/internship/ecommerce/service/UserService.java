package com.internship.ecommerce.service;

import com.internship.ecommerce.dto.LoginRequest;
import com.internship.ecommerce.dto.RegisterRequest;
import com.internship.ecommerce.model.User;
import com.internship.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

/*
 * This service contains simple user registration and login logic.
 */
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Saves a new user if the email is not already registered.
    public User registerUser(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email is already registered.");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        return userRepository.save(user);
    }

    // Checks whether email and password match an existing user.
    public User loginUser(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        return user;
    }
}
