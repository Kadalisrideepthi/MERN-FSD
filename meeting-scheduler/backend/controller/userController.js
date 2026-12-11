
const userServices = require("../service/userServices");

exports.register = async (req, res) => {
    try {
        const user = await userServices.registerUser(req.body);

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

exports.login = async (req, res) => {
    try {
        const result = await userServices.loginUser(req.body);

        res.status(200).json({
            message: "Login successful",
            ...result
        });
    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};
