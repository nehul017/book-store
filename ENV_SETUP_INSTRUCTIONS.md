# Environment Variables Setup

## ⚠️ IMPORTANT: Create .env files manually

The `.env` files are gitignored for security. You need to create them manually.

## Backend .env File

Create a file named `.env` in the `backend/` directory with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/bookstore

# For MongoDB Atlas (replace with your connection string):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore?retryWrites=true&w=majority

# JWT Secrets (CHANGE THESE IN PRODUCTION!)
JWT_ACCESS_SECRET=your_super_secret_access_key_change_in_production_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production_min_32_chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# File Upload
UPLOAD_PATH=./uploads
```

## Frontend .env File

Create a file named `.env` in the `frontend/` directory with the following content:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Quick Setup Commands

### Windows (PowerShell):

**Backend:**
```powershell
cd backend
@"
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/bookstore
JWT_ACCESS_SECRET=your_super_secret_access_key_change_in_production_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production_min_32_chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
UPLOAD_PATH=./uploads
"@ | Out-File -FilePath .env -Encoding utf8
```

**Frontend:**
```powershell
cd frontend
"REACT_APP_API_URL=http://localhost:5000/api" | Out-File -FilePath .env -Encoding utf8
```

### Linux/Mac:

**Backend:**
```bash
cd backend
cat > .env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/bookstore
JWT_ACCESS_SECRET=your_super_secret_access_key_change_in_production_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production_min_32_chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
UPLOAD_PATH=./uploads
EOF
```

**Frontend:**
```bash
cd frontend
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

## MongoDB Setup

### Option 1: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
3. Use: `MONGODB_URI=mongodb://localhost:27017/bookstore`

### Option 2: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get connection string and use it as `MONGODB_URI`

Example Atlas connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bookstore?retryWrites=true&w=majority
```

## Verification

After creating the `.env` files:

1. **Backend:** Restart the server - you should see "MongoDB Connected: ..."
2. **Frontend:** Restart the dev server - API calls should work

## Troubleshooting

### Error: MONGODB_URI is undefined
- Make sure `.env` file exists in `backend/` directory
- Make sure `.env` file is in the correct location (not in `backend/src/`)
- Restart the server after creating `.env`

### MongoDB Connection Failed
- Check if MongoDB is running
- Verify the connection string is correct
- For Atlas: Check IP whitelist and credentials

### Frontend API Errors
- Make sure `.env` file exists in `frontend/` directory
- Restart the React dev server after creating `.env`
- Check that `REACT_APP_API_URL` matches your backend URL

