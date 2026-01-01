# Admin Frontend Management Guide

## 🎯 Overview

The frontend now includes complete admin management interfaces for managing users and categories.

## 📋 Admin Pages

### 1. User Management (`/admin/users`)

**Features:**
- View all users with pagination
- Filter by role (All, Customers, Sellers, Admins)
- Activate/Deactivate users
- Delete users (except admins)
- View user details (name, email, role, status, creation date)

**Access:**
- Only users with `admin` role can access
- Link available in navbar when logged in as admin

**Functionality:**
- **Filter Users:** Click filter buttons to show users by role
- **Activate/Deactivate:** Toggle user status (admins cannot be deactivated)
- **Delete User:** Remove user from system (admins cannot be deleted)
- **Pagination:** Navigate through pages of users

### 2. Category Management (`/admin/categories`)

**Features:**
- View all categories in a grid layout
- Create new categories
- Edit existing categories
- Delete categories
- Modal-based form for add/edit operations

**Access:**
- Only users with `admin` role can access
- Link available in navbar when logged in as admin

**Functionality:**
- **Add Category:** Click "+ Add Category" button
- **Edit Category:** Click "Edit" button on any category card
- **Delete Category:** Click "Delete" button (with confirmation)
- **Form Fields:**
  - Category Name (required)
  - Description (optional)

## 🎨 UI Features

### User Management Page
- **Table Layout:** Clean, organized table with all user information
- **Role Badges:** Color-coded badges (Admin: red, Seller: blue, Customer: green)
- **Status Badges:** Visual indicators (Active: green, Inactive: red)
- **Action Buttons:** Clear action buttons for status toggle and deletion
- **Responsive Design:** Works on mobile and desktop

### Category Management Page
- **Card Grid Layout:** Modern card-based design
- **Modal Forms:** Pop-up forms for adding/editing categories
- **Hover Effects:** Cards lift on hover for better UX
- **Quick Actions:** Edit and Delete buttons on each card
- **Responsive Design:** Grid adapts to screen size

## 🔐 Security

- **Protected Routes:** Both pages are protected with `ProtectedRoute` component
- **Role Check:** Only users with `admin` role can access
- **Backend Validation:** All operations are validated on the backend
- **Admin Protection:** Admins cannot be deactivated or deleted

## 🚀 Usage

### Accessing Admin Pages

1. **Login as Admin:**
   - Use the admin credentials created via the script
   - Or update a user's role to "admin" in MongoDB

2. **Navigate to Admin Pages:**
   - Click "Admin ▼" in the navbar
   - Select "Users" or "Categories"

### Managing Users

1. **View Users:**
   - Navigate to `/admin/users`
   - Use filters to view specific user types

2. **Activate/Deactivate:**
   - Click "Activate" or "Deactivate" button
   - Confirm the action
   - User status will update immediately

3. **Delete User:**
   - Click "Delete" button
   - Confirm deletion
   - User will be removed (admins cannot be deleted)

### Managing Categories

1. **Create Category:**
   - Click "+ Add Category" button
   - Fill in the form (name is required)
   - Click "Create"

2. **Edit Category:**
   - Click "Edit" on any category card
   - Modify the form fields
   - Click "Update"

3. **Delete Category:**
   - Click "Delete" on any category card
   - Confirm deletion
   - Category will be removed

## 📱 Responsive Design

Both admin pages are fully responsive:
- **Desktop:** Full table/grid layout
- **Tablet:** Adjusted columns and spacing
- **Mobile:** Stacked layout, full-width cards

## 🎯 Best Practices

1. **User Management:**
   - Deactivate users instead of deleting when possible
   - Review user activity before deletion
   - Use filters to find specific users quickly

2. **Category Management:**
   - Use descriptive category names
   - Add descriptions for clarity
   - Don't delete categories that have associated books

## 🔄 Integration

The admin pages integrate with:
- **Auth Context:** For user authentication and role checking
- **API Services:** For all CRUD operations
- **Protected Routes:** For access control
- **Navbar:** For navigation

## 📝 Notes

- All operations require backend API calls
- Errors are displayed via alerts
- Loading states are shown during API calls
- Confirmations prevent accidental deletions
- Admin users are protected from deactivation/deletion

## 🐛 Troubleshooting

### Can't see admin pages
- Verify you're logged in as admin
- Check user role in database
- Clear browser cache and reload

### Actions not working
- Check backend server is running
- Verify API endpoints are correct
- Check browser console for errors
- Verify JWT token is valid

### Categories not loading
- Ensure categories exist in database
- Check API connection
- Verify backend is running

---

**Admin features are now fully functional on the frontend!** 🎉

