const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");

exports.createUser = async (data) => {
  const { name, email, password, role } = data;
  if (!name || !email || !password) throw new Error("Name, email and password are required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Invalid email");
  if (password.length < 8) throw new Error("Password must be at least 8 characters");
  if (role !== undefined && !["USER", "ADMIN"].includes(role)) throw new Error("Invalid role");
  const normalizedEmail = email.trim().toLowerCase();
  if (await User.findOne({ email: normalizedEmail })) throw new Error("Email already exists");
  const hashedPassword = await bcrypt.hash(password, 10);
  return User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword, role: role || "USER" });
};
exports.getUsers = () => User.find().select("-password");
exports.getUserById = (id) => User.findById(id).select("-password");
exports.updateUser = async (id, data) => {
  const updates = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.email !== undefined) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error("Invalid email");
    updates.email = data.email.trim().toLowerCase();
  }
  if (data.role !== undefined) {
    if (!["USER", "ADMIN"].includes(data.role)) throw new Error("Invalid role");
    updates.role = data.role;
  }
  if (data.password !== undefined) {
    if (data.password.length < 8) throw new Error("Password must be at least 8 characters");
    updates.password = await bcrypt.hash(data.password, 10);
  }
  return User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).select("-password");
};
exports.deleteUser = (id) => User.findByIdAndDelete(id);
