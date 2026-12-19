const { registerUser, loginUser } = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
};

const formatUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    role: user.role
});

const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: formatUser(user)
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await loginUser(email, password);

        const token = generateToken(user._id);

        res.cookie("token", token, cookieOptions);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: formatUser(user)
        });
    } catch (error) {
        next(error);
    }
};

const logout = (req, res) => {
    res.clearCookie("token", cookieOptions);

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: formatUser(req.user)
    });
};

module.exports = {
    register,
    login,
    logout,
    getMe
};