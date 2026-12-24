const User = require("../model/User");

const registerUser = async (data = {}) => {
    const { name, email, password, age } = data;

    if (!name || !email || !password || age === undefined) {
        const error = new Error("All fields are required");
        error.statusCode = 400;
        throw error;
    }

    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!strongPassword.test(password)) {
        const error = new Error(
            "Password must contain at least 8 characters, uppercase, lowercase, number and special character"
        );
        error.statusCode = 400;
        throw error;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    return User.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
        age,
        role: "USER"
    });
};

const loginUser = async (email, password) => {
    if (!email || !password) {
        const error = new Error("Email and password are required");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    }).select("+password");

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    if (!(await user.comparePassword(password))) {
        const error = new Error("Incorrect password");
        error.statusCode = 401;
        throw error;
    }

    return user;
};

const getUserById = async (id) => {
    return User.findById(id);
};

module.exports = {
    registerUser,
    loginUser,
    getUserById
};