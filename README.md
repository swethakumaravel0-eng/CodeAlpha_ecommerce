# Beginner E-Commerce Project

This is a beginner-friendly e-commerce project using:

- Frontend: HTML, CSS, JavaScript
- Backend: Java Spring Boot
- Database: MySQL

## How The Project Is Connected

- Spring Boot runs on `http://localhost:8080`.
- MySQL stores products and users in the `ecommerce` database.
- Frontend pages are served by Spring Boot from `/pages/...`.
- JavaScript uses `fetch()` to call Spring Boot REST APIs.

## Main URLs

```text
Home:     http://localhost:8080/pages/home.html
Products: http://localhost:8080/pages/products.html
Cart:     http://localhost:8080/pages/cart.html
Login:    http://localhost:8080/pages/login.html
Register: http://localhost:8080/pages/register.html
Admin:    http://localhost:8080/pages/admin-products.html
```

Shortcut URLs:

```text
http://localhost:8080/
http://localhost:8080/shop
http://localhost:8080/admin
```

## Database Setup

Run these files in MySQL:

```text
database/schema.sql
database/seed.sql
```

## Backend Setup

Update your MySQL username and password in:

```text
backend/src/main/resources/application.properties
```

Then run the Spring Boot backend from the `backend` folder:

```text
mvn spring-boot:run
```
