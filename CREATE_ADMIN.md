# How to Create an Admin User

There are several ways to create an admin user. Choose the method that works best for you.

## Method 1: Using MongoDB Compass or MongoDB Shell (Recommended)

### Step 1: Register a User First

1. Go to the frontend registration page: `http://localhost:3000/register`
2. Register with any role (customer or seller)
3. Note the email you used

### Step 2: Update Role in MongoDB

**Using MongoDB Compass:**

1. Open MongoDB Compass
2. Connect to your database (usually `mongodb://localhost:27017`)
3. Navigate to `bookstore` database → `users` collection
4. Find the user you just created (search by email)
5. Click on the document
6. Change the `role` field from `"customer"` or `"seller"` to `"admin"`
7. Click "Update"

**Using MongoDB Shell (mongosh):**

```javascript
// Connect to MongoDB
mongosh

// Switch to bookstore database
use bookstore

// Update user role to admin
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)

// Verify the change
db.users.findOne({ email: "your-email@example.com" })
```

## Method 2: Create Admin Script

Create a script to create an admin user directly.

### Create the Script

Create a file `backend/scripts/createAdmin.js`:

```javascript
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../src/models/User.js";

dotenv.config({ path: "./.env" });

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Admin user details
    const adminData = {
      name: "Admin User",
      email: "admin@bookstore.com",
      password: "admin123", // Will be hashed automatically
      role: "admin",
      status: "active",
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });

    if (existingAdmin) {
      // Update existing user to admin
      existingAdmin.role = "admin";
      existingAdmin.status = "active";
      await existingAdmin.save();
      console.log("✅ Existing user updated to admin");
    } else {
      // Create new admin user
      const admin = await User.create(adminData);
      console.log("✅ Admin user created successfully");
      console.log("Email:", admin.email);
      console.log("Password: admin123");
    }

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
```

### Run the Script

```bash
cd backend
node scripts/createAdmin.js
```

**Default Admin Credentials:**

- Email: `admin@bookstore.com`
- Password: `admin123`

⚠️ **Change the password after first login!**

## Method 3: Using Postman/API Client

### Step 1: Register as Seller

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@bookstore.com",
  "password": "admin123",
  "role": "seller"
}
```

### Step 2: Update Role via MongoDB

Then use Method 1 (MongoDB) to change the role to "admin".

## Method 4: Temporary Backend Modification

Temporarily allow admin registration in the backend:

1. Edit `backend/src/controllers/authController.js`
2. Find the `register` function
3. Temporarily change:
   ```javascript
   const userRole = role === "admin" || role === "seller" ? role : "customer";
   ```
   to:
   ```javascript
   const userRole = role || "customer"; // Allow any role
   ```
4. Register with role "admin"
5. Revert the change for security

## Quick Admin Creation Script

I'll create a ready-to-use script for you:
