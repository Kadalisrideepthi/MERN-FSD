const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");

exports.createUser = async (data) => {
    const existing = await User.findOne({ email: data.email });

    if (existing) throw new Error("Email already exists");

    data.password = await bcrypt.hash(data.password, 10);
    return await User.create(data);
};

exports.getUsers = () => User.find().select("-password");

exports.getUserById = (id) => User.findById(id).select("-password");

exports.updateUser = (id, data) =>
    User.findByIdAndUpdate(id, data, { new: true }).select("-password");

exports.deleteUser = (id) => User.findByIdAndDelete(id);