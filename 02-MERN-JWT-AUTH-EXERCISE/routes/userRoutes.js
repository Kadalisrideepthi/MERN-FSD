const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controller/userController");

const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
} = require("../middleware/authMiddleware");

// Get all users - Admin only
router.get("/", protect, authorizeRoles("ADMIN"), getAllUsers);

// Get user by ID - Own profile or Admin
router.get("/:id", protect, ownProfileOrAdmin, getUserById);

// Update user profile
router.patch("/:id", protect, ownProfileOrAdmin, updateUser);

// Delete user - Admin only
router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteUser);

module.exports = router;