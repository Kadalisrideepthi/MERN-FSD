const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    getUserRequests,
    deleteUser
} = require("../controller/userController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

router.get("/", protect, authorizeRoles("ADMIN"), getAllUsers);
router.get("/:id/requests", protect, authorizeRoles("ADMIN"), getUserRequests);
router.get("/:id", protect, authorizeRoles("ADMIN"), getUserById);
router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteUser);

module.exports = router;