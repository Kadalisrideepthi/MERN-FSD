
const User = require("../model/User");

const registerUser = async (data) => {
    const { name, email, password, age } = data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already registered");
    }

    return User.create({
        name,
        email,
        password,
        age,
        role: "USER"
    });
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
        throw new Error("Invalid email or password");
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
