
const userServices = require("../service/userServices");
const Request = require("../model/requestSchema");

// Get all users (ADMIN only)
const getAllUsers = async (req, res, next) => {
    try {
        const users = await userServices.getAllUsers();
        res.status(200).json({ success: true, users });
    } catch (error) {
        next(error);
    }
};

// Get user by ID (ADMIN only)
const getUserById = async (req, res, next) => {
    try {
        const user = await userServices.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// Get requests belonging to a user (ADMIN only)
const getUserRequests = async (req, res, next) => {
    try {
        const user = await userServices.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const requests = await Request.find({ user: req.params.id })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, requests });
    } catch (error) {
        next(error);
    }
};

// Delete user (ADMIN only)
const deleteUser = async (req, res, next) => {
    try {
        const user = await userServices.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.role === "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "ADMIN account cannot be deleted"
            });
        }

        await Request.deleteMany({ user: req.params.id });
        await userServices.deleteUser(req.params.id);

        res.status(200).json({
            success: true,
            message: "User and associated requests deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserRequests,
    deleteUser
};
