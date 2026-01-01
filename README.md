# 📚 Book Store Application - MERN Stack

A complete, production-ready Book Store application with role-based access control.

## 🚀 Features

- **Authentication**: JWT-based with Access & Refresh tokens
- **Authorization**: Role-based (Admin, Seller, Customer)
- **Book Management**: CRUD operations for sellers
- **Shopping Cart**: Add/remove items
- **Order Management**: Place orders, view history
- **User Management**: Admin can manage users
- **Category Management**: Admin can manage categories
- **Search & Pagination**: Browse books efficiently
- **Image Upload**: Book cover images

## 📁 Project Structure

```
bookstore/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── uploads/
│   ├── .env
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
└── README.md
```

## 🛠️ Installation

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

## 🔑 Environment Variables

See `backend/.env.example` for required variables.

## 📝 API Endpoints

See `API_DOCUMENTATION.md` for complete API documentation.

## 👥 User Roles

- **Admin**: Manage users, categories, view all orders
- **Seller**: Manage books, view own sales
- **Customer**: Browse, cart, place orders

