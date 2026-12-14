
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/User");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await User.findOne({ role: "ADMIN" });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const password = process.env.ADMIN_PASSWORD;

        if (!password) {
            console.log("Please set ADMIN_PASSWORD in .env");
            return;
        }

        const admin = await User.create({
            name: "System Admin",
            email: "admin@example.com",
            password,
            age: 25,
            role: "ADMIN"
        });

        console.log("Admin created successfully:", admin.email);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
