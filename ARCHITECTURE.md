# Book Store Application - System Architecture

## 📐 Overall System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Pages   │  │Components│  │ Services │  │ Context  │   │
│  │          │  │          │  │  (API)   │  │  (Auth)  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│       │              │              │              │         │
│       └──────────────┴──────────────┴──────────────┘         │
│                          │                                    │
│                    HTTP/REST API                              │
└──────────────────────────┼────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Routes  │→ │Middleware│→ │Controller│→ │  Models  │   │
│  │          │  │  (Auth)  │  │          │  │ (Mongoose)│   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│       │              │              │              │         │
│       └──────────────┴──────────────┴──────────────┘         │
│                          │                                    │
│                    MongoDB Driver                             │
└──────────────────────────┼────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Users   │  │  Books   │  │Categories│  │  Orders  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Request Flow

1. **User Action** → React Component triggers API call via Service
2. **API Request** → HTTP request sent to Express backend
3. **Middleware** → JWT validation, role checking, input validation
4. **Controller** → Business logic execution
5. **Model** → Database operations (CRUD)
6. **Response** → JSON response sent back to frontend
7. **State Update** → React updates UI based on response

## 🔐 Authentication Flow

```
Register/Login → Generate Access Token (15min) + Refresh Token (7days)
                ↓
Store tokens in httpOnly cookies (secure) or localStorage
                ↓
Each API request → Verify Access Token via middleware
                ↓
If expired → Use Refresh Token to get new Access Token
```

## 🛡️ Authorization Strategy

- **Public Routes**: Register, Login, Browse Books
- **Protected Routes**: Add to Cart, Place Order (Customer)
- **Seller Routes**: Manage Books, View Sales
- **Admin Routes**: Manage Users, Categories, All Orders

## 📦 Technology Stack

**Backend:**

- Node.js + Express.js (REST API)
- MongoDB + Mongoose (ODM)
- JWT (jsonwebtoken) for authentication
- bcrypt for password hashing
- express-validator for input validation
- multer for file uploads

**Frontend:**

- React 18+ with Hooks
- React Router for navigation
- Axios for API calls
- Context API for state management
- Modern CSS/Tailwind (if preferred) for styling

## 🗂️ Data Flow

1. **User Registration** → Create User → Hash Password → Save to DB
2. **User Login** → Verify Credentials → Generate Tokens → Return to Client
3. **Add Book** → Validate Seller Role → Create Book → Link to Seller
4. **Place Order** → Validate Stock → Create Order → Update Book Stock
5. **View Orders** → Filter by User Role (Customer sees own, Seller sees own sales, Admin sees all)

## 🔒 Security Layers

1. **Password**: bcrypt hashing (salt rounds: 10)
2. **Tokens**: JWT with expiration + refresh mechanism
3. **Validation**: Input sanitization & validation on both ends
4. **Authorization**: Role-based middleware on protected routes
5. **CORS**: Configured for frontend origin only
6. **Rate Limiting**: Prevent brute force attacks
