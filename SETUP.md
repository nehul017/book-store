# Setup Instructions

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file with your configuration:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/bookstore
   JWT_ACCESS_SECRET=your_super_secret_access_key_change_in_production
   JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production
   JWT_ACCESS_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   UPLOAD_PATH=./uploads
   ```

5. **Start MongoDB:**
   - If using local MongoDB: `mongod`
   - If using MongoDB Atlas: Use your connection string in `MONGODB_URI`

6. **Run the backend:**
   ```bash
   npm run dev
   ```

   Backend will run on `http://localhost:5000`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Run the frontend:**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## Initial Setup (First Run)

1. **Create an Admin User:**
   - Register through the frontend with role "seller"
   - Or use MongoDB to manually set a user's role to "admin"

2. **Create Categories:**
   - Login as admin
   - Navigate to Categories section
   - Add categories (e.g., Fiction, Non-Fiction, Science, etc.)

3. **Add Books:**
   - Login as seller
   - Navigate to "My Books"
   - Add books with categories

## Testing the Application

### Test Accounts

You can create test accounts through the registration page:
- **Customer**: Register with role "customer"
- **Seller**: Register with role "seller"
- **Admin**: Register as seller, then manually change role in database

### API Testing

Use Postman or any API client to test endpoints. See `API_DOCUMENTATION.md` for details.

## Troubleshooting

### Backend Issues

1. **MongoDB Connection Error:**
   - Ensure MongoDB is running
   - Check `MONGODB_URI` in `.env`
   - For MongoDB Atlas, check IP whitelist

2. **Port Already in Use:**
   - Change `PORT` in `.env`
   - Or kill the process using port 5000

3. **JWT Errors:**
   - Ensure JWT secrets are set in `.env`
   - Use strong, random strings

### Frontend Issues

1. **API Connection Error:**
   - Check backend is running
   - Verify `REACT_APP_API_URL` in `.env`
   - Check CORS settings in backend

2. **Build Errors:**
   - Delete `node_modules` and reinstall
   - Clear npm cache: `npm cache clean --force`

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve the build folder with a static server
```

## Next Steps

- Review `API_DOCUMENTATION.md` for API details
- Check `DEPLOYMENT.md` for deployment options
- Read `ARCHITECTURE.md` for system overview

