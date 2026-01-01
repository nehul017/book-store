# Admin User Creation Guide

## 🚀 Quick Method: Use the Script (Easiest)

### Step 1: Run the Admin Creation Script

```bash
cd backend
npm run create-admin
```

This will create an admin user with:
- **Email:** `admin@bookstore.com`
- **Password:** `admin123`
- **Role:** `admin`

⚠️ **IMPORTANT:** Change the password immediately after first login!

### Step 2: Login

1. Go to `http://localhost:3000/login`
2. Use the credentials above
3. You'll now have admin access!

---

## 📝 Alternative Methods

### Method 1: MongoDB Compass (Visual)

1. **Register a user first** through the frontend
2. **Open MongoDB Compass**
3. Connect to: `mongodb://localhost:27017`
4. Navigate to: `bookstore` → `users` collection
5. Find your user by email
6. Edit the document:
   - Change `role` from `"customer"` to `"admin"`
7. Click "Update"

### Method 2: MongoDB Shell

```javascript
// Connect to MongoDB
mongosh

// Use the bookstore database
use bookstore

// Update user to admin
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)

// Verify
db.users.findOne({ email: "your-email@example.com" })
```

### Method 3: Custom Admin Script

Edit `backend/scripts/createAdmin.js` to customize:
- Email address
- Password
- Name

Then run:
```bash
npm run create-admin
```

---

## 🔐 Admin Features

Once you're logged in as admin, you can:

1. **Manage Users**
   - View all users
   - Activate/deactivate users
   - Delete users
   - Access: `/admin/users` (if implemented) or via API

2. **Manage Categories**
   - Create categories
   - Update categories
   - Delete categories
   - Access: `/admin/categories` (if implemented) or via API

3. **View All Orders**
   - See orders from all customers
   - See orders from all sellers
   - Access: `/orders` page

4. **Manage Books**
   - Can create, update, delete any book
   - Access: `/my-books` page

---

## 🛡️ Security Notes

1. **Change Default Password**
   - The script creates a user with password `admin123`
   - Change this immediately after first login

2. **Production Environment**
   - Never use default credentials in production
   - Use strong, unique passwords
   - Consider using environment variables for admin creation

3. **Admin Access**
   - Admin role has full system access
   - Be careful with admin accounts
   - Consider implementing 2FA for production

---

## 🔄 Creating Multiple Admins

To create additional admin users:

1. **Using the script:**
   - Edit `backend/scripts/createAdmin.js`
   - Change the email and other details
   - Run `npm run create-admin` again

2. **Using MongoDB:**
   - Register a new user
   - Update their role to "admin" in MongoDB

---

## ❓ Troubleshooting

### Script fails with "MONGODB_URI is not defined"
- Make sure `.env` file exists in `backend/` directory
- Check that `MONGODB_URI` is set in `.env`
- Restart the script

### Can't find user in MongoDB
- Make sure MongoDB is running
- Check database name is `bookstore`
- Verify collection name is `users`

### Admin user created but can't login
- Check user status is "active" in MongoDB
- Verify password is correct
- Check JWT tokens are working

---

## 📚 Related Documentation

- `SETUP.md` - Initial setup instructions
- `API_DOCUMENTATION.md` - API endpoints for admin operations
- `ENV_SETUP_INSTRUCTIONS.md` - Environment variables setup

