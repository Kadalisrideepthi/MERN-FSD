
const express = require("express");

const router = express.Router();

const {
    create,
    getMine,
    getAll,
    getOne,
    update,
    submit,
    discard,
    cancel,
    decide
} = require("../controller/requestController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// USER routes
router.post("/", authMiddleware, roleMiddleware("USER"), create);
router.get("/my", authMiddleware, roleMiddleware("USER"), getMine);
router.patch("/:id", authMiddleware, roleMiddleware("USER"), update);
router.patch("/:id/submit", authMiddleware, roleMiddleware("USER"), submit);
router.delete("/:id", authMiddleware, roleMiddleware("USER"), discard);
router.patch("/:id/cancel", authMiddleware, roleMiddleware("USER"), cancel);

// ADMIN routes
router.get("/", authMiddleware, roleMiddleware("ADMIN"), getAll);
router.patch("/:id/status", authMiddleware, roleMiddleware("ADMIN"), decide);

// Shared route
router.get("/:id", authMiddleware, getOne);

module.exports = router;
