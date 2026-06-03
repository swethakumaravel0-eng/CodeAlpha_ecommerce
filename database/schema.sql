-- Creates the database for the e-commerce project.
CREATE DATABASE IF NOT EXISTS ecommerce;

-- Selects the ecommerce database before creating tables.
USE ecommerce;

-- Product table used by the Product entity.
CREATE TABLE IF NOT EXISTS product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DOUBLE NOT NULL,
    image_url VARCHAR(500),
    category VARCHAR(100)
);

-- Users table used by the User entity.
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
