# Book Store API Documentation

Base URL: `http://localhost:5000/api`

## Authentication Endpoints

### Register
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "customer" // optional: "customer" | "seller"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "accessToken": "jwt_token",
    "refreshToken": "jwt_refresh_token",
    "user": { "id": "...", "name": "...", "email": "...", "role": "..." }
  }
  ```

### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** Same as register

### Refresh Token
- **POST** `/auth/refresh-token`
- **Body:**
  ```json
  {
    "refreshToken": "jwt_refresh_token"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "accessToken": "new_jwt_token"
  }
  ```

### Get Current User
- **GET** `/auth/me`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Response:**
  ```json
  {
    "success": true,
    "user": { "id": "...", "name": "...", "email": "...", "role": "..." }
  }
  ```

### Logout
- **POST** `/auth/logout`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Logged out successfully"
  }
  ```

## Book Endpoints

### Get All Books
- **GET** `/books`
- **Query Params:**
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Items per page (default: 10)
  - `search` (optional): Search term
  - `category` (optional): Category ID
  - `seller` (optional): Seller ID
- **Response:**
  ```json
  {
    "success": true,
    "count": 10,
    "total": 50,
    "page": 1,
    "pages": 5,
    "data": [...]
  }
  ```

### Get Single Book
- **GET** `/books/:id`
- **Response:**
  ```json
  {
    "success": true,
    "data": { ... }
  }
  ```

### Create Book (Seller/Admin only)
- **POST** `/books`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:** FormData
  - `title`: string (required)
  - `author`: string (required)
  - `price`: number (required)
  - `stock`: number (required)
  - `category`: ObjectId (required)
  - `description`: string (optional)
  - `image`: File (optional)
- **Response:**
  ```json
  {
    "success": true,
    "data": { ... }
  }
  ```

### Update Book (Seller/Admin only)
- **PUT** `/books/:id`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:** FormData (same as create, all fields optional)
- **Response:**
  ```json
  {
    "success": true,
    "data": { ... }
  }
  ```

### Delete Book (Seller/Admin only)
- **DELETE** `/books/:id`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Book deleted successfully"
  }
  ```

## Category Endpoints

### Get All Categories
- **GET** `/categories`
- **Response:**
  ```json
  {
    "success": true,
    "count": 5,
    "data": [...]
  }
  ```

### Get Single Category
- **GET** `/categories/:id`
- **Response:**
  ```json
  {
    "success": true,
    "data": { ... }
  }
  ```

### Create Category (Admin only)
- **POST** `/categories`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:**
  ```json
  {
    "name": "Fiction",
    "description": "Fictional books"
  }
  ```

### Update Category (Admin only)
- **PUT** `/categories/:id`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:** Same as create

### Delete Category (Admin only)
- **DELETE** `/categories/:id`
- **Headers:** `Authorization: Bearer <accessToken>`

## Order Endpoints

### Create Order (Authenticated)
- **POST** `/orders`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:**
  ```json
  {
    "items": [
      { "book": "book_id", "quantity": 2 }
    ],
    "shippingAddress": "123 Main St, City, Country"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": { ... }
  }
  ```

### Get Orders
- **GET** `/orders`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Query Params:**
  - `page` (optional)
  - `limit` (optional)
- **Response:**
  ```json
  {
    "success": true,
    "count": 5,
    "total": 10,
    "page": 1,
    "pages": 2,
    "data": [...]
  }
  ```
- **Note:** 
  - Customers see only their orders
  - Sellers see orders containing their books
  - Admins see all orders

### Get Single Order
- **GET** `/orders/:id`
- **Headers:** `Authorization: Bearer <accessToken>`

### Update Order Status
- **PUT** `/orders/:id/status`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:**
  ```json
  {
    "status": "processing" // "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  }
  ```

## User Endpoints (Admin only)

### Get All Users
- **GET** `/users`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Query Params:**
  - `page` (optional)
  - `limit` (optional)
  - `role` (optional): Filter by role

### Get Single User
- **GET** `/users/:id`
- **Headers:** `Authorization: Bearer <accessToken>`

### Update User Status
- **PUT** `/users/:id/status`
- **Headers:** `Authorization: Bearer <accessToken>`
- **Body:**
  ```json
  {
    "status": "active" // "active" | "inactive"
  }
  ```

### Delete User
- **DELETE** `/users/:id`
- **Headers:** `Authorization: Bearer <accessToken>`

## Error Response Format

```json
{
  "success": false,
  "message": "Error message"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

