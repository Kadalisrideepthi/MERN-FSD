
const express = require("express");
const router = express.Router();

const { updateRole } = require("../controller/userController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");

router.patch("/:id/role", protect, authorizeRoles("ADMIN"), updateRole);

module.exports = router;
