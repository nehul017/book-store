import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {
    fileURLToPath
} from 'url';
import {
    dirname,
    join
} from 'path';
import User from '../src/models/User.js';

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({
    path: join(__dirname, '../.env')
});

const createAdmin = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI;

        if (!mongoURI) {
            console.error('❌ Error: MONGODB_URI is not defined in .env file');
            process.exit(1);
        }

        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');

        // Admin user details - CHANGE THESE!
        const adminData = {
            name: 'Admin User',
            email: 'admin@bookstore.com',
            password: 'admin123', // Will be hashed automatically by User model
            role: 'admin',
            status: 'active'
        };

        // Check if admin already exists
        const existingAdmin = await User.findOne({
            email: adminData.email
        });

        if (existingAdmin) {
            // Update existing user to admin
            existingAdmin.role = 'admin';
            existingAdmin.status = 'active';
            // Update password if needed
            existingAdmin.password = adminData.password;
            await existingAdmin.save();
            console.log('✅ Existing user updated to admin');
            console.log('📧 Email:', existingAdmin.email);
            console.log('🔑 Password: admin123');
            console.log('⚠️  Please change the password after first login!');
        } else {
            // Create new admin user
            const admin = await User.create(adminData);
            console.log('✅ Admin user created successfully!');
            console.log('📧 Email:', admin.email);
            console.log('🔑 Password: admin123');
            console.log('⚠️  Please change the password after first login!');
        }

        await mongoose.connection.close();
        console.log('✅ Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error.message);
        process.exit(1);
    }
};

createAdmin();