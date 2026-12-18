const express = require("express");
const router = express.Router();

const requestController = require("../controller/requestController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("USER"), requestController.create);
router.get("/my", protect, authorizeRoles("USER"), requestController.getMine);
router.get("/", protect, authorizeRoles("ADMIN"), requestController.getAll);
router.get("/:id", protect, requestController.getOne);

router.patch("/:id", protect, authorizeRoles("USER"), requestController.update);
router.patch("/:id/cancel", protect, authorizeRoles("USER"), requestController.cancel);
router.patch("/:id/status", protect, authorizeRoles("ADMIN"), requestController.updateStatus);

module.exports = router;