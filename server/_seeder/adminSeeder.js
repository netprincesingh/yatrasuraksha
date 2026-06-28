
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/admin.model.js'); 
const connectDB = require('../config/db.js');

dotenv.config({ path: '../.env' });
connectDB();

const createAdmin = async () => {
    try {
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@yatrasuraksha.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'SuperSecurePassword123';

        const existingAdmin = await Admin.findOne({ email: adminEmail });
        if (existingAdmin) {
            console.log('Admin user already exists.');
            process.exit();
        }

        // Create new admin using the Admin model
        const adminUser = new Admin({
            fullName: 'Admin User',
            email: adminEmail,
            password: adminPassword, // Will be hashed by pre-save
        });

        await adminUser.save();
        console.log('Admin user created successfully!');
        process.exit();

    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();