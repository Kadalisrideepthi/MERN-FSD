const service = require("../services/userServices");

exports.createUser = async (req, res) => {
    try {
        const user = await service.createUser(req.body);
        res.status(201).json({ message: "User created", user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getUsers = async (req, res) => {
    res.json(await service.getUsers());
};

exports.getUserById = async (req, res) => {
    const user = await service.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
};

exports.updateUser = async (req, res) => {
    const user = await service.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User updated", user });
};

exports.deleteUser = async (req, res) => {
    const user = await service.deleteUser(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted" });
};