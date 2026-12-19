const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const User = require("../model/userSchema");

const resetAdminPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const admin = await User.findOne({
            email: process.env.ADMIN_EMAIL,
            role: "ADMIN"
        });

        if (!admin) {
            console.log("Admin account not found");
            return;
        }

        admin.password = process.env.ADMIN_PASSWORD;
        await admin.save();

        console.log("Admin password reset successfully");

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

resetAdminPassword();