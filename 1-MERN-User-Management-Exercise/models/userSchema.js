const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true },
  email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"] },
  password: { type: String, required: [true, "Password is required"], minlength: [8, "Password must be at least 8 characters"], select: false },
  role: { type: String, enum: { values: ["USER", "ADMIN"], message: "Invalid role" }, default: "USER" }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);
