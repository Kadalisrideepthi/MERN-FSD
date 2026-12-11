
const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async (data) => {
    const existing = await User.findOne({ email: data.email });

    if (existing) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role
    });

    return user;
};

exports.loginUser = async (data) => {
    const user = await User.findOne({ email: data.email });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const match = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!match) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};
