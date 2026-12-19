const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const registerUser = async (data) => {
    const { name, email, password, age } = data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw createError("Email already exists", 409);
    }

    const user = await User.create({
        name,
        email,
        password,
        age,
        role: "USER"
    });

    return user;
};

const loginUser = async (email, password) => {
    if (!email || !password) {
        throw createError("Email and password are required", 400);
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw createError("User not found with this email", 404);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw createError("Incorrect password", 401);
    }

    return user;
};

module.exports = {
    registerUser,
    loginUser
};