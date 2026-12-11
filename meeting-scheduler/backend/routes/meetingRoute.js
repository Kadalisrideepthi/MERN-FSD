
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const meetingController = require("../controller/meetingController");

router.post("/", authMiddleware, roleMiddleware("ORGANIZER"), meetingController.createMeeting);

router.get("/", authMiddleware, meetingController.getMeetings);

router.post("/:id/participants", authMiddleware, roleMiddleware("ORGANIZER"), meetingController.assignParticipant);

module.exports = router;
