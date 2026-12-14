require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/User");

const resetAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const admin = await User.findOne({
            email: "admin@example.com",
            role: "ADMIN"
        });

        if (!admin) {
            console.log("Admin not found");
            return;
        }

        admin.password = "Admin@12345";
        await admin.save();

        console.log("Admin password reset successfully");
    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetAdmin();