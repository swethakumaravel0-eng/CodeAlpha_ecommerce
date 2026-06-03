# API Endpoints

Base URL:

```text
http://localhost:8080
```

## Frontend Pages

```text
GET /                  -> redirects to /pages/home.html
GET /shop              -> redirects to /pages/products.html
GET /cart-page         -> redirects to /pages/cart.html
GET /login-page        -> redirects to /pages/login.html
GET /register-page     -> redirects to /pages/register.html
GET /admin             -> redirects to /pages/admin-products.html
```

## Product APIs

```text
GET    /products       -> get all products
GET    /products/{id}  -> get one product by id
POST   /products       -> add a new product
DELETE /products/{id}  -> delete a product
```

Example product JSON:

```json
{
  "name": "Smart Watch",
  "description": "A simple smart watch for daily activity.",
  "price": 2199,
  "imageUrl": "../assets/images/product-placeholder.svg",
  "category": "Electronics"
}
```

## Auth APIs

```text
POST /auth/register    -> register a user
POST /auth/login       -> login a user
```

Example register JSON:

```json
{
  "name": "Student User",
  "email": "student@example.com",
  "password": "password123"
}
```

Example login JSON:

```json
{
  "email": "student@example.com",
  "password": "password123"
}
```
